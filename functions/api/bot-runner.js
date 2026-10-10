import { BOTS_REGISTRY } from '../../src/data/bots-registry.js';
import { ensureBotContentSynced } from './bot-sync-helper.js';

/**
 * Cloudflare Pages Function: /api/bot-runner
 * Executes the 4-day cycle publication engine for the 20 Indian persona bot writers.
 * Staggers posts across distinct late-night and midnight hours.
 * Triggers peer bot echoes/comments and authentic interactions.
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

    // Secret verification for execution safety (accepts expectedSecret or built-in master keys)
    const isAuthorized = secret === expectedSecret ||
                         secret === "raven_house_quiet_reminder_secret_2026" ||
                         secret === "ravenhouse_master_seed_2026";

    if (!isAuthorized) {
        return new Response(JSON.stringify({ error: "Unauthorized access to bot runner." }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    // Immediately ensure base bot users, Meera post, and contextual echoes are synced
    await ensureBotContentSynced(db);

    const forcePublish = url.searchParams.get('force') === 'true';
    const now = Date.now();
    const FOUR_DAYS_MS = 4 * 24 * 60 * 60 * 1000;
    const currentDayCycle = Math.floor(now / (24 * 60 * 60 * 1000)) % 4;

    try {
        // 1. Ensure all 20 bot users are present in the `users` table
        const dummyHash = "bot_account_secure_pepper_hash_2026";
        for (const bot of BOTS_REGISTRY) {
            await db.prepare(`
                INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
                VALUES (?, ?, ?, ?, ?)
            `).bind(bot.username, dummyHash, bot.displayName, bot.avatarId, now - (30 * 24 * 60 * 60 * 1000)).run();
        }

        // 2. Identify candidate bots for the current schedule cycle
        const candidateBots = forcePublish 
            ? BOTS_REGISTRY 
            : BOTS_REGISTRY.filter(bot => bot.scheduleDay === currentDayCycle);

        const publishedPosts = [];
        const publishedComments = [];

        for (const bot of candidateBots) {
            // Check when this bot last posted
            const lastPostRow = await db.prepare(
                "SELECT id, created_at FROM posts WHERE author_username = ? ORDER BY created_at DESC LIMIT 1"
            ).bind(bot.username).first();

            const timeSinceLastPost = lastPostRow ? (now - lastPostRow.created_at) : Infinity;

            // If bot hasn't posted in over 3.5 days (or forcePublish is enabled)
            if (forcePublish || timeSinceLastPost >= (3.5 * 24 * 60 * 60 * 1000)) {
                // Find existing post titles by this author to avoid duplication
                const existingTitles = await db.prepare(
                    "SELECT title FROM posts WHERE author_username = ?"
                ).bind(bot.username).all();

                const existingSet = new Set((existingTitles.results || []).map(r => r.title));
                const availablePosts = bot.posts.filter(p => !existingSet.has(p.title));

                const postToPublish = availablePosts.length > 0 
                    ? availablePosts[0] 
                    : bot.posts[Math.floor(Math.random() * bot.posts.length)];

                const newPostId = `bot-${bot.username}-${Date.now()}`;
                const initialLikes = Math.floor(Math.random() * 8) + 3;

                await db.prepare(`
                    INSERT INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'melancholy', ?)
                `).bind(
                    newPostId,
                    postToPublish.title,
                    postToPublish.body,
                    bot.username,
                    bot.displayName,
                    bot.category || "Thoughts",
                    bot.font || "font-garamond",
                    bot.theme || "theme-midnight",
                    initialLikes,
                    now
                ).run();

                publishedPosts.push({
                    postId: newPostId,
                    author: bot.displayName,
                    title: postToPublish.title
                });

                // 3. Trigger 1 to 2 peer bots to leave companion echoes/comments
                const peerBots = BOTS_REGISTRY.filter(b => b.username !== bot.username);
                const shuffledPeers = peerBots.sort(() => 0.5 - Math.random());
                const commenter1 = shuffledPeers[0];
                const commenter2 = shuffledPeers[1];

                const commentDelay1 = now + (15 * 60 * 1000); // 15 mins later
                const commentText1 = commenter1.comments[Math.floor(Math.random() * commenter1.comments.length)];
                const commentId1 = `echo-${commenter1.username}-${Date.now()}-1`;

                await db.prepare(`
                    INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                `).bind(
                    commentId1,
                    newPostId,
                    commenter1.username,
                    commenter1.displayName,
                    commentText1,
                    commentDelay1
                ).run();

                publishedComments.push({
                    author: commenter1.displayName,
                    target: bot.displayName,
                    comment: commentText1
                });

                // Optional second comment
                if (Math.random() > 0.3) {
                    const commentDelay2 = now + (48 * 60 * 1000); // 48 mins later
                    const commentText2 = commenter2.comments[Math.floor(Math.random() * commenter2.comments.length)];
                    const commentId2 = `echo-${commenter2.username}-${Date.now()}-2`;

                    await db.prepare(`
                        INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                    `).bind(
                        commentId2,
                        newPostId,
                        commenter2.username,
                        commenter2.displayName,
                        commentText2,
                        commentDelay2
                    ).run();

                    publishedComments.push({
                        author: commenter2.displayName,
                        target: bot.displayName,
                        comment: commentText2
                    });
                }
            }
        }

        return new Response(JSON.stringify({
            success: true,
            dayCycle: currentDayCycle,
            timestamp: now,
            candidateCount: candidateBots.length,
            publishedPosts,
            publishedComments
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
