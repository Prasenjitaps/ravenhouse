async function hashPassword(password, username) {
    const encoder = new TextEncoder();
    const salt = encoder.encode(username.toLowerCase() + "raven_house_pepper_2026");
    const passwordKey = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveBits', 'deriveKey']
    );
    const derivedBits = await crypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: 50000,
            hash: 'SHA-256'
        },
        passwordKey,
        256
    );
    return Array.from(new Uint8Array(derivedBits))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

async function generateSessionToken(username, secret) {
    const expiration = Date.now() + (30 * 24 * 60 * 60 * 1000); // 30-day session
    const payload = `${username.toLowerCase()}.${expiration}`;
    const signature = await signToken(payload, secret);
    return `${payload}.${signature}`;
}

async function signToken(message, secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const signature = await crypto.subtle.sign(
        'HMAC',
        key,
        encoder.encode(message)
    );
    return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

function timingSafeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    let mismatch = a.length === b.length ? 0 : 1;
    if (mismatch) b = a;
    for (let i = 0; i < a.length; i++) {
        mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return mismatch === 0;
}

async function verifySessionToken(username, token, secret) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return false;
        const [tokenUsername, expirationStr, signature] = parts;
        
        if (tokenUsername !== username.toLowerCase()) return false;
        
        const expiration = parseInt(expirationStr, 10);
        if (isNaN(expiration) || Date.now() > expiration) return false;
        
        const payload = `${tokenUsername}.${expirationStr}`;
        const expectedSignature = await signToken(payload, secret);
        return timingSafeEqual(signature, expectedSignature);
    } catch (e) {
        return false;
    }
}

async function getAuthUser(request, db, env) {
    const username = request.headers.get('X-Auth-Username');
    const token = request.headers.get('X-Auth-Password-Hash');
    if (!username || !token) return null;
    
    const secret = (env && env.SESSION_SECRET) || "the_quiet_raven_secret_key_2026";
    const isValid = await verifySessionToken(username, token, secret);
    if (!isValid) return null;
    
    const user = await db.prepare("SELECT username, display_name FROM users WHERE username = ?")
        .bind(username.trim().toLowerCase())
        .first();
    return user;
}

