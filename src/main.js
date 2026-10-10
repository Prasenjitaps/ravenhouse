/**
 * Raven House - Main Application Entrypoint
 * Bootstraps core modules, styles, and literary subsystems
 */

import '../style.css';
import './core/state.js';
import './core/theme.js';
import './core/api.js';
import './components/navbar.js';
import './features/auth/auth-service.js';
import './features/feed/feed-service.js';
import './features/celebration/celebration.js';
import './features/substack.js';
import './core/storage-service.js';

// Ensure theme & navbar UI are initialized on boot
document.addEventListener('DOMContentLoaded', () => {
    if (window.initAppTheme) {
        window.initAppTheme();
    }
    if (window.updateNavProfileUI) {
        window.updateNavProfileUI();
    }
});
