/**
 * Raven House - Breezes (Notifications) Service
 * Manages rustlings in the wind, unread notification counts, and dropdown interactions
 */

import { getSessionUser, setUnreadBreezesCount } from '../../core/state.js';
import { getAuthHeaders } from '../../core/api.js';

let breezesInterval = null;

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function timeAgo(timestamp) {
    if (!timestamp) return 'moments ago';
    const now = Date.now();
    const diff = Math.max(0, now - timestamp);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'moments ago';
}

function getAvatarHtml(avatarId) {
    if (typeof window.getAvatarHtml === 'function') {
        return window.getAvatarHtml(avatarId);
    }
    return `<svg class="svg-icon" viewBox="0 0 24 24" width="16" height="16"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>`;
}

export async function fetchBreezes() {
    const user = getSessionUser();
    if (!user) return;

    try {
        const headers = getAuthHeaders();
        const response = await fetch('/api/notifications', { headers });
        if (response.ok) {
            const data = await response.json();
            const notifications = data.notifications || [];
            renderBreezes(notifications);
            const unread = typeof data.unreadCount === 'number'
                ? data.unreadCount
                : notifications.filter(n => !n.isRead).length;
            setUnreadBreezesCount(unread);
        }
    } catch (err) {
        console.error("Error fetching breezes:", err);
    }
}

export function renderBreezes(notifications) {
    const badge = document.getElementById('breezes-unread-badge-el');
    const list = document.getElementById('breezes-list-el');
    if (!badge || !list) return;

    const unreadCount = notifications.filter(n => !n.isRead).length;

    if (unreadCount > 0) {
        badge.innerText = unreadCount > 9 ? '9+' : unreadCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }

    list.innerHTML = '';

    if (notifications.length === 0) {
        list.innerHTML = '<div class="breezes-empty">The wind is still. No whispers have reached your soul yet.</div>';
        return;
    }

    notifications.forEach(notif => {
        const item = document.createElement('div');
        item.className = `breeze-item ${notif.isRead ? '' : 'unread'}`;

        item.addEventListener('click', async () => {
            await markBreezeAsRead(notif.id);

            const dropdown = document.getElementById('breezes-dropdown-el');
            if (dropdown) dropdown.classList.add('hidden');

            if (notif.type === 'follow' && typeof window.navigateToProfile === 'function') {
                window.navigateToProfile(notif.senderUsername);
            } else if ((notif.type === 'like' || notif.type === 'comment') && notif.postId && typeof window.openPoemModal === 'function') {
                window.openPoemModal(notif.postId);
            } else if (notif.type === 'wish' && typeof window.openWishModal === 'function') {
                window.openWishModal();
            }
        });

        let avatarSvg = getAvatarHtml(notif.senderAvatarId);
        let notifText = '';

        if (notif.type === 'follow') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> joined your wind.`;
        } else if (notif.type === 'like') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> found resonance in your creation <em>${escapeHTML(notif.postTitle || 'Untitled')}</em>.`;
        } else if (notif.type === 'comment') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> left an echo on your creation <em>${escapeHTML(notif.postTitle || 'Untitled')}</em>.`;
        } else if (notif.type === 'wish') {
            avatarSvg = `<svg class="svg-icon" viewBox="0 0 24 24" width="16" height="16" style="color:var(--peach);margin:auto;"><path d="M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/><path d="M9.5 10.5C6.5 8 3 8.5 2.5 10.5c-.5 2 2.5 3.5 7 1.5z"/><path d="M14.5 10.5c3-2.5 6.5-2 7 0 .5 2-2.5 3.5-7 1.5z"/><path d="M10.5 13L8 19"/><path d="M13.5 13L16 19"/></svg>`;
            const quote = notif.wishText ? `: “${escapeHTML(notif.wishText)}”` : '';
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> sent you a birthday wish${quote}`;
        }

        const timeStr = timeAgo(notif.createdAt);

        item.innerHTML = `
            <div class="breeze-item-avatar">${avatarSvg}</div>
            <div class="breeze-item-body">
                <span class="breeze-item-text">${notifText}</span>
                <span class="breeze-item-time">${timeStr}</span>
            </div>
        `;

        list.appendChild(item);
    });
}

export function toggleBreezesDropdown() {
    const dropdown = document.getElementById('breezes-dropdown-el');
    const trigger = document.getElementById('btn-breezes-trigger');
    if (!dropdown) return;

    const isHidden = dropdown.classList.toggle('hidden');
    if (trigger) trigger.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) {
        fetchBreezes();
    }
}

export async function markBreezeAsRead(id) {
    const user = getSessionUser();
    if (!user) return;

    try {
        const response = await fetch('/api/notifications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeaders()
            },
            body: JSON.stringify({ action: 'mark_read', id })
        });

        if (response.ok) {
            await fetchBreezes();
        }
    } catch (err) {
        console.error("Error marking breeze as read:", err);
    }
}

export async function clearAllBreezes(event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const user = getSessionUser();
    if (!user) return;

    if (confirm("Do you wish to clear all rustlings from the wind?")) {
        try {
            const response = await fetch('/api/notifications', {
                method: 'DELETE',
                headers: getAuthHeaders()
            });

            if (response.ok) {
                await fetchBreezes();
            }
        } catch (err) {
            console.error("Error clearing breezes:", err);
        }
    }
}

export function startBreezesPolling() {
    stopBreezesPolling();
    fetchBreezes();
    breezesInterval = setInterval(fetchBreezes, 60000); // Poll every 60s
}

export function stopBreezesPolling() {
    if (breezesInterval) {
        clearInterval(breezesInterval);
        breezesInterval = null;
    }
}

// Global window bindings for backward compatibility
if (typeof window !== 'undefined') {
    window.fetchBreezes = fetchBreezes;
    window.renderBreezes = renderBreezes;
    window.toggleBreezesDropdown = toggleBreezesDropdown;
    window.markBreezeAsRead = markBreezeAsRead;
    window.clearAllBreezes = clearAllBreezes;
    window.startBreezesPolling = startBreezesPolling;
    window.stopBreezesPolling = stopBreezesPolling;
}

