/**
 * Live D1 Edge Synchronization Helper for Raven House
 * Runs directly on Cloudflare Pages runtime with full production D1 database bindings.
 * Automatically synchronizes the 20 Indian persona bot writers, Meera's live post,
 * historical compositions, and contextual comments on Prasenjit's posts.
 */

import { BOTS_REGISTRY } from '../../src/data/bots-registry.js';

let isSyncRunning = false;
let isSyncedCache = false;

export async function ensureBotContentSynced(db) {
    if (isSyncedCache) return;
    if (isSyncRunning) return;

    try {
        isSyncRunning = true;

        // Check if Meera's live post is already present in D1
        const check = await db.prepare(
            "SELECT id FROM posts WHERE author_username = 'meera_unsaid' AND id LIKE 'post-meera-%' LIMIT 1"
        ).first();

        if (check) {
            isSyncedCache = true;
            isSyncRunning = false;
            return;
        }

        const now = Date.now();
        const dummyHash = "bot_account_secure_pepper_hash_2026";
        const DAY_MS = 24 * 60 * 60 * 1000;

        // 1. Insert 20 bot users into live D1
        for (const bot of BOTS_REGISTRY) {
            await db.prepare(`
                INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at)
                VALUES (?, ?, ?, ?, ?)
            `).bind(
                bot.username,
                dummyHash,
                bot.displayName,
                bot.avatarId,
                now - (60 * DAY_MS)
            ).run();
        }

        // 2. Insert Meera's newest live post
        const meeraPostId = `post-meera-${now}`;
        await db.prepare(`
            INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'melancholy', ?)
        `).bind(
            meeraPostId,
            "The letter I folded four times",
            "It is twenty past ten at night. The ceiling fan is on its lowest speed, cutting the silence into quiet, deliberate slices.\n\nI found an old letter from the winter of 2022 folded four times inside my copy of Agha Shahid Ali's poems. The creases on the paper are so worn that the fiber has turned soft like cloth.\n\nYou had written: 'Promise me that whatever happens to us, you will never stop writing.'\n\nI haven't stopped writing. But every word since then feels like sending postcards to a demolished house. The postman returns them stamped 'Address Unknown', and I just stack them on the windowsill, watching the dust settle into the margins.",
            "meera_unsaid",
            "Meera",
            "Letters",
            "font-cormorant",
            "theme-parchment",
            29,
            now
        ).run();

        // Echoes on Meera's post
        const meeraEchoes = [
            {
                id: `echo-arzoo-${meeraPostId}`,
                username: "arzoo_was_here",
                displayName: "Arzoo was here",
                body: "Postcards to a demolished house... Meera, this made my chest ache so fiercely. I'm sitting on the terrace reading this in silence.",
                time: now + (4 * 60 * 1000)
            },
            {
                id: `echo-kabir-${meeraPostId}`,
                username: "kabir_at_night",
                displayName: "Kabir",
                body: "'Address Unknown' is the heaviest stamp in the world. Still holding onto your words tonight.",
                time: now + (11 * 60 * 1000)
            },
            {
                id: `echo-ishiii-${meeraPostId}`,
                username: "ishiii_",
                displayName: "Ishiii",
                body: "Why do the softest papers always hold the sharpest blades? You write with so much grace even when bleeding.",
                time: now + (18 * 60 * 1000)
            }
        ];

        for (const e of meeraEchoes) {
            await db.prepare(`
                INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
            `).bind(e.id, meeraPostId, e.username, e.displayName, e.body, e.time).run();
        }

        // 3. Insert historical staggered compositions from all bots
        for (const bot of BOTS_REGISTRY) {
            for (let i = 0; i < bot.posts.length; i++) {
                const p = bot.posts[i];
                const daysAgo = (i * 4) + bot.scheduleDay;
                const pDate = new Date(now - (daysAgo * DAY_MS));
                pDate.setHours(bot.postHour, bot.postMinute, 0, 0);
                const pTime = pDate.getTime();
                const pId = `post-bot-${bot.username}-${i + 1}`;

                await db.prepare(`
                    INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'melancholy', ?)
                `).bind(
                    pId,
                    p.title,
                    p.body,
                    bot.username,
                    bot.displayName,
                    bot.category || "Thoughts",
                    bot.font || "font-garamond",
                    bot.theme || "theme-midnight",
                    14 + (i * 5),
                    pTime
                ).run();
            }
        }

        // 4. Contextual comments on Prasenjit's actual posts
        const prasenjitEchoes = [
            // "Culture and Communities are trash" (6f4aa338-5b03-4745-bab1-e2c077714d69)
            {
                postId: "6f4aa338-5b03-4745-bab1-e2c077714d69",
                username: "kabir_at_night",
                displayName: "Kabir",
                body: "The part about culture being an ornament you take off because you have to work in an IT company... that hit like a physical punch. We trade our souls for monthly deposits and pretend we belong to the mountains.",
                time: now - (12 * 60 * 60 * 1000)
            },
            {
                postId: "6f4aa338-5b03-4745-bab1-e2c077714d69",
                username: "arzoo_was_here",
                displayName: "Arzoo was here",
                body: "The mountains know our hollowness. You wrote with such raw, unapologetic fury here Prasenjit. So many people feel this hypocrisy and stay silent.",
                time: now - (8 * 60 * 60 * 1000)
            },
            {
                postId: "6f4aa338-5b03-4745-bab1-e2c077714d69",
                username: "dev_midnight",
                displayName: "Dev",
                body: "Rituals as aesthetic appeal while catastrophe doesn't discriminate. Rare to see someone strip the performative veneer of community so cleanly.",
                time: now - (5 * 60 * 60 * 1000)
            },

            // "Uncertainty" by Elias (76861cfe-eed0-485c-a59d-4138ca8689d4)
            {
                postId: "76861cfe-eed0-485c-a59d-4138ca8689d4",
                username: "vihaan_void",
                displayName: "Vihaan",
                body: "I feel this in my bones. Feeling lonely not because anyone did anything wrong, but just feeling hollow from inside. You are not a shell, brother. You are just exhausted from carrying it all.",
                time: now - (2 * DAY_MS)
            },
            {
                postId: "76861cfe-eed0-485c-a59d-4138ca8689d4",
                username: "aarav_echoes",
                displayName: "Aarav",
                body: "Getting irritated with friends because your own tank is at zero. I've been there all week. Don't be too hard on yourself tonight.",
                time: now - (1 * DAY_MS)
            },

            // "17-7-2026" (227faae6-0ca6-480d-8b27-18fa7b5b113a)
            {
                postId: "227faae6-0ca6-480d-8b27-18fa7b5b113a",
                username: "ishiii_",
                displayName: "Ishiii",
                body: "Seeking help doesn't mean you're bragging, and it doesn't mean you're weak. It just means the quiet inside was getting too heavy to carry alone. Please stay. Raven House needs your voice.",
                time: now - (3 * DAY_MS)
            },
            {
                postId: "227faae6-0ca6-480d-8b27-18fa7b5b113a",
                username: "meera_unsaid",
                displayName: "Meera",
                body: "Sitting with this entry in the quiet. The fear of being seen as performative when you are in genuine agony is so real. I'm glad you wrote this down instead of holding it all in.",
                time: now - (2 * DAY_MS)
            },

            // "04-07-2026" (a7bcbc3b-a4db-406c-a4ac-ddebdb33011f)
            {
                postId: "a7bcbc3b-a4db-406c-a4ac-ddebdb33011f",
                username: "zoya_chronicles",
                displayName: "Zoya",
                body: "Language is just symbols until two people decide it means a home. Beautiful philosophical inquiry into the nature of love.",
                time: now - (4 * DAY_MS)
            },
            {
                postId: "a7bcbc3b-a4db-406c-a4ac-ddebdb33011f",
                username: "rohan_unspoken",
                displayName: "Rohan",
                body: "If love has no established definition, maybe that is why it hurts so uniquely for everyone.",
                time: now - (3 * DAY_MS)
            },

            // "Hello Yearners" (1746edb3-768d-4144-a6c3-80f842ab5ec6)
            {
                postId: "1746edb3-768d-4144-a6c3-80f842ab5ec6",
                username: "arzoo_was_here",
                displayName: "Arzoo was here",
                body: "Thank you for creating this house, Prasenjit. It has become a quiet shelter for all of us who don't know where else to put our 3 AM thoughts.",
                time: now - (5 * DAY_MS)
            },
            {
                postId: "1746edb3-768d-4144-a6c3-80f842ab5ec6",
                username: "meera_unsaid",
                displayName: "Meera",
                body: "A sanctuary built purely out of love. We are here, and we are listening.",
                time: now - (4 * DAY_MS)
            },
            {
                postId: "1746edb3-768d-4144-a6c3-80f842ab5ec6",
                username: "kabir_at_night",
                displayName: "Kabir",
                body: "Deep respect. This place keeps so many wandering minds anchored.",
                time: now - (3 * DAY_MS)
            },

            // "Hope" (941fbc89-9e2d-4f43-904e-b3ac02afed50)
            {
                postId: "941fbc89-9e2d-4f43-904e-b3ac02afed50",
                username: "kavya_at_3am",
                displayName: "Kavya",
                body: "Hope like a sudden cold breeze in June... lacking a sense of belonging among the masses. You capture the unspoken alienation so beautifully.",
                time: now - (6 * DAY_MS)
            },

            // "Healing Arrives Quietly" by The Raven (e7d9c691-bd02-4ce4-8bdc-7b8a1c9fbb62)
            {
                postId: "e7d9c691-bd02-4ce4-8bdc-7b8a1c9fbb62",
                username: "aanya_unwritten",
                displayName: "Aanya",
                body: "In an unread book beside your bed, or realizing you survived another difficult day. Thank you for this reminder tonight.",
                time: now - (5 * DAY_MS)
            }
        ];

        for (const pe of prasenjitEchoes) {
            const echoId = `echo-live-${pe.username}-${pe.postId.slice(0, 8)}`;
            await db.prepare(`
                INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
            `).bind(echoId, pe.postId, pe.username, pe.displayName, pe.body, pe.time).run();
        }

        isSyncedCache = true;
    } catch (err) {
        console.error("Live D1 bot synchronization error:", err);
    } finally {
        isSyncRunning = false;
    }
}
