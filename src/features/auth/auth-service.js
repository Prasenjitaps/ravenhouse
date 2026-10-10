/**
 * Raven House - Authentication & Profile Service
 * Manages modal visibility, user login/register/logout, session persistence & avatar updates
 */

import { getSessionUser, saveSessionUser } from '../../core/state.js';
import { updateNavProfileUI } from '../../components/navbar.js';

let selectedAvatarId = 'avatar-raven';

export function openAuthModal() {
    const authModal = document.getElementById('auth-modal');
    if (!authModal) return;
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    toggleAuthForm('login');
}

export function closeAuthModal() {
    const authModal = document.getElementById('auth-modal');
    if (!authModal) return;
    authModal.classList.remove('active');
    document.body.style.overflow = '';

    // Clear form inputs
    ['login-username', 'login-password', 'register-username', 'register-password', 'register-display-name'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    ['login-error-el', 'register-error-el', 'recover-error-el'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = '';
    });
}

export function toggleAuthForm(formType) {
    ['login-error-el', 'register-error-el', 'recover-error-el'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = '';
    });

    const forms = ['login', 'register', 'recover', 'register-success'];
    forms.forEach(type => {
        const el = document.getElementById(`auth-form-${type}`);
        if (el) {
            el.classList.toggle('active', type === formType);
        }
    });
}

export function selectAvatar(avatarId) {
    selectedAvatarId = avatarId;
    const options = document.querySelectorAll('.avatar-option');
    options.forEach(opt => {
        opt.classList.toggle('active', opt.dataset.avatarId === avatarId);
    });
}

export async function submitLogin() {
    const usernameEl = document.getElementById('login-username');
    const passwordEl = document.getElementById('login-password');
    const errorEl = document.getElementById('login-error-el');

    const username = (usernameEl ? usernameEl.value : '').trim();
    const password = (passwordEl ? passwordEl.value : '').trim();

    if (!username || !password) {
        if (errorEl) errorEl.innerText = "Please complete all credentials.";
        return;
    }

    if (errorEl) errorEl.innerText = "";

    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'login', username, password })
        });

        if (response.ok) {
            const data = await response.json();
            saveSessionUser(data.user);
            updateNavProfileUI();
            closeAuthModal();

            if (typeof window.fetchPosts === 'function') {
                window.fetchPosts();
            }
            if (typeof window.loadInbox === 'function' && document.getElementById('chat-inbox-list-el')) {
                window.loadInbox();
                if (typeof window.startDMPolling === 'function') window.startDMPolling();
            }
        } else {
            const data = await response.json().catch(() => ({}));
            if (errorEl) errorEl.innerText = data.error || "Authentication failed.";
        }
    } catch (err) {
        if (errorEl) errorEl.innerText = "Connection error. Please try again.";
        console.error("Login error:", err);
    }
}

export function performLogout() {
    saveSessionUser(null);
    updateNavProfileUI();
    if (typeof window.closeProfileModal === 'function') {
        window.closeProfileModal();
    }
    if (typeof window.fetchPosts === 'function') {
        window.fetchPosts();
    }
}

export function openMessagesOrLogin() {
    const user = getSessionUser();
    if (!user) {
        openAuthModal();
        return;
    }
    window.location.href = 'messages.html';
}

// Global window bindings for HTML onclick attributes
if (typeof window !== 'undefined') {
    window.openAuthModal = openAuthModal;
    window.closeAuthModal = closeAuthModal;
    window.toggleAuthForm = toggleAuthForm;
    window.selectAvatar = selectAvatar;
    window.submitLogin = submitLogin;
    window.performLogout = performLogout;
    window.openMessagesOrLogin = openMessagesOrLogin;
}
