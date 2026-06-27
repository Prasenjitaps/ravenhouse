const fs = require('path');
const fsPromises = require('fs').promises;
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const dbDir = path.join(__dirname, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');
const schemaPath = path.join(__dirname, 'schema.sql');

async function run() {
    if (!require('fs').existsSync(dbDir)) {
        console.error('Database directory not found:', dbDir);
        process.exit(1);
    }

    if (!require('fs').existsSync(schemaPath)) {
        console.error('schema.sql not found:', schemaPath);
        process.exit(1);
    }

    const schemaSql = await fsPromises.readFile(schemaPath, 'utf8');
    const sqliteFiles = require('fs').readdirSync(dbDir).filter(file => file.endsWith('.sqlite') && file !== 'metadata.sqlite');

    if (sqliteFiles.length === 0) {
        console.log('No D1 SQLite files found.');
        process.exit(0);
    }

    sqliteFiles.forEach(file => {
        const dbPath = path.join(dbDir, file);
        console.log(`Migrating database file: ${dbPath}`);
        try {
            const db = new DatabaseSync(dbPath);
            
            // Execute the entire schema.sql queries (split by semicolons to execute correctly if needed, or execute directly)
            // SQLite's exec can run multiple statements separated by semicolons.
            db.exec(schemaSql);
            console.log('  -> Schema applied successfully.');
            
            db.close();
        } catch (err) {
            console.error(`Error migrating ${file}:`, err.message);
        }
    });

    console.log('Migration completed successfully.');
}

run();
