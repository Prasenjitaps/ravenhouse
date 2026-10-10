/**
 * Raven House - Daily Poetic Sparks Controller
 * Manages daily inspiration banners, shuffling, and direct injection into the Writing Desk
 */

import { POETIC_SPARKS } from './sparks-data.js';

let activePoeticSpark = null;

export function getActivePoeticSpark() {
    return activePoeticSpark;
}

export function initPoeticSparks() {
    const today = new Date();
    const dayOfMonth = today.getDate();
    const sparkIndex = (dayOfMonth - 1 + POETIC_SPARKS.length) % POETIC_SPARKS.length;
    activePoeticSpark = POETIC_SPARKS[sparkIndex];
    renderPoeticSparks();
}

export function renderPoeticSparks() {
    if (!activePoeticSpark) return;

    const today = new Date();
    const dateOptions = { month: 'long', day: 'numeric' };
    const dateString = today.toLocaleDateString(undefined, dateOptions);

    // Update Sanctuary Spark Banner
    const sanctuaryTitle = document.getElementById('sanctuary-spark-title');
    const sanctuaryPrompt = document.getElementById('sanctuary-spark-prompt');
    const sanctuaryEpigraph = document.getElementById('sanctuary-spark-epigraph');
    const sanctuaryDate = document.getElementById('sanctuary-spark-date');

    if (sanctuaryTitle) sanctuaryTitle.textContent = activePoeticSpark.title;
    if (sanctuaryPrompt) sanctuaryPrompt.textContent = activePoeticSpark.prompt;
    if (sanctuaryEpigraph) sanctuaryEpigraph.textContent = `“${activePoeticSpark.quote}”`;
    if (sanctuaryDate) sanctuaryDate.textContent = `Prompt for ${dateString}`;

    // Update Desk Spark Banner
    const deskTitle = document.getElementById('desk-spark-title');
    const deskPrompt = document.getElementById('desk-spark-prompt');
    const deskQuote = document.getElementById('desk-spark-quote');

    if (deskTitle) deskTitle.textContent = activePoeticSpark.title;
    if (deskPrompt) deskPrompt.textContent = activePoeticSpark.prompt;
    if (deskQuote) deskQuote.textContent = `“${activePoeticSpark.quote}”`;
}

export function shufflePoeticSpark() {
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * POETIC_SPARKS.length);
    } while (POETIC_SPARKS[nextIndex].id === (activePoeticSpark ? activePoeticSpark.id : -1) && POETIC_SPARKS.length > 1);

    activePoeticSpark = POETIC_SPARKS[nextIndex];

    const banners = [
        document.getElementById('sanctuary-spark-banner'),
        document.getElementById('desk-spark-banner')
    ];

    banners.forEach(b => {
        if (b) {
            b.style.opacity = '0.4';
            b.style.transform = 'scale(0.98)';
            b.style.transition = 'all 0.25s ease';
        }
    });

    setTimeout(() => {
        renderPoeticSparks();
        banners.forEach(b => {
            if (b) {
                b.style.opacity = '1';
                b.style.transform = 'scale(1)';
            }
        });
    }, 200);

    if (window.triggerHaptic) window.triggerHaptic('light');
}

export function applyDailySparkToWriter() {
    if (!activePoeticSpark) return;
    location.hash = '#writer';
    if (window.switchWriterMode) window.switchWriterMode('quill');

    setTimeout(() => {
        const titleEl = document.getElementById('editor-title-input');
        const bodyEl = document.getElementById('editor-body-input');
        if (titleEl) {
            titleEl.value = activePoeticSpark.title;
        }
        if (bodyEl && !bodyEl.value.trim()) {
            bodyEl.value = `/* Poetic Spark: ${activePoeticSpark.prompt} */\n\n`;
        }
        if (titleEl) {
            titleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            titleEl.focus();
        }
    }, 200);
}

export function applyDailySparkToPostcard() {
    if (!activePoeticSpark) return;
    location.hash = '#writer';
    if (window.switchWriterMode) window.switchWriterMode('postcard');

    setTimeout(() => {
        const bodyEl = document.getElementById('postcard-body-input');
        if (bodyEl) {
            bodyEl.value = `On this quiet day, thinking of: "${activePoeticSpark.prompt}"\n\nSending gentle warmth your way across the house.`;
            bodyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            bodyEl.focus();
        }
    }, 200);
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.initPoeticSparks = initPoeticSparks;
    window.renderPoeticSparks = renderPoeticSparks;
    window.shufflePoeticSpark = shufflePoeticSpark;
    window.applyDailySparkToWriter = applyDailySparkToWriter;
    window.applyDeskSparkToEditor = applyDailySparkToWriter;
    window.applyDailySparkToPostcard = applyDailySparkToPostcard;
    window.applyDeskSparkToPostcard = applyDailySparkToPostcard;
}
