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
        return signature === expectedSignature;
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
        const user = await getAuthUser(request, db, env);
        const viewerUsername = user ? user.username : null;

        const url = new URL(request.url);
        const authorFilter = url.searchParams.get("author");
        const bookmarkedFilter = url.searchParams.get("bookmarked");
        const circleFilter = url.searchParams.get("circle");
        const idFilter = url.searchParams.get("id");

        let query = `
            SELECT p.*, 
                   u.avatar_id AS author_avatar_id,
                   (CASE WHEN l.username IS NOT NULL THEN 1 ELSE 0 END) AS liked,
                   (CASE WHEN b.username IS NOT NULL THEN 1 ELSE 0 END) AS bookmarked,
                   COALESCE(pc.post_count, 0) AS author_post_count
            FROM posts p
            LEFT JOIN users u ON p.author_username = u.username
            LEFT JOIN likes l ON p.id = l.post_id AND l.username = ?
            LEFT JOIN bookmarks b ON p.id = b.post_id AND b.username = ?
            LEFT JOIN (SELECT author_username, COUNT(*) as post_count FROM posts GROUP BY author_username) pc ON p.author_username = pc.author_username
        `;
        let params = [viewerUsername, viewerUsername];

        let conditions = [];
        // Privacy filter: only show public posts, or posts owned by the viewer
        conditions.push(`(p.is_private = 0 OR p.author_username = ?)`);
        params.push(viewerUsername);

        if (bookmarkedFilter === 'true') {
            conditions.push(`b.username = ?`);
            params.push(viewerUsername);
        }

        if (authorFilter) {
            conditions.push(`p.author_username = ?`);
            params.push(authorFilter.trim().toLowerCase());
        }

        if (idFilter) {
            conditions.push(`p.id = ?`);
            params.push(idFilter.trim());
        } else {
            if (circleFilter) {
                conditions.push(`p.circle_id = ?`);
                params.push(circleFilter.trim());
            } else {
                // Only return global posts when not reading a circle
                conditions.push(`p.circle_id IS NULL`);
            }
        }

        if (conditions.length > 0) {
            query += ` WHERE ` + conditions.join(' AND ');
        }

        query += ` ORDER BY p.created_at DESC`;

        const { results } = await db.prepare(query).bind(...params).all();

        // Map boolean fields appropriately
        const posts = results.map(row => ({
            id: row.id,
            title: row.title,
            body: row.body,
            author: row.author_display_name,
            authorUsername: row.author_username,
            authorAvatarId: row.author_avatar_id,
            authorPostCount: row.author_post_count || 0,
            category: row.category,
            font: row.font,
            theme: row.theme,
            img: row.image_path,
            likes: row.likes_count,
            liked: row.liked === 1,
            bookmarked: row.bookmarked === 1,
            isPrivate: row.is_private === 1,
            mood: row.mood,
            backdrop: row.backdrop,
            timestamp: row.created_at
        }));

        const headers = { 'Content-Type': 'application/json' };
        if (!viewerUsername && !bookmarkedFilter && !idFilter) {
            headers['Cache-Control'] = 'public, max-age=15, stale-while-revalidate=45';
        } else {
            headers['Cache-Control'] = 'no-cache';
        }

        return new Response(JSON.stringify({ posts }), {
            status: 200,
            headers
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

        const body = await request.json();
        const { title, body: postBody, category, font, theme, isPrivate, mood, backdrop, circleId } = body;

        if (!title || !postBody || !category || !font || !theme) {
            return new Response(JSON.stringify({ error: "All fields are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newId = crypto.randomUUID();
        const timestamp = Date.now();

        await db.prepare(`
            INSERT INTO posts (id, title, body, author_username, author_display_name, category, font, theme, image_path, likes_count, is_private, mood, backdrop, circle_id, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, ?, ?, ?, ?)
        `).bind(
            newId,
            title.trim(),
            postBody.trim(),
            user.username,
            user.display_name,
            category,
            font,
            theme,
            isPrivate ? 1 : 0,
            mood || null,
            backdrop || null,
            circleId || null,
            timestamp
        ).run();

        return new Response(JSON.stringify({
            post: {
                id: newId,
                title: title.trim(),
                body: postBody.trim(),
                author: user.display_name,
                authorUsername: user.username,
                category,
                font,
                theme,
                likes: 0,
                liked: false,
                bookmarked: false,
                isPrivate: !!isPrivate,
                mood: mood || null,
                backdrop: backdrop || null,
                circleId: circleId || null,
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

export async function onRequestDelete(context) {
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
        const postId = url.searchParams.get("id");

        if (!postId) {
            return new Response(JSON.stringify({ error: "Post ID is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Verify authorship
        const post = await db.prepare("SELECT author_username FROM posts WHERE id = ?")
            .bind(postId)
            .first();

        if (!post) {
            return new Response(JSON.stringify({ error: "Post not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (post.author_username !== user.username) {
            return new Response(JSON.stringify({ error: "You can only delete your own posts." }), {
                status: 403,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        await db.prepare("DELETE FROM posts WHERE id = ?").bind(postId).run();

        return new Response(JSON.stringify({ success: true }), {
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
