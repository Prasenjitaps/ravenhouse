/**
 * Raven House - Birthday Celebration & Solace Counter
 * Handles the September 21 birthday countdown, ticker ribbon, love counter, wishes & ambient canvas
 */

import { getSessionUser } from '../../core/state.js';
import { getAuthHeaders } from '../../core/api.js';
import { isBirthdayCelebrationEnabled } from '../../core/config.js';

let fatehaCountdownInterval = null;
let lovePollInterval = null;
let wishesPollInterval = null;
let isCelebrationMounted = false;
let isCelebrationPreviewActive = false;
let globalFatehaWishes = null;
let pendingLoveBatch = 0;
let loveSyncTimeout = null;

const DEFAULT_FATEHA_WISHES = [
    {
        name: "Sanctuary Keepers",
        text: "Happy Birthday in advance, dearest Fateha! May your days always be lined with gentle warmth, love, and serene skies.",
        time: "12 Sept"
    },
    {
        name: "A Wandering Soul",
        text: "Wishing Fateha Fazal a year as vibrant, sweet, and graceful as a hand-tied pink ribbon.",
        time: "12 Sept"
    },
    {
        name: "Nocturne & The Well",
        text: "To Fateha: May all your unspoken wishes and dreams find their way to peaceful fulfillment this 21st of September.",
        time: "12 Sept"
    },
    {
        name: "Kindred Reader",
        text: "Happy Birthday Fateha! May your heart find infinite comfort, poetic wonder, and joy in every small moment.",
        time: "12 Sept"
    },
    {
        name: "Attic of Longing",
        text: "Warmest birthday blessings to Fateha Fazal. May laughter follow your steps and peace dwell in your soul.",
        time: "12 Sept"
    },
    {
        name: "Quiet Solitary Crow",
        text: "Counting down each sweet second to the 21st. The sweetest birthday wishes for a truly special soul.",
        time: "12 Sept"
    }
];

function getStorageItem(key, defaultVal = null) {
    if (typeof localStorage === 'undefined') return defaultVal;
    try {
        const val = localStorage.getItem(key);
        return val !== null ? val : defaultVal;
    } catch {
        return defaultVal;
    }
}

function setStorageItem(key, val) {
    if (typeof localStorage === 'undefined') return;
    try {
        localStorage.setItem(key, String(val));
    } catch {}
}

function setSessionItem(key, val) {
    if (typeof sessionStorage === 'undefined') return;
    try {
        sessionStorage.setItem(key, String(val));
    } catch {}
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[m]));
}

export function getFatehaTargetDate() {
    const now = new Date();
    const currentYear = now.getFullYear();
    // September is month index 8 (0 = January ... 8 = September)
    let target = new Date(currentYear, 8, 21, 0, 0, 0);

    const endOfCurrentYearBday = new Date(currentYear, 8, 21, 23, 59, 59);
    if (now.getTime() > endOfCurrentYearBday.getTime()) {
        target = new Date(currentYear + 1, 8, 21, 0, 0, 0);
    }
    return target;
}

export function updateFatehaCountdown() {
    if (typeof document === 'undefined') return;
    const cardEl = document.getElementById('fateha-countdown-card');
    const tickerTimerEl = document.getElementById('ticker-time-remaining');
    const daysEl = document.getElementById('fateha-days');
    const hoursEl = document.getElementById('fateha-hours');
    const minsEl = document.getElementById('fateha-mins');
    const secsEl = document.getElementById('fateha-secs');

    if (!cardEl) return;

    const now = new Date();
    const isTodayBirthday = now.getMonth() === 8 && now.getDate() === 21;

    if (isTodayBirthday || isCelebrationPreviewActive) {
        cardEl.classList.add('celebration-mode');
        if (tickerTimerEl) {
            tickerTimerEl.textContent = "Today is Fateha Fazal's Birthday!";
        }
        if (daysEl) daysEl.textContent = "00";
        if (hoursEl) hoursEl.textContent = "00";
        if (minsEl) minsEl.textContent = "00";
        if (secsEl) secsEl.textContent = "00";
        return;
    }

    cardEl.classList.remove('celebration-mode');

    const target = getFatehaTargetDate();
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
        cardEl.classList.add('celebration-mode');
        if (tickerTimerEl) tickerTimerEl.textContent = "Happy Birthday Fateha Fazal!";
        return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => String(n).padStart(2, '0');
    const dStr = pad(days);
    const hStr = pad(hours);
    const mStr = pad(minutes);
    const sStr = pad(seconds);

    updateTileNumber(daysEl, dStr);
    updateTileNumber(hoursEl, hStr);
    updateTileNumber(minsEl, mStr);
    updateTileNumber(secsEl, sStr);

    if (tickerTimerEl) {
        tickerTimerEl.textContent = `${days}d ${hStr}h ${mStr}m ${sStr}s`;
    }
}

