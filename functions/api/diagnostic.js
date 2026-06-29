export async function onRequestGet(context) {
    const db = context.env.DB;
    if (!db) {
        return new Response(JSON.stringify({ error: "DB binding is missing." }), { status: 500 });
    }
    try {
        const { results } = await db.prepare("SELECT username, display_name FROM users ORDER BY created_at DESC").all();
        return new Response(JSON.stringify(results, null, 2), {
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
