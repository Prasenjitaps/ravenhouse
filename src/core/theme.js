/**
 * Raven House - Theme Manager
 * Manages Daylight Cottage & Velvet Midnight celestial themes with haptic micro-interactions
 */

export function updateThemeToggleButtons(isNight) {
    const toggleBtns = document.querySelectorAll('.btn-theme-toggle');
    toggleBtns.forEach(btn => {
        const textEl = btn.querySelector('.theme-toggle-text');
        if (textEl) {
            textEl.textContent = isNight ? 'Day' : 'Night';
        }
        const label = isNight ? 'Switch to Daylight Cottage' : 'Switch to Velvet Midnight';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
    });
}

export function initAppTheme() {
    const saved = localStorage.getItem('raven_theme') || 'night';
    const isNight = saved === 'night';

    document.body.classList.toggle('dark-mode', isNight);
    document.body.classList.toggle('light-mode', !isNight);
    document.documentElement.classList.toggle('dark-mode', isNight);
    document.documentElement.classList.toggle('light-mode', !isNight);

    updateThemeToggleButtons(isNight);
    return isNight;
}

export function toggleTheme() {
    const wasNight = document.body.classList.contains('dark-mode');
    const isNight = !wasNight;

    document.body.classList.toggle('dark-mode', isNight);
    document.body.classList.toggle('light-mode', !isNight);
    document.documentElement.classList.toggle('dark-mode', isNight);
    document.documentElement.classList.toggle('light-mode', !isNight);

    localStorage.setItem('raven_theme', isNight ? 'night' : 'day');
    updateThemeToggleButtons(isNight);

    // Audio cue
    playCelestialChime(isNight);

    return isNight;
}

function playCelestialChime(isNight) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(isNight ? 528 : 660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isNight ? 660 : 528, ctx.currentTime + 0.18);

        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.19);
    } catch (e) {}
}

// Global window bindings for backward compatibility with existing HTML
window.initAppTheme = initAppTheme;
window.toggleTheme = toggleTheme;