function updateTileNumber(el, newVal) {
    if (!el) return;
    if (el.textContent !== newVal) {
        el.textContent = newVal;
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
    }
}

export async function fetchGlobalLoveCount() {
    try {
        const res = await fetch('/api/love');
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.count === 'number') {
            const currentLocal = parseInt(getStorageItem('fateha_love_count', '136'), 10);
            const best = Math.max(data.count, currentLocal);
            setStorageItem('fateha_love_count', best);
            if (typeof document !== 'undefined') {
                const countEl = document.getElementById('fateha-love-count');
                if (countEl) countEl.textContent = best;
            }
        }
    } catch (e) {
        // Fallback quietly if offline
    }
}

function syncLoveCountToServer(amount) {
    pendingLoveBatch += amount;
    if (loveSyncTimeout) clearTimeout(loveSyncTimeout);

    loveSyncTimeout = setTimeout(async () => {
        const toSend = pendingLoveBatch;
        pendingLoveBatch = 0;
        try {
            const res = await fetch('/api/love', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: toSend })
            });
            if (res.ok) {
                const data = await res.json();
                if (data && typeof data.count === 'number') {
                    const currentLocal = parseInt(getStorageItem('fateha_love_count', '136'), 10);
                    const best = Math.max(data.count, currentLocal);
                    setStorageItem('fateha_love_count', best);
                    if (typeof document !== 'undefined') {
                        const countEl = document.getElementById('fateha-love-count');
                        if (countEl) countEl.textContent = best;
                    }
                }
            }
        } catch (err) {
            pendingLoveBatch += toSend;
        }
    }, 300);
}

export function sendFatehaLove(e) {
    if (e && typeof e.preventDefault === 'function') {
        e.preventDefault();
        e.stopPropagation();
    }

    let current = parseInt(getStorageItem('fateha_love_count', '136'), 10);
    current += 1;
    setStorageItem('fateha_love_count', current);

    if (typeof document !== 'undefined') {
        const countEl = document.getElementById('fateha-love-count');
        if (countEl) {
            countEl.textContent = current;
            countEl.style.transform = 'scale(1.2)';
            setTimeout(() => { countEl.style.transform = 'scale(1)'; }, 200);
        }
        const originX = e && e.clientX ? e.clientX : window.innerWidth / 2;
        const originY = e && e.clientY ? e.clientY : window.innerHeight / 2;
        spawnFlyingParticles(originX, originY);
    }

    playCuteChime([523.25, 659.25, 783.99, 1046.50]); // C5 - E5 - G5 - C6
    syncLoveCountToServer(1);
}

export function popBirthdayConfetti(e) {
    if (e && typeof e.preventDefault === 'function') {
        e.preventDefault();
        e.stopPropagation();
    }

    playCuteChime([440, 554.37, 659.25, 880]); // A4 - C#5 - E5 - A5

    if (typeof document === 'undefined') return;
    const colors = ['#E4B1BD', '#DDA2B0', '#F2DDD9', '#E8C5BE', '#C25B74', '#F7EBE8', '#D996A5'];
    const originX = e && e.clientX ? e.clientX : window.innerWidth / 2;
    const originY = e && e.clientY ? e.clientY : window.innerHeight / 2;

    for (let i = 0; i < 40; i++) {
        createConfettiPiece(originX, originY, colors[Math.floor(Math.random() * colors.length)]);
    }
}

