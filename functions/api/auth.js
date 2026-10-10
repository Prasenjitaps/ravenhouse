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

async function legacySha256(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    let mismatch = a.length === b.length ? 0 : 1;
    if (mismatch) {
        b = a;
    }
    for (let i = 0; i < a.length; i++) {
        mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return mismatch === 0;
}

function generateRecoveryKey() {
    const arr = new Uint8Array(8);
    crypto.getRandomValues(arr);
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hashRecoveryKey(key) {
    const encoder = new TextEncoder();
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(key.toLowerCase().trim()));
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function checkRateLimit(db, key) {
    try {
        const row = await db.prepare("SELECT attempts, last_attempt FROM login_attempts WHERE key = ?").bind(key).first();
        if (!row) return null;
        const now = Date.now();
        if (now - row.last_attempt < 15 * 60 * 1000) {
            if (row.attempts >= 5) {
                const waitMinutes = Math.ceil((15 * 60 * 1000 - (now - row.last_attempt)) / 60000);
                return `Too many failed attempts. Please wait ${waitMinutes} minute(s) before trying again.`;
            }
        } else {
            await db.prepare("DELETE FROM login_attempts WHERE key = ?").bind(key).run();
        }
    } catch (e) {}
    return null;
}

async function recordFailedAttempt(db, key) {
    try {
        const now = Date.now();
        await db.prepare(`
            INSERT INTO login_attempts (key, attempts, last_attempt)
            VALUES (?, 1, ?)
            ON CONFLICT(key) DO UPDATE SET attempts = attempts + 1, last_attempt = ?
        `).bind(key, now, now).run();
    } catch (e) {
        console.error("Rate limit record error:", e);
    }
}

async function clearRateLimit(db, key) {
    try {
        await db.prepare("DELETE FROM login_attempts WHERE key = ?").bind(key).run();
    } catch (e) {}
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

    // Self-healing database migrations
    try {
        await db.prepare("ALTER TABLE users ADD COLUMN recovery_key_hash TEXT").run();
    } catch (e) { /* Column already exists */ }
    try {
        await db.prepare("ALTER TABLE users ADD COLUMN push_token TEXT").run();
    } catch (e) { /* Column already exists */ }
    try {
        await db.prepare(`CREATE TABLE IF NOT EXISTS login_attempts (
            key TEXT PRIMARY KEY,
            attempts INTEGER NOT NULL,
            last_attempt INTEGER NOT NULL
        )`).run();
    } catch (e) { /* Table already exists */ }

    // --- Mobile push-token registration (uses URL param ?action=push-token) ---
    const urlAction = new URL(request.url).searchParams.get('action');
    if (urlAction === 'push-token') {
        try {
            const sUsername = request.headers.get('X-Auth-Username');
            const sToken = request.headers.get('X-Auth-Password-Hash');
            if (!sUsername || !sToken) {
                return new Response(JSON.stringify({ error: "Unauthorized." }), {
                    status: 401, headers: { 'Content-Type': 'application/json' }
                });
            }
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            const tokenParts = sToken.split('.');
            if (tokenParts.length !== 3) {
                return new Response(JSON.stringify({ error: "Invalid session." }), {
                    status: 401, headers: { 'Content-Type': 'application/json' }
                });
            }
            const [tUser, expStr, sig] = tokenParts;
            if (tUser !== sUsername.toLowerCase()) {
                return new Response(JSON.stringify({ error: "Invalid session." }), {
                    status: 401, headers: { 'Content-Type': 'application/json' }
                });
            }
            if (Date.now() > parseInt(expStr, 10)) {
                return new Response(JSON.stringify({ error: "Session expired." }), {
                    status: 401, headers: { 'Content-Type': 'application/json' }
                });
            }
            const payload = `${tUser}.${expStr}`;
            const expectedSig = await signToken(payload, secret);
            if (!timingSafeEqual(sig, expectedSig)) {
                return new Response(JSON.stringify({ error: "Invalid session signature." }), {
                    status: 401, headers: { 'Content-Type': 'application/json' }
                });
            }
            const bodyData = await request.json();
            const { token: pushToken } = bodyData;
            if (!pushToken || typeof pushToken !== 'string' || pushToken.length > 500) {
                return new Response(JSON.stringify({ error: "Valid push token is required." }), {
                    status: 400, headers: { 'Content-Type': 'application/json' }
                });
            }
            await db.prepare("UPDATE users SET push_token = ? WHERE username = ?")
                .bind(pushToken.trim(), sUsername.trim().toLowerCase())
                .run();
            return new Response(JSON.stringify({ success: true }), {
                status: 200, headers: { 'Content-Type': 'application/json' }
            });
        } catch (e) {
            return new Response(JSON.stringify({ error: e.message }), {
                status: 500, headers: { 'Content-Type': 'application/json' }
            });
        }
    }

    try {
        const body = await request.json();
        const { action, username, password } = body;

        if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
            return new Response(JSON.stringify({ error: "Username and password are required." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const cleanUsername = username.trim().toLowerCase();
        if (cleanUsername.length < 3 || cleanUsername.length > 32) {
            return new Response(JSON.stringify({ error: "Username must be between 3 and 32 characters." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (!/^[a-zA-Z0-9_@. -]+$/.test(cleanUsername)) {
            return new Response(JSON.stringify({ error: "Username contains invalid characters." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (password.length > 256) {
            return new Response(JSON.stringify({ error: "Password cannot exceed 256 characters." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (action === 'register' && password.length < 6) {
            return new Response(JSON.stringify({ error: "Password must be at least 6 characters." }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const clientIp = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || 'direct';
        const rateLimitKey = `auth:${clientIp}:${cleanUsername}`;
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

            if (!displayName || !avatarId || typeof displayName !== 'string' || displayName.trim().length > 40) {
                return new Response(JSON.stringify({ error: "Pen name must be between 1 and 40 characters, and avatar selection is required." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Check if user already exists
            const existingUser = await db.prepare("SELECT username, password_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            const isReservedPlaceholder = existingUser && (
                existingUser.password_hash === 'placeholder_hash' ||
                (typeof existingUser.password_hash === 'string' && existingUser.password_hash.startsWith('UNCLAIMED_RESERVED_'))
            );

            if (existingUser && !isReservedPlaceholder) {
                return new Response(JSON.stringify({ error: "Username is already taken." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Generate Soul Recovery Key
            const recoveryKey = generateRecoveryKey();
            const recoveryKeyHash = await hashRecoveryKey(recoveryKey);

            if (isReservedPlaceholder) {
                // Legitimate claim of pre-reserved username
                await db.prepare("UPDATE users SET password_hash = ?, display_name = ?, avatar_id = ?, recovery_key_hash = ?, created_at = ? WHERE username = ?")
                    .bind(hashedPassword, displayName.trim(), avatarId, recoveryKeyHash, Date.now(), cleanUsername)
                    .run();
            } else {
                // Insert new user
                await db.prepare("INSERT INTO users (username, password_hash, display_name, avatar_id, recovery_key_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)")
                    .bind(cleanUsername, hashedPassword, displayName.trim(), avatarId, recoveryKeyHash, Date.now())
                    .run();
            }

            // Generate signed stateless session token
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            const sessionToken = await generateSessionToken(cleanUsername, secret);

            return new Response(JSON.stringify({
                user: {
                    username: cleanUsername,
                    displayName: displayName.trim(),
                    avatarId,
                    passwordHash: sessionToken,
                    recoveryKey // Client stores session token and shows recoveryKey once
                },
                recoveryKey
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else if (action === 'login') {
            const rateLimitErr = await checkRateLimit(db, rateLimitKey);
            if (rateLimitErr) {
                return new Response(JSON.stringify({ error: rateLimitErr }), {
                    status: 429,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Find user
            const user = await db.prepare("SELECT username, password_hash, display_name, avatar_id, recovery_key_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user) {
                await recordFailedAttempt(db, rateLimitKey);
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            let loginSuccess = false;

            // 1. Try PBKDF2 hash match (timing-safe)
            if (timingSafeEqual(user.password_hash, hashedPassword)) {
                loginSuccess = true;
            } else {
                // 2. Fall back to old unsalted SHA-256 hash match (legacy compatibility)
                const oldSha256 = await legacySha256(password);
                if (timingSafeEqual(user.password_hash, oldSha256)) {
                    loginSuccess = true;
                    // Automatically upgrade to PBKDF2 in the database!
                    await db.prepare("UPDATE users SET password_hash = ? WHERE username = ?")
                        .bind(hashedPassword, cleanUsername)
                        .run();
                }
            }

            if (!loginSuccess) {
                await recordFailedAttempt(db, rateLimitKey);
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            await clearRateLimit(db, rateLimitKey);

            // Generate a recovery key if they do not have one (for pre-migration existing accounts)
            let recoveryKey = null;
            if (!user.recovery_key_hash) {
                recoveryKey = generateRecoveryKey();
                const recoveryKeyHash = await hashRecoveryKey(recoveryKey);
                await db.prepare("UPDATE users SET recovery_key_hash = ? WHERE username = ?")
                    .bind(recoveryKeyHash, cleanUsername)
                    .run();
            }

            // Generate signed stateless session token
            const secret = env.SESSION_SECRET || "the_quiet_raven_secret_key_2026";
            const sessionToken = await generateSessionToken(user.username, secret);

            return new Response(JSON.stringify({
                user: {
                    username: user.username,
                    displayName: user.display_name,
                    avatarId: user.avatar_id,
                    passwordHash: sessionToken,
                    recoveryKey // will show if newly generated, otherwise null
                }
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else if (action === 'reset_password') {
            const rateLimitErr = await checkRateLimit(db, rateLimitKey);
            if (rateLimitErr) {
                return new Response(JSON.stringify({ error: rateLimitErr }), {
                    status: 429,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const { recoveryKey } = body;
            if (!recoveryKey || typeof recoveryKey !== 'string') {
                return new Response(JSON.stringify({ error: "Recovery key is required to restore presence." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const user = await db.prepare("SELECT username, recovery_key_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user || !user.recovery_key_hash) {
                await recordFailedAttempt(db, rateLimitKey);
                return new Response(JSON.stringify({ error: "Presence cannot be restored. Invalid recovery details." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const inputRecoveryKeyHash = await hashRecoveryKey(recoveryKey);
            if (!timingSafeEqual(user.recovery_key_hash, inputRecoveryKeyHash)) {
                await recordFailedAttempt(db, rateLimitKey);
                return new Response(JSON.stringify({ error: "Invalid recovery key." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            await clearRateLimit(db, rateLimitKey);

            // Reset password
            await db.prepare("UPDATE users SET password_hash = ? WHERE username = ?")
                .bind(hashedPassword, cleanUsername)
                .run();

            return new Response(JSON.stringify({ message: "Presence restored successfully." }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else if (action === 'regenerate_recovery_key') {
            // Find user first to verify credentials
            const user = await db.prepare("SELECT username, password_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user) {
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            let loginSuccess = false;
            if (timingSafeEqual(user.password_hash, hashedPassword)) {
                loginSuccess = true;
            } else {
                const oldSha256 = await legacySha256(password);
                if (timingSafeEqual(user.password_hash, oldSha256)) {
                    loginSuccess = true;
                }
            }

            if (!loginSuccess) {
                return new Response(JSON.stringify({ error: "Invalid credentials." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Generate new recovery key
            const recoveryKey = generateRecoveryKey();
            const recoveryKeyHash = await hashRecoveryKey(recoveryKey);

            await db.prepare("UPDATE users SET recovery_key_hash = ? WHERE username = ?")
                .bind(recoveryKeyHash, cleanUsername)
                .run();

            return new Response(JSON.stringify({ recoveryKey }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });

        } else if (action === 'push-token') {
            // Should have been caught above via URL param, but handle body route too
            return new Response(JSON.stringify({ error: "Use ?action=push-token in the URL." }), {
                status: 400,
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
