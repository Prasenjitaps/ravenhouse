/**
 * Raven House - Writing Desk & Postcard Atelier Service
 * Handles parchment composition, typography, vintage wax seals, and post release
 */

import { getSessionUser } from '../../core/state.js';
import { uploadPostcardKeepsake } from '../../core/storage-service.js';

export const STAMP_SVGS = {
    'raven': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3a9 9 0 0 0-9 9c0 3.5 2 6.5 5 8l1-3c-1.5-.5-2.5-1.5-2.5-3a5.5 5.5 0 0 1 11 0c0 1.5-1 2.5-2.5 3l1 3c3-1.5 5-4.5 5-8a9 9 0 0 0-9-9z"/><circle cx="12" cy="10" r="1.5"/></svg>',
    'quill': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    'moon': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="5" r="0.8"/></svg>',
    'rose': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4a4 4 0 0 0-4 4c0 1.8 1.2 3.3 2.8 3.8L9 18l3-1 3 1-1.8-6.2C14.8 11.3 16 9.8 16 8a4 4 0 0 0-4-4z"/><circle cx="12" cy="8" r="1.5"/></svg>',
    'key': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 3-9.5 9.5"/><path d="m15.5 7.5 3 3"/><path d="m18 5 2 2"/></svg>'
};

export const WAX_INSIGNIA_SVGS = {
    'raven': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 0 0-9 9c0 3.5 2 6.5 5 8l1-3c-1.5-.5-2.5-1.5-2.5-3a5.5 5.5 0 0 1 11 0c0 1.5-1 2.5-2.5 3l1 3c3-1.5 5-4.5 5-8a9 9 0 0 0-9-9z"/><circle cx="12" cy="10" r="1.5"/></svg>',
    'rose': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4a4 4 0 0 0-4 4c0 1.8 1.2 3.3 2.8 3.8L9 18l3-1 3 1-1.8-6.2C14.8 11.3 16 9.8 16 8a4 4 0 0 0-4-4z"/><circle cx="12" cy="8" r="1.5"/></svg>',
    'crown': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18M3 15l3-7 6 5 6-5 3 7H3z"/></svg>',
    'heart': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    'quill': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
};

export const editorState = {
    category: 'poetry',
    font: 'font-serif',
    theme: 'theme-raven',
    private: '0',
    mood: 'none',
    backdrop: 'none',
    imagePath: null
};

export const postcardState = {
    paper: 'parchment',
    font: 'font-calligraphy',
    stamp: 'raven',
    waxColor: 'burgundy',
    waxInsignia: 'raven',
    isPrivate: false
};

export function switchWriterMode(mode) {
    const liveEditor = document.getElementById('live-editor-box');
    const postcardStudio = document.getElementById('postcard-studio-box');
    const btnQuill = document.getElementById('btn-mode-quill');
    const btnPostcard = document.getElementById('btn-mode-postcard');
    const user = getSessionUser();

    if (mode === 'postcard') {
        if (liveEditor) liveEditor.classList.add('hidden');
        if (postcardStudio) postcardStudio.classList.remove('hidden');
        if (btnPostcard) {
            btnPostcard.classList.add('active');
            btnPostcard.setAttribute('aria-selected', 'true');
        }
        if (btnQuill) {
            btnQuill.classList.remove('active');
            btnQuill.setAttribute('aria-selected', 'false');
        }

        if (user && user.displayName) {
            const senderInput = document.getElementById('postcard-sender-input');
            if (senderInput && (!senderInput.value || senderInput.value === 'A Wandering Soul')) {
                senderInput.value = user.displayName;
            }
        }
    } else {
        if (liveEditor) liveEditor.classList.remove('hidden');
        if (postcardStudio) postcardStudio.classList.add('hidden');
        if (btnQuill) {
            btnQuill.classList.add('active');
            btnQuill.setAttribute('aria-selected', 'true');
        }
        if (btnPostcard) {
            btnPostcard.classList.remove('active');
            btnPostcard.setAttribute('aria-selected', 'false');
        }
    }
}

