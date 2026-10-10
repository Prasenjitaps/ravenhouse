// Unified Cloudflare R2 Storage API for Raven House
// Manages avatars, postcard keepsakes, artwork media, and database/journal snapshots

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

function getR2Bucket(env) {
    return env.STORAGE || env.ravenhouseavatars || env["ravenhouse-avatars"] || env.R2_BUCKET || null;
}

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

// GET /api/storage?key=<key> or GET /api/storage?action=backups
export async function onRequestGet(context) {
    const { env, request } = context;
    const url = new URL(request.url);
    const key = url.searchParams.get('key');
    const action = url.searchParams.get('action');

    const bucket = getR2Bucket(env);
    if (!bucket) {
        return new Response(JSON.stringify({ error: "R2 storage binding is not configured." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    // Action: List user backups
    if (action === 'backups') {
        const username = await getAuthUsername(request, env);
        if (!username) {
            return new Response(JSON.stringify({ error: "Unauthorized." }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        try {
            const listPrefix = `backups/${username}/`;
            const listed = await bucket.list({ prefix: listPrefix, limit: 50 });
            const backups = listed.objects.map(obj => ({
                key: obj.key,
                size: obj.size,
                uploaded: obj.uploaded ? obj.uploaded.toISOString() : null,
                etag: obj.httpEtag
            }));

            return new Response(JSON.stringify({ backups }), {
                status: 200,
                headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
            });
        } catch (err) {
            return new Response(JSON.stringify({ error: err.message }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            });
        }
    }

    // Security: Validate key
    if (!key || typeof key !== 'string') {
        return new Response(JSON.stringify({ error: "Missing storage key parameter." }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    const cleanKey = key.trim();
    if (cleanKey.startsWith('/') || cleanKey.includes('..') || !/^[a-zA-Z0-9_\-\.\/]+$/.test(cleanKey)) {
        return new Response(JSON.stringify({ error: "Invalid storage key format." }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    // Privacy protection for private backups
    if (cleanKey.startsWith('backups/')) {
        const username = await getAuthUsername(request, env);
        const parts = cleanKey.split('/');
        const owner = parts[1];
        if (!username || username !== owner) {
            return new Response(JSON.stringify({ error: "Access denied to requested private archive." }), {
                status: 403,
                headers: { 'Content-Type': 'application/json' }
            });
        }
    }

    try {
        const object = await bucket.get(cleanKey);
        if (!object) {
            return new Response("Object not found in R2 repository.", { status: 404 });
        }

        // Conditional GET check
        const clientEtag = request.headers.get('if-none-match');
        if (clientEtag && object.httpEtag && clientEtag === object.httpEtag) {
            return new Response(null, { status: 304 });
        }

        const headers = new Headers();
        object.writeHttpMetadata(headers);

        const contentType = object.httpMetadata?.contentType || inferContentType(cleanKey);
        headers.set('Content-Type', contentType);
        headers.set('X-Content-Type-Options', 'nosniff');
        if (object.httpEtag) headers.set('ETag', object.httpEtag);

        if (cleanKey.startsWith('backups/')) {
            headers.set('Cache-Control', 'private, no-cache, no-store');
        } else {
            headers.set('Cache-Control', 'public, max-age=31536000, immutable');
        }

        return new Response(object.body, { headers });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

// POST /api/storage - Unified asset and database snapshot uploader
export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;
    const bucket = getR2Bucket(env);

    if (!bucket) {
        return new Response(JSON.stringify({ error: "R2 storage binding is not configured." }), {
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

        const payload = await request.json();
        const type = String(payload.type || 'media').toLowerCase().trim();

        // 1. DATABASE SNAPSHOT / USER SANCTUARY BACKUP
        if (type === 'backup' || type === 'db') {
            if (!db) {
                return new Response(JSON.stringify({ error: "Database binding DB is missing for backup." }), {
                    status: 500,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Export user data into clean JSON
            const userRow = await db.prepare("SELECT username, display_name, avatar_id, created_at FROM users WHERE username = ?")
                .bind(username).first();
            
            const userPosts = await db.prepare("SELECT id, title, body, category, font, theme, image_path, likes_count, is_private, mood, created_at FROM posts WHERE author_username = ? ORDER BY created_at DESC")
                .bind(username).all();
            
            const userBookmarks = await db.prepare("SELECT b.post_id, p.title, p.author_display_name FROM bookmarks b JOIN posts p ON b.post_id = p.id WHERE b.username = ?")
                .bind(username).all();

            const snapshot = {
                sanctuary: "Raven House",
                version: "2.0",
                exportedAt: Date.now(),
                user: userRow || { username },
                posts: userPosts.results || [],
                bookmarks: userBookmarks.results || [],
                stats: {
                    totalPosts: (userPosts.results || []).length,
                    totalBookmarks: (userBookmarks.results || []).length
                }
            };

            const jsonStr = JSON.stringify(snapshot, null, 2);
            const key = `backups/${username}/sanctuary-snapshot-${Date.now()}.json`;

            await bucket.put(key, jsonStr, {
                httpMetadata: { contentType: 'application/json' }
            });

            return new Response(JSON.stringify({
                success: true,
                type: 'backup',
                key,
                url: `/api/storage?key=${encodeURIComponent(key)}`,
                postsCount: snapshot.stats.totalPosts,
                exportedAt: snapshot.exportedAt
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 2. AVATAR UPLOAD
        if (type === 'avatar') {
            const rawImage = payload.image || payload.data;
            if (!rawImage || typeof rawImage !== 'string' || !rawImage.startsWith('data:image/')) {
                return new Response(JSON.stringify({ error: "Invalid image format. Expecting base64 Data URL." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const commaIdx = rawImage.indexOf(',');
            if (commaIdx === -1) {
                return new Response(JSON.stringify({ error: "Malformed base64 image data." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const contentType = rawImage.substring(5, commaIdx).split(';')[0].toLowerCase().trim();
            const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
            if (!ALLOWED_IMAGE_TYPES.has(contentType)) {
                return new Response(JSON.stringify({ error: "Only JPEG, PNG, WEBP, and GIF images are allowed." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const base64Data = rawImage.substring(commaIdx + 1);
            if (base64Data.length > 4 * 1024 * 1024) {
                return new Response(JSON.stringify({ error: "Avatar image exceeds 3MB limit." }), {
                    status: 413,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const binaryBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
            const rawExt = contentType.split('/')[1] || 'jpeg';
            const fileExt = rawExt.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5) || 'jpeg';
            const key = `avatars/avatar-${username}-${Date.now()}.${fileExt}`;

            await bucket.put(key, binaryBytes.buffer, {
                httpMetadata: { contentType }
            });

            if (db) {
                await db.prepare("UPDATE users SET avatar_id = ? WHERE username = ?")
                    .bind(key, username)
                    .run();
            }

            return new Response(JSON.stringify({
                success: true,
                type: 'avatar',
                key,
                avatarId: key,
                url: `/api/storage?key=${encodeURIComponent(key)}`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 3. POSTCARD KEEPSAKE & POSTCARD CANVAS EXPORT
        if (type === 'postcard') {
            const rawData = payload.image || payload.data;
            if (!rawData) {
                return new Response(JSON.stringify({ error: "Missing postcard data." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Binary image postcard
            if (typeof rawData === 'string' && rawData.startsWith('data:image/')) {
                const commaIdx = rawData.indexOf(',');
                const contentType = rawData.substring(5, commaIdx).split(';')[0].toLowerCase().trim();
                const base64Data = rawData.substring(commaIdx + 1);
                const binaryBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
                const fileExt = contentType.split('/')[1] || 'png';
                const key = `postcards/${username}/postcard-${Date.now()}.${fileExt}`;

                await bucket.put(key, binaryBytes.buffer, {
                    httpMetadata: { contentType }
                });

                return new Response(JSON.stringify({
                    success: true,
                    type: 'postcard',
                    key,
                    url: `/api/storage?key=${encodeURIComponent(key)}`
                }), {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Structured JSON postcard metadata keepsake
            const key = `postcards/${username}/keepsake-${Date.now()}.json`;
            const keepsakeStr = typeof rawData === 'string' ? rawData : JSON.stringify(rawData);
            await bucket.put(key, keepsakeStr, {
                httpMetadata: { contentType: 'application/json' }
            });

            return new Response(JSON.stringify({
                success: true,
                type: 'postcard',
                key,
                url: `/api/storage?key=${encodeURIComponent(key)}`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 4. ARTWORK / MEDIA ATTACHMENTS (for essays, poems, and chronicles)
        if (type === 'media' || type === 'artwork') {
            const rawImage = payload.image || payload.data;
            if (!rawImage || typeof rawImage !== 'string' || !rawImage.startsWith('data:image/')) {
                return new Response(JSON.stringify({ error: "Invalid artwork format. Expecting base64 Data URL." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const commaIdx = rawImage.indexOf(',');
            const contentType = rawImage.substring(5, commaIdx).split(';')[0].toLowerCase().trim();
            const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
            if (!ALLOWED_TYPES.has(contentType)) {
                return new Response(JSON.stringify({ error: "Only JPEG, PNG, WEBP, and GIF images are allowed." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const base64Data = rawImage.substring(commaIdx + 1);
            if (base64Data.length > 7 * 1024 * 1024) { // ~5MB
                return new Response(JSON.stringify({ error: "Artwork media exceeds 5MB limit." }), {
                    status: 413,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const binaryBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
            const rawExt = contentType.split('/')[1] || 'jpeg';
            const fileExt = rawExt.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5) || 'jpeg';
            const safeName = (payload.filename || 'creation').toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
            const key = `media/${username}/${Date.now()}-${safeName}.${fileExt}`;

            await bucket.put(key, binaryBytes.buffer, {
                httpMetadata: { contentType }
            });

            return new Response(JSON.stringify({
                success: true,
                type: 'media',
                key,
                url: `/api/storage?key=${encodeURIComponent(key)}`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({ error: "Unsupported upload type." }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
