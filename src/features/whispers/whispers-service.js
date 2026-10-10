/**
 * Raven House - Whispers & Direct Messaging Service
 * Handles live correspondence, inbox polling, soul dossier modals, and message reactions
 */

import { getSessionUser, setUnreadWhispersCount } from '../../core/state.js';
import { updateUnreadWhispersBadge } from '../../components/navbar.js';

let activeChatPartner = null;
let activeChatReplyTarget = null;
let cachedInboxList = [];
let dmInterval = null;

export function getActiveChatPartner() {
    return activeChatPartner;
}

export function parseMessageBody(raw) {
    if (!raw) return { text: '', replyTo: null, reaction: null, isHeart: false };
    try {
        const obj = JSON.parse(raw);
        if (typeof obj === 'object' && obj !== null) {
            return {
                text: obj.text || (obj.isHeart ? 'heart' : ''),
                replyTo: obj.replyTo || null,
                reaction: obj.reaction || null,
                isHeart: !!obj.isHeart || obj.text === 'heart'
            };
        }
    } catch (_) {}
    return { text: raw, replyTo: null, reaction: null, isHeart: raw === 'heart' };
}

export async function loadInbox() {
    const user = getSessionUser();
    if (!user) return;
    const inboxList = document.getElementById('chat-inbox-list-el');
    if (!inboxList) return;

    try {
        const headers = {
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        };
        const response = await fetch('/api/messages?list=true', { headers });
        if (response.ok) {
            const data = await response.json();
            cachedInboxList = (data.inbox || []).map(item => {
                const parsed = parseMessageBody(item.body);
                return { ...item, body: parsed.text, isHeart: parsed.isHeart };
            });
            window.cachedInboxList = cachedInboxList;

            const searchInput = document.getElementById('chat-search-input-el');
            if (searchInput && searchInput.value.trim().length > 0) {
                handleInboxSearch(searchInput.value);
            } else {
                renderInboxList(cachedInboxList);
            }
        }
    } catch (err) {
        console.error("Error loading chat inbox:", err);
    }
}

export function handleInboxSearch(val) {
    const clearBtn = document.getElementById('chat-search-clear-el');
    if (clearBtn) clearBtn.style.display = val && val.trim().length > 0 ? 'block' : 'none';

    if (!val || !val.trim()) {
        renderInboxList(cachedInboxList);
        return;
    }
    const q = val.trim().toLowerCase();
    const filtered = cachedInboxList.filter(conv => {
        return (conv.displayName && conv.displayName.toLowerCase().includes(q)) ||
               (conv.username && conv.username.toLowerCase().includes(q)) ||
               (conv.body && conv.body.toLowerCase().includes(q));
    });
    renderInboxList(filtered);
}

export function clearInboxSearch() {
    const input = document.getElementById('chat-search-input-el');
    const clearBtn = document.getElementById('chat-search-clear-el');
    if (input) input.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
    renderInboxList(cachedInboxList);
}

