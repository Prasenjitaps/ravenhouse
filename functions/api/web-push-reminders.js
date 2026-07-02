import { sendWebPushNotification } from './web-push-helper.js';

const writingPrompts = [
    "What does the twilight whisper to you today?",
    "Describe the color of silence in your room.",
    "Write a single stanza about a key you lost.",
    "Tell us of a wanderer who crossed your thoughts today.",
    "What memory is casting the longest shadow tonight?",
    "If your current mood was a weather condition, what would it be?",
    "Write down three words that taste like autumn.",
    "Recall a doorway you never entered.",
    "What is the quietest sound you heard today?",
    "Draft a line to a friend you haven't spoken to in years."
];

export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    // Verify secret to prevent spamming notifications
    const url = new URL(request.url);
    const secretParam = url.searchParams.get('secret');
    const secretEnv = env.CRON_SECRET || "raven_house_quiet_reminder_secret_2026";

    if (secretParam !== secretEnv) {
        return new Response(JSON.stringify({ error: "Unauthorized." }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        // Retrieve all unique usernames who have subscribed devices
        const usersRow = await db.prepare("SELECT DISTINCT username FROM web_subscriptions").all();
        
        if (!usersRow || !usersRow.results || usersRow.results.length === 0) {
            return new Response(JSON.stringify({ success: true, message: "No subscribers found." }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Send a unique random prompt to each user
        const dispatchPromises = usersRow.results.map(async (row) => {
            const randomPrompt = writingPrompts[Math.floor(Math.random() * writingPrompts.length)];
            try {
                await sendWebPushNotification(
                    db,
                    env,
                    row.username,
                    "The Writing Desk Call 📜",
                    randomPrompt,
                    { type: 'writing_reminder' }
                );
            } catch (err) {
                console.error(`Failed to send reminder to ${row.username}:`, err);
            }
        });

        await Promise.allSettled(dispatchPromises);

        return new Response(JSON.stringify({ success: true, sentCount: usersRow.results.length }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
