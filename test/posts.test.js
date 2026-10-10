import { describe, it, expect } from 'vitest';

const ALLOWED_CATEGORIES = new Set([
    'Poetry',
    'Prose',
    'Thoughts',
    'Letters',
    'Whispers',
    'Chronicles',
    'Essays',
    'Fragments'
]);

const ALLOWED_FONTS = new Set([
    'font-garamond',
    'font-cormorant',
    'font-inter',
    'font-typewriter'
]);

const ALLOWED_THEMES = new Set([
    'theme-parchment',
    'theme-midnight',
    'theme-dusty-rose',
    'theme-forest'
]);

function validatePostPayload({ title, body, category, font, theme }) {
    const errors = [];

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
        errors.push('Title is required.');
    } else if (title.trim().length > 150) {
        errors.push('Title cannot exceed 150 characters.');
    }

    if (!body || typeof body !== 'string' || body.trim().length === 0) {
        errors.push('Body is required.');
    } else if (body.trim().length > 30000) {
        errors.push('Body exceeds maximum length.');
    }

    if (category && !ALLOWED_CATEGORIES.has(category)) {
        errors.push(`Invalid category: ${category}`);
    }

    if (font && !ALLOWED_FONTS.has(font)) {
        errors.push(`Invalid font family: ${font}`);
    }

    if (theme && !ALLOWED_THEMES.has(theme)) {
        errors.push(`Invalid theme: ${theme}`);
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

function generateExcerpt(body, maxLength = 160) {
    if (!body || typeof body !== 'string') return '';
    const clean = body.replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLength) return clean;
    return clean.slice(0, maxLength).trim() + '...';
}

describe('Posts & Literary Compositions Suite', () => {
    describe('validatePostPayload', () => {
        it('should accept valid post metadata', () => {
            const result = validatePostPayload({
                title: 'Ode to the Midnight Lamp',
                body: 'The flicker of tallow against oak panelling...',
                category: 'Poetry',
                font: 'font-garamond',
                theme: 'theme-midnight'
            });
            expect(result.valid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject posts missing title or body', () => {
            const noTitle = validatePostPayload({ title: '', body: 'Sample body text' });
            expect(noTitle.valid).toBe(false);
            expect(noTitle.errors).toContain('Title is required.');

            const noBody = validatePostPayload({ title: 'A Title', body: '   ' });
            expect(noBody.valid).toBe(false);
            expect(noBody.errors).toContain('Body is required.');
        });

        it('should reject overly long titles', () => {
            const longTitle = 'Raven '.repeat(40);
            const res = validatePostPayload({ title: longTitle, body: 'Short text' });
            expect(res.valid).toBe(false);
            expect(res.errors).toContain('Title cannot exceed 150 characters.');
        });

        it('should reject unwhitelisted categories, fonts, and themes', () => {
            const res = validatePostPayload({
                title: 'Valid Title',
                body: 'Valid Body',
                category: 'Cyberpunk',
                font: 'Comic-Sans',
                theme: 'Neon-Glow'
            });
            expect(res.valid).toBe(false);
            expect(res.errors).toContain('Invalid category: Cyberpunk');
            expect(res.errors).toContain('Invalid font family: Comic-Sans');
            expect(res.errors).toContain('Invalid theme: Neon-Glow');
        });
    });

    describe('generateExcerpt', () => {
        it('should retain short body intact', () => {
            const text = 'Under the arched window, ink dried slowly upon the page.';
            expect(generateExcerpt(text)).toBe(text);
        });

        it('should truncate at maxLength with clean ellipsis', () => {
            const longText = 'A'.repeat(200);
            const excerpt = generateExcerpt(longText, 50);
            expect(excerpt.length).toBe(53); // 50 chars + '...'
            expect(excerpt.endsWith('...')).toBe(true);
        });

        it('should handle falsy and empty inputs safely', () => {
            expect(generateExcerpt('')).toBe('');
            expect(generateExcerpt(null)).toBe('');
            expect(generateExcerpt(undefined)).toBe('');
        });
    });
});
