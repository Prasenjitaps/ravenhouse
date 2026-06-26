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
        const { postId } = body;

        if (!postId) {
            return new Response(JSON.stringify({ error: "Post ID is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if the post exists
        const postExists = await db.prepare("SELECT 1 FROM posts WHERE id = ?").bind(postId).first();
        if (!postExists) {
            return new Response(JSON.stringify({ error: "Post not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if already bookmarked
        const existing = await db.prepare("SELECT 1 FROM bookmarks WHERE username = ? AND post_id = ?")
            .bind(user.username, postId)
            .first();

        let bookmarked = false;
        if (existing) {
            // Remove bookmark
            await db.prepare("DELETE FROM bookmarks WHERE username = ? AND post_id = ?")
                .bind(user.username, postId)
                .run();
        } else {
            // Add bookmark
            await db.prepare("INSERT INTO bookmarks (username, post_id) VALUES (?, ?)")
                .bind(user.username, postId)
                .run();
            bookmarked = true;
        }

        return new Response(JSON.stringify({ bookmarked }), {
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
