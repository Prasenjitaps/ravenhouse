/**
 * Raven House - Main Application Entrypoint
 * Bootstraps core modules, styles, and literary subsystems
 */

import '../style.css';
import './styles/index.css';
import './core/config.js';
import './core/state.js';
import './core/theme.js';
import './core/api.js';
import './components/navbar.js';
import './components/modals.js';
import './features/auth/auth-service.js';
import './features/feed/feed-service.js';
import './features/celebration/celebration.js';
import './features/breezes/breezes-service.js';
import './features/substack.js';
import './core/storage-service.js';
import './features/writer/sparks.js';
import './features/writer/writer-service.js';
import './features/circles/circles-service.js';
import './features/whispers/whispers-service.js';
import './islands/index.js';

// Ensure theme, navbar UI, writer desk, sparks, celebration, and modals are initialized on boot
document.addEventListener('DOMContentLoaded', () => {
    if (window.initAppTheme) {
        window.initAppTheme();
    }
    if (window.setupNavbarEvents) {
        window.setupNavbarEvents();
    }
    if (window.updateNavProfileUI) {
        window.updateNavProfileUI();
    }
    if (window.setupModalBackdrops) {
        window.setupModalBackdrops();
    }
    if (window.initPoeticSparks) {
        window.initPoeticSparks();
    }
    if (window.setupEditorHooks) {
        window.setupEditorHooks();
    }
    if (window.setupPostcardStudioHooks) {
        window.setupPostcardStudioHooks();
    }
    if (window.initFatehaBirthdayCelebration) {
        window.initFatehaBirthdayCelebration();
    }
});
