import { sendWebPushNotification } from './web-push-helper.js';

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
        const user = await getAuthUser(request, db, env);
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
                    (SELECT COUNT(*) FROM direct_messages WHERE LOWER(sender_username) = LOWER(u.username) AND LOWER(recipient_username) = ? AND is_read = 0) AS unread_count
                FROM (
                    SELECT 
                        CASE WHEN LOWER(sender_username) = ? THEN LOWER(recipient_username) ELSE LOWER(sender_username) END AS chat_partner,
                        MAX(created_at) AS max_time
                    FROM direct_messages
                    WHERE LOWER(sender_username) = ? OR LOWER(recipient_username) = ?
                    GROUP BY chat_partner
                ) active_chats
                JOIN users u ON LOWER(u.username) = active_chats.chat_partner
                JOIN direct_messages m ON m.created_at = active_chats.max_time
                   AND ((LOWER(m.sender_username) = ? AND LOWER(m.recipient_username) = active_chats.chat_partner)
                     OR (LOWER(m.sender_username) = active_chats.chat_partner AND LOWER(m.recipient_username) = ?))
                GROUP BY u.username
                ORDER BY m.created_at DESC
            `;
            
            const { results } = await db.prepare(query)
                .bind(selfLower, selfLower, selfLower, selfLower, selfLower, selfLower)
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
            await db.prepare("UPDATE direct_messages SET is_read = 1 WHERE LOWER(sender_username) = ? AND LOWER(recipient_username) = ? AND is_read = 0")
                .bind(targetLower, selfLower)
                .run();

            const query = `
                SELECT m.*, u.avatar_id AS sender_avatar_id
                FROM direct_messages m
                LEFT JOIN users u ON LOWER(m.sender_username) = LOWER(u.username)
                WHERE (LOWER(m.sender_username) = ? AND LOWER(m.recipient_username) = ?)
                   OR (LOWER(m.sender_username) = ? AND LOWER(m.recipient_username) = ?)
                ORDER BY m.created_at ASC
            `;

            const { results } = await db.prepare(query)
                .bind(selfLower, targetLower, targetLower, selfLower)
                .all();

            const messages = results.map(row => ({
                id: row.id,
                senderUsername: row.sender_username,
                recipientUsername: row.recipient_username,
                senderAvatarId: row.sender_avatar_id,
                body: row.body,
                sentAt: row.created_at,
                isRead: row.is_read === 1
            }));

            // Fetch partner details
            const partner = await db.prepare("SELECT username, display_name, avatar_id FROM users WHERE LOWER(username) = ?")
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
        const user = await getAuthUser(request, db, env);
        if (!user) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const body = await request.json();
        const { recipientUsername, messageText } = body;

        if (!recipientUsername || !messageText || typeof recipientUsername !== 'string' || typeof messageText !== 'string') {
            return new Response(JSON.stringify({ error: "Recipient and message text are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const cleanMessage = messageText.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
        if (cleanMessage.length === 0 || cleanMessage.length > 4000) {
            return new Response(JSON.stringify({ error: "Message text must be between 1 and 4,000 characters." }), {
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
            .bind(newId, selfLower, targetLower, cleanMessage, timestamp)
            .run();

        // Send Web Push notification to recipient
        try {
            const senderName = user.display_name || selfLower;
            let previewText = cleanMessage;
            try {
                if (previewText.startsWith('{') && previewText.endsWith('}')) {
                    const parsed = JSON.parse(previewText);
                    if (parsed.isHeart || parsed.text === 'heart') {
                        previewText = 'sent a gentle heart.';
                    } else if (parsed.text) {
                        previewText = `whispered: "${parsed.text.substring(0, 40)}${parsed.text.length > 40 ? '...' : ''}"`;
                    }
                } else {
                    previewText = `whispered: "${previewText.substring(0, 40)}${previewText.length > 40 ? '...' : ''}"`;
                }
            } catch (_) {
                previewText = `whispered a quiet note.`;
            }
            
            await sendWebPushNotification(
                db,
                env,
                targetLower,
                'New whisper received',
                `${senderName} ${previewText}`,
                { type: 'message', sender: selfLower }
            );
        } catch (e) { /* Non-blocking */ }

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

export async function onRequestPatch(context) {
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
        const { messageId, newBody, reaction } = body;

        if (!messageId) {
            return new Response(JSON.stringify({ error: "Message ID is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Verify user is either sender or receiver of the message
        const message = await db.prepare("SELECT * FROM direct_messages WHERE id = ? AND (LOWER(sender_username) = ? OR LOWER(recipient_username) = ?)")
            .bind(messageId, usernameLower, usernameLower)
            .first();

        if (!message) {
            return new Response(JSON.stringify({ error: "Message not found or access denied." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Only the sender can rewrite message text (newBody without reaction change)
        if (newBody !== undefined && reaction === undefined && message.sender_username.toLowerCase() !== usernameLower) {
            return new Response(JSON.stringify({ error: "You can only edit your own whispers." }), {
                status: 403,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        let updatedBodyStr = newBody;
        if (reaction !== undefined) {
            let parsed = { text: message.body, replyTo: null, reaction: null };
            try {
                parsed = JSON.parse(message.body);
            } catch (_) {}
            parsed.reaction = reaction || null;
            updatedBodyStr = JSON.stringify(parsed);
        }

        if (updatedBodyStr === undefined) {
            return new Response(JSON.stringify({ error: "No changes specified." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        await db.prepare("UPDATE direct_messages SET body = ? WHERE id = ?")
            .bind(updatedBodyStr.trim(), messageId)
            .run();

        return new Response(JSON.stringify({ success: true, body: updatedBodyStr }), {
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

// DELETE /api/messages - Unsend own message or clear conversation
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

        const url = new URL(request.url);
        const messageId = url.searchParams.get("messageId");
        const targetUsername = url.searchParams.get("target");

        if (messageId) {
            // Unsend own message (only sender can unsend)
            const result = await db.prepare("DELETE FROM direct_messages WHERE id = ? AND sender_username = ?")
                .bind(messageId, usernameLower)
                .run();

            if (!result || result.meta?.changes === 0) {
                return new Response(JSON.stringify({ error: "Message not found or you cannot unsend this message." }), {
                    status: 403,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            return new Response(JSON.stringify({ success: true, unsentId: messageId }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (targetUsername) {
            // Clear entire conversation between the two users
            const targetLower = targetUsername.trim().toLowerCase();
            await db.prepare(`
                DELETE FROM direct_messages 
                WHERE (sender_username = ? AND recipient_username = ?)
                   OR (sender_username = ? AND recipient_username = ?)
            `).bind(usernameLower, targetLower, targetLower, usernameLower).run();

            return new Response(JSON.stringify({ success: true, clearedWith: targetLower }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({ error: "Specify messageId to unsend or target to clear conversation." }), {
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
