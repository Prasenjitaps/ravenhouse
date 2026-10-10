import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';
import { BOTS_REGISTRY } from '../src/data/bots-registry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dbDir = path.join(rootDir, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');
const file = fs.readdirSync(dbDir).find(f => f.endsWith('.sqlite') && f !== 'metadata.sqlite');
const db = new DatabaseSync(path.join(dbDir, file));

const botUsernames = new Set(BOTS_REGISTRY.map(b => b.username));
const allPosts = db.prepare('SELECT id, title, body, author_username, author_display_name, category, created_at FROM posts;').all();

const nonBotPosts = allPosts.filter(p => !botUsernames.has(p.author_username));
console.log(`Found ${nonBotPosts.length} non-bot posts:`);
nonBotPosts.forEach(p => {
    console.log(`- ID: ${p.id} | Author: ${p.author_display_name} (${p.author_username}) | Title: "${p.title}"`);
    console.log(`  Body: ${p.body.slice(0, 150)}...\n`);
});

db.close();
