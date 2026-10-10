import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dbDir = path.join(rootDir, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');

const now = Date.now();
const newPostId = `post-meera-${now}`;

const postData = {
    id: newPostId,
    title: "The letter I folded four times",
    body: "It is twenty past ten at night. The ceiling fan is on its lowest speed, cutting the silence into quiet, deliberate slices.\n\nI found an old letter from the winter of 2022 folded four times inside my copy of Agha Shahid Ali's poems. The creases on the paper are so worn that the fiber has turned soft like cloth.\n\nYou had written: 'Promise me that whatever happens to us, you will never stop writing.'\n\nI haven't stopped writing. But every word since then feels like sending postcards to a demolished house. The postman returns them stamped 'Address Unknown', and I just stack them on the windowsill, watching the dust settle into the margins.",
    author_username: "meera_unsaid",
    author_display_name: "Meera",
    category: "Letters",
    font: "font-cormorant",
    theme: "theme-parchment",
    likes_count: 29,
    mood: "melancholy",
    created_at: now
};

const comments = [
    {
        id: `echo-arzoo-${now}-1`,
        post_id: newPostId,
        author_username: "arzoo_was_here",
        author_display_name: "Arzoo was here",
        body: "Postcards to a demolished house... Meera, this made my chest ache so fiercely. I'm sitting on the terrace reading this in silence.",
        created_at: now + (4 * 60 * 1000)
    },
    {
        id: `echo-kabir-${now}-2`,
        post_id: newPostId,
        author_username: "kabir_at_night",
        author_display_name: "Kabir",
        body: "'Address Unknown' is the heaviest stamp in the world. Still holding onto your words tonight.",
        created_at: now + (11 * 60 * 1000)
    },
    {
        id: `echo-ishiii-${now}-3`,
        post_id: newPostId,
        author_username: "ishiii_",
        author_display_name: "Ishiii",
        body: "Why do the softest papers always hold the sharpest blades? You write with so much grace even when bleeding.",
        created_at: now + (18 * 60 * 1000)
    }
];

const likers = ["arzoo_was_here", "ishiii_", "kabir_at_night", "rohan_unspoken", "kavya_at_3am", "zoya_chronicles", "tanya_vents"];

function escapeSql(str) {
    if (str === null || str === undefined) return 'NULL';
    return `'${String(str).replace(/'/g, "''")}'`;
}

// Generate SQL statement for Cloudflare D1 production execution
const sqlLines = [
    `-- Instant Post by Meera at ${new Date(now).toISOString()}`,
    `INSERT INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at)`,
    `VALUES (${escapeSql(postData.id)}, ${escapeSql(postData.title)}, ${escapeSql(postData.body)}, ${escapeSql(postData.author_username)}, ${escapeSql(postData.author_display_name)}, ${escapeSql(postData.category)}, ${escapeSql(postData.font)}, ${escapeSql(postData.theme)}, ${postData.likes_count}, 0, ${escapeSql(postData.mood)}, ${postData.created_at});`
];

comments.forEach(c => {
    sqlLines.push(`INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES (${escapeSql(c.id)}, ${escapeSql(c.post_id)}, ${escapeSql(c.author_username)}, ${escapeSql(c.author_display_name)}, ${escapeSql(c.body)}, ${c.created_at});`);
});

likers.forEach(liker => {
    sqlLines.push(`INSERT OR IGNORE INTO likes (username, post_id) VALUES (${escapeSql(liker)}, ${escapeSql(newPostId)});`);
});

const outputSql = sqlLines.join('\n');
const prodSqlPath = path.join(rootDir, 'migrations', 'meera_post_now.sql');
fs.writeFileSync(prodSqlPath, outputSql, 'utf8');

console.log(`Saved production SQL to: ${prodSqlPath}`);

// Apply to local Miniflare D1 SQLite instances
if (fs.existsSync(dbDir)) {
    const sqliteFiles = fs.readdirSync(dbDir).filter(f => f.endsWith('.sqlite') && f !== 'metadata.sqlite');
    sqliteFiles.forEach(file => {
        const dbPath = path.join(dbDir, file);
        try {
            const db = new DatabaseSync(dbPath);
            db.exec(outputSql);
            console.log(`Applied post to local database: ${file}`);
            const check = db.prepare("SELECT title, author_display_name, created_at FROM posts WHERE id = ?").get(newPostId);
            console.log(`Verified in DB: "${check.title}" by ${check.author_display_name} at ${new Date(check.created_at).toLocaleTimeString()}`);
            db.close();
        } catch (err) {
            console.error(`Error applying to ${file}:`, err.message);
        }
    });
}

console.log('Meera has posted successfully.');
