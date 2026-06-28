async function hashPassword(password, username) {
    const encoder = new TextEncoder();
    // Unique salt per user based on username
    const salt = encoder.encode(username.toLowerCase() + "raven_house_pepper_2026");
    const passwordKey = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveBits', 'deriveKey']
    );
    const derivedBits = await crypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: 50000,
            hash: 'SHA-256'
        },
        passwordKey,
        256 // Derived key length in bits (32 bytes)
    );
    return Array.from(new Uint8Array(derivedBits))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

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

async function generateSessionToken(username, secret) {
    const expiration = Date.now() + (30 * 24 * 60 * 60 * 1000); // 30-day session
    const payload = `${username.toLowerCase()}.${expiration}`;
    const signature = await signToken(payload, secret);
    return `${payload}.${signature}`;
}

export async function onRequestPost(context) {
    const { env, request } = context;
    const db = env.DB;

    if (!db) {
        return new Response(JSON.stringify({ error: "Database binding 'DB' is missing." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const body = await request.json();
        const { action, username, password } = body;

        if (!username || !password) {
            return new Response(JSON.stringify({ error: "Username and password are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const cleanUsername = username.trim().toLowerCase();
        const hashedPassword = await hashPassword(password, cleanUsername);

        if (action === 'register') {
            const { displayName, avatarId, turnstileToken } = body;
            
            // Verify Turnstile response if secret key is configured
            if (env.TURNSTILE_SECRET_KEY) {
                if (!turnstileToken) {
                    return new Response(JSON.stringify({ error: "Please complete the security challenge." }), {
                        status: 400,
                        headers: { 'Content-Type': 'application/json' }
                    });
                }
                
                try {
                    const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: `secret=${encodeURIComponent(env.TURNSTILE_SECRET_KEY)}&response=${encodeURIComponent(turnstileToken)}`
                    });
                    
                    const verifyResult = await verifyResponse.json();
                    if (!verifyResult.success) {
                        return new Response(JSON.stringify({ error: "Failed security verification. Are you a spirit?" }), {
                            status: 400,
                            headers: { 'Content-Type': 'application/json' }
                        });
                    }
                } catch (verifyErr) {
                    return new Response(JSON.stringify({ error: "Security check error: " + verifyErr.message }), {
                        status: 500,
                        headers: { 'Content-Type': 'application/json' }
                    });
                }
            }

            if (!displayName || !avatarId) {
                return new Response(JSON.stringify({ error: "Display name and avatar selection are required." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Check if user already exists
            const existingUser = await db.prepare("SELECT username FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (existingUser) {
                return new Response(JSON.stringify({ error: "Username is already taken." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Insert new user
            await db.prepare("INSERT INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES (?, ?, ?, ?, ?)")
                .bind(cleanUsername, hashedPassword, displayName.trim(), avatarId, Date.now())
                .run();

            // Generate signed stateless session token
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            const sessionToken = await generateSessionToken(cleanUsername, secret);

            return new Response(JSON.stringify({
                user: {
                    username: cleanUsername,
                    displayName: displayName.trim(),
                    avatarId,
                    passwordHash: sessionToken // Client stores session token, not permanent password hash
                }
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else if (action === 'login') {
            // Find user
            const user = await db.prepare("SELECT username, password_hash, display_name, avatar_id FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user || user.password_hash !== hashedPassword) {
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Generate signed stateless session token
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            const sessionToken = await generateSessionToken(user.username, secret);

            return new Response(JSON.stringify({
                user: {
                    username: user.username,
                    displayName: user.display_name,
                    avatarId: user.avatar_id,
                    passwordHash: sessionToken // Client stores session token, not permanent password hash
                }
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else {
            return new Response(JSON.stringify({ error: "Invalid action." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
