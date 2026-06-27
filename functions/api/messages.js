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

        const url = new URL(request.url);
        const listOnly = url.searchParams.get("list") === 'true';
        const targetUsername = url.searchParams.get("username");

        const selfLower = user.username.trim().toLowerCase();

        if (listOnly) {
            // Get inbox list of active conversations with last message and unread count
            const query = `
                SELECT 
                    u.username,
                    u.display_name,
                    u.avatar_id,
                    m.body AS last_message,
                    m.created_at AS last_message_timestamp,
                    (SELECT COUNT(*) FROM direct_messages WHERE sender_username = u.username AND recipient_username = ? AND is_read = 0) AS unread_count
                FROM users u
                JOIN (
                    SELECT 
                        CASE WHEN sender_username = ? THEN recipient_username ELSE sender_username END AS chat_partner,
                        MAX(created_at) AS max_time
                    FROM direct_messages
                    WHERE sender_username = ? OR recipient_username = ?
                    GROUP BY chat_partner
                ) active_chats ON u.username = active_chats.chat_partner
                JOIN direct_messages m ON m.created_at = active_chats.max_time
                ORDER BY m.created_at DESC
            `;
            
            const { results } = await db.prepare(query)
                .bind(selfLower, selfLower, selfLower, selfLower)
                .all();

            const inbox = results.map(row => ({
                username: row.username,
                displayName: row.display_name,
                avatarId: row.avatar_id,
                body: row.last_message,
                sentAt: row.last_message_timestamp,
                unreadCount: row.unread_count || 0
            }));

            return new Response(JSON.stringify({ inbox }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (targetUsername) {
            // Get conversation history with target user
            const targetLower = targetUsername.trim().toLowerCase();

            // Mark messages from target to self as read
            await db.prepare("UPDATE direct_messages SET is_read = 1 WHERE sender_username = ? AND recipient_username = ? AND is_read = 0")
                .bind(targetLower, selfLower)
                .run();

            const query = `
                SELECT * FROM direct_messages
                WHERE (sender_username = ? AND recipient_username = ?)
                   OR (sender_username = ? AND recipient_username = ?)
                ORDER BY created_at ASC
            `;

            const { results } = await db.prepare(query)
                .bind(selfLower, targetLower, targetLower, selfLower)
                .all();

            const messages = results.map(row => ({
                id: row.id,
                senderUsername: row.sender_username,
                recipientUsername: row.recipient_username,
                body: row.body,
                sentAt: row.created_at,
                isRead: row.is_read === 1
            }));

            // Fetch partner details
            const partner = await db.prepare("SELECT username, display_name, avatar_id FROM users WHERE username = ?")
                .bind(targetLower)
                .first();

            const partnerData = partner ? {
                username: partner.username,
                displayName: partner.display_name,
                avatarId: partner.avatar_id
            } : null;

            return new Response(JSON.stringify({ partner: partnerData, messages }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({ error: "Missing parameters." }), {
            status: 400,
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
        const { recipientUsername, messageText } = body;

        if (!recipientUsername || !messageText || !messageText.trim()) {
            return new Response(JSON.stringify({ error: "Recipient and message text are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const selfLower = user.username.trim().toLowerCase();
        const targetLower = recipientUsername.trim().toLowerCase();

        if (selfLower === targetLower) {
            return new Response(JSON.stringify({ error: "You cannot message yourself." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Verify recipient exists
        const recipientExists = await db.prepare("SELECT username FROM users WHERE username = ?")
            .bind(targetLower)
            .first();

        if (!recipientExists) {
            return new Response(JSON.stringify({ error: "Recipient user not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newId = crypto.randomUUID();
        const timestamp = Date.now();

        await db.prepare("INSERT INTO direct_messages (id, sender_username, recipient_username, body, created_at, is_read) VALUES (?, ?, ?, ?, ?, 0)")
            .bind(newId, selfLower, targetLower, messageText.trim(), timestamp)
            .run();

        return new Response(JSON.stringify({
            message: {
                id: newId,
                senderUsername: selfLower,
                recipientUsername: targetLower,
                body: messageText.trim(),
                sentAt: timestamp,
                isRead: false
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
