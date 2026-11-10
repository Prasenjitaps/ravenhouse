/**
 * Raven House - Core API Client
 * Clean, lightweight HTTP client with automatic auth headers & error handling
 */

export function getAuthHeaders() {
    try {
        if (typeof localStorage !== 'undefined') {
            const raw = localStorage.getItem('user_session') || localStorage.getItem('ravenhouse_session');
            if (raw) {
                const user = JSON.parse(raw);
                const token = user?.sessionToken || user?.passwordHash;
                if (user && user.username && token) {
                    return {
                        'X-Auth-Username': user.username,
                        'X-Auth-Password-Hash': token
                    };
                }
            }
        }
        if (typeof window !== 'undefined' && window.sessionState?.user) {
            const u = window.sessionState.user;
            const token = u.sessionToken || u.passwordHash;
            if (u.username && token) {
                return {
                    'X-Auth-Username': u.username,
                    'X-Auth-Password-Hash': token
                };
            }
        }
    } catch (e) {
        // Fallback to empty
    }
    return {};
}

export async function apiRequest(endpoint, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...(options.headers || {})
    };

    const response = await fetch(endpoint, {
        ...options,
        headers
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const errorMsg = data.error || `HTTP error ${response.status}`;
        throw new Error(errorMsg);
    }

    return data;
}

export const api = {
    get: (url, opts) => apiRequest(url, { ...opts, method: 'GET' }),
    post: (url, body, opts) => apiRequest(url, { ...opts, method: 'POST', body: JSON.stringify(body) }),
    delete: (url, opts) => apiRequest(url, { ...opts, method: 'DELETE' })
};

if (typeof window !== 'undefined') {
    window.apiRequest = apiRequest;
    window.api = api;
}
