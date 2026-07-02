import { buildPushPayload } from '@block65/webcrypto-web-push';

export async function sendWebPushNotification(db, env, recipientUsername, title, body, extraData = {}) {
    const publicKey = env.VAPID_PUBLIC_KEY;
    const privateKey = env.VAPID_PRIVATE_KEY;
    const subject = env.VAPID_SUBJECT || "mailto:admin@ravenhouse.com";

    // If keys are not set, fail silently or log warning (avoids breaking local dev if keys aren't set)
    if (!publicKey || !privateKey) {
        console.warn("VAPID keys are missing from environment. Skipping Web Push notification.");
        return;
    }

    try {
        const cleanRecipient = recipientUsername.trim().toLowerCase();
        const subscriptions = await db.prepare("SELECT endpoint, p256dh, auth FROM web_subscriptions WHERE username = ?")
            .bind(cleanRecipient)
            .all();

        if (!subscriptions || !subscriptions.results || subscriptions.results.length === 0) {
            return;
        }

        const vapid = {
            subject,
            publicKey,
            privateKey
        };

        const pushPromises = subscriptions.results.map(async (row) => {
            const subscription = {
                endpoint: row.endpoint,
                keys: {
                    p256dh: row.p256dh,
                    auth: row.auth
                }
            };

            try {
                const payload = await buildPushPayload(
                    {
                        data: {
                            title,
                            body,
                            data: extraData
                        },
                        options: {
                            ttl: 86400 // 1 day
                        }
                    },
                    subscription,
                    vapid
                );

                const response = await fetch(subscription.endpoint, {
                    method: payload.method.toUpperCase(),
                    headers: payload.headers,
                    body: payload.body
                });

                // If subscription has expired or is invalid, remove it from D1
                if (response.status === 404 || response.status === 410) {
                    await db.prepare("DELETE FROM web_subscriptions WHERE endpoint = ?")
                        .bind(subscription.endpoint)
                        .run();
                    console.log(`Deleted expired Web Push subscription for endpoint: ${subscription.endpoint}`);
                }
            } catch (err) {
                console.error(`Failed to dispatch Web Push to endpoint ${subscription.endpoint}:`, err);
            }
        });

        // Resolve concurrently in a non-blocking way
        await Promise.allSettled(pushPromises);

    } catch (e) {
        console.error("Error in sendWebPushNotification helper:", e);
    }
}
