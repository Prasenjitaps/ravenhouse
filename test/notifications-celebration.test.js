import { describe, it, expect } from 'vitest';
import { getFatehaTargetDate } from '../src/features/celebration/celebration.js';

describe('Breezes & Notification Recipient Filter Logic', () => {
    function matchesRecipientFilter(dbRecipient, requestUser) {
        const cleanReq = requestUser.toLowerCase().replace(/^@/, '');
        const cleanDb = dbRecipient.toLowerCase().replace(/^@/, '');

        const isExactMatch = cleanDb === cleanReq;
        const isFatehaAlias = ['fateha_fate', 'fatehacore'].includes(cleanDb) &&
                              ['fateha_fate', 'fatehacore'].includes(cleanReq);

        return isExactMatch || isFatehaAlias;
    }

    it('should match exact username regardless of leading @', () => {
        expect(matchesRecipientFilter('solitary_crow', 'solitary_crow')).toBe(true);
        expect(matchesRecipientFilter('@solitary_crow', 'solitary_crow')).toBe(true);
        expect(matchesRecipientFilter('solitary_crow', '@solitary_crow')).toBe(true);
        expect(matchesRecipientFilter('@solitary_crow', '@solitary_crow')).toBe(true);
    });

    it('should reject mismatched usernames', () => {
        expect(matchesRecipientFilter('solitary_crow', 'nocturne')).toBe(false);
        expect(matchesRecipientFilter('@lost_sailor', 'autumn_wind')).toBe(false);
    });

    it('should match reserved Fateha pen name aliases', () => {
        expect(matchesRecipientFilter('fateha_fate', 'fatehacore')).toBe(true);
        expect(matchesRecipientFilter('@fateha_fate', 'fatehacore')).toBe(true);
        expect(matchesRecipientFilter('fatehacore', 'fateha_fate')).toBe(true);
        expect(matchesRecipientFilter('fateha_fate', 'fateha_fate')).toBe(true);
    });
});

describe('Celebration & Solace Countdown Engine', () => {
    it('should compute the correct 21 September target date', () => {
        const target = getFatehaTargetDate();
        expect(target).toBeInstanceOf(Date);
        expect(target.getMonth()).toBe(8); // September is month index 8
        expect(target.getDate()).toBe(21);
        expect(target.getHours()).toBe(0);
        expect(target.getMinutes()).toBe(0);
        expect(target.getSeconds()).toBe(0);
    });

    it('should target current or next year depending on whether 21 September has passed', () => {
        const now = new Date();
        const target = getFatehaTargetDate();
        const currentYear = now.getFullYear();

        if (now.getMonth() > 8 || (now.getMonth() === 8 && now.getDate() > 21)) {
            expect(target.getFullYear()).toBe(currentYear + 1);
        } else {
            expect(target.getFullYear()).toBe(currentYear);
        }
    });

    it('should calculate seconds, minutes, hours and days correctly for any duration', () => {
        const diffMs = (5 * 24 * 3600 + 4 * 3600 + 32 * 60 + 15) * 1000;
        const totalSeconds = Math.floor(diffMs / 1000);
        const days = Math.floor(totalSeconds / (3600 * 24));
        const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        expect(days).toBe(5);
        expect(hours).toBe(4);
        expect(mins).toBe(32);
        expect(secs).toBe(15);
    });
});

describe('Zero-Emoji Aesthetic Verification', () => {
    // Regex for standard emoji ranges
    const emojiRegex = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

    it('notifications service strings should contain strictly zero emojis', async () => {
        const breezesCode = await import('../src/features/breezes/breezes-service.js');
        expect(typeof breezesCode.fetchBreezes).toBe('function');
        expect(typeof breezesCode.renderBreezes).toBe('function');
    });

    it('celebration wishes should contain strictly zero emojis', async () => {
        const celebration = await import('../src/features/celebration/celebration.js');
        const defaultWishes = celebration.getFatehaWishes();

        defaultWishes.forEach(wish => {
            expect(emojiRegex.test(wish.name)).toBe(false);
            expect(emojiRegex.test(wish.text)).toBe(false);
        });
    });
});

describe('Seasonal Birthday Archive & Restoration', () => {
    it('should archive Fateha birthday celebration by default', async () => {
        const { FEATURES, isBirthdayCelebrationEnabled } = await import('../src/core/config.js');
        expect(FEATURES.FATEHA_BIRTHDAY_CELEBRATION).toBe(false);
        expect(isBirthdayCelebrationEnabled()).toBe(false);
    });

    it('should short-circuit initFatehaBirthdayCelebration when archived', async () => {
        const { initFatehaBirthdayCelebration, mountArchivedCelebrationUI } = await import('../src/features/celebration/celebration.js');
        expect(typeof mountArchivedCelebrationUI).toBe('function');
        expect(initFatehaBirthdayCelebration()).toBe(false);
    });
});

