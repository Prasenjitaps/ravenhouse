/**
 * Raven House - Unified Application State Store
 * Manages user session, navigation state, and unread counts
 */

export const appState = {
    user: null,
    activeView: 'home-view',
    unreadWhispers: 0,
    unreadBreezes: 0,
    activeChatPartner: null,
    theme: localStorage.getItem('raven_theme') || 'night'
};

export function getSessionUser() {
    try {
        const raw = localStorage.getItem('user_session');
        if (raw) {
            const data = JSON.parse(raw);
            if (data && data.username && data.sessionToken) {
                appState.user = data;
                return data;
            }
        }
    } catch (e) {
        console.warn('Error reading session:', e);
    }
    return null;
}

export function saveSessionUser(user) {
    if (!user) {
        localStorage.removeItem('user_session');
        appState.user = null;
    } else {
        localStorage.setItem('user_session', JSON.stringify(user));
        appState.user = user;
    }
}

export function setUnreadWhispersCount(count) {
    appState.unreadWhispers = count;
}

export function getUnreadWhispersCount() {
    return appState.unreadWhispers;
}

export function setUnreadBreezesCount(count) {
    appState.unreadBreezes = count;
}

export function getUnreadBreezesCount() {
    return appState.unreadBreezes;
}

// Global binding for backward compatibility
if (typeof window !== 'undefined') {
    window.appState = appState;
}
