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
    const url = new URL(request.url);
    const postId = url.searchParams.get("postId");

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
    if (!postId) {
        return new Response(JSON.stringify({ error: "Post ID is required." }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const { results } = await db.prepare(`
            SELECT c.*, u.avatar_id
            FROM comments c
            JOIN users u ON c.author_username = u.username
            WHERE c.post_id = ?
            ORDER BY c.created_at ASC
        `).bind(postId).all();

        const comments = results.map(row => ({
            id: row.id,
            postId: row.post_id,
            authorUsername: row.author_username,
            authorDisplayName: row.author_display_name,
            avatarId: row.avatar_id,
            body: row.body,
            createdAt: row.created_at
        }));

        return new Response(JSON.stringify({ comments }), {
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
        const { postId, commentText } = body;

        if (!postId || !commentText || !commentText.trim()) {
            return new Response(JSON.stringify({ error: "Post ID and comment text are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newId = crypto.randomUUID();
        const timestamp = Date.now();

        // 1. Insert comment
        await db.prepare(`
            INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        `).bind(
            newId,
            postId,
            user.username,
            user.display_name,
            commentText.trim(),
            timestamp
        ).run();

        // 2. Trigger notification to post author (if not commenting on own post)
        const post = await db.prepare("SELECT author_username FROM posts WHERE id = ?").bind(postId).first();
        if (post && post.author_username !== user.username) {
            const notifId = crypto.randomUUID();
            await db.prepare(`
                INSERT INTO notifications (id, recipient_username, sender_username, type, post_id, is_read, created_at)
                VALUES (?, ?, ?, ?, ?, 0, ?)
            `).bind(
                notifId,
                post.author_username,
                user.username,
                'comment',
                postId,
                timestamp
            ).run();
        }

        return new Response(JSON.stringify({
            comment: {
                id: newId,
                postId,
                authorUsername: user.username,
                authorDisplayName: user.display_name,
                body: commentText.trim(),
                createdAt: timestamp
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
