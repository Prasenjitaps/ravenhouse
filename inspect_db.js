import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.join(__dirname, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');

if (!fs.existsSync(dbDir)) {
    console.error('Database directory not found:', dbDir);
    process.exit(1);
}

const sqliteFiles = fs.readdirSync(dbDir).filter(file => file.endsWith('.sqlite') && file !== 'metadata.sqlite');

sqliteFiles.forEach(file => {
    const dbPath = path.join(dbDir, file);
    console.log(`\n========================================`);
    console.log(`Database file: ${file}`);
    try {
        const db = new DatabaseSync(dbPath);
        const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table';").all();
        console.log('Tables:', tables.map(t => t.name));
        
        if (tables.some(t => t.name === 'users')) {
            const users = db.prepare("SELECT username, display_name FROM users;").all();
            console.log('Users count:', users.length);
            console.log('Users:', users);
        }
        db.close();
    } catch (err) {
        console.error(`Error inspecting ${file}:`, err.message);
    }
});
