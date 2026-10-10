import { describe, it, expect } from 'vitest';
import { BOTS_REGISTRY } from '../src/data/bots-registry.js';

describe('Bot Writers Engine Suite (20 Indian Personas)', () => {
    it('should have exactly 20 registered bots', () => {
        expect(BOTS_REGISTRY).toHaveLength(20);
    });

    it('should have exactly 12 females and 8 males', () => {
        const females = BOTS_REGISTRY.filter(b => b.gender === 'female');
        const males = BOTS_REGISTRY.filter(b => b.gender === 'male');

        expect(females).toHaveLength(12);
        expect(males).toHaveLength(8);
    });

    it('should distribute bots evenly across 4-day cycle (5 bots per day)', () => {
        const dayCounts = { 0: 0, 1: 0, 2: 0, 3: 0 };
        BOTS_REGISTRY.forEach(bot => {
            dayCounts[bot.scheduleDay]++;
        });

        expect(dayCounts[0]).toBe(5);
        expect(dayCounts[1]).toBe(5);
        expect(dayCounts[2]).toBe(5);
        expect(dayCounts[3]).toBe(5);
    });

    it('should have unique usernames and display names', () => {
        const usernames = new Set(BOTS_REGISTRY.map(b => b.username));
        const displayNames = new Set(BOTS_REGISTRY.map(b => b.displayName));

        expect(usernames.size).toBe(20);
        expect(displayNames.size).toBe(20);
    });

    it('should include user-requested names Arzoo was here and Ishiii', () => {
        const arzoo = BOTS_REGISTRY.find(b => b.displayName === 'Arzoo was here');
        const ishiii = BOTS_REGISTRY.find(b => b.displayName === 'Ishiii');

        expect(arzoo).toBeDefined();
        expect(arzoo.username).toBe('arzoo_was_here');
        expect(ishiii).toBeDefined();
        expect(ishiii.username).toBe('ishiii_');
    });

    it('should assign authentic late-night posting hours (11 PM - 5 AM)', () => {
        BOTS_REGISTRY.forEach(bot => {
            // Hours should be late night / early morning (0, 1, 2, 3, 4, or 23)
            const isLateNight = bot.postHour <= 5 || bot.postHour === 23;
            expect(isLateNight).toBe(true);
            expect(bot.postMinute).toBeGreaterThanOrEqual(0);
            expect(bot.postMinute).toBeLessThan(60);
        });
    });

    it('should contain rich library of melancholic posts and comments for every bot', () => {
        BOTS_REGISTRY.forEach(bot => {
            expect(bot.posts.length).toBeGreaterThanOrEqual(3);
            expect(bot.comments.length).toBeGreaterThanOrEqual(3);

            bot.posts.forEach(p => {
                expect(p.title.length).toBeGreaterThan(3);
                expect(p.body.length).toBeGreaterThan(20);
            });
        });
    });
});