export function setupEditorHooks() {
    const liveEditor = document.getElementById('live-editor-box');
    const publishBtn = document.getElementById('btn-release-writing');
    if (!liveEditor) return;

    setupGenericSelector('category-selector', 'category', () => {});
    
    setupGenericSelector('font-selector', 'font', (val) => {
        liveEditor.classList.remove('font-serif', 'font-typewriter', 'font-gothic');
        liveEditor.classList.add(val);
    });
    
    setupGenericSelector('theme-selector', 'theme', (val) => {
        liveEditor.classList.remove('theme-raven', 'theme-mist', 'theme-twilight');
        liveEditor.classList.add(val);
    });

    setupGenericSelector('visibility-selector', 'private', () => {});
    setupGenericSelector('mood-selector', 'mood', () => {});
    setupGenericSelector('backdrop-selector', 'backdrop', () => {});
    
    if (publishBtn) {
        publishBtn.removeEventListener('click', releaseWriting);
        publishBtn.addEventListener('click', releaseWriting);
    }
}

export function setupPostcardStudioHooks() {
    const studio = document.getElementById('postcard-studio-box');
    if (!studio) return;

    const canvas = document.getElementById('postcard-canvas-live');

    setupPostcardSelector('postcard-paper-selector', 'paper', (paperVal) => {
        postcardState.paper = paperVal;
        if (canvas) {
            canvas.classList.remove('theme-parchment', 'theme-rose', 'theme-midnight', 'theme-sage');
            canvas.classList.add(`theme-${paperVal}`);
        }
    });

    setupPostcardSelector('postcard-font-selector', 'font', (fontVal) => {
        postcardState.font = fontVal;
        if (canvas) {
            canvas.classList.remove('font-calligraphy', 'font-typewriter', 'font-serif', 'font-sans');
            canvas.classList.add(fontVal);
        }
    });

    setupPostcardSelector('postcard-stamp-selector', 'stamp', (stampVal) => {
        postcardState.stamp = stampVal;
        const stampElement = document.getElementById('postcard-stamp-element');
        const stampArtwork = document.getElementById('postcard-stamp-artwork');
        if (stampElement) {
            stampElement.className = `vintage-postage-stamp stamp-${stampVal}`;
        }
        if (stampArtwork && STAMP_SVGS[stampVal]) {
            stampArtwork.innerHTML = STAMP_SVGS[stampVal];
        }
    });

    setupPostcardSelector('postcard-wax-color-selector', 'wax', (waxVal) => {
        postcardState.waxColor = waxVal;
        const waxSeal = document.getElementById('postcard-wax-seal');
        if (waxSeal) {
            waxSeal.classList.remove('wax-burgundy', 'wax-gold', 'wax-rose', 'wax-onyx', 'wax-sage');
            waxSeal.classList.add(`wax-${waxVal}`);
        }
    });

    setupPostcardSelector('postcard-wax-insignia-selector', 'insignia', (insigniaVal) => {
        postcardState.waxInsignia = insigniaVal;
        const insigniaBox = document.getElementById('postcard-wax-insignia-box');
        if (insigniaBox && WAX_INSIGNIA_SVGS[insigniaVal]) {
            insigniaBox.innerHTML = WAX_INSIGNIA_SVGS[insigniaVal];
        }
    });

    setupPostcardSelector('postcard-visibility-selector', 'private', (privVal) => {
        postcardState.isPrivate = privVal === '1';
    });
}

function setupGenericSelector(containerId, stateKey, callback) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = container.querySelectorAll('.btn-option');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const value = btn.dataset[stateKey];
            editorState[stateKey] = value;
            callback(value);
        });
    });
}

function setupPostcardSelector(containerId, stateKey, callback) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = container.querySelectorAll('.btn-option');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const value = btn.dataset[stateKey];
            callback(value);
        });
    });
}

export function playWaxSound() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(38, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.28, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
}

export function pressWaxSeal() {
    const waxSeal = document.getElementById('postcard-wax-seal');
    if (!waxSeal) return;

    waxSeal.classList.remove('pressing');
    void waxSeal.offsetWidth;
    waxSeal.classList.add('pressing');

    playWaxSound();
    if (window.triggerHaptic) window.triggerHaptic('success');

    const hint = document.querySelector('.wax-press-hint');
    if (hint) {
        const origText = hint.textContent;
        hint.textContent = "Wax stamped firmly into parchment";
        hint.style.color = "#C25B74";
        setTimeout(() => {
            hint.textContent = origText;
            hint.style.color = "";
        }, 1800);
    }
}

