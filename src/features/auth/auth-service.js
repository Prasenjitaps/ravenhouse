/**
 * Raven House - Authentication & Profile Service
 * Manages modal visibility, user login/register/logout, session persistence, avatar updates & vault
 */

import { getSessionUser, saveSessionUser } from '../../core/state.js';
import { updateNavProfileUI } from '../../components/navbar.js';
import { getAuthHeaders } from '../../core/api.js';

let selectedAvatarId = 'avatar-raven';
let pendingAvatarDataUrl = null;

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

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

export async function submitRegister() {
    const displayNameEl = document.getElementById('register-display-name');
    const usernameEl = document.getElementById('register-username');
    const passwordEl = document.getElementById('register-password');
    const errorEl = document.getElementById('register-error-el');

    const displayName = displayNameEl ? displayNameEl.value.trim() : '';
    const username = usernameEl ? usernameEl.value.trim() : '';
    const password = passwordEl ? passwordEl.value.trim() : '';

    let turnstileToken = null;
    if (typeof window.turnstile !== 'undefined') {
        turnstileToken = window.turnstile.getResponse();
    }

    if (!displayName || !username || !password) {
        if (errorEl) errorEl.innerText = "Please complete all profile fields.";
        return;
    }

    if (errorEl) errorEl.innerText = "";

    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'register',
                username,
                password,
                displayName,
                avatarId: selectedAvatarId,
                turnstileToken
            })
        });

        if (response.ok) {
            const data = await response.json();

            const keyEl = document.getElementById('register-success-key');
            if (keyEl) keyEl.innerText = data.recoveryKey || '••••-••••-••••-••••';

            if (displayNameEl) displayNameEl.value = '';
            if (usernameEl) usernameEl.value = '';
            if (passwordEl) passwordEl.value = '';

            saveSessionUser(data.user);
            updateNavProfileUI();

            if (typeof window.loadInbox === 'function' && document.getElementById('chat-inbox-list-el')) {
                window.loadInbox();
                if (typeof window.startDMPolling === 'function') window.startDMPolling();
            }

            toggleAuthForm('register-success');
        } else {
            const data = await response.json().catch(() => ({}));
            if (errorEl) errorEl.innerText = data.error || "Registration failed.";
            if (typeof window.turnstile !== 'undefined') window.turnstile.reset();
        }
    } catch (err) {
        if (errorEl) errorEl.innerText = "Connection error. Please try again.";
        console.error("Registration error:", err);
        if (typeof window.turnstile !== 'undefined') window.turnstile.reset();
    }
}

export async function submitPasswordReset() {
    const usernameEl = document.getElementById('recover-username');
    const recoveryKeyEl = document.getElementById('recover-key');
    const newPasswordEl = document.getElementById('recover-new-password');
    const errorEl = document.getElementById('recover-error-el');

    const username = usernameEl ? usernameEl.value.trim() : '';
    const recoveryKey = recoveryKeyEl ? recoveryKeyEl.value.trim() : '';
    const newPassword = newPasswordEl ? newPasswordEl.value.trim() : '';

    if (!username || !recoveryKey || !newPassword) {
        if (errorEl) errorEl.innerText = "Please fill in all recovery fields.";
        return;
    }

    if (errorEl) errorEl.innerText = "";

    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'reset_password',
                username,
                recoveryKey,
                password: newPassword
            })
        });

        if (response.ok) {
            alert("Your presence has been restored! Please step inside using your new password.");

            if (usernameEl) usernameEl.value = '';
            if (recoveryKeyEl) recoveryKeyEl.value = '';
            if (newPasswordEl) newPasswordEl.value = '';

            toggleAuthForm('login');
        } else {
            const data = await response.json().catch(() => ({}));
            if (errorEl) errorEl.innerText = data.error || "Recovery failed.";
        }
    } catch (err) {
        if (errorEl) errorEl.innerText = "Connection error. Please try again.";
        console.error("Password reset error:", err);
    }
}

