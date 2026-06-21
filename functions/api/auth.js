async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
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
        const hashedPassword = await hashPassword(password);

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

            return new Response(JSON.stringify({
                user: {
                    username: cleanUsername,
                    displayName: displayName.trim(),
                    avatarId,
                    passwordHash: hashedPassword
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

            return new Response(JSON.stringify({
                user: {
                    username: user.username,
                    displayName: user.display_name,
                    avatarId: user.avatar_id,
                    passwordHash: user.password_hash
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