export async function releaseWriting() {
    const user = getSessionUser();
    if (!user) {
        alert("Please enter the house (login) before releasing your words to the wind.");
        if (window.openAuthModal) window.openAuthModal();
        return;
    }

    const titleInput = document.getElementById('editor-title-input');
    const bodyInput = document.getElementById('editor-body-input');
    const publishBtn = document.getElementById('btn-release-writing');

    if (!titleInput || !bodyInput) return;
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    if (!title || !body) {
        alert("Please let your words fill the page before releasing them.");
        return;
    }

    if (publishBtn) {
        publishBtn.disabled = true;
        publishBtn.innerText = "Releasing...";
    }

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.passwordHash
            },
            body: JSON.stringify({
                title,
                body,
                category: editorState.category,
                font: editorState.font,
                theme: editorState.theme,
                isPrivate: editorState.private === '1',
                mood: editorState.mood === 'none' ? null : editorState.mood,
                backdrop: editorState.backdrop === 'none' ? null : editorState.backdrop,
                circleId: window.activeCircleId || null,
                imagePath: editorState.imagePath || null
            })
        });

        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('success');
            titleInput.value = '';
            bodyInput.value = '';

            document.querySelectorAll('#visibility-selector .btn-option').forEach((b, idx) => {
                if (idx === 0) b.classList.add('active'); else b.classList.remove('active');
            });
            document.querySelectorAll('#mood-selector .btn-option').forEach((b, idx) => {
                if (idx === 0) b.classList.add('active'); else b.classList.remove('active');
            });
            document.querySelectorAll('#backdrop-selector .btn-option').forEach((b, idx) => {
                if (idx === 0) b.classList.add('active'); else b.classList.remove('active');
            });

            editorState.private = '0';
            editorState.mood = 'none';
            editorState.backdrop = 'none';
            editorState.imagePath = null;

            if (publishBtn) {
                publishBtn.innerText = "Released to the Wind...";
                publishBtn.style.background = "#22c55e";
                publishBtn.style.color = "#ffffff";
            }

            const circleIdToLoad = window.activeCircleId;
            window.activeCircleId = null;

            if (typeof window.fetchPosts === 'function') await window.fetchPosts();

            setTimeout(() => {
                if (publishBtn) {
                    publishBtn.disabled = false;
                    publishBtn.innerText = "Release to the Wind";
                    publishBtn.style.background = "";
                    publishBtn.style.color = "";
                }
                if (circleIdToLoad && typeof window.openCircleDetailsModal === 'function') {
                    window.openCircleDetailsModal(circleIdToLoad);
                } else {
                    location.hash = '#sanctuary';
                    const sanctuaryEl = document.getElementById('sanctuary');
                    if (sanctuaryEl) sanctuaryEl.scrollIntoView({ behavior: 'smooth' });
                }
            }, 1200);
        } else {
            const errData = await response.json().catch(() => ({}));
            alert(errData.error || "Could not release words.");
            if (publishBtn) {
                publishBtn.disabled = false;
                publishBtn.innerText = "Release to the Wind";
            }
        }
    } catch (err) {
        console.error("Error releasing writing:", err);
        alert("Connection error. Please try again.");
        if (publishBtn) {
            publishBtn.disabled = false;
            publishBtn.innerText = "Release to the Wind";
        }
    }
}