export async function openProfileModal() {
    const user = getSessionUser();
    if (!user) return;

    const displayNameEl = document.getElementById('profile-display-name-el') || document.getElementById('profile-modal-display-name');
    if (displayNameEl) {
        const badge = typeof window.getVerifiedBadgeHtml === 'function' ? window.getVerifiedBadgeHtml(user.username) : '';
        displayNameEl.innerHTML = `${escapeHTML(user.displayName)}${badge}`;
    }

    const usernameEl = document.getElementById('profile-username-el') || document.getElementById('profile-modal-username');
    if (usernameEl) {
        const uName = user.username;
        usernameEl.innerText = uName.startsWith('@') ? uName : `@${uName}`;
    }

    const recoveryTextEl = document.getElementById('profile-recovery-key-text');
    const warningEl = document.getElementById('profile-recovery-key-warning');
    if (recoveryTextEl) {
        if (user.recoveryKey) {
            recoveryTextEl.innerText = user.recoveryKey;
            if (warningEl) warningEl.style.display = 'block';
        } else {
            recoveryTextEl.innerText = "••••-••••-••••-••••";
            if (warningEl) warningEl.style.display = 'none';
        }
    }

    const avatarNames = {
        'avatar-raven': 'Raven',
        'avatar-moon': 'Moon',
        'avatar-lantern': 'Lantern',
        'avatar-pine': 'Pine',
        'avatar-quill': 'Quill',
        'avatar-moth': 'Moth'
    };
    const avatarName = avatarNames[user.avatarId] || 'Custom Representation';
    const avatarNameEl = document.getElementById('profile-avatar-name-el');
    if (avatarNameEl) avatarNameEl.innerText = avatarName;

    const avatarDisplay = document.getElementById('profile-avatar-display-el') || document.getElementById('profile-modal-avatar-el');
    if (avatarDisplay) {
        avatarDisplay.innerHTML = typeof window.getAvatarHtml === 'function' ? window.getAvatarHtml(user.avatarId) : '';
    }

    const displayNameInput = document.getElementById('profile-display-name-input');
    if (displayNameInput) displayNameInput.value = user.displayName;

    const usernameInput = document.getElementById('profile-username-input');
    if (usernameInput) usernameInput.value = user.username;

    const confirmPasswordInput = document.getElementById('profile-confirm-password-input');
    if (confirmPasswordInput) confirmPasswordInput.value = "";

    const confirmPasswordContainer = document.getElementById('profile-confirm-password-container');
    if (confirmPasswordContainer) confirmPasswordContainer.style.display = 'none';

    pendingAvatarDataUrl = null;

    const profileModal = document.getElementById('profile-modal');
    if (profileModal) {
        profileModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    try {
        const response = await fetch(`/api/users?username=${encodeURIComponent(user.username)}`, {
            headers: getAuthHeaders()
        });
        if (response.ok) {
            const data = await response.json();
            const u = data.user;
            const levelEl = document.getElementById('profile-level-el');
            const shardsEl = document.getElementById('profile-shards-el');
            const socialEl = document.getElementById('profile-social-el');

            if (levelEl && typeof window.getPoeticTitle === 'function') {
                levelEl.innerText = window.getPoeticTitle(u.postsCount);
            }
            if (shardsEl && typeof window.calculateSilverShards === 'function') {
                shardsEl.innerText = `✦ ${window.calculateSilverShards(u.postsCount, u.totalLikes)} Shards`;
            }
            if (socialEl) {
                socialEl.innerHTML = `${u.followingCount || 0} Winds Joined &middot; ${u.followersCount || 0} Breezes Aligned`;
            }
        }
    } catch (err) {
        console.error("Error fetching self profile stats:", err);
    }
}

export function closeProfileModal() {
    const profileModal = document.getElementById('profile-modal');
    if (profileModal) {
        profileModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

export function copyRecoveryKey() {
    const user = getSessionUser();
    if (!user || !user.recoveryKey) {
        const keyEl = document.getElementById('register-success-key');
        if (keyEl && keyEl.innerText && !keyEl.innerText.includes('•')) {
            navigator.clipboard.writeText(keyEl.innerText);
            alert("Recovery key copied to clipboard.");
        }
        return;
    }
    navigator.clipboard.writeText(user.recoveryKey);
    alert("Recovery key copied to clipboard. Keep it secret and safe.");
}

export function performLogout() {
    if (confirm("Do you wish to step out of the house (logout)?")) {
        saveSessionUser(null);
        updateNavProfileUI();
        closeProfileModal();
        if (window.location.pathname.includes('messages.html')) {
            window.location.href = 'index.html#hero';
        } else {
            location.hash = '#hero';
            if (typeof window.fetchPosts === 'function') window.fetchPosts();
        }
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

// Global window bindings for HTML onclick attributes & backward compatibility
if (typeof window !== 'undefined') {
    window.openAuthModal = openAuthModal;
    window.closeAuthModal = closeAuthModal;
    window.toggleAuthForm = toggleAuthForm;
    window.selectAvatar = selectAvatar;
    window.submitLogin = submitLogin;
    window.submitRegister = submitRegister;
    window.submitPasswordReset = submitPasswordReset;
    window.submitRecover = submitPasswordReset;
    window.openProfileModal = openProfileModal;
    window.closeProfileModal = closeProfileModal;
    window.copyRecoveryKey = copyRecoveryKey;
    window.performLogout = performLogout;
    window.logout = performLogout;
    window.openMessagesOrLogin = openMessagesOrLogin;
}
