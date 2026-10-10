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

async function getAuthUsername(request, env) {
    const username = request.headers.get('X-Auth-Username');
    const token = request.headers.get('X-Auth-Password-Hash');
    if (!username || !token) return null;
    
    const secret = (env && env.SESSION_SECRET) || "the_quiet_raven_secret_key_2026";
    const isValid = await verifySessionToken(username, token, secret);
    return isValid ? username.trim().toLowerCase() : null;
}

async function getAuthUser(request, db, env) {
    const username = await getAuthUsername(request, env);
    if (!username) return null;
    
    const user = await db.prepare("SELECT username, display_name FROM users WHERE username = ?")
        .bind(username)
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
        const viewerUsername = await getAuthUsername(request, env);

        const url = new URL(request.url);
        const circleId = url.searchParams.get("id");

        if (circleId) {
            const row = await db.prepare(`
                SELECT c.*,
                       u.display_name AS creator_name,
                       (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) AS member_count,
                       (CASE WHEN m.username IS NOT NULL THEN 1 ELSE 0 END) AS joined
                FROM reading_circles c
                JOIN users u ON c.creator_username = u.username
                LEFT JOIN circle_members m ON c.id = m.circle_id AND m.username = ?
                WHERE c.id = ?
            `).bind(viewerUsername, circleId).first();

            if (!row) {
                return new Response(JSON.stringify({ error: "Circle not found." }), {
                    status: 404,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const circle = {
                id: row.id,
                name: row.name,
                description: row.description,
                creatorDisplayName: row.creator_name,
                creatorUsername: row.creator_username,
                memberCount: row.member_count || 0,
                isMember: row.joined === 1,
                timestamp: row.created_at
            };

            return new Response(JSON.stringify({ circle }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const joinedOnly = url.searchParams.get("joined") === 'true';

        let query = `
            SELECT c.*,
                   u.display_name AS creator_name,
                   (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) AS member_count,
                   (CASE WHEN m.username IS NOT NULL THEN 1 ELSE 0 END) AS joined
            FROM reading_circles c
            JOIN users u ON c.creator_username = u.username
            LEFT JOIN circle_members m ON c.id = m.circle_id AND m.username = ?
        `;
        let params = [viewerUsername];

        if (joinedOnly && viewerUsername) {
            query += ` WHERE m.username IS NOT NULL`;
        }

        query += ` ORDER BY c.created_at DESC`;

        const { results } = await db.prepare(query).bind(...params).all();

        const circles = results.map(row => ({
            id: row.id,
            name: row.name,
            description: row.description,
            creatorDisplayName: row.creator_name,
            creatorUsername: row.creator_username,
            memberCount: row.member_count || 0,
            joined: row.joined === 1,
            timestamp: row.created_at
        }));

        return new Response(JSON.stringify({ circles }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': viewerUsername ? 'private, max-age=10, stale-while-revalidate=30' : 'public, max-age=30, stale-while-revalidate=120'
            }
        });

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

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
        const user = await getAuthUser(request, db, env);
        if (!user) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const url = new URL(request.url);
        const isJoinAction = url.searchParams.get("action") === 'join';

        if (isJoinAction) {
            // Join or Leave Circle Action
            const body = await request.json();
            const { circleId } = body;

            if (!circleId) {
                return new Response(JSON.stringify({ error: "Circle ID is required." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Check if circle exists
            const circle = await db.prepare("SELECT id FROM reading_circles WHERE id = ?")
                .bind(circleId)
                .first();

            if (!circle) {
                return new Response(JSON.stringify({ error: "Circle not found." }), {
                    status: 404,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const existingMember = await db.prepare("SELECT 1 FROM circle_members WHERE circle_id = ? AND username = ?")
                .bind(circleId, user.username)
                .first();

            let joined = false;

            if (existingMember) {
                // Leave
                await db.prepare("DELETE FROM circle_members WHERE circle_id = ? AND username = ?")
                    .bind(circleId, user.username)
                    .run();
                joined = false;
            } else {
                // Join
                await db.prepare("INSERT INTO circle_members (circle_id, username, joined_at) VALUES (?, ?, ?)")
                    .bind(circleId, user.username, Date.now())
                    .run();
                joined = true;
            }

            // Return updated member count
            const memberCountRow = await db.prepare("SELECT COUNT(*) as count FROM circle_members WHERE circle_id = ?")
                .bind(circleId)
                .first();

            return new Response(JSON.stringify({
                joined,
                memberCount: memberCountRow.count || 0
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Standard Circle Creation
        const body = await request.json();
        const { name, description } = body;

        if (!name || !description) {
            return new Response(JSON.stringify({ error: "Name and description are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newId = crypto.randomUUID();
        const timestamp = Date.now();

        // Insert circle and auto-join the creator
        await db.batch([
            db.prepare("INSERT INTO reading_circles (id, name, description, creator_username, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId, name.trim(), description.trim(), user.username, timestamp),
            db.prepare("INSERT INTO circle_members (circle_id, username, joined_at) VALUES (?, ?, ?)").bind(newId, user.username, timestamp)
        ]);

        return new Response(JSON.stringify({
            circle: {
                id: newId,
                name: name.trim(),
                description: description.trim(),
                creator: user.display_name,
                creatorUsername: user.username,
                memberCount: 1,
                joined: true,
                timestamp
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
