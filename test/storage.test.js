import { describe, it, expect } from 'vitest';

// Extracted storage helper functions mirroring functions/api/storage.js
function inferContentType(key, fallback = 'application/octet-stream') {
    const lower = key.toLowerCase();
    if (lower.endsWith('.png')) return 'image/png';
    if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
    if (lower.endsWith('.webp')) return 'image/webp';
    if (lower.endsWith('.gif')) return 'image/gif';
    if (lower.endsWith('.svg')) return 'image/svg+xml';
    if (lower.endsWith('.json')) return 'application/json';
    if (lower.endsWith('.txt')) return 'text/plain; charset=utf-8';
    return fallback;
}

function isValidStorageKey(key) {
    if (!key || typeof key !== 'string') return false;
    const cleanKey = key.trim();
    if (cleanKey.startsWith('/') || cleanKey.includes('..') || !/^[a-zA-Z0-9_\-\.\/]+$/.test(cleanKey)) {
        return false;
    }
    return true;
}

function checkBackupAccess(cleanKey, authenticatedUsername) {
    if (!cleanKey.startsWith('backups/')) return true; // public or other namespaces
    const parts = cleanKey.split('/');
    const owner = parts[1];
    return Boolean(authenticatedUsername && authenticatedUsername === owner);
}

function sanitizeAttachmentFilename(filename) {
    return (filename || 'creation').toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
}

describe('Storage & R2 Object Validation Suite', () => {
    describe('inferContentType', () => {
        it('should accurately detect image MIME types', () => {
            expect(inferContentType('avatar-raven.png')).toBe('image/png');
            expect(inferContentType('postcards/card.jpg')).toBe('image/jpeg');
            expect(inferContentType('postcards/card.jpeg')).toBe('image/jpeg');
            expect(inferContentType('media/scenery.webp')).toBe('image/webp');
            expect(inferContentType('icons/seal.svg')).toBe('image/svg+xml');
        });

        it('should detect structured documents and fall back for unknowns', () => {
            expect(inferContentType('backups/sanctuary.json')).toBe('application/json');
            expect(inferContentType('notes/draft.txt')).toBe('text/plain; charset=utf-8');
            expect(inferContentType('archive/binary.bin')).toBe('application/octet-stream');
        });
    });

    describe('isValidStorageKey', () => {
        it('should permit valid namespaced storage keys', () => {
            expect(isValidStorageKey('avatars/avatar-alice-1700000.png')).toBe(true);
            expect(isValidStorageKey('postcards/alice/card-99.jpg')).toBe(true);
            expect(isValidStorageKey('backups/alice/sanctuary-snapshot.json')).toBe(true);
        });

        it('should reject path traversal attempts', () => {
            expect(isValidStorageKey('../etc/passwd')).toBe(false);
            expect(isValidStorageKey('avatars/../../secret.env')).toBe(false);
            expect(isValidStorageKey('/root/keys.txt')).toBe(false);
        });

        it('should reject invalid symbols and empty keys', () => {
            expect(isValidStorageKey('')).toBe(false);
            expect(isValidStorageKey(null)).toBe(false);
            expect(isValidStorageKey('avatars/<script>alert(1)</script>')).toBe(false);
            expect(isValidStorageKey('avatars/file with spaces.png')).toBe(false);
        });
    });

    describe('checkBackupAccess', () => {
        it('should grant access when authenticated user matches backup owner', () => {
            const key = 'backups/edgar_poe/snapshot-123.json';
            expect(checkBackupAccess(key, 'edgar_poe')).toBe(true);
        });

        it('should deny access when unauthenticated or mismatched user requests private backup', () => {
            const key = 'backups/edgar_poe/snapshot-123.json';
            expect(checkBackupAccess(key, null)).toBe(false);
            expect(checkBackupAccess(key, 'other_writer')).toBe(false);
        });

        it('should allow public objects through without backup restrictions', () => {
            const key = 'avatars/avatar-edgar_poe-123.png';
            expect(checkBackupAccess(key, 'anybody')).toBe(true);
            expect(checkBackupAccess(key, null)).toBe(true);
        });
    });

    describe('sanitizeAttachmentFilename', () => {
        it('should transform arbitrary string into clean slug', () => {
            expect(sanitizeAttachmentFilename('My Autumn Poem #1!'))
                .toBe('my-autumn-poem--1-');
            expect(sanitizeAttachmentFilename('a'.repeat(50)).length)
                .toBe(30);
            expect(sanitizeAttachmentFilename(''))
                .toBe('creation');
        });
    });
});
