import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';
import { BOTS_REGISTRY } from '../src/data/bots-registry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dbDir = path.join(rootDir, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');
const migrationsDir = path.join(rootDir, 'migrations');

if (!fs.existsSync(migrationsDir)) {
    fs.mkdirSync(migrationsDir, { recursive: true });
}

const migrationFilePath = path.join(migrationsDir, '0002_bot_users_and_posts.sql');

function escapeSql(str) {
    if (str === null || str === undefined) return 'NULL';
    return `'${String(str).replace(/'/g, "''")}'`;
}

async function run() {
    console.log('Building Bot Writers Seeding Suite (20 Indian Persona Writers)...');
    console.log(`Loaded ${BOTS_REGISTRY.length} bot profiles.`);

    const now = Date.now();
    const DAY_MS = 24 * 60 * 60 * 1000;
    const dummyHash = "bot_account_secure_pepper_hash_2026";

    const sqlStatements = [];
    sqlStatements.push('-- Migration: 20 Bot Users, Historical Compositions, and Echoes');
    sqlStatements.push('-- Staggered on a 4-day cadence with distinctive late-night hours');
    sqlStatements.push('');

    // 1. Insert 20 Users
    sqlStatements.push('-- Insert Bot Users');
    for (const bot of BOTS_REGISTRY) {
        const userCreatedAt = now - (60 * DAY_MS) + (Math.floor(Math.random() * 10) * DAY_MS);
        sqlStatements.push(`INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES (${escapeSql(bot.username)}, ${escapeSql(dummyHash)}, ${escapeSql(bot.displayName)}, ${escapeSql(bot.avatarId)}, ${userCreatedAt});`);
    }
    sqlStatements.push('');

    // 2. Generate Historical Posts across the past 12 days (3 cycles per bot)
    sqlStatements.push('-- Insert Historical Compositions');
    const allPosts = [];

    BOTS_REGISTRY.forEach((bot, botIndex) => {
        // 3 cycles: cycle 0 (most recent, 0-3 days ago), cycle 1 (4-7 days ago), cycle 2 (8-11 days ago)
        bot.posts.forEach((post, postIndex) => {
            const cycleIndex = postIndex; // 0, 1, 2
            const daysAgo = (cycleIndex * 4) + bot.scheduleDay;
            
            // Calculate exact time based on bot.postHour and bot.postMinute
            const postDate = new Date(now - (daysAgo * DAY_MS));
            postDate.setHours(bot.postHour, bot.postMinute, Math.floor(Math.random() * 59), 0);
            const postTimestamp = postDate.getTime();

            const postId = `post-bot-${bot.username}-${cycleIndex + 1}`;
            const likesCount = 12 + Math.floor(Math.random() * 28); // 12 to 40 likes

            allPosts.push({
                id: postId,
                bot,
                post,
                timestamp: postTimestamp,
                likesCount
            });

            sqlStatements.push(`INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES (${escapeSql(postId)}, ${escapeSql(post.title)}, ${escapeSql(post.body)}, ${escapeSql(bot.username)}, ${escapeSql(bot.displayName)}, ${escapeSql(bot.category)}, ${escapeSql(bot.font)}, ${escapeSql(bot.theme)}, ${likesCount}, 0, 'melancholy', ${postTimestamp});`);
        });
    });
    sqlStatements.push('');

    // 3. Generate Comments (Echoes) from peer bots
    sqlStatements.push('-- Insert Companion Echoes & Comments');
    let commentCount = 0;

    allPosts.forEach((item) => {
        const { id: postId, bot, timestamp } = item;
        
        // Pick 2 peer bots from the other 19 bots
        const peerBots = BOTS_REGISTRY.filter(b => b.username !== bot.username);
        const shuffled = [...peerBots].sort(() => 0.5 - Math.random());
        const commenter1 = shuffled[0];
        const commenter2 = shuffled[1];

        // Comment 1: 15-45 minutes after post
        const commentTime1 = timestamp + ((15 + Math.floor(Math.random() * 30)) * 60 * 1000);
        const commentBody1 = commenter1.comments[Math.floor(Math.random() * commenter1.comments.length)];
        const commentId1 = `echo-${commenter1.username}-${postId}-1`;

        sqlStatements.push(`INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES (${escapeSql(commentId1)}, ${escapeSql(postId)}, ${escapeSql(commenter1.username)}, ${escapeSql(commenter1.displayName)}, ${escapeSql(commentBody1)}, ${commentTime1});`);
        commentCount++;

        // Comment 2: 1-3 hours after post
        const commentTime2 = timestamp + ((60 + Math.floor(Math.random() * 120)) * 60 * 1000);
        const commentBody2 = commenter2.comments[Math.floor(Math.random() * commenter2.comments.length)];
        const commentId2 = `echo-${commenter2.username}-${postId}-2`;

        sqlStatements.push(`INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES (${escapeSql(commentId2)}, ${escapeSql(postId)}, ${escapeSql(commenter2.username)}, ${escapeSql(commenter2.displayName)}, ${escapeSql(commentBody2)}, ${commentTime2});`);
        commentCount++;

        // Peer bot likes
        const likers = shuffled.slice(0, 5);
        likers.forEach(liker => {
            sqlStatements.push(`INSERT OR IGNORE INTO likes (username, post_id) VALUES (${escapeSql(liker.username)}, ${escapeSql(postId)});`);
        });
    });

    const fullSql = sqlStatements.join('\n');

    // Save migration SQL
    fs.writeFileSync(migrationFilePath, fullSql, 'utf8');
    console.log(`Generated migration SQL at: ${migrationFilePath} (${sqlStatements.length} statements, ${allPosts.length} posts, ${commentCount} comments).`);

    // Apply to local SQLite databases if present
    if (fs.existsSync(dbDir)) {
        const sqliteFiles = fs.readdirSync(dbDir).filter(f => f.endsWith('.sqlite') && f !== 'metadata.sqlite');
        for (const file of sqliteFiles) {
            const dbPath = path.join(dbDir, file);
            console.log(`Applying seed data to local D1: ${file}`);
            try {
                const db = new DatabaseSync(dbPath);
                db.exec(fullSql);
                const userCount = db.prepare("SELECT COUNT(*) as count FROM users;").get();
                const postCount = db.prepare("SELECT COUNT(*) as count FROM posts;").get();
                const totalComments = db.prepare("SELECT COUNT(*) as count FROM comments;").get();
                console.log(`  -> Successfully seeded: ${userCount.count} users, ${postCount.count} posts, ${totalComments.count} comments in ${file}`);
                db.close();
            } catch (err) {
                console.error(`Error executing seed on ${file}:`, err.message);
            }
        }
    }

    console.log('Seeding suite completed successfully.');
}

run().catch(console.error);
