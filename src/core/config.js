/**
 * Raven House - Feature Flags & Seasonal Archive Configuration
 * Controls reversible archival of seasonal events such as Fateha's 21 September Birthday.
 */

export const FEATURES = {
    /**
     * Set to `true` to restore Fateha Fazal's 21 September Birthday Celebration
     * (announcement ticker, countdown greeting card, floating wishes stream, and wish modal).
     *
     * Can also be temporarily previewed in any browser via:
     *   - URL query parameter: `?celebration=1` (or `?birthday=1`)
     *   - localStorage override: `localStorage.setItem('raven_celebration_enabled', 'true')`
     */
    FATEHA_BIRTHDAY_CELEBRATION: false
};

export function isBirthdayCelebrationEnabled() {
    try {
        if (typeof window !== 'undefined' && window.location) {
            const params = new URLSearchParams(window.location.search);
            if (params.get('celebration') === '1' || params.get('birthday') === '1') {
                return true;
            }
            if (params.get('celebration') === '0' || params.get('birthday') === '0') {
                return false;
            }
        }
        if (typeof localStorage !== 'undefined') {
            const override = localStorage.getItem('raven_celebration_enabled');
            if (override === 'true') return true;
            if (override === 'false') return false;
        }
    } catch {
        // Ignore storage/URL access errors
    }
    return FEATURES.FATEHA_BIRTHDAY_CELEBRATION;
}

export function setBirthdayCelebrationEnabled(enabled) {
    try {
        if (typeof localStorage !== 'undefined') {
            if (enabled === null || enabled === undefined) {
                localStorage.removeItem('raven_celebration_enabled');
            } else {
                localStorage.setItem('raven_celebration_enabled', enabled ? 'true' : 'false');
            }
        }
    } catch {
        // Ignore storage errors
    }
}

if (typeof window !== 'undefined') {
    window.RAVEN_FEATURES = FEATURES;
    window.isBirthdayCelebrationEnabled = isBirthdayCelebrationEnabled;
    window.setBirthdayCelebrationEnabled = setBirthdayCelebrationEnabled;
}