function createConfettiPiece(x, y, color) {
    if (typeof document === 'undefined') return;
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '99999';
    el.style.pointerEvents = 'none';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = `${Math.random() * 7 + 5}px`;
    el.style.height = `${Math.random() * 10 + 6}px`;
    el.style.backgroundColor = color;
    el.style.borderRadius = Math.random() > 0.5 ? '1px' : '50%';
    el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 12 + 5;
    const vx = Math.cos(angle) * velocity;
    let vy = Math.sin(angle) * velocity - 6;
    let rot = Math.random() * 360;
    const rotSpeed = (Math.random() - 0.5) * 16;

    document.body.appendChild(el);

    let posX = x;
    let posY = y;
    let opacity = 1;

    function animate() {
        posX += vx;
        posY += vy;
        vy += 0.4;
        rot += rotSpeed;
        opacity -= 0.016;

        el.style.transform = `translate3d(${posX - x}px, ${posY - y}px, 0) rotate(${rot}deg)`;
        el.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            el.remove();
        }
    }
    requestAnimationFrame(animate);
}

function spawnFlyingParticles(x, y) {
    if (typeof document === 'undefined') return;
    for (let i = 0; i < 7; i++) {
        const particle = document.createElement('div');
        particle.className = 'flying-particle';
        particle.innerHTML = '<svg class="svg-icon svg-icon-fill" viewBox="0 0 24 24" width="16" height="16"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
        particle.style.left = `${x + (Math.random() - 0.5) * 45}px`;
        particle.style.top = `${y + (Math.random() - 0.5) * 20}px`;
        particle.style.color = Math.random() > 0.5 ? '#C25B74' : '#D996A5';
        document.body.appendChild(particle);

        setTimeout(() => { particle.remove(); }, 1500);
    }
}

export function toggleCelebrationPreview() {
    isCelebrationPreviewActive = !isCelebrationPreviewActive;
    if (typeof document !== 'undefined') {
        const btn = document.getElementById('btn-toggle-celebrate-preview');
        if (btn) {
            btn.innerHTML = isCelebrationPreviewActive 
                ? '<svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> <span>Exit Birthday Mode</span>' 
                : '<svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> <span>Preview 21 Sept</span>';
        }
    }

    if (isCelebrationPreviewActive) {
        popBirthdayConfetti();
        playCuteChime([523.25, 659.25, 783.99, 1046.50]);
    }
    updateFatehaCountdown();
}

function playCuteChime(freqs) {
    if (typeof window === 'undefined') return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();

        freqs.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

            gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08);
            gain.gain.linearRampToValueAtTime(0.09, ctx.currentTime + idx * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.55);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime + idx * 0.08);
            osc.stop(ctx.currentTime + idx * 0.08 + 0.6);
        });
    } catch (e) {
        // Audio optional
    }
}

function formatWishTime(ts) {
    if (!ts) return 'Recently';
    const d = new Date(ts);
    if (isNaN(d.getTime())) return 'Recently';
    const now = Date.now();
    const diffMin = Math.floor((now - d.getTime()) / 60000);
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function getFatehaWishes() {
    if (Array.isArray(globalFatehaWishes) && globalFatehaWishes.length > 0) {
        return globalFatehaWishes;
    }
    const raw = getStorageItem('fateha_birthday_wishes');
    if (!raw) return DEFAULT_FATEHA_WISHES;
    try {
        const parsed = JSON.parse(raw);
        return (Array.isArray(parsed) && parsed.length > 0) ? parsed : DEFAULT_FATEHA_WISHES;
    } catch (e) {
        return DEFAULT_FATEHA_WISHES;
    }
}

export async function fetchFatehaWishes() {
    try {
        const res = await fetch('/api/wishes');
        if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.wishes) && data.wishes.length > 0) {
                const serverWishes = data.wishes.map(w => ({
                    id: w.id,
                    name: w.name,
                    authorUsername: w.authorUsername,
                    text: w.text,
                    timestamp: w.timestamp,
                    time: formatWishTime(w.timestamp)
                }));
                const combined = [...serverWishes];
                DEFAULT_FATEHA_WISHES.forEach(def => {
                    if (!combined.some(c => c.text === def.text)) {
                        combined.push(def);
                    }
                });
                globalFatehaWishes = combined;
                setStorageItem('fateha_birthday_wishes', JSON.stringify(combined));
                renderFatehaWishes();
                renderFloatingWishes();
            }
        }
    } catch (e) {
        // Fallback to cache/defaults
    }
}

