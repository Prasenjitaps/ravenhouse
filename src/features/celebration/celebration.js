/**
 * Raven House - Birthday Celebration & Solace Counter
 * Handles the September 21 birthday countdown, ticker ribbon, love counter & wishes
 */

export function getFatehaTargetDate() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let target = new Date(currentYear, 8, 21, 0, 0, 0);

    const endOfCurrentYearBday = new Date(currentYear, 8, 21, 23, 59, 59);
    if (now.getTime() > endOfCurrentYearBday.getTime()) {
        target = new Date(currentYear + 1, 8, 21, 0, 0, 0);
    }
    return target;
}

export function updateFatehaCountdown() {
    const cardEl = document.getElementById('fateha-countdown-card');
    const tickerTimerEl = document.getElementById('ticker-time-remaining');
    const daysEl = document.getElementById('fateha-days');
    const hoursEl = document.getElementById('fateha-hours');
    const minsEl = document.getElementById('fateha-mins');
    const secsEl = document.getElementById('fateha-secs');

    if (!cardEl) return;

    const now = new Date();
    const isTodayBirthday = now.getMonth() === 8 && now.getDate() === 21;

    if (isTodayBirthday) {
        cardEl.classList.add('celebration-mode');
        if (tickerTimerEl) {
            tickerTimerEl.textContent = "Today is Fateha Fazal's Birthday!";
        }
        return;
    }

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
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');

    if (tickerTimerEl) {
        tickerTimerEl.textContent = `${days}d ${hours}h ${mins}m ${secs}s`;
    }
}

export function scrollToCountdown() {
    const el = document.getElementById('fateha-birthday-celebration');
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

export function dismissTicker() {
    const ticker = document.getElementById('hk-birthday-ticker');
    if (ticker) {
        ticker.style.display = 'none';
        sessionStorage.setItem('hk_ticker_dismissed', 'true');
    }
}

// Global window bindings
if (typeof window !== 'undefined') {
    window.scrollToCountdown = scrollToCountdown;
    window.dismissTicker = dismissTicker;
    window.updateFatehaCountdown = updateFatehaCountdown;
}
