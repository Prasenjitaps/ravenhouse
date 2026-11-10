const json = (data, status = 200) =>
    new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json' }
    });

function timingSafeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    let mismatch = a.length === b.length ? 0 : 1;
    if (mismatch) b = a;
    for (let i = 0; i < a.length; i++) {
        mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return mismatch === 0;
}

async function getAuthUsername(request, env) {
    const rawUsername = request.headers.get('X-Auth-Username')?.trim().toLowerCase();
    const token = request.headers.get('X-Auth-Password-Hash');
    if (!rawUsername || !token) return null;

    try {
        const [tokenUsername, expStr, sig] = token.split('.');
        const cleanRaw = rawUsername.replace(/^@/, '');
        const cleanToken = tokenUsername.replace(/^@/, '');
        if (cleanToken !== cleanRaw || Date.now() > parseInt(expStr, 10)) return null;

        const secret = env?.SESSION_SECRET || 'the_quiet_raven_secret_key_2026';
        const key = await crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(secret),
            { name: 'HMAC', hash: 'SHA-256' },
            false,
            ['sign']
        );
        const signed = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${tokenUsername}.${expStr}`));
        const expectedSig = Array.from(new Uint8Array(signed)).map(b => b.toString(16).padStart(2, '0')).join('');

        return timingSafeEqual(sig, expectedSig) ? cleanRaw : null;
    } catch {
        return null;
    }
}

async function authenticate(context) {
    const { env, request } = context;
    if (!env?.DB) return { error: json({ error: "Database binding 'DB' is missing." }, 500) };

    const user = await getAuthUsername(request, env);
    if (!user) return { error: json({ error: 'Unauthorized.' }, 401) };

    return { db: env.DB, user };
}

// SQL filter for recipient, handling leading '@' and Fateha's special reserve aliases
const RECIPIENT_FILTER = `(
    recipient_username = ? 
    OR recipient_username = ? 
    OR (recipient_username IN ('fateha_fate', '@fateha_fate') AND ? IN ('fateha_fate', '@fateha_fate', 'fatehacore', '@fatehacore'))
)`;

export async function onRequestGet(context) {
    const { db, user, error } = await authenticate(context);
    if (error) return error;

    try {
        const atUser = `@${user}`;
        const { results } = await db.prepare(`
            SELECT n.id, n.type, n.post_id as postId, n.is_read as isRead, n.created_at as createdAt,
                   n.sender_username as senderUsername,
                   COALESCE(w.author_name, u.display_name, n.sender_username) as senderDisplayName,
                   COALESCE(u.avatar_id, 'avatar-raven') as senderAvatarId,
                   p.title as postTitle, w.message as wishText
            FROM notifications n
            LEFT JOIN users u ON (n.sender_username = u.username OR n.sender_username = '@' || u.username)
            LEFT JOIN posts p ON n.post_id = p.id
            LEFT JOIN birthday_wishes w ON (n.type = 'wish' AND n.post_id = w.id)
            WHERE ${RECIPIENT_FILTER}
            ORDER BY n.created_at DESC
            LIMIT 50
        `).bind(user, atUser, user).all();

        const notifications = (results || []).map(r => ({ ...r, isRead: r.isRead === 1 }));
        const unreadCount = notifications.filter(n => !n.isRead).length;
        return json({ notifications, unreadCount });
    } catch (err) {
        return json({ error: err.message }, 500);
    }
}

export async function onRequestPost(context) {
    const { db, user, error } = await authenticate(context);
    if (error) return error;

    try {
        const { action, id } = await context.request.json();
        const atUser = `@${user}`;

        if (action === 'mark_read') {
            if (!id) return json({ error: 'Notification ID is required.' }, 400);
            await db.prepare(`UPDATE notifications SET is_read = 1 WHERE id = ? AND ${RECIPIENT_FILTER}`)
                .bind(id, user, atUser, user)
                .run();
        } else if (action === 'mark_all_read' || action === 'mark_all') {
            await db.prepare(`UPDATE notifications SET is_read = 1 WHERE ${RECIPIENT_FILTER}`)
                .bind(user, atUser, user)
                .run();
        } else {
            return json({ error: 'Invalid action.' }, 400);
        }

        return json({ success: true });
    } catch (err) {
        return json({ error: err.message }, 500);
    }
}

export async function onRequestDelete(context) {
    const { db, user, error } = await authenticate(context);
    if (error) return error;

    try {
        const atUser = `@${user}`;
        await db.prepare(`DELETE FROM notifications WHERE ${RECIPIENT_FILTER}`)
            .bind(user, atUser, user)
            .run();

        return json({ success: true });
    } catch (err) {
        return json({ error: err.message }, 500);
    }
}