export function renderFatehaWishes() {
    if (typeof document === 'undefined') return;
    const listEl = document.getElementById('fateha-wishes-board');
    if (!listEl) return;
    const wishes = getFatehaWishes();

    listEl.innerHTML = wishes.map(w => `
        <div class="wish-note">
            <div class="wish-note-author">
                <span>
                    <svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13" style="margin-right:4px;"><path d="M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/><path d="M9.5 10.5C6.5 8 3 8.5 2.5 10.5c-.5 2 2.5 3.5 7 1.5z"/><path d="M14.5 10.5c3-2.5 6.5-2 7 0 .5 2-2.5 3.5-7 1.5z"/><path d="M10.5 13L8 19"/><path d="M13.5 13L16 19"/></svg>
                    ${escapeHtml(w.name)}
                </span>
                <span class="wish-note-time">${escapeHtml(w.time || 'Recently')}</span>
            </div>
            <div class="wish-note-text">${escapeHtml(w.text)}</div>
        </div>
    `).join('');
}

export function renderFloatingWishes() {
    if (typeof document === 'undefined') return;
    const row1 = document.getElementById('floating-wishes-row-1');
    const row2 = document.getElementById('floating-wishes-row-2');
    if (!row1 || !row2) return;

    const wishes = getFatehaWishes();
    if (!wishes || wishes.length === 0) return;

    const set1 = wishes.filter((_, idx) => idx % 2 === 0);
    const set2 = wishes.filter((_, idx) => idx % 2 !== 0);

    const list1 = set1.length ? set1 : wishes;
    const list2 = set2.length ? set2 : wishes;

    const createCardHtml = (w, index) => `
        <div class="floating-wish-card" style="animation-delay: ${(index * 0.4).toFixed(1)}s;">
            <div class="wish-card-tape"></div>
            <div class="floating-wish-top">
                <span class="floating-wish-author">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#C25B74" stroke-width="1.6"><path d="M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/><path d="M9.5 10.5C6.5 8 3 8.5 2.5 10.5c-.5 2 2.5 3.5 7 1.5z"/><path d="M14.5 10.5c3-2.5 6.5-2 7 0 .5 2-2.5 3.5-7 1.5z"/></svg>
                    ${escapeHtml(w.name)}
                </span>
                <span class="floating-wish-time">${escapeHtml(w.time || '12 Sept')}</span>
            </div>
            <p class="floating-wish-text">“${escapeHtml(w.text)}”</p>
        </div>
    `;

    const buildRowHtml = (items) => {
        let repeated = [...items];
        while (repeated.length < 6) {
            repeated = repeated.concat(items);
        }
        repeated = repeated.concat(repeated);
        return repeated.map((w, i) => createCardHtml(w, i)).join('');
    };

    row1.innerHTML = buildRowHtml(list1);
    row2.innerHTML = buildRowHtml(list2);
}

export function openWishModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('fateha-wish-modal');
    if (modal) {
        modal.classList.remove('hidden');
        const nameInput = document.getElementById('wish-sender-name');
        const user = getSessionUser();
        if (nameInput && user && !nameInput.value) {
            nameInput.value = user.displayName || user.username;
        }
        fetchFatehaWishes();
        renderFatehaWishes();
    }
}

export function closeWishModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('fateha-wish-modal');
    if (modal) modal.classList.add('hidden');
}

