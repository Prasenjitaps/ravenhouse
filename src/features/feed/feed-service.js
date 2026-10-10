/**
 * Raven House - Feed & Sanctuary Service
 * Fetches posts, manages local SWR caching, likes, and bookmarks
 */

import { api } from '../../core/api.js';
import { getSessionUser } from '../../core/state.js';

export function loadCachedPosts() {
    try {
        const cached = localStorage.getItem('raven_cached_posts');
        if (cached) {
            const posts = JSON.parse(cached);
            if (Array.isArray(posts) && posts.length > 0) {
                if (window.db) window.db.creations = posts;
                if (typeof window.renderSanctuaryCards === 'function') {
                    window.renderSanctuaryCards();
                }
                return true;
            }
        }
    } catch (e) {
        console.warn("Could not read cached posts:", e);
    }
    return false;
}

export async function fetchPosts(skipCacheRender = false) {
    if (!skipCacheRender) {
        loadCachedPosts();
    }

    try {
        const user = getSessionUser();
        const headers = {};
        if (user && user.sessionToken) {
            headers['X-Auth-Username'] = user.username;
            headers['X-Auth-Password-Hash'] = user.sessionToken;
        }

        const res = await fetch('/api/posts', { headers });
        if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.posts)) {
                if (window.db) window.db.creations = data.posts;
                try {
                    localStorage.setItem('raven_cached_posts', JSON.stringify(data.posts));
                } catch (e) {}
                if (typeof window.renderSanctuaryCards === 'function') {
                    window.renderSanctuaryCards();
                }
            }
        }
    } catch (err) {
        console.warn("Posts API fetch failed (offline or local server). Preserving cards.");
    }
}

export async function toggleLike(cardId) {
    const user = getSessionUser();
    if (!user) {
        alert("Please enter the house (login) before liking expressions.");
        if (typeof window.openAuthModal === 'function') window.openAuthModal();
        return;
    }

    try {
        const res = await fetch('/api/likes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.sessionToken
            },
            body: JSON.stringify({ postId: cardId })
        });

        if (res.ok) {
            const data = await res.json();
            if (window.db && Array.isArray(window.db.creations)) {
                const card = window.db.creations.find(c => c.id === cardId);
                if (card) {
                    card.liked = data.liked;
                    card.likes = data.likes;
                    if (typeof window.renderSanctuaryCards === 'function') {
                        window.renderSanctuaryCards();
                    }
                }
            }
        }
    } catch (err) {
        console.error("Error toggling like:", err);
    }
}

export async function toggleBookmark(cardId) {
    const user = getSessionUser();
    if (!user) {
        alert("Please enter the house (login) before bookmarking expressions.");
        if (typeof window.openAuthModal === 'function') window.openAuthModal();
        return;
    }

    try {
        const res = await fetch('/api/bookmarks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.sessionToken
            },
            body: JSON.stringify({ postId: cardId })
        });

        if (res.ok) {
            const data = await res.json();
            if (window.db && Array.isArray(window.db.creations)) {
                const card = window.db.creations.find(c => c.id === cardId);
                if (card) {
                    card.bookmarked = data.bookmarked;
                    if (typeof window.renderSanctuaryCards === 'function') {
                        window.renderSanctuaryCards();
                    }
                }
            }
        }
    } catch (err) {
        console.error("Error toggling bookmark:", err);
    }
}

export async function deleteCard(cardId) {
    const user = getSessionUser();
    if (!user) return;

    if (confirm("Are you sure you want to let these words dissolve from the sanctuary?")) {
        try {
            const res = await fetch(`/api/posts?id=${encodeURIComponent(cardId)}`, {
                method: 'DELETE',
                headers: {
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.sessionToken
                }
            });

            if (res.ok) {
                if (window.db && Array.isArray(window.db.creations)) {
                    window.db.creations = window.db.creations.filter(c => c.id !== cardId);
                    if (typeof window.renderSanctuaryCards === 'function') {
                        window.renderSanctuaryCards();
                    }
                }
            }
        } catch (err) {
            console.error("Error deleting post:", err);
        }
    }
}

// Global window bindings
if (typeof window !== 'undefined') {
    window.fetchPosts = fetchPosts;
    window.loadCachedPosts = loadCachedPosts;
    window.toggleLike = toggleLike;
    window.toggleBookmark = toggleBookmark;
    window.deleteCard = deleteCard;
}
