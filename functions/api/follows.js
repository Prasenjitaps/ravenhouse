async function getAuthUser(request, db) {
    const username = request.headers.get('X-Auth-Username');
    const passwordHash = request.headers.get('X-Auth-Password-Hash');
    if (!username || !passwordHash) return null;
    
    const user = await db.prepare("SELECT username, display_name FROM users WHERE username = ? AND password_hash = ?")
        .bind(username.trim().toLowerCase(), passwordHash)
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
        const user = await getAuthUser(request, db);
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
