/**
 * Raven House - Main Application Entrypoint
 * Bootstraps core modules, styles, and literary subsystems
 */

import '../style.css';
import './core/theme.js';
import './core/api.js';
import './features/substack.js';

// Ensure theme is initialized on boot
document.addEventListener('DOMContentLoaded', () => {
    if (window.initAppTheme) {
        window.initAppTheme();
    }
});
