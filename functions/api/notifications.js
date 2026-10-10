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

async function getAuthUsername(request, env) {
    const username = request.headers.get('X-Auth-Username');
    const token = request.headers.get('X-Auth-Password-Hash');
    if (!username || !token) return null;
    
    const secret = (env && env.SESSION_SECRET) || "the_quiet_raven_secret_key_2026";
    const isValid = await verifySessionToken(username, token, secret);
    return isValid ? username.trim().toLowerCase() : null;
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
        const usernameLower = await getAuthUsername(request, env);
        if (!usernameLower) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Get notifications for recipient, joined with sender's details, post title, or birthday wish message
        const query = `
            SELECT n.id, n.type, n.post_id, n.is_read, n.created_at, n.sender_username,
                   COALESCE(w.author_name, u.display_name, n.sender_username) as sender_display_name,
                   COALESCE(u.avatar_id, 'avatar-raven') as sender_avatar_id,
                   p.title as post_title,
                   w.message as wish_text
            FROM notifications n
            LEFT JOIN users u ON LOWER(n.sender_username) = LOWER(u.username)
            LEFT JOIN posts p ON n.post_id = p.id
            LEFT JOIN birthday_wishes w ON (n.type = 'wish' AND n.post_id = w.id)
            WHERE LOWER(n.recipient_username) = ?
               OR (LOWER(n.recipient_username) IN ('fateha_fate', '@fateha_fate') AND ? IN ('fateha_fate', '@fateha_fate', 'fatehacore', '@fatehacore'))
            ORDER BY n.created_at DESC
            LIMIT 50
        `;

        const { results } = await db.prepare(query).bind(usernameLower, usernameLower).all();

        const notifications = (results || []).map(row => ({
            id: row.id,
            type: row.type,
            postId: row.post_id,
            isRead: row.is_read === 1,
            createdAt: row.created_at,
            senderUsername: row.sender_username,
            senderDisplayName: row.sender_display_name,
            senderAvatarId: row.sender_avatar_id,
            postTitle: row.post_title,
            wishText: row.wish_text
        }));

        return new Response(JSON.stringify({ notifications }), {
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
        const usernameLower = await getAuthUsername(request, env);
        if (!usernameLower) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const body = await request.json();
        const { action, id } = body;

        if (action === 'mark_read') {
            if (!id) {
                return new Response(JSON.stringify({ error: "Notification ID is required." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }
            await db.prepare(`
                UPDATE notifications 
                SET is_read = 1 
                WHERE id = ? 
                  AND (LOWER(recipient_username) = ? OR (LOWER(recipient_username) IN ('fateha_fate', '@fateha_fate') AND ? IN ('fateha_fate', '@fateha_fate', 'fatehacore', '@fatehacore')))
            `)
                .bind(id, usernameLower, usernameLower)
                .run();
        } else if (action === 'mark_all_read') {
            await db.prepare(`
                UPDATE notifications 
                SET is_read = 1 
                WHERE LOWER(recipient_username) = ? 
                   OR (LOWER(recipient_username) IN ('fateha_fate', '@fateha_fate') AND ? IN ('fateha_fate', '@fateha_fate', 'fatehacore', '@fatehacore'))
            `)
                .bind(usernameLower, usernameLower)
                .run();
        } else {
            return new Response(JSON.stringify({ error: "Invalid action." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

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
        const usernameLower = await getAuthUsername(request, env);
        if (!usernameLower) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        await db.prepare(`
            DELETE FROM notifications 
            WHERE LOWER(recipient_username) = ?
               OR (LOWER(recipient_username) IN ('fateha_fate', '@fateha_fate') AND ? IN ('fateha_fate', '@fateha_fate', 'fatehacore', '@fatehacore'))
        `)
            .bind(usernameLower, usernameLower)
            .run();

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
