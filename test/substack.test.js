import { describe, it, expect } from 'vitest';

// Extracted Substack helpers mirroring Raven House logic
function calculateReadingTime(text) {
    if (!text || typeof text !== 'string') return 1;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(words / 200);
    return Math.max(1, minutes);
}

function isValidNewsletterEmail(email) {
    if (!email || typeof email !== 'string') return false;
    const clean = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(clean);
}

function formatRestackQuote(title, author, postId, origin = 'https://ravenhouse.pages.dev') {
    const postUrl = `${origin}/?post=${encodeURIComponent(postId)}`;
    return `✦ RESTACK FROM RAVEN HOUSE\n"${title}" by ${author}\nRead piece: ${postUrl}`;
}

function manageSubscriptions(currentSubs, targetUsername) {
    const key = targetUsername.toLowerCase().trim();
    const exists = currentSubs.includes(key);
    if (exists) {
        return {
            updatedSubs: currentSubs.filter(u => u !== key),
            isSubscribed: false
        };
    } else {
        return {
            updatedSubs: [...currentSubs, key],
            isSubscribed: true
        };
    }
}

describe('Substack Suite & Literary Reader Experience', () => {
    describe('calculateReadingTime', () => {
        it('should return 1 minute minimum for short texts or sparks', () => {
            expect(calculateReadingTime('A solitary raven on the chimney.')).toBe(1);
            expect(calculateReadingTime('')).toBe(1);
            expect(calculateReadingTime(null)).toBe(1);
        });

        it('should estimate reading time based on standard 200 wpm rate', () => {
            const words250 = new Array(250).fill('ink').join(' ');
            expect(calculateReadingTime(words250)).toBe(2);

            const words650 = new Array(650).fill('parchment').join(' ');
            expect(calculateReadingTime(words650)).toBe(4);
        });
    });

    describe('isValidNewsletterEmail', () => {
        it('should accept properly structured email addresses', () => {
            expect(isValidNewsletterEmail('scholar@parlour.org')).toBe(true);
            expect(isValidNewsletterEmail('poet.edgar@ravenhouse.io')).toBe(true);
            expect(isValidNewsletterEmail('reader+dispatches@library.ac.uk')).toBe(true);
        });

        it('should reject malformed emails', () => {
            expect(isValidNewsletterEmail('plainaddress')).toBe(false);
            expect(isValidNewsletterEmail('@missinguser.com')).toBe(false);
            expect(isValidNewsletterEmail('missingdomain@')).toBe(false);
            expect(isValidNewsletterEmail('spaces in@address.com')).toBe(false);
            expect(isValidNewsletterEmail('')).toBe(false);
            expect(isValidNewsletterEmail(null)).toBe(false);
        });
    });

    describe('formatRestackQuote', () => {
        it('should generate elegant restack dispatch with quote and permalink', () => {
            const formatted = formatRestackQuote('The Fall of the House of Usher', 'Edgar Allan Poe', 42);
            expect(formatted).toContain('✦ RESTACK FROM RAVEN HOUSE');
            expect(formatted).toContain('"The Fall of the House of Usher" by Edgar Allan Poe');
            expect(formatted).toContain('https://ravenhouse.pages.dev/?post=42');
        });
    });

    describe('manageSubscriptions', () => {
        it('should add author when not currently subscribed', () => {
            const initial = ['mary_shelley', 'lord_byron'];
            const result = manageSubscriptions(initial, 'edgar_poe');
            expect(result.isSubscribed).toBe(true);
            expect(result.updatedSubs).toEqual(['mary_shelley', 'lord_byron', 'edgar_poe']);
        });

        it('should toggle and remove author when already subscribed', () => {
            const initial = ['mary_shelley', 'lord_byron', 'edgar_poe'];
            const result = manageSubscriptions(initial, 'EDGAR_POE');
            expect(result.isSubscribed).toBe(false);
            expect(result.updatedSubs).toEqual(['mary_shelley', 'lord_byron']);
        });
    });
});
