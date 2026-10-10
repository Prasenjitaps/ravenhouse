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

async function sendExpoPush(to, title, body) {
    if (!to || !to.startsWith('ExponentPushToken')) return;
    try {
        await fetch('https://exp.host/--/api/v2/push/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ to, title, body, sound: 'default', priority: 'normal' }),
        });
    } catch (e) {
        console.error('Expo push failed:', e);
    }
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
        const { username: targetUsername } = body;

        if (!targetUsername) {
            return new Response(JSON.stringify({ error: "Username to follow is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const targetLower = targetUsername.trim().toLowerCase();
        const selfLower = user.username.trim().toLowerCase();

        if (targetLower === selfLower) {
            return new Response(JSON.stringify({ error: "You cannot join your own wind." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if target user exists
        const targetUserExists = await db.prepare("SELECT 1 FROM users WHERE username = ?")
            .bind(targetLower)
            .first();

        if (!targetUserExists) {
            return new Response(JSON.stringify({ error: "User not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if follow relation exists
        const existingFollow = await db.prepare("SELECT 1 FROM follows WHERE follower_username = ? AND following_username = ?")
            .bind(selfLower, targetLower)
            .first();

        let followed = false;
        const timestamp = Date.now();

        if (existingFollow) {
            // Unfollow: delete follow record and delete notification
            await db.batch([
                db.prepare("DELETE FROM follows WHERE follower_username = ? AND following_username = ?").bind(selfLower, targetLower),
                db.prepare("DELETE FROM notifications WHERE sender_username = ? AND recipient_username = ? AND type = 'follow'").bind(selfLower, targetLower)
            ]);
            followed = false;
        } else {
            // Follow: insert follow record and insert notification
            const newNotifId = crypto.randomUUID();
            await db.batch([
                db.prepare("INSERT INTO follows (follower_username, following_username, created_at) VALUES (?, ?, ?)").bind(selfLower, targetLower, timestamp),
                db.prepare(`
                    INSERT INTO notifications (id, recipient_username, sender_username, type, post_id, is_read, created_at)
                    VALUES (?, ?, ?, 'follow', NULL, 0, ?)
                `).bind(newNotifId, targetLower, selfLower, timestamp)
            ]);
            followed = true;

            // Send Expo push notification to the target user
            try {
                const pushUserRow = await db.prepare("SELECT push_token, display_name FROM users WHERE username = ?")
                    .bind(targetLower)
                    .first();
                if (pushUserRow?.push_token) {
                    await sendExpoPush(
                        pushUserRow.push_token,
                        'A new soul has aligned with yours',
                        `${user.display_name} is now following you on Raven House.`
                    );
                }
            } catch (e) { /* Non-blocking */ }

            // Send Web Push notification
            try {
                await sendWebPushNotification(
                    db,
                    env,
                    targetLower,
                    'A new soul has aligned with yours',
                    `${user.display_name} is now following you on Raven House.`
                );
            } catch (e) { /* Non-blocking */ }
        }

        // Get updated followers/following count for target user
        const followersCountRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE following_username = ?")
            .bind(targetLower)
            .first();
        const followingCountRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE follower_username = ?")
            .bind(targetLower)
            .first();

        return new Response(JSON.stringify({
            followed,
            followersCount: followersCountRow ? followersCountRow.count : 0,
            followingCount: followingCountRow ? followingCountRow.count : 0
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