export async function submitFatehaWish(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof document === 'undefined') return;
    const nameInput = document.getElementById('wish-sender-name');
    const msgInput = document.getElementById('wish-message');

    if (!nameInput || !msgInput) return;
    const name = nameInput.value.trim() || 'A Kind Soul';
    const text = msgInput.value.trim();
    if (!text) return;

    const newWish = {
        id: 'wish-' + Date.now(),
        name,
        text,
        time: 'Just now',
        timestamp: Date.now()
    };

    const wishes = getFatehaWishes();
    wishes.unshift(newWish);
    globalFatehaWishes = wishes;
    setStorageItem('fateha_birthday_wishes', JSON.stringify(wishes));

    nameInput.value = '';
    msgInput.value = '';
    renderFatehaWishes();
    renderFloatingWishes();

    closeWishModal();
    popBirthdayConfetti();
    playCuteChime([523.25, 659.25, 783.99, 1046.50]);

    try {
        const headers = {
            'Content-Type': 'application/json',
            ...getAuthHeaders()
        };
        const res = await fetch('/api/wishes', {
            method: 'POST',
            headers,
            body: JSON.stringify({ name, text })
        });
        if (res.ok) {
            const data = await res.json();
            if (data && data.wish) {
                newWish.id = data.wish.id;
                newWish.timestamp = data.wish.timestamp;
            }
        }
    } catch (err) {
        console.warn("Could not sync wish to D1 SQL backend:", err);
    }
}

export function scrollToCountdown() {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('fateha-birthday-celebration');
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

export function dismissTicker() {
    if (typeof document === 'undefined') return;
    const ticker = document.getElementById('hk-birthday-ticker');
    if (ticker) {
        ticker.style.display = 'none';
        setSessionItem('hk_ticker_dismissed', 'true');
    }
}

export function initGirlypopCanvas() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const canvas = document.getElementById('canvas-mist');
    if (!canvas) return;

    if (document.body.classList.contains('hello-kitty-theme')) {
        canvas.style.display = 'block';
        canvas.style.opacity = '0.4';
    }

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const count = 26;

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 4 + 2,
            speedY: Math.random() * 0.3 + 0.1,
            speedX: (Math.random() - 0.5) * 0.2,
            opacity: Math.random() * 0.35 + 0.15,
            type: Math.random() > 0.5 ? 'heart' : 'sparkle'
        });
    }

    function render() {
        if (!document.body.classList.contains('hello-kitty-theme')) {
            canvas.style.display = 'none';
            requestAnimationFrame(render);
            return;
        } else {
            canvas.style.display = 'block';
        }

        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < -20) {
                p.y = height + 20;
                p.x = Math.random() * width;
            }

            const isDark = document.body.classList.contains('dark-mode');
            ctx.save();
            ctx.globalAlpha = isDark ? Math.min(1, p.opacity * 1.3) : p.opacity;
            ctx.fillStyle = isDark ? (p.type === 'heart' ? '#E57597' : '#FCE794') : '#D996A5';
            if (isDark && p.type !== 'heart') {
                ctx.shadowColor = 'rgba(252, 231, 148, 0.5)';
                ctx.shadowBlur = 6;
            }

            if (p.type === 'heart') {
                const d = p.size;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y + d / 4);
                ctx.quadraticCurveTo(p.x, p.y, p.x + d / 4, p.y);
                ctx.quadraticCurveTo(p.x + d / 2, p.y, p.x + d / 2, p.y + d / 4);
                ctx.quadraticCurveTo(p.x + d / 2, p.y, p.x + (d * 3) / 4, p.y);
                ctx.quadraticCurveTo(p.x + d, p.y, p.x + d, p.y + d / 4);
                ctx.quadraticCurveTo(p.x + d, p.y + d / 2, p.x + (d * 3) / 4, p.y + (d * 3) / 4);
                ctx.lineTo(p.x + d / 2, p.y + d);
                ctx.lineTo(p.x + d / 4, p.y + (d * 3) / 4);
                ctx.quadraticCurveTo(p.x, p.y + d / 2, p.x, p.y + d / 4);
                ctx.fill();
            } else {
                ctx.beginPath();
                const s = p.size * 1.3;
                ctx.moveTo(p.x, p.y - s);
                ctx.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
                ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
                ctx.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
                ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
                ctx.fill();
            }
            ctx.restore();
        });

        requestAnimationFrame(render);
    }
    render();
}

