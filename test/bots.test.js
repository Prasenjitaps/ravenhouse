import { describe, it, expect } from 'vitest';
import { BOTS_REGISTRY } from '../src/data/bots-registry.js';
import { publishDailyBotPosts } from '../functions/api/bot-sync-helper.js';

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

    it('should publish 5 daily posts per day idempotently and advance each day', async () => {
        const posts = [];
        const comments = [];

        const mockDb = {
            prepare(sql) {
                return {
                    bind(...args) {
                        return {
                            async first() {
                                if (sql.includes('COUNT(*) as count FROM posts WHERE id LIKE')) {
                                    const prefix = args[0].replace('%', '');
                                    return { count: posts.filter(p => p.id.startsWith(prefix)).length };
                                }
                                if (sql.includes('SELECT 1 FROM posts WHERE id =')) {
                                    return posts.find(p => p.id === args[0]) ? { 1: 1 } : null;
                                }
                                return null;
                            },
                            async all() {
                                if (sql.includes('SELECT title FROM posts WHERE author_username =')) {
                                    return { results: posts.filter(p => p.author_username === args[0]) };
                                }
                                return { results: [] };
                            },
                            async run() {
                                if (sql.includes('INSERT OR IGNORE INTO posts')) {
                                    const [id, title, body, author_username, author_display_name, category, font, theme, likes_count, created_at] = args;
                                    if (!posts.some(p => p.id === id)) {
                                        posts.push({ id, title, body, author_username, author_display_name, category, font, theme, likes_count, created_at });
                                    }
                                } else if (sql.includes('INSERT OR IGNORE INTO comments')) {
                                    const [id, post_id, author_username, author_display_name, body, created_at] = args;
                                    if (!comments.some(c => c.id === id)) {
                                        comments.push({ id, post_id, author_username, author_display_name, body, created_at });
                                    }
                                }
                                return { success: true };
                            }
                        };
                    }
                };
            }
        };

        const day1 = Date.UTC(2026, 11, 1, 10, 0, 0);
        const day2 = day1 + 24 * 60 * 60 * 1000;

        const res1 = await publishDailyBotPosts(mockDb, { now: day1 });
        expect(res1.skipped).toBe(false);
        expect(res1.publishedPosts).toHaveLength(5);
        expect(res1.publishedComments.length).toBeGreaterThanOrEqual(5);

        // Re-running on the same day should be idempotent
        const res1Repeat = await publishDailyBotPosts(mockDb, { now: day1 + 3600 * 1000 });
        expect(res1Repeat.skipped).toBe(true);
        expect(res1Repeat.publishedPosts).toHaveLength(0);

        // Next day should publish the next 5 bots
        const res2 = await publishDailyBotPosts(mockDb, { now: day2 });
        expect(res2.skipped).toBe(false);
        expect(res2.publishedPosts).toHaveLength(5);
        expect(res2.dayCycle).not.toBe(res1.dayCycle);
    });
});
