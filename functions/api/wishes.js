// API Endpoint: /api/wishes
// Global Cloudflare D1 SQL storage for Fateha Fazal's Birthday Wishes

async function ensureWishesTable(db) {
    try {
        await db.prepare(`
            CREATE TABLE IF NOT EXISTS birthday_wishes (
                id TEXT PRIMARY KEY,
                author_name TEXT NOT NULL,
                author_username TEXT,
                message TEXT NOT NULL,
                created_at INTEGER NOT NULL
            )
        `).run();
    } catch (e) {
        console.error("Error creating birthday_wishes table:", e);
    }
}

export async function onRequestGet(context) {
    const { env } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing.", wishes: [] }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        await ensureWishesTable(db);

        const { results } = await db.prepare(`
            SELECT id, author_name, author_username, message, created_at
            FROM birthday_wishes
            ORDER BY created_at DESC
            LIMIT 100
        `).all();

        const wishes = (results || []).map(row => ({
            id: row.id,
            name: row.author_name,
            authorUsername: row.author_username || null,
            text: row.message,
            timestamp: row.created_at
        }));

        return new Response(JSON.stringify({ wishes }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'public, max-age=10'
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message, wishes: [] }), {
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
        await ensureWishesTable(db);

        const body = await request.json();
        let name = (body.name || '').trim();
        let text = (body.text || body.message || '').trim();

        if (!name) name = "A Kind Soul";
        if (!text) {
            return new Response(JSON.stringify({ error: "Wish message cannot be empty." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Limit maximum character lengths
        name = name.slice(0, 60);
        text = text.slice(0, 500);

        // Optional logged-in user identification
        const authorUsername = (request.headers.get('X-Auth-Username') || body.authorUsername || '').trim().toLowerCase() || null;

        const id = crypto.randomUUID();
        const now = Date.now();

        await db.prepare(`
            INSERT INTO birthday_wishes (id, author_name, author_username, message, created_at)
            VALUES (?, ?, ?, ?, ?)
        `).bind(id, name, authorUsername, text, now).run();

        const newWish = {
            id,
            name,
            authorUsername,
            text,
            timestamp: now
        };

        return new Response(JSON.stringify({ success: true, wish: newWish }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
