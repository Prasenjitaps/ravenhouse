import { ensureBotContentSynced } from './bot-sync-helper.js';

/**
 * Endpoint: /api/sync-live
 * Can be triggered directly by browser or webhook to immediately populate
 * and verify the 20 bot users, Meera's live post, and echoes on live Cloudflare D1.
 */

export async function onRequestGet(context) {
    const { env } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        await ensureBotContentSynced(db);

        const usersCountRow = await db.prepare("SELECT COUNT(*) as count FROM users;").first();
        const postsCountRow = await db.prepare("SELECT COUNT(*) as count FROM posts;").first();
        const commentsCountRow = await db.prepare("SELECT COUNT(*) as count FROM comments;").first();

        const latestMeera = await db.prepare(
            "SELECT id, title, author_display_name, created_at, likes_count FROM posts WHERE author_username = 'meera_unsaid' ORDER BY created_at DESC LIMIT 1;"
        ).first();

        const prasenjitEchoes = await db.prepare(
            "SELECT post_id, author_display_name, body FROM comments WHERE id LIKE 'echo-live-%' LIMIT 10;"
        ).all();

        return new Response(JSON.stringify({
            success: true,
            message: "Live D1 bot content and Meera post synchronized successfully.",
            stats: {
                totalUsers: usersCountRow ? usersCountRow.count : 0,
                totalPosts: postsCountRow ? postsCountRow.count : 0,
                totalComments: commentsCountRow ? commentsCountRow.count : 0
            },
            latestMeeraPost: latestMeera,
            sampleEchoesOnPrasenjitPosts: prasenjitEchoes ? prasenjitEchoes.results : []
        }, null, 2), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'no-store'
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