export function mountArchivedCelebrationUI() {
    if (typeof document === 'undefined' || isCelebrationMounted) return;
    isCelebrationMounted = true;

    document.body.classList.add('hello-kitty-theme');

    const navBadge = document.getElementById('nav-house-badge-text');
    if (navBadge) navBadge.textContent = 'Hello Kitty House';

    const tickerTpl = document.getElementById('fateha-birthday-ticker-template');
    if (tickerTpl && !document.getElementById('hk-birthday-ticker')) {
        const nav = document.querySelector('header.glass-nav');
        const clone = tickerTpl.content.cloneNode(true);
        if (nav && nav.parentNode) {
            nav.parentNode.insertBefore(clone, nav);
        } else {
            document.body.prepend(clone);
        }
    }

    const hero = document.getElementById('hero');
    const heroTpl = document.getElementById('fateha-birthday-hero-template');
    const defaultHero = document.getElementById('sanctuary-hero-default');
    if (hero && heroTpl && !document.getElementById('fateha-birthday-celebration')) {
        hero.classList.add('fateha-countdown-section');
        if (defaultHero) defaultHero.style.display = 'none';
        hero.appendChild(heroTpl.content.cloneNode(true));
    }

    const modalTpl = document.getElementById('fateha-birthday-modal-template');
    if (modalTpl && !document.getElementById('fateha-wish-modal')) {
        document.body.appendChild(modalTpl.content.cloneNode(true));
    }

    const footerTitle = document.getElementById('footer-brand-title');
    if (footerTitle) footerTitle.textContent = 'Raven House · Hello Kitty House';
    const footerDesc = document.getElementById('footer-brand-desc');
    if (footerDesc) {
        footerDesc.textContent = "A tender haven for kindred souls to rest, read, and write. Celebrating Fateha Fazal's special birthday season on 21 September.";
    }
    const footerPlaque = document.getElementById('footer-plaque-text');
    if (footerPlaque) footerPlaque.textContent = 'Sweet Paper Cottage & Permanent Hello Kitty House · No Rush, Always Welcome';
}

export function initFatehaBirthdayCelebration() {
    if (!isBirthdayCelebrationEnabled()) {
        return false;
    }

    mountArchivedCelebrationUI();

    const storedLove = getStorageItem('fateha_love_count');
    const loveCount = storedLove ? parseInt(storedLove, 10) : 136;
    if (typeof document !== 'undefined') {
        const countEl = document.getElementById('fateha-love-count');
        if (countEl) countEl.textContent = loveCount;
    }
    fetchGlobalLoveCount();
    if (lovePollInterval) clearInterval(lovePollInterval);
    lovePollInterval = setInterval(fetchGlobalLoveCount, 30000);

    updateFatehaCountdown();
    if (fatehaCountdownInterval) clearInterval(fatehaCountdownInterval);
    fatehaCountdownInterval = setInterval(updateFatehaCountdown, 1000);

    renderFatehaWishes();
    renderFloatingWishes();
    fetchFatehaWishes();
    if (wishesPollInterval) clearInterval(wishesPollInterval);
    wishesPollInterval = setInterval(fetchFatehaWishes, 45000);

    initGirlypopCanvas();
    return true;
}

// Global window bindings for HTML onclick attributes & backward compatibility
if (typeof window !== 'undefined') {
    window.initFatehaBirthdayCelebration = initFatehaBirthdayCelebration;
    window.getFatehaTargetDate = getFatehaTargetDate;
    window.updateFatehaCountdown = updateFatehaCountdown;
    window.scrollToCountdown = scrollToCountdown;
    window.dismissTicker = dismissTicker;
    window.sendFatehaLove = sendFatehaLove;
    window.popBirthdayConfetti = popBirthdayConfetti;
    window.toggleCelebrationPreview = toggleCelebrationPreview;
    window.fetchGlobalLoveCount = fetchGlobalLoveCount;
    window.openWishModal = openWishModal;
    window.closeWishModal = closeWishModal;
    window.submitFatehaWish = submitFatehaWish;
    window.fetchFatehaWishes = fetchFatehaWishes;
    window.renderFatehaWishes = renderFatehaWishes;
    window.renderFloatingWishes = renderFloatingWishes;
    window.initGirlypopCanvas = initGirlypopCanvas;
}
