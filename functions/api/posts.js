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
        const viewerUsername = user ? user.username : null;

        const url = new URL(request.url);
        const authorFilter = url.searchParams.get("author");

        let query = `
            SELECT p.*, 
                   (CASE WHEN l.username IS NOT NULL THEN 1 ELSE 0 END) AS liked,
                   (SELECT COUNT(*) FROM posts WHERE author_username = p.author_username) AS author_post_count
            FROM posts p
            LEFT JOIN likes l ON p.id = l.post_id AND l.username = ?
        `;
        let params = [viewerUsername];

        if (authorFilter) {
            query += ` WHERE p.author_username = ?`;
            params.push(authorFilter.trim().toLowerCase());
        }

        query += ` ORDER BY p.created_at DESC`;

        const { results } = await db.prepare(query).bind(...params).all();

        // Map boolean fields appropriately
        const posts = results.map(row => ({
            id: row.id,
            title: row.title,
            body: row.body,
            author: row.author_display_name,
            authorUsername: row.author_username,
            authorPostCount: row.author_post_count || 0,
            category: row.category,
            font: row.font,
            theme: row.theme,
            img: row.image_path,
            likes: row.likes_count,
            liked: row.liked === 1,
            timestamp: row.created_at
        }));

        return new Response(JSON.stringify({ posts }), {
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
        const { title, body: postBody, category, font, theme } = body;

        if (!title || !postBody || !category || !font || !theme) {
            return new Response(JSON.stringify({ error: "All fields are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newId = crypto.randomUUID();
        const timestamp = Date.now();

        await db.prepare(`
            INSERT INTO posts (id, title, body, author_username, author_display_name, category, font, theme, image_path, likes_count, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?)
        `).bind(
            newId,
            title.trim(),
            postBody.trim(),
            user.username,
            user.display_name,
            category,
            font,
            theme,
            timestamp
        ).run();

        return new Response(JSON.stringify({
            post: {
                id: newId,
                title: title.trim(),
                body: postBody.trim(),
                author: user.display_name,
                authorUsername: user.username,
                category,
                font,
                theme,
                likes: 0,
                liked: false,
                timestamp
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

        const url = new URL(request.url);
        const postId = url.searchParams.get("id");

        if (!postId) {
            return new Response(JSON.stringify({ error: "Post ID is required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Verify authorship
        const post = await db.prepare("SELECT author_username FROM posts WHERE id = ?")
            .bind(postId)
            .first();

        if (!post) {
            return new Response(JSON.stringify({ error: "Post not found." }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (post.author_username !== user.username) {
            return new Response(JSON.stringify({ error: "You can only delete your own posts." }), {
                status: 403,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        await db.prepare("DELETE FROM posts WHERE id = ?").bind(postId).run();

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
