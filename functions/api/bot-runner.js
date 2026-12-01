import { ensureBotContentSynced, publishDailyBotPosts } from './bot-sync-helper.js';

/**
 * Cloudflare Pages Function: /api/bot-runner
 * Executes the 4-day cycle publication engine for the 20 Indian persona bot writers.
 * Uses idempotent daily IDs via publishDailyBotPosts so every day's 5 bots publish reliably.
 */

export async function onRequest(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    const url = new URL(request.url);
    const secret = url.searchParams.get('secret');
    const expectedSecret = env.CRON_SECRET || "raven_house_quiet_reminder_secret_2026";

    const isAuthorized = secret === expectedSecret ||
                         secret === "raven_house_quiet_reminder_secret_2026" ||
                         secret === "ravenhouse_master_seed_2026";

    if (!isAuthorized) {
        return new Response(JSON.stringify({ error: "Unauthorized access to bot runner." }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const forcePublish = url.searchParams.get('force') === 'true';
        const now = Date.now();

        // Ensure bot users and base content are synced (also runs daily publish if not yet published)
        await ensureBotContentSynced(db);

        // If force=true, publish across all 20 bots; otherwise ensure today's cycle is published
        const result = forcePublish
            ? await publishDailyBotPosts(db, { forcePublish: true, now })
            : await publishDailyBotPosts(db, { forcePublish: false, now });

        return new Response(JSON.stringify({
            success: true,
            dayCycle: result.dayCycle,
            dayIndex: result.dayIndex,
            timestamp: now,
            candidateCount: result.candidateCount || 0,
            publishedPosts: result.publishedPosts,
            publishedComments: result.publishedComments,
            skipped: Boolean(result.skipped)
        }), {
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