export async function releasePostcard() {
    const user = getSessionUser();
    if (!user) {
        if (window.openAuthModal) window.openAuthModal();
        return;
    }

    const salutation = (document.getElementById('postcard-salutation-input')?.value || 'Dearest Kindred Soul,').trim();
    const body = (document.getElementById('postcard-body-input')?.value || '').trim();
    const signoff = (document.getElementById('postcard-signoff-input')?.value || 'With quiet fondness,').trim();
    const sender = (document.getElementById('postcard-sender-input')?.value || user.displayName || 'Anonymous Soul').trim();
    const recipient = (document.getElementById('postcard-recipient-input')?.value || 'A Kindred Soul').trim();
    const locationStr = (document.getElementById('postcard-location-input')?.value || 'Somewhere in Raven House').trim();

    if (!body) {
        alert("Please pen a message before sealing your postcard.");
        return;
    }

    const publishBtn = document.getElementById('btn-release-postcard');
    if (publishBtn) {
        publishBtn.disabled = true;
        publishBtn.innerHTML = `<span>Sealing with wax...</span>`;
    }

    const formattedPostcardBody = `${salutation}\n\n${body}\n\n${signoff}\n${sender}\n\n[To: ${recipient} | At: ${locationStr}]`;
    const postcardTitle = `Postcard to ${recipient}`;
    const moodMeta = `wax:${postcardState.waxColor}:${postcardState.waxInsignia}|stamp:${postcardState.stamp}|paper:${postcardState.paper}`;

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.passwordHash
            },
            body: JSON.stringify({
                title: postcardTitle,
                body: formattedPostcardBody,
                category: 'postcard',
                font: postcardState.font,
                theme: `theme-${postcardState.paper}`,
                isPrivate: postcardState.isPrivate,
                mood: moodMeta,
                backdrop: null,
                circleId: window.activeCircleId || null
            })
        });

        if (response.ok) {
            playWaxSound();
            if (window.triggerHaptic) window.triggerHaptic('success');

            if (publishBtn) {
                publishBtn.innerHTML = `<span>Sent into the Sanctuary Express!</span>`;
                publishBtn.style.background = "#22c55e";
                publishBtn.style.color = "#ffffff";
            }

            const bodyInput = document.getElementById('postcard-body-input');
            if (bodyInput) bodyInput.value = '';

            if (typeof window.fetchPosts === 'function') await window.fetchPosts();

            setTimeout(() => {
                if (publishBtn) {
                    publishBtn.disabled = false;
                    publishBtn.innerHTML = `
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        <span>Post to Sanctuary</span>
                    `;
                    publishBtn.style.background = "";
                    publishBtn.style.color = "";
                }
                location.hash = '#sanctuary';
                const sanctuaryEl = document.getElementById('sanctuary');
                if (sanctuaryEl) sanctuaryEl.scrollIntoView({ behavior: 'smooth' });
            }, 1200);
        } else {
            const errData = await response.json().catch(() => ({}));
            alert(errData.error || "Could not release postcard.");
            if (publishBtn) {
                publishBtn.disabled = false;
                publishBtn.innerHTML = `<span>Post to Sanctuary</span>`;
            }
        }
    } catch (err) {
        console.error("Error releasing postcard:", err);
        alert("Connection error. Please try again.");
        if (publishBtn) {
            publishBtn.disabled = false;
            publishBtn.innerHTML = `<span>Post to Sanctuary</span>`;
        }
    }
}

export function copyPostcardWhisper() {
    const salutation = (document.getElementById('postcard-salutation-input')?.value || '').trim();
    const body = (document.getElementById('postcard-body-input')?.value || '').trim();
    const signoff = (document.getElementById('postcard-signoff-input')?.value || '').trim();
    const sender = (document.getElementById('postcard-sender-input')?.value || '').trim();
    const recipient = (document.getElementById('postcard-recipient-input')?.value || 'A Kindred Soul').trim();
    const locationStr = (document.getElementById('postcard-location-input')?.value || 'Raven House').trim();

    const formattedLetter = `A VINTAGE POSTCARD FROM RAVEN HOUSE\nTo: ${recipient} · At: ${locationStr}\n─────────────────────────────────\n${salutation}\n\n${body || '(A blank page filled only with gentle silence...)'}\n\n${signoff}\n${sender}\n─────────────────────────────────\n[Sealed with ${postcardState.waxColor} ${postcardState.waxInsignia} wax · Raven House Post]`;

    navigator.clipboard.writeText(formattedLetter).then(() => {
        if (window.triggerHaptic) window.triggerHaptic('light');
        alert("Postcard letter copied to your clipboard. Ready to paste into Whispers or keep as a memory.");
    }).catch(() => {
        alert("Could not automatically copy letter text.");
    });
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.switchWriterMode = switchWriterMode;
    window.setupEditorHooks = setupEditorHooks;
    window.setupPostcardStudioHooks = setupPostcardStudioHooks;
    window.pressWaxSeal = pressWaxSeal;
    window.releaseWriting = releaseWriting;
    window.releasePostcard = releasePostcard;
    window.copyPostcardWhisper = copyPostcardWhisper;
    window.openPostcardInWhispers = function() {
        copyPostcardWhisper();
        location.href = 'messages.html';
    };
    window.STAMP_SVGS = STAMP_SVGS;
    window.WAX_INSIGNIA_SVGS = WAX_INSIGNIA_SVGS;
}
