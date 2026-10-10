import { describe, it, expect } from 'vitest';

// Emulate Cloudflare subtle crypto token generation
async function signToken(message, secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const signature = await crypto.subtle.sign(
        'HMAC',
        key,
        encoder.encode(message)
    );
    return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

function timingSafeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    let mismatch = a.length === b.length ? 0 : 1;
    if (mismatch) b = a;
    for (let i = 0; i < a.length; i++) {
        mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return mismatch === 0;
}

async function verifySessionToken(username, token, secret) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return false;
        const [tokenUsername, expirationStr, signature] = parts;
        
        if (tokenUsername !== username.toLowerCase()) return false;
        
        const expiration = parseInt(expirationStr, 10);
        if (isNaN(expiration) || Date.now() > expiration) return false;
        
        const payload = `${tokenUsername}.${expirationStr}`;
        const expectedSignature = await signToken(payload, secret);
        return timingSafeEqual(signature, expectedSignature);
    } catch (e) {
        return false;
    }
}

describe('Authentication & Session HMAC Tokens', () => {
    const secret = "test_secret_key_2026";
    const username = "nocturne_soul";

    it('should generate and verify a valid HMAC session token', async () => {
        const expiration = Date.now() + 1000 * 60 * 60; // 1 hour ahead
        const payload = `${username}.${expiration}`;
        const signature = await signToken(payload, secret);
        const token = `${username}.${expiration}.${signature}`;

        const isValid = await verifySessionToken(username, token, secret);
        expect(isValid).toBe(true);
    });

    it('should reject an expired session token', async () => {
        const expiration = Date.now() - 1000 * 60; // 1 minute in the past
        const payload = `${username}.${expiration}`;
        const signature = await signToken(payload, secret);
        const token = `${username}.${expiration}.${signature}`;

        const isValid = await verifySessionToken(username, token, secret);
        expect(isValid).toBe(false);
    });

    it('should reject a tampered signature', async () => {
        const expiration = Date.now() + 1000 * 60 * 60;
        const payload = `${username}.${expiration}`;
        const signature = await signToken(payload, secret);
        const tamperedToken = `${username}.${expiration}.${signature.slice(0, -2)}ff`;

        const isValid = await verifySessionToken(username, tamperedToken, secret);
        expect(isValid).toBe(false);
    });

    it('should reject a token issued for a different username', async () => {
        const expiration = Date.now() + 1000 * 60 * 60;
        const payload = `other_user.${expiration}`;
        const signature = await signToken(payload, secret);
        const token = `other_user.${expiration}.${signature}`;

        const isValid = await verifySessionToken(username, token, secret);
        expect(isValid).toBe(false);
    });

    it('should timing-safe compare matching and mismatched strings', () => {
        expect(timingSafeEqual("abc123xyz", "abc123xyz")).toBe(true);
        expect(timingSafeEqual("abc123xyz", "abc123xya")).toBe(false);
        expect(timingSafeEqual("abc", "abcdef")).toBe(false);
        expect(timingSafeEqual("", "")).toBe(true);
    });
});