export function renderInboxList(inbox) {
    const inboxList = document.getElementById('chat-inbox-list-el');
    if (!inboxList) return;
    inboxList.innerHTML = '';

    if (!inbox || inbox.length === 0) {
        inboxList.innerHTML = '<div style="text-align: center; color: var(--ink-faded); font-style: italic; font-size: 0.85rem; padding: 2.5rem 1rem;">No correspondence yet. Seek a soul above to whisper.</div>';
        return;
    }

    inbox.forEach(conv => {
        const item = document.createElement('div');
        const isActive = activeChatPartner === conv.username;
        const isUnread = conv.unreadCount > 0;
        item.className = `chat-inbox-item ${isActive ? 'active' : ''} ${isUnread ? 'unread' : ''}`;
        item.onclick = () => openChat(conv.username);

        const initials = (conv.displayName || conv.username).substring(0, 2).toUpperCase();
        const avatarHtml = (typeof window.getAvatarHtml === 'function') 
            ? window.getAvatarHtml(conv.avatarId) 
            : `<div class="inbox-avatar-fallback">${initials}</div>`;
        const timeStr = typeof window.timeAgo === 'function' ? window.timeAgo(conv.sentAt) : '';
        const unreadBadge = isUnread ? `<span class="inbox-unread-count">${conv.unreadCount}</span>` : '';
        const previewText = conv.isHeart || conv.body === 'heart' ? 'Sent a heart' : (conv.body || '');

        const safeName = (conv.displayName || conv.username || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const safePreview = (previewText || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        item.innerHTML = `
            <div class="inbox-avatar-wrap">
                <div class="inbox-avatar">${avatarHtml}</div>
                <span class="chat-presence-dot"></span>
            </div>
            <div class="inbox-info">
                <div class="inbox-name-row">
                    <span class="inbox-name">${safeName}</span>
                    <span class="inbox-time">${timeStr}</span>
                </div>
                <div class="inbox-preview-row">
                    <span class="inbox-preview">${safePreview}</span>
                    ${unreadBadge}
                </div>
            </div>
        `;
        inboxList.appendChild(item);
    });
}

export async function openChat(targetUsername) {
    const user = getSessionUser();
    if (!user) return;

    activeChatPartner = targetUsername;
    window.activeChatPartner = targetUsername;
    clearReplyTarget();

    const emptyState = document.getElementById('chat-empty-state-el');
    const activePane = document.getElementById('chat-active-pane-el');
    if (emptyState && activePane) {
        emptyState.classList.add('hidden');
        activePane.classList.remove('hidden');
    }

    const chatLayout = document.querySelector('.chat-layout');
    if (chatLayout) {
        chatLayout.classList.add('has-active-chat');
    }
    document.body.classList.add('in-active-chat');

    try {
        if (!history.state || history.state.chatWith !== targetUsername) {
            history.pushState({ chatWith: targetUsername }, '', window.location.href);
        }
    } catch (_) {}

    const textarea = document.getElementById('chat-input-textarea');
    if (textarea) {
        textarea.value = '';
        textarea.style.height = '24px';
        if (window.handleComposerInput) window.handleComposerInput(textarea);
    }

    const partnerNameEl = document.getElementById('chat-partner-name-el');
    const partnerUserEl = document.getElementById('chat-partner-username-el');
    const partnerAvatarEl = document.getElementById('chat-partner-avatar-el');

    if (partnerNameEl) partnerNameEl.innerText = "Loading...";
    if (partnerUserEl) partnerUserEl.innerText = `@${targetUsername}`;
    if (partnerAvatarEl) partnerAvatarEl.innerText = targetUsername.substring(0, 2).toUpperCase();

    if (typeof window.fetchChatMessages === 'function') {
        await window.fetchChatMessages();
    }
    loadInbox();
}

export function closeActiveChat() {
    activeChatPartner = null;
    window.activeChatPartner = null;
    clearReplyTarget();

    const emptyState = document.getElementById('chat-empty-state-el');
    const activePane = document.getElementById('chat-active-pane-el');
    if (emptyState && activePane) {
        emptyState.classList.remove('hidden');
        activePane.classList.add('hidden');
    }

    const chatLayout = document.querySelector('.chat-layout');
    if (chatLayout) {
        chatLayout.classList.remove('has-active-chat');
    }
    document.body.classList.remove('in-active-chat');

    loadInbox();
}

export function clearReplyTarget() {
    activeChatReplyTarget = null;
    window.activeChatReplyTarget = null;
    const preview = document.getElementById('chat-reply-preview-bar');
    if (preview) preview.style.display = 'none';
}

export function startDMPolling() {
    if (dmInterval) clearInterval(dmInterval);
    pollDMUpdates();
    dmInterval = setInterval(pollDMUpdates, 8000);
}

export function stopDMPolling() {
    if (dmInterval) {
        clearInterval(dmInterval);
        dmInterval = null;
    }
}

export async function pollDMUpdates() {
    const user = getSessionUser();
    if (!user) return;

    try {
        const headers = {
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        };
        const response = await fetch('/api/messages?list=true', { headers });
        if (response.ok) {
            const data = await response.json();
            let totalUnread = 0;
            (data.inbox || []).forEach(conv => {
                totalUnread += conv.unreadCount || 0;
            });

            setUnreadWhispersCount(totalUnread);
            updateUnreadWhispersBadge(totalUnread);

            if (window.location.pathname.includes('messages.html') || location.hash === '#messages') {
                cachedInboxList = (data.inbox || []).map(item => {
                    const parsed = parseMessageBody(item.body);
                    return { ...item, body: parsed.text, isHeart: parsed.isHeart };
                });
                window.cachedInboxList = cachedInboxList;

                const searchInput = document.getElementById('chat-search-input-el');
                if (!searchInput || !searchInput.value.trim()) {
                    renderInboxList(cachedInboxList);
                }
                if (activeChatPartner && typeof window.fetchChatMessages === 'function') {
                    await window.fetchChatMessages();
                }
            }
        }
    } catch (err) {
        console.error("Error polling DMs:", err);
    }
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.loadInbox = loadInbox;
    window.handleInboxSearch = handleInboxSearch;
    window.clearInboxSearch = clearInboxSearch;
    window.renderInboxList = renderInboxList;
    window.openChat = openChat;
    window.closeActiveChat = closeActiveChat;
    window.clearReplyTarget = clearReplyTarget;
    window.startDMPolling = startDMPolling;
    window.stopDMPolling = stopDMPolling;
    window.pollDMUpdates = pollDMUpdates;
    window.parseMessageBody = parseMessageBody;
}
