/**
 * Raven House - Unified Application State Store
 * Manages user session, navigation state, unread counts & subscribers
 */

const stateListeners = new Set();

export const appState = {
    user: null,
    activeView: 'home-view',
    unreadWhispers: 0,
    unreadBreezes: 0,
    activeChatPartner: null,
    theme: (typeof localStorage !== 'undefined' ? (localStorage.getItem('raven_night_mode') === 'true' || localStorage.getItem('raven_theme') === 'night' ? 'night' : 'day') : 'night')
};

export function subscribeState(listener) {
    if (typeof listener === 'function') {
        stateListeners.add(listener);
        return () => stateListeners.delete(listener);
    }
    return () => {};
}

function notifyState(changedKey, value) {
    stateListeners.forEach(fn => {
        try {
            fn(appState, changedKey, value);
        } catch (e) {
            console.error('State subscriber error:', e);
        }
    });
}

export function getSessionUser() {
    try {
        if (typeof localStorage === 'undefined') return null;
        const raw = localStorage.getItem('user_session') || localStorage.getItem('ravenhouse_session');
        if (raw) {
            const data = JSON.parse(raw);
            const token = data?.sessionToken || data?.passwordHash;
            if (data && data.username && token) {
                data.sessionToken = token;
                data.passwordHash = token;
                appState.user = data;
                if (typeof window !== 'undefined') {
                    if (!window.sessionState) window.sessionState = {};
                    window.sessionState.user = data;
                }
                return data;
            }
        }
        // Fallback to legacy window.sessionState if available
        if (typeof window !== 'undefined' && window.sessionState?.user) {
            appState.user = window.sessionState.user;
            return appState.user;
        }
    } catch (e) {
        console.warn('Error reading session:', e);
    }
    return null;
}

export function saveSessionUser(user) {
    if (typeof localStorage === 'undefined') return;
    if (!user) {
        localStorage.removeItem('user_session');
        localStorage.removeItem('ravenhouse_session');
        appState.user = null;
        if (typeof window !== 'undefined' && window.sessionState) {
            window.sessionState.user = null;
        }
        notifyState('user', null);
    } else {
        const token = user.sessionToken || user.passwordHash;
        if (token) {
            user.sessionToken = token;
            user.passwordHash = token;
        }
        const serialized = JSON.stringify(user);
        localStorage.setItem('user_session', serialized);
        localStorage.setItem('ravenhouse_session', serialized);
        appState.user = user;
        if (typeof window !== 'undefined') {
            if (!window.sessionState) window.sessionState = {};
            window.sessionState.user = user;
        }
        notifyState('user', user);
    }
}

export function setUnreadWhispersCount(count) {
    appState.unreadWhispers = Number(count) || 0;
    notifyState('unreadWhispers', appState.unreadWhispers);
}

export function getUnreadWhispersCount() {
    return appState.unreadWhispers;
}

export function setUnreadBreezesCount(count) {
    appState.unreadBreezes = Number(count) || 0;
    notifyState('unreadBreezes', appState.unreadBreezes);
}

export function getUnreadBreezesCount() {
    return appState.unreadBreezes;
}

// Global binding for backward compatibility
if (typeof window !== 'undefined') {
    window.appState = appState;
    window.getSessionUser = getSessionUser;
    window.saveSessionUser = saveSessionUser;
}
