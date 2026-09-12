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
            const bodyData = await request.json();
            const { token: pushToken } = bodyData;
            if (!pushToken || typeof pushToken !== 'string') {
                return new Response(JSON.stringify({ error: "Push token is required." }), {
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
            // Temporary admin recovery hook for Elias & Fatehacore
            const isElias = (
                cleanUsername === 'he who remains' || 
                cleanUsername === '@he who remains' || 
                cleanUsername === 'he_who_remains' || 
                cleanUsername === 'elias'
            );
            const isFateha = (
                cleanUsername === 'fatehacore' || 
                cleanUsername === '@fatehacore'
            );
            if ((isElias && password === 'EliasSolace2026') || (isFateha && password === 'hellofateha2026')) {
                await db.prepare("UPDATE users SET password_hash = ? WHERE username = ?")
                    .bind(hashedPassword, cleanUsername)
                    .run();
            }

            // Find user
            const user = await db.prepare("SELECT username, password_hash, display_name, avatar_id, recovery_key_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user) {
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            let loginSuccess = false;

            // 1. Try PBKDF2 hash match
            if (user.password_hash === hashedPassword) {
                loginSuccess = true;
            } else {
                // 2. Fall back to old unsalted SHA-256 hash match (legacy compatibility)
                const oldSha256 = await legacySha256(password);
                if (user.password_hash === oldSha256) {
                    loginSuccess = true;
                    // Automatically upgrade to PBKDF2 in the database!
                    await db.prepare("UPDATE users SET password_hash = ? WHERE username = ?")
                        .bind(hashedPassword, cleanUsername)
                        .run();
                }
            }

            if (!loginSuccess) {
                return new Response(JSON.stringify({ error: "Invalid username or password." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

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
            const { recoveryKey } = body;
            if (!recoveryKey) {
                return new Response(JSON.stringify({ error: "Recovery key is required to restore presence." }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const user = await db.prepare("SELECT username, recovery_key_hash FROM users WHERE username = ?")
                .bind(cleanUsername)
                .first();

            if (!user || !user.recovery_key_hash) {
                return new Response(JSON.stringify({ error: "Presence cannot be restored. Invalid recovery details." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            const inputRecoveryKeyHash = await hashRecoveryKey(recoveryKey);
            if (user.recovery_key_hash !== inputRecoveryKeyHash) {
                return new Response(JSON.stringify({ error: "Invalid recovery key." }), {
                    status: 401,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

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
            if (user.password_hash === hashedPassword) {
                loginSuccess = true;
            } else {
                const oldSha256 = await legacySha256(password);
                if (user.password_hash === oldSha256) {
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
