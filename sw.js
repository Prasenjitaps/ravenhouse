self.addEventListener('push', function(event) {
    if (!event.data) {
        console.warn('Push event received with no data.');
        return;
    }

    try {
        const payload = event.data.json();
        const title = payload.title || 'Raven House';
        const options = {
            body: payload.body || '',
            icon: payload.icon || '/assets/logo.png',
            badge: '/assets/logo.png',
            data: payload.data || {}
        };

        event.waitUntil(
            self.registration.showNotification(title, options)
        );
    } catch (e) {
        // Fallback if payload is not JSON
        const text = event.data.text();
        event.waitUntil(
            self.registration.showNotification('Raven House', {
                body: text,
                icon: '/assets/logo.png',
                badge: '/assets/logo.png'
            })
        );
    }
});

self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    
    // Focus or open application window
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(function(clientList) {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if (client.url.includes(self.location.origin) && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/');
            }
        })
    );
});
