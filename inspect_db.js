const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dbDir = path.join(__dirname, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');

if (!fs.existsSync(dbDir)) {
    console.error('Database directory not found:', dbDir);
    process.exit(1);
}

const sqliteFiles = fs.readdirSync(dbDir).filter(file => file.endsWith('.sqlite'));

sqliteFiles.forEach(file => {
    const dbPath = path.join(dbDir, file);
    console.log(`\n========================================`);
    console.log(`Database file: ${file}`);
    try {
        const db = new DatabaseSync(dbPath);
        const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table';").all();
        console.log('Tables:', tables.map(t => t.name));
        
        if (tables.some(t => t.name === 'users')) {
            const users = db.prepare("SELECT username, display_name FROM users LIMIT 3;").all();
            console.log('Users (up to 3):', users);
        }
        db.close();
    } catch (err) {
        console.error(`Error inspecting ${file}:`, err.message);
    }
});
