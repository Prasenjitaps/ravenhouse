/**
 * Raven House - Navigation Header Component
 * Manages profile badges, message count indicators, and breezes dropdown
 */

import { getSessionUser } from '../core/state.js';

export function updateNavProfileUI() {
    const user = getSessionUser();
    const loginBtn = document.getElementById('btn-nav-login');
    const badge = document.getElementById('profile-badge-el');
    const nameEl = document.getElementById('nav-profile-name');
    const avatarIconEl = document.getElementById('nav-avatar-icon-el');
    const breezesTrigger = document.getElementById('btn-breezes-trigger');
    const breezesDropdown = document.getElementById('breezes-dropdown-el');
    const savedFilter = document.getElementById('filter-saved-el');
    const messagesTrigger = document.getElementById('btn-messages-trigger');

    if (user) {
        if (loginBtn) loginBtn.classList.add('hidden');
        if (badge) badge.classList.remove('hidden');
        if (breezesTrigger) breezesTrigger.classList.remove('hidden');
        if (savedFilter) savedFilter.classList.remove('hidden');
        if (messagesTrigger) messagesTrigger.classList.remove('hidden');
        if (nameEl) {
            const verified = window.getVerifiedBadgeHtml ? window.getVerifiedBadgeHtml(user.username) : '';
            nameEl.innerHTML = `${user.displayName || user.username}${verified}`;
        }

        if (avatarIconEl && window.getAvatarHtml) {
            avatarIconEl.innerHTML = window.getAvatarHtml(user.avatarId);
        }

        if (typeof window.startBreezesPolling === 'function') window.startBreezesPolling();
        if (typeof window.startDMPolling === 'function') window.startDMPolling();
    } else {
        if (loginBtn) loginBtn.classList.remove('hidden');
        if (badge) badge.classList.add('hidden');
        if (breezesTrigger) breezesTrigger.classList.add('hidden');
        if (breezesDropdown) breezesDropdown.classList.add('hidden');
        if (savedFilter) savedFilter.classList.add('hidden');
        if (messagesTrigger) messagesTrigger.classList.remove('hidden');

        if (typeof window.stopBreezesPolling === 'function') window.stopBreezesPolling();
        if (typeof window.stopDMPolling === 'function') window.stopDMPolling();
    }
}

export function updateUnreadWhispersBadge(count) {
    const badge = document.getElementById('messages-unread-badge-el');
    if (!badge) return;
    if (count > 0) {
        badge.textContent = count > 9 ? '9+' : count;
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }
}

// Global window bindings for backward compatibility
if (typeof window !== 'undefined') {
    window.updateNavProfileUI = updateNavProfileUI;
    window.updateUnreadWhispersBadge = updateUnreadWhispersBadge;
}
