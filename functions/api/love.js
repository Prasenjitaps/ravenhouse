// API Endpoint: /api/love
// Global Cloudflare D1 SQL storage for Fateha Fazal's Send Love counter

async function ensureCountersTable(db) {
    try {
        await db.prepare(`
            CREATE TABLE IF NOT EXISTS site_counters (
                key TEXT PRIMARY KEY,
                count INTEGER NOT NULL DEFAULT 0
            )
        `).run();

        // Seed initial count of 136 if not already present
        await db.prepare(`
            INSERT OR IGNORE INTO site_counters (key, count)
            VALUES ('fateha_love', 136)
        `).run();
    } catch (e) {
        console.error("Error ensuring site_counters table:", e);
    }
}

export async function onRequestGet(context) {
    const { env } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ count: 136 }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        let row;
        try {
            row = await db.prepare(`
                SELECT count FROM site_counters WHERE key = 'fateha_love'
            `).first();
        } catch (dbErr) {
            await ensureCountersTable(db);
            row = await db.prepare(`
                SELECT count FROM site_counters WHERE key = 'fateha_love'
            `).first();
        }

        const count = row && typeof row.count === 'number' ? row.count : 136;

        return new Response(JSON.stringify({ count }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'public, max-age=10, stale-while-revalidate=30'
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ count: 136, error: err.message }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing.", count: 136 }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        let amount = 1;
        try {
            const body = await request.json();
            if (body && typeof body.amount === 'number') {
                amount = Math.min(Math.max(Math.floor(body.amount), 1), 20);
            }
        } catch (_) {}

        // Atomically increment the global counter; self-heal table only if missing
        let row = null;
        try {
            row = await db.prepare(`
                UPDATE site_counters
                SET count = count + ?
                WHERE key = 'fateha_love'
                RETURNING count
            `).bind(amount).first();
        } catch (dbErr) {
            await ensureCountersTable(db);
            row = await db.prepare(`
                UPDATE site_counters
                SET count = count + ?
                WHERE key = 'fateha_love'
                RETURNING count
            `).bind(amount).first();
        }

        // Fallback fetch if RETURNING was unsupported or yielded empty
        let count = row && typeof row.count === 'number' ? row.count : null;
        if (count === null) {
            const fallbackRow = await db.prepare(`
                SELECT count FROM site_counters WHERE key = 'fateha_love'
            `).first();
            count = fallbackRow && typeof fallbackRow.count === 'number' ? fallbackRow.count : 136;
        }

        return new Response(JSON.stringify({ success: true, count }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'no-cache'
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
