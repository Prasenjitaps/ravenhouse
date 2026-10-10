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
    
    return await db.prepare("SELECT username, display_name FROM users WHERE username = ?")
        .bind(username)
        .first();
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
        const { postId } = body;

        if (!postId) {
            return new Response(JSON.stringify({ error: "Post ID is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if the post exists and fetch author, title, and current likes count in one query
        const post = await db.prepare("SELECT author_username, title, likes_count FROM posts WHERE id = ?")
            .bind(postId)
            .first();

        if (!post) {
            return new Response(JSON.stringify({ error: "Post not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const selfUsername = user.username.trim().toLowerCase();
        const postAuthor = (post.author_username || '').trim().toLowerCase();

        // Check if user already liked the post
        const existingLike = await db.prepare("SELECT 1 FROM likes WHERE username = ? AND post_id = ?")
            .bind(selfUsername, postId)
            .first();

        let liked = false;
        let finalLikes = post.likes_count || 0;

        if (existingLike) {
            // Unlike post: remove like row, decrement likes_count, delete notification
            finalLikes = Math.max(0, finalLikes - 1);
            await db.batch([
                db.prepare("DELETE FROM likes WHERE username = ? AND post_id = ?").bind(selfUsername, postId),
                db.prepare("UPDATE posts SET likes_count = MAX(0, likes_count - 1) WHERE id = ?").bind(postId),
                db.prepare("DELETE FROM notifications WHERE sender_username = ? AND post_id = ? AND type = 'like'").bind(selfUsername, postId)
            ]);
            liked = false;
        } else {
            // Like post: add like row, increment likes_count
            finalLikes = finalLikes + 1;
            const batchOps = [
                db.prepare("INSERT INTO likes (username, post_id) VALUES (?, ?)").bind(selfUsername, postId),
                db.prepare("UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?").bind(postId)
            ];

            // If the post author is not the liker, add notification
            if (postAuthor && postAuthor !== selfUsername) {
                const newNotifId = crypto.randomUUID();
                const timestamp = Date.now();
                batchOps.push(
                    db.prepare(`
                        INSERT INTO notifications (id, recipient_username, sender_username, type, post_id, is_read, created_at)
                        VALUES (?, ?, ?, 'like', ?, 0, ?)
                    `).bind(newNotifId, post.author_username, selfUsername, postId, timestamp)
                );
            }
            await db.batch(batchOps);
            liked = true;

            // Send push notifications to post author (non-blocking)
            if (postAuthor && postAuthor !== selfUsername) {
                try {
                    const pushUserRow = await db.prepare("SELECT push_token FROM users WHERE username = ?")
                        .bind(post.author_username)
                        .first();
                    if (pushUserRow?.push_token) {
                        await sendExpoPush(
                            pushUserRow.push_token,
                            'Someone resonated with your writing',
                            `${user.display_name} liked your piece on Raven House.`
                        );
                    }
                } catch (e) { /* Non-blocking */ }

                try {
                    await sendWebPushNotification(
                        db,
                        env,
                        post.author_username,
                        'Someone resonated with your writing',
                        `${user.display_name} liked your piece "${post.title || 'Untitled'}" on Raven House.`
                    );
                } catch (e) { /* Non-blocking */ }
            }
        }

        return new Response(JSON.stringify({
            liked,
            likes: finalLikes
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
