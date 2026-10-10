/**
 * Raven House - Core API Client
 * Clean, lightweight HTTP client with automatic auth headers & error handling
 */

export function getAuthHeaders() {
    try {
        const raw = localStorage.getItem('user_session');
        if (raw) {
            const user = JSON.parse(raw);
            if (user && user.username && user.sessionToken) {
                return {
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.sessionToken
                };
            }
        }
    } catch (e) {
        // Fallback to memory state if available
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
