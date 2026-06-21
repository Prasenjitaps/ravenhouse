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
        const currentUser = await getAuthUser(request, db);
        const viewerUsername = currentUser ? currentUser.username.trim().toLowerCase() : null;

        const url = new URL(request.url);
        const searchQuery = url.searchParams.get("q");
        const targetUsername = url.searchParams.get("username");

        if (targetUsername) {
            const targetLower = targetUsername.trim().toLowerCase();
            // Fetch target user details
            const userDetails = await db.prepare("SELECT username, display_name, avatar_id, created_at FROM users WHERE username = ?")
                .bind(targetLower)
                .first();

            if (!userDetails) {
                return new Response(JSON.stringify({ error: "User not found." }), {
                    status: 404,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Get post count and total likes received on those posts
            const postStats = await db.prepare(`
                SELECT COUNT(*) as posts_count, SUM(likes_count) as total_likes
                FROM posts
                WHERE author_username = ?
            `).bind(targetLower).first();

            // Get follower and following counts
            const followersRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE following_username = ?")
                .bind(targetLower).first();
            const followingRow = await db.prepare("SELECT COUNT(*) as count FROM follows WHERE follower_username = ?")
                .bind(targetLower).first();

            // Check if current viewer is following target
            let isFollowing = false;
            if (viewerUsername) {
                const followCheck = await db.prepare("SELECT 1 FROM follows WHERE follower_username = ? AND following_username = ?")
                    .bind(viewerUsername, targetLower).first();
                isFollowing = !!followCheck;
            }

            const postsCount = postStats ? postStats.posts_count : 0;
            const totalLikes = (postStats && postStats.total_likes) ? postStats.total_likes : 0;

            return new Response(JSON.stringify({
                user: {
                    username: userDetails.username,
                    displayName: userDetails.display_name,
                    avatarId: userDetails.avatar_id,
                    createdAt: userDetails.created_at,
                    postsCount,
                    totalLikes,
                    followersCount: followersRow ? followersRow.count : 0,
                    followingCount: followingRow ? followingRow.count : 0,
                    isFollowing
                }
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        } else if (searchQuery !== null) {
            // Search query (could be empty string to list all users, or query search)
            const cleanQuery = searchQuery.trim().toLowerCase();
            let queryStr = `
                SELECT u.username, u.display_name, u.avatar_id,
                       COUNT(p.id) as posts_count,
                       COALESCE(SUM(p.likes_count), 0) as total_likes
                FROM users u
                LEFT JOIN posts p ON u.username = p.author_username
            `;
            let params = [];

            if (cleanQuery) {
                queryStr += ` WHERE u.username LIKE ? OR u.display_name LIKE ?`;
                params.push(`%${cleanQuery}%`, `%${cleanQuery}%`);
            }

            queryStr += ` GROUP BY u.username ORDER BY u.display_name ASC LIMIT 50`;

            const { results } = await db.prepare(queryStr).bind(...params).all();

            const users = results.map(row => ({
                username: row.username,
                displayName: row.display_name,
                avatarId: row.avatar_id,
                postsCount: row.posts_count,
                totalLikes: row.total_likes
            }));

            return new Response(JSON.stringify({ users }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        } else {
            return new Response(JSON.stringify({ error: "Missing query parameters 'username' or 'q'." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
