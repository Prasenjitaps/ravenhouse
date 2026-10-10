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

async function getAuthUsername(request, env) {
    const username = request.headers.get('X-Auth-Username');
    const token = request.headers.get('X-Auth-Password-Hash');
    if (!username || !token) return null;
    
    const secret = (env && env.SESSION_SECRET) || "the_quiet_raven_secret_key_2026";
    const isValid = await verifySessionToken(username, token, secret);
    return isValid ? username.trim().toLowerCase() : null;
}

// GET /api/avatar?key=<key> - Retrieve avatar from R2
export async function onRequestGet(context) {
    const { env, request } = context;
    const url = new URL(request.url);
    const key = url.searchParams.get('key');
    
    // Security: Validate key format to prevent path traversal or malformed keys
    if (!key || !/^[a-zA-Z0-9_\-\.\/]+$/.test(key) || key.includes('..') || key.startsWith('/')) {
        return new Response(JSON.stringify({ error: "Invalid or missing avatar key." }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    const bucket = env.ravenhouseavatars || env["ravenhouse-avatars"] || env.R2_BUCKET || env.STORAGE;
    if (!bucket) {
        return new Response(JSON.stringify({ error: "R2 Bucket binding is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const object = await bucket.get(key);
        if (!object) {
            return new Response("Avatar not found.", { status: 404 });
        }

        // Conditional GET check for instant edge 304 Not Modified
        const clientEtag = request.headers.get('if-none-match');
        if (clientEtag && object.httpEtag && clientEtag === object.httpEtag) {
            return new Response(null, { status: 304 });
        }

        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set('etag', object.httpEtag);
        headers.set('Content-Type', object.httpMetadata?.contentType || 'image/jpeg');
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
        headers.set('X-Content-Type-Options', 'nosniff');
        headers.set('Content-Security-Policy', "default-src 'none'");

        return new Response(object.body, { headers });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

// POST /api/avatar - Upload avatar to R2 and update D1 user profile
export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;
    const bucket = env.ravenhouseavatars || env["ravenhouse-avatars"] || env.R2_BUCKET || env.STORAGE;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    if (!bucket) {
        return new Response(JSON.stringify({ error: "R2 Bucket binding 'ravenhouseavatars' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const username = await getAuthUsername(request, env);
        if (!username) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const body = await request.json();
        const { image } = body;

        if (!image || !image.startsWith('data:image/')) {
            return new Response(JSON.stringify({ error: "Invalid image format. Expecting base64 Data URL." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const commaIdx = image.indexOf(',');
        if (commaIdx === -1) {
            return new Response(JSON.stringify({ error: "Malformed base64 image data." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const contentType = image.substring(5, commaIdx).split(';')[0].toLowerCase().trim();
        const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
        if (!ALLOWED_IMAGE_TYPES.has(contentType)) {
            return new Response(JSON.stringify({ error: "Only JPEG, PNG, WEBP, and GIF images are allowed." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        const base64Data = image.substring(commaIdx + 1);

        // Payload size protection: limit raw base64 data to ~4MB (~3MB binary)
        if (base64Data.length > 4 * 1024 * 1024) {
            return new Response(JSON.stringify({ error: "Avatar image exceeds 3MB limit." }), {
                status: 413,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        
        // Fast, clean conversion from base64 to binary Uint8Array
        const binaryBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));

        const rawExt = contentType.split('/')[1] || 'jpeg';
        const fileExt = rawExt.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5) || 'jpeg';
        const key = `avatar-${username}-${Date.now()}.${fileExt}`;

        // Save binary array to R2
        await bucket.put(key, binaryBytes.buffer, {
            httpMetadata: { contentType }
        });

        // Update user avatar_id in D1
        await db.prepare("UPDATE users SET avatar_id = ? WHERE username = ?")
            .bind(key, username)
            .run();

        return new Response(JSON.stringify({ success: true, avatarId: key }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
