async function getAuthUser(request, db) {
    const username = request.headers.get('X-Auth-Username');
    const passwordHash = request.headers.get('X-Auth-Password-Hash');
    if (!username || !passwordHash) return null;
    
    const user = await db.prepare("SELECT username, display_name FROM users WHERE username = ? AND password_hash = ?")
        .bind(username.trim().toLowerCase(), passwordHash)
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
        const user = await getAuthUser(request, db);
        if (!user) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const usernameLower = user.username.trim().toLowerCase();

        // Get notifications for recipient, joined with sender's details and post title
        const query = `
            SELECT n.id, n.type, n.post_id, n.is_read, n.created_at, n.sender_username,
                   u.display_name as sender_display_name, u.avatar_id as sender_avatar_id,
                   p.title as post_title
            FROM notifications n
            JOIN users u ON n.sender_username = u.username
            LEFT JOIN posts p ON n.post_id = p.id
            WHERE n.recipient_username = ?
            ORDER BY n.created_at DESC
            LIMIT 50
        `;

        const { results } = await db.prepare(query).bind(usernameLower).all();

        const notifications = results.map(row => ({
            id: row.id,
            type: row.type,
            postId: row.post_id,
            isRead: row.is_read === 1,
            createdAt: row.created_at,
            senderUsername: row.sender_username,
            senderDisplayName: row.sender_display_name,
            senderAvatarId: row.sender_avatar_id,
            postTitle: row.post_title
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
        const user = await getAuthUser(request, db);
        if (!user) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const body = await request.json();
        const { action, id } = body;
        const usernameLower = user.username.trim().toLowerCase();

        if (action === 'mark_read') {
            if (!id) {
                return new Response(JSON.stringify({ error: "Notification ID is required." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }
            await db.prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND recipient_username = ?")
                .bind(id, usernameLower)
                .run();
        } else if (action === 'mark_all_read') {
            await db.prepare("UPDATE notifications SET is_read = 1 WHERE recipient_username = ?")
                .bind(usernameLower)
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
        const user = await getAuthUser(request, db);
        if (!user) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const usernameLower = user.username.trim().toLowerCase();
        await db.prepare("DELETE FROM notifications WHERE recipient_username = ?")
            .bind(usernameLower)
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
