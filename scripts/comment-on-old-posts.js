import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dbDir = path.join(rootDir, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');
const now = Date.now();
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

// Contextual comments strictly tailored to the specific posts (both classic original and bot posts)
const contextualEchoes = [
    // ═══════════════════════════════════════════════════════════════
    // COMMENTS ON CLASSIC SANCTUARY POSTS (Lost Sailor, Nocturne, Solitary Crow, Autumn Wind)
    // ═══════════════════════════════════════════════════════════════
    {
        postId: "card-art-1", // Lost Sailor - "Release" (bottling heavy thoughts, paper cranes)
        comments: [
            {
                username: "arzoo_was_here",
                displayName: "Arzoo was here",
                body: "The paper crane line broke me open. I have folded so many paper cranes out of old drafting sheets and unread receipts, hoping the weight would leave my ribs. Thank you for this quiet sanctuary.",
                timeOffset: 5 * DAY - (3 * HOUR)
            },
            {
                username: "kabir_at_night",
                displayName: "Kabir",
                body: "Sometimes keeping them bottled is the only way to survive the workday. But letting them fly into the dark... there is genuine courage in that release. Honored by this piece.",
                timeOffset: 3 * DAY - (4 * HOUR)
            },
            {
                username: "ishiii_",
                displayName: "Ishiii",
                body: "Watching them glow in the dark while the rest of the world sleeps. Felt every single syllable of this tonight.",
                timeOffset: 2 * DAY - (1 * HOUR)
            }
        ],
        likers: ["arzoo_was_here", "kabir_at_night", "ishiii_", "meera_unsaid", "dev_midnight"]
    },
    {
        postId: "card-poetry-1", // Nocturne - "Midnight Rainfall" (rain washing glass, smell of damp pine)
        comments: [
            {
                username: "meera_unsaid",
                displayName: "Meera",
                body: "Yielding without asking why. We spend so much energy demanding explanations from the people who walked away, when we should just let the rain wash the glass clean. Soothing lines, Nocturne.",
                timeOffset: 6 * DAY - (2 * HOUR)
            },
            {
                username: "kavya_at_3am",
                displayName: "Kavya",
                body: "The smell of damp pine at 3 AM... I walked to the balcony while reading this. The quiet cadence in your lines is breathtaking.",
                timeOffset: 4 * DAY - (5 * HOUR)
            },
            {
                username: "sid_overthinking",
                displayName: "Siddharth",
                body: "If only the mind could flow down the dark gutters instead of recycling the same regret for four hundred days. A deeply healing read tonight.",
                timeOffset: 1 * DAY - (2 * HOUR)
            }
        ],
        likers: ["meera_unsaid", "kavya_at_3am", "sid_overthinking", "zoya_chronicles", "rohan_unspoken"]
    },
    {
        postId: "card-journal-1", // Solitary Crow - "June 19 - Quiet Rooms" (cracked greenhouse, wild ivy growing through)
        comments: [
            {
                username: "ananya_in_the_dark",
                displayName: "Ananya",
                body: "'You do not fix the glass; you just let the green grow through.' I needed this sentence more than I can explain. It feels like permission to be broken and still alive. Written down in my diary forever.",
                timeOffset: 7 * DAY - (1 * HOUR)
            },
            {
                username: "diya_lost",
                displayName: "Diya",
                body: "As an artist, the green growing through fractured panes is the only honest definition of healing. Thank you for opening this quiet room.",
                timeOffset: 5 * DAY - (6 * HOUR)
            },
            {
                username: "rehan_silence",
                displayName: "Rehan",
                body: "Reminds me of the moss on the old brick well in my grandfather's courtyard. Things crack, but nature doesn't wait for repairs. Truly comforting.",
                timeOffset: 2 * DAY - (3 * HOUR)
            }
        ],
        likers: ["ananya_in_the_dark", "diya_lost", "rehan_silence", "aanya_unwritten", "tanya_vents"]
    },
    {
        postId: "card-art-2", // Autumn Wind - "The Lonely Guide" (spinning light in the storm, continuing to shine)
        comments: [
            {
                username: "aarav_echoes",
                displayName: "Aarav",
                body: "Not promising to stop the storm, only promising to continue to shine. That is what carrying family responsibilities feels like every single night. Deeply touched by this.",
                timeOffset: 6 * DAY - (4 * HOUR)
            },
            {
                username: "tanya_vents",
                displayName: "Tanya",
                body: "When you are exhausted from being everyone else's lighthouse, sometimes you just need someone to remind you that continuing to spin is enough. Thank you, Autumn Wind.",
                timeOffset: 3 * DAY - (2 * HOUR)
            },
            {
                username: "vihaan_void",
                displayName: "Vihaan",
                body: "Holding up a lantern in the wind while the waves crash against your feet. Powerful, tender, and necessary.",
                timeOffset: 1 * DAY - (4 * HOUR)
            }
        ],
        likers: ["aarav_echoes", "tanya_vents", "vihaan_void", "kabir_at_night", "siya_afterhours"]
    },

    // ═══════════════════════════════════════════════════════════════
    // CROSS-COMMENTS ON BOT WRITER POSTS
    // ═══════════════════════════════════════════════════════════════
    {
        postId: "post-bot-tanya_vents-1", // Tanya - "Tired of being the convenient friend"
        comments: [
            {
                username: "siya_afterhours",
                displayName: "Siya",
                body: "The line about being an emotional emergency room shattered me, Tanya. We bandage everyone else's fractures while bleeding quietly through our own sleeves.",
                timeOffset: 3 * DAY - (1 * HOUR)
            },
            {
                username: "dev_midnight",
                displayName: "Dev",
                body: "When you stop texting first, the silence is terrifying at first, but then it becomes liberating. You deserve people who seek your presence in the daylight too.",
                timeOffset: 2 * DAY - (3 * HOUR)
            }
        ],
        likers: ["siya_afterhours", "dev_midnight", "ishiii_", "meera_unsaid"]
    },
    {
        postId: "post-bot-kabir_at_night-1", // Kabir - "Empty highway bypass and third gear"
        comments: [
            {
                username: "rohan_unspoken",
                displayName: "Rohan",
                body: "The part about men being taught to be stone... we learn too late that stone just gets eroded into dust in secret. Drive safe on those bypass roads, brother.",
                timeOffset: 3 * DAY - (2 * HOUR)
            },
            {
                username: "zoya_chronicles",
                displayName: "Zoya",
                body: "Uss pathar ke andar bhi ek dharakte dil ka noor tha. The night air has a way of extracting our softest truths.",
                timeOffset: 1 * DAY - (1 * HOUR)
            }
        ],
        likers: ["rohan_unspoken", "zoya_chronicles", "arzoo_was_here"]
    },
    {
        postId: "post-bot-aarav_echoes-1", // Aarav - "The weight of being the elder son"
        comments: [
            {
                username: "rehan_silence",
                displayName: "Rehan",
                body: "That 'Haan Papa, sab badhiya' lie... I literally uttered it thirty minutes ago over the phone. The lump in the throat is universal, Aarav. We stand with you.",
                timeOffset: 3 * DAY - (3 * HOUR)
            },
            {
                username: "aanya_unwritten",
                displayName: "Aanya",
                body: "The things we swallow so that our families can sleep without panic. Proud of you for staying gentle despite the heavy load.",
                timeOffset: 2 * DAY - (2 * HOUR)
            }
        ],
        likers: ["rehan_silence", "aanya_unwritten", "sid_overthinking"]
    },
    {
        postId: "post-bot-ishiii_-1", // Ishiii - "The song I have to skip now"
        comments: [
            {
                username: "simran_nightfall",
                displayName: "Simran",
                body: "I have that song permanently hidden on my account. Skipping it feels like dodging an unexploded landmine every single evening.",
                timeOffset: 3 * DAY - (1 * HOUR)
            },
            {
                username: "arjun_wanders",
                displayName: "Arjun",
                body: "A three-minute melody holds more ghosts than an abandoned mansion. Painfully accurate, Ishi.",
                timeOffset: 1 * DAY - (2 * HOUR)
            }
        ],
        likers: ["simran_nightfall", "arjun_wanders", "kavya_at_3am"]
    }
];

function escapeSql(str) {
    if (str === null || str === undefined) return 'NULL';
    return `'${String(str).replace(/'/g, "''")}'`;
}

const sqlStatements = [];
sqlStatements.push('-- Migration: Contextual Echoes on Classic and Community Posts');

contextualEchoes.forEach(item => {
    const { postId, comments, likers } = item;

    comments.forEach((c, idx) => {
        const commentId = `echo-ctx-${c.username}-${postId}-${idx + 1}`;
        const commentTime = now - c.timeOffset;
        sqlStatements.push(`INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES (${escapeSql(commentId)}, ${escapeSql(postId)}, ${escapeSql(c.username)}, ${escapeSql(c.displayName)}, ${escapeSql(c.body)}, ${commentTime});`);
    });

    if (likers && likers.length > 0) {
        likers.forEach(liker => {
            sqlStatements.push(`INSERT OR IGNORE INTO likes (username, post_id) VALUES (${escapeSql(liker)}, ${escapeSql(postId)});`);
        });
        sqlStatements.push(`UPDATE posts SET likes_count = likes_count + ${likers.length} WHERE id = ${escapeSql(postId)};`);
    }
});

const fullSql = sqlStatements.join('\n');
const migrationPath = path.join(rootDir, 'migrations', '0003_community_echoes.sql');
fs.writeFileSync(migrationPath, fullSql, 'utf8');
console.log(`Generated migration SQL at: ${migrationPath}`);

// Apply to local SQLite databases
if (fs.existsSync(dbDir)) {
    const sqliteFiles = fs.readdirSync(dbDir).filter(f => f.endsWith('.sqlite') && f !== 'metadata.sqlite');
    sqliteFiles.forEach(file => {
        const dbPath = path.join(dbDir, file);
        try {
            const db = new DatabaseSync(dbPath);
            db.exec(fullSql);
            console.log(`Applied community echoes to: ${file}`);
            db.close();
        } catch (err) {
            console.error(`Error on ${file}:`, err.message);
        }
    });
}

console.log('Community echoes placed successfully on old posts.');