export async function onRequestGet(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const currentUser = await getAuthUser(request, db, env);
        const viewerUsername = currentUser ? currentUser.username.trim().toLowerCase() : null;

        const url = new URL(request.url);
        const searchQuery = url.searchParams.get("q");
        const targetUsername = url.searchParams.get("username");

        if (targetUsername) {
            const targetLower = targetUsername.trim().toLowerCase();
            // Fetch target user details
            const userDetails = await db.prepare("SELECT username, display_name, avatar_id, created_at FROM users WHERE username = ?")
                .bind(targetLower)
                .first();

            if (!userDetails) {
                return new Response(JSON.stringify({ error: "User not found." }), {
                    status: 404,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Get post count and total likes received on those posts
            const postStats = await db.prepare(`
                SELECT COUNT(*) as posts_count, SUM(likes_count) as total_likes
                FROM posts
                WHERE author_username = ?
            `).bind(targetLower).first();

            // Get follower and following counts
            const followersRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE following_username = ?")
                .bind(targetLower).first();
            const followingRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE follower_username = ?")
                .bind(targetLower).first();

            // Check if current viewer is following target
            let isFollowing = false;
            if (viewerUsername) {
                const followCheck = await db.prepare("SELECT 1 FROM follows WHERE follower_username = ? AND following_username = ?")
                    .bind(viewerUsername, targetLower).first();
                isFollowing = !!followCheck;
            }

            const postsCount = postStats ? postStats.posts_count : 0;
            const totalLikes = (postStats && postStats.total_likes) ? postStats.total_likes : 0;

            return new Response(JSON.stringify({
                user: {
                    username: userDetails.username,
                    displayName: userDetails.display_name,
                    avatarId: userDetails.avatar_id,
                    createdAt: userDetails.created_at,
                    postsCount,
                    totalLikes,
                    followersCount: followersRow ? followersRow.count : 0,
                    followingCount: followingRow ? followingRow.count : 0,
                    isFollowing
                }
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        } else if (searchQuery !== null) {
            // Search query (could be empty string to list all users, or query search)
            const cleanQuery = searchQuery.trim().toLowerCase();
            let queryStr = `
                SELECT u.username, u.display_name, u.avatar_id,
                       COUNT(p.id) as posts_count,
                       COALESCE(SUM(p.likes_count), 0) as total_likes
                FROM users u
                LEFT JOIN posts p ON u.username = p.author_username
            `;
            let params = [];

            if (cleanQuery) {
                queryStr += ` WHERE u.username LIKE ? OR u.display_name LIKE ?`;
                params.push(`%${cleanQuery}%`, `%${cleanQuery}%`);
            }

            queryStr += ` GROUP BY u.username ORDER BY u.display_name ASC LIMIT 50`;

            const { results } = await db.prepare(queryStr).bind(...params).all();

            const users = results.map(row => ({
                username: row.username,
                displayName: row.display_name,
                avatarId: row.avatar_id,
                postsCount: row.posts_count,
                totalLikes: row.total_likes
            }));

            return new Response(JSON.stringify({ users }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        } else {
            return new Response(JSON.stringify({ error: "Missing query parameters 'username' or 'q'." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

// POST /api/users - Update user details (display_name and/or username)
export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const currentUser = await getAuthUser(request, db, env);
        if (!currentUser) {
            return new Response(JSON.stringify({ error: "Unauthorized. Please login again." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const body = await request.json();
        const { displayName, newUsername, confirmPassword } = body;

        const oldUsername = currentUser.username.trim().toLowerCase();
        const token = request.headers.get('X-Auth-Password-Hash');

        if (displayName === undefined) {
            return new Response(JSON.stringify({ error: "No fields to update." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const cleanName = displayName.trim();
        if (!cleanName || cleanName.length > 40) {
            return new Response(JSON.stringify({ error: "Pen name must be between 1 and 40 characters." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const cleanNewUsername = newUsername ? newUsername.trim().toLowerCase() : null;
        const isChangingUsername = cleanNewUsername && cleanNewUsername !== oldUsername;

        let newSessionToken = token;
        let finalUsername = oldUsername;

         if (isChangingUsername) {
            if (!confirmPassword) {
                return new Response(JSON.stringify({ error: "Confirm password is required to change username." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Fetch current database record to verify password
            const dbUser = await db.prepare("SELECT password_hash FROM users WHERE username = ?")
                .bind(oldUsername)
                .first();

            if (!dbUser) {
                return new Response(JSON.stringify({ error: "User record not found." }), {
                    status: 404,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const hashedConfirm = await hashPassword(confirmPassword, oldUsername);
            if (!timingSafeEqual(dbUser.password_hash, hashedConfirm)) {
                return new Response(JSON.stringify({ error: "Incorrect password. Profile not updated." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Validate new username
            if (cleanNewUsername.length < 3 || cleanNewUsername.length > 15) {
                return new Response(JSON.stringify({ error: "Username must be between 3 and 15 characters." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            if (!/^[a-z0-9_]+$/.test(cleanNewUsername)) {
                return new Response(JSON.stringify({ error: "Username can only contain lowercase letters, numbers, and underscores." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Check if username is already taken
            const existingUser = await db.prepare("SELECT 1 FROM users WHERE username = ?")
                .bind(cleanNewUsername)
                .first();

            if (existingUser) {
                return new Response(JSON.stringify({ error: "Username is already taken by another soul." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Re-hash the password with the new username salt
            const newPasswordHash = await hashPassword(confirmPassword, cleanNewUsername);

            // Generate a new session token
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            newSessionToken = await generateSessionToken(cleanNewUsername, secret);
            finalUsername = cleanNewUsername;

            // Batch update all reference tables safely respecting foreign keys
            await db.batch([
                // 1. Insert the new user copying details from the old user
                db.prepare(`
                    INSERT INTO users (username, password_hash, display_name, avatar_id, created_at, recovery_key_hash)
                    SELECT ? as username, ? as password_hash, ? as display_name, avatar_id, created_at, recovery_key_hash
                    FROM users WHERE username = ?
                `).bind(cleanNewUsername, newPasswordHash, cleanName, oldUsername),
                
                // 2. Update child tables to point to the new username
                db.prepare("UPDATE posts SET author_username = ?, author_display_name = ? WHERE author_username = ?").bind(cleanNewUsername, cleanName, oldUsername),
                db.prepare("UPDATE comments SET author_username = ?, author_display_name = ? WHERE author_username = ?").bind(cleanNewUsername, cleanName, oldUsername),
                db.prepare("UPDATE likes SET username = ? WHERE username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE follows SET follower_username = ? WHERE follower_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE follows SET following_username = ? WHERE following_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE notifications SET recipient_username = ? WHERE recipient_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE notifications SET sender_username = ? WHERE sender_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE bookmarks SET username = ? WHERE username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE reading_circles SET creator_username = ? WHERE creator_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE circle_members SET username = ? WHERE username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE direct_messages SET sender_username = ? WHERE sender_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE direct_messages SET recipient_username = ? WHERE recipient_username = ?").bind(cleanNewUsername, oldUsername),
                db.prepare("UPDATE web_subscriptions SET username = ? WHERE username = ?").bind(cleanNewUsername, oldUsername),
                
                // 3. Delete the old user record
                db.prepare("DELETE FROM users WHERE username = ?").bind(oldUsername)
            ]);
        } else {
            // Normal update without changing username
            await db.prepare("UPDATE users SET display_name = ? WHERE username = ?")
                .bind(cleanName, oldUsername)
                .run();
            await db.prepare("UPDATE posts SET author_display_name = ? WHERE author_username = ?")
                .bind(cleanName, oldUsername)
                .run();
            await db.prepare("UPDATE comments SET author_display_name = ? WHERE author_username = ?")
                .bind(cleanName, oldUsername)
                .run();
        }

        // Get updated user record
        const updatedUser = await db.prepare("SELECT username, display_name, avatar_id FROM users WHERE username = ?")
            .bind(finalUsername)
            .first();

        return new Response(JSON.stringify({
            success: true,
            user: {
                username: updatedUser.username,
                displayName: updatedUser.display_name,
                avatarId: updatedUser.avatar_id,
                passwordHash: newSessionToken
            }
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

