// API Endpoint: /api/wishes
// Global Cloudflare D1 SQL storage for Fateha Fazal's Birthday Wishes
import { sendWebPushNotification } from './web-push-helper.js';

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

async function ensureFatehaAndNotification(db, env, wish) {
    try {
        // Ensure recipient fateha_fate exists in users table with a locked reserved hash
        // to prevent account collisions while allowing legitimate claiming during registration
        const randomLock = crypto.randomUUID();
        await db.prepare(`
            INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
            VALUES ('fateha_fate', ?, 'Fateha Fazal', 'avatar-moon', 1718812800000)
        `).bind('UNCLAIMED_RESERVED_' + randomLock).run();

        // Ensure system guest sender exists with an unguessable locked hash
        const sender = wish.authorUsername || 'guest_soul';
        if (!wish.authorUsername) {
            await db.prepare(`
                INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
                VALUES ('guest_soul', ?, 'A Kind Soul', 'avatar-raven', 1718812800000)
            `).bind('SYSTEM_LOCKED_' + crypto.randomUUID()).run();
        }

        // Insert notification into Rustlings of the Wind for fateha_fate
        const notifId = crypto.randomUUID();
        await db.prepare(`
            INSERT INTO notifications (id, recipient_username, sender_username, type, post_id, is_read, created_at)
            VALUES (?, 'fateha_fate', ?, 'wish', ?, 0, ?)
        `).bind(notifId, sender, wish.id, wish.timestamp).run();

        // Dispatch Web Push notification to Fateha if subscribed
        try {
            await sendWebPushNotification(
                db,
                env,
                'fateha_fate',
                'New Birthday Wish in the Wind',
                `${wish.name}: "${wish.text}"`,
                { url: '#hero' }
            );
        } catch (pushErr) {
            console.warn("Web Push dispatch skipped:", pushErr);
        }
    } catch (e) {
        console.error("Error dispatching notification to fateha_fate:", e);
    }
}

async function backfillUnnotifiedWishes(db) {
    try {
        await db.prepare(`
            INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
            VALUES ('fateha_fate', ?, 'Fateha Fazal', 'avatar-moon', 1718812800000)
        `).bind('UNCLAIMED_RESERVED_' + crypto.randomUUID()).run();
        await db.prepare(`
            INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
            VALUES ('guest_soul', ?, 'A Kind Soul', 'avatar-raven', 1718812800000)
        `).bind('SYSTEM_LOCKED_' + crypto.randomUUID()).run();

        const unnotified = await db.prepare(`
            SELECT w.id, w.author_name, w.author_username, w.message, w.created_at
            FROM birthday_wishes w
            LEFT JOIN notifications n ON (n.type = 'wish' AND n.post_id = w.id)
            WHERE n.id IS NULL
        `).all();

        if (unnotified && unnotified.results && unnotified.results.length > 0) {
            for (const row of unnotified.results) {
                const notifId = crypto.randomUUID();
                const sender = row.author_username || 'guest_soul';
                await db.prepare(`
                    INSERT INTO notifications (id, recipient_username, sender_username, type, post_id, is_read, created_at)
                    VALUES (?, 'fateha_fate', ?, 'wish', ?, 0, ?)
                `).bind(notifId, sender, row.id, row.created_at).run();
            }
        }
    } catch (err) {
        console.warn("Backfill notification error:", err);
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
        let results;
        try {
            const resp = await db.prepare(`
                SELECT id, author_name, author_username, message, created_at
                FROM birthday_wishes
                ORDER BY created_at DESC
                LIMIT 100
            `).all();
            results = resp ? resp.results : [];
        } catch (queryErr) {
            await ensureWishesTable(db);
            const resp = await db.prepare(`
                SELECT id, author_name, author_username, message, created_at
                FROM birthday_wishes
                ORDER BY created_at DESC
                LIMIT 100
            `).all();
            results = resp ? resp.results : [];
        }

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
        let rawName = (body.name || '').trim();
        let rawText = (body.text || body.message || '').trim();

        // Sanitize: strip tag brackets and non-printable control characters
        let name = rawName.replace(/[<>]/g, '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, 60);
        let text = rawText.replace(/[<>]/g, '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, 500);

        if (!name) name = "A Kind Soul";
        if (!text) {
            return new Response(JSON.stringify({ error: "Wish message cannot be empty." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Anti-spam protection: prevent rapid identical duplicate submissions within 20s
        const duplicate = await db.prepare(`
            SELECT id FROM birthday_wishes 
            WHERE message = ? AND created_at > ?
            LIMIT 1
        `).bind(text, Date.now() - 20000).first();

        if (duplicate) {
            return new Response(JSON.stringify({ error: "A similar wish was recently received. Please wait a moment." }), {
                status: 429,
                headers: { 'Content-Type': 'application/json' }
            });
        }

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

        // Send directly to @fateha_fate notifications (Rustlings of the Wind)
        await ensureFatehaAndNotification(db, env, newWish);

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
