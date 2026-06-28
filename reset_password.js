const fs = require('fs');
const path = require('path');
const { pbkdf2Sync } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

// Get arguments from CLI
const args = process.argv.slice(2);
if (args.length < 2) {
    console.log(`
Usage:
  node reset_password.js <username> <new_password>

Example:
  node reset_password.js lost_sailor mynewsecret123
`);
    process.exit(1);
}

const targetUsername = args[0].trim().toLowerCase();
const newPassword = args[1];

// Calculate PBKDF2 hash matching the app's Web Crypto configuration
function calculatePbkdf2(password, username) {
    const salt = Buffer.from(username.toLowerCase() + "raven_house_pepper_2026", 'utf8');
    const derivedKey = pbkdf2Sync(password, salt, 50000, 32, 'sha256');
    return derivedKey.toString('hex');
}

const hash = calculatePbkdf2(newPassword, targetUsername);

const dbDir = path.join(__dirname, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');

if (!fs.existsSync(dbDir)) {
    console.error('Database directory not found at:', dbDir);
    console.error('Make sure wrangler local dev server has been started at least once.');
    process.exit(1);
}

const sqliteFiles = fs.readdirSync(dbDir).filter(file => file.endsWith('.sqlite') && file !== 'metadata.sqlite');

if (sqliteFiles.length === 0) {
    console.log('No local SQLite databases found to update.');
    process.exit(0);
}

console.log(`Resetting password for username: "${targetUsername}"`);
console.log(`Computed PBKDF2 Hash: ${hash}\n`);

let updatedCount = 0;

sqliteFiles.forEach(file => {
    const dbPath = path.join(dbDir, file);
    try {
        const db = new DatabaseSync(dbPath);
        
        // Check if user exists first
        const user = db.prepare("SELECT username FROM users WHERE username = ?").bind(targetUsername).first();
        
        if (user) {
            db.prepare("UPDATE users SET password_hash = ? WHERE username = ?")
                .bind(hash, targetUsername)
                .run();
            console.log(`  [+] Successfully updated password in: ${file}`);
            updatedCount++;
        } else {
            console.log(`  [-] User not found in: ${file}`);
        }
        db.close();
    } catch (err) {
        console.error(`  [!] Error updating ${file}:`, err.message);
    }
});

if (updatedCount > 0) {
    console.log(`\n[+] Password reset successfully for "${targetUsername}" in ${updatedCount} local database file(s).`);
} else {
    console.log(`\n[-] Could not find user "${targetUsername}" in any local database files.`);
}

console.log(`\n========================================`);
console.log(`PRODUCTION CLOUDFLARE D1 INSTRUCTIONS`);
console.log(`========================================`);
console.log(`To apply this password update to your production D1 database, run:`);
console.log(`\nnpx wrangler d1 execute raven_house_db --remote --command "UPDATE users SET password_hash = '${hash}' WHERE username = '${targetUsername}';"\n`);

