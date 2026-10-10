/**
 * Raven House - Reading Circles & Sunroom Service
 * Handles reading circles directory, member participation, and circle threads
 */

import { getSessionUser } from '../../core/state.js';

let currentCircle = null;

export function getCurrentCircle() {
    return currentCircle;
}

export async function fetchCircles(filterType = 'all') {
    const grid = document.getElementById('circles-grid-el');
    if (!grid) return;

    const cacheKey = `raven_circles_${filterType}`;
    try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
            renderCirclesGrid(JSON.parse(cached));
        }
    } catch (e) {}

    try {
        const headers = {};
        const user = getSessionUser();
        if (user) {
            headers['X-Auth-Username'] = user.username;
            headers['X-Auth-Password-Hash'] = user.passwordHash;
        }

        const url = `/api/circles${filterType === 'joined' ? '?joined=true' : ''}`;
        const response = await fetch(url, { headers });
        if (response.ok) {
            const data = await response.json();
            try {
                sessionStorage.setItem(cacheKey, JSON.stringify(data.circles));
            } catch (e) {}
            renderCirclesGrid(data.circles);
        } else {
            const errData = await response.json().catch(() => ({}));
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson); font-style: italic; padding: 2rem 0;">Failed to load circles: ${errData.error || 'Unknown error'}</div>`;
        }
    } catch (err) {
        console.error("Error fetching circles:", err);
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson); font-style: italic; padding: 2rem 0;">Connection error.</div>';
    }
}

export function filterCircles(type) {
    const user = getSessionUser();
    if (type === 'joined' && !user) {
        alert("Please enter the house (login) to view your joined circles.");
        if (window.openAuthModal) window.openAuthModal();
        return;
    }
    fetchCircles(type);
}

export function renderCirclesGrid(circles) {
    const grid = document.getElementById('circles-grid-el');
    if (!grid) return;
    grid.innerHTML = '';

    if (!circles || circles.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic; padding: 3rem 0;">No reading circles found.</div>';
        return;
    }

    circles.forEach(circle => {
        const card = document.createElement('div');
        card.className = 'glass gallery-card circle-card font-serif';
        card.onclick = () => openCircleDetail(circle.id);

        const name = (circle.name || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const desc = (circle.description || 'No description provided.').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const author = (circle.creatorDisplayName || circle.creatorUsername || 'Soul').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        card.innerHTML = `
            <div>
                <h3 class="circle-card-title">${name}</h3>
                <p class="circle-card-desc">${desc}</p>
            </div>
            <div class="circle-card-footer">
                <span>By ${author}</span>
                <span class="circle-badge-member">${circle.memberCount} ${circle.memberCount === 1 ? 'soul' : 'souls'}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

export function openCreateCircleModal() {
    const user = getSessionUser();
    if (!user) {
        alert("Please enter the house (login) to establish a circle.");
        if (window.openAuthModal) window.openAuthModal();
        return;
    }
    const modal = document.getElementById('create-circle-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        const nameInput = document.getElementById('circle-name-input');
        const descInput = document.getElementById('circle-desc-input');
        const errEl = document.getElementById('create-circle-error-el');

        if (nameInput) nameInput.value = '';
        if (descInput) descInput.value = '';
        if (errEl) errEl.innerText = '';
    }
}

export function closeCreateCircleModal() {
    const modal = document.getElementById('create-circle-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

export async function submitCreateCircle() {
    const user = getSessionUser();
    if (!user) return;

    const nameInput = document.getElementById('circle-name-input');
    const descInput = document.getElementById('circle-desc-input');
    const errorEl = document.getElementById('create-circle-error-el');

    if (!nameInput) return;
    const name = nameInput.value.trim();
    const description = descInput ? descInput.value.trim() : '';

    if (!name) {
        if (errorEl) errorEl.innerText = "Please specify a name for the circle.";
        return;
    }

    if (errorEl) errorEl.innerText = "";

    try {
        const response = await fetch('/api/circles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.passwordHash
            },
            body: JSON.stringify({ name, description })
        });

        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('success');
            closeCreateCircleModal();
            fetchCircles();
        } else {
            const errData = await response.json().catch(() => ({}));
            if (errorEl) errorEl.innerText = errData.error || "Establishment failed.";
        }
    } catch (err) {
        if (errorEl) errorEl.innerText = "Connection error.";
        console.error("Error creating circle:", err);
    }
}

export async function openCircleDetail(circleId) {
    const detailPane = document.getElementById('circle-detail-pane-el');
    const circlesGrid = document.getElementById('circles-grid-el');
    const controlsBar = document.querySelector('.circles-sidebar-box');
    const postsGrid = document.getElementById('circle-posts-grid');

    if (!detailPane || !circlesGrid || !controlsBar || !postsGrid) return;

    circlesGrid.classList.add('hidden');
    controlsBar.classList.add('hidden');
    detailPane.classList.remove('hidden');
    postsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">Retrieving circle sentiments...</div>';

    try {
        const headers = {};
        const user = getSessionUser();
        if (user) {
            headers['X-Auth-Username'] = user.username;
            headers['X-Auth-Password-Hash'] = user.passwordHash;
        }

        const response = await fetch(`/api/circles?id=${circleId}`, { headers });
        if (response.ok) {
            const data = await response.json();
            currentCircle = data.circle;

            const titleEl = document.getElementById('circle-detail-title-el');
            const descEl = document.getElementById('circle-detail-desc-el');
            const countEl = document.getElementById('circle-detail-count-el');
            const joinBtn = document.getElementById('btn-circle-join-action');

            if (titleEl) titleEl.innerText = currentCircle.name;
            if (descEl) descEl.innerText = currentCircle.description || 'No description provided.';
            if (countEl) countEl.innerText = `${currentCircle.memberCount} ${currentCircle.memberCount === 1 ? 'soul' : 'souls'}`;

            if (joinBtn) {
                joinBtn.innerText = currentCircle.isMember ? "Leave Circle" : "Join Circle";
                joinBtn.className = currentCircle.isMember ? "btn-circle-action joined" : "btn-circle-action";
            }

            if (typeof window.fetchCirclePosts === 'function') {
                window.fetchCirclePosts(circleId);
            }
        }
    } catch (err) {
        console.error("Error loading circle detail:", err);
    }
}

export function closeCircleDetail() {
    const detailPane = document.getElementById('circle-detail-pane-el');
    const circlesGrid = document.getElementById('circles-grid-el');
    const controlsBar = document.querySelector('.circles-sidebar-box');

    if (detailPane) detailPane.classList.add('hidden');
    if (circlesGrid) circlesGrid.classList.remove('hidden');
    if (controlsBar) controlsBar.classList.remove('hidden');
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.fetchCircles = fetchCircles;
    window.filterCircles = filterCircles;
    window.renderCirclesGrid = renderCirclesGrid;
    window.openCreateCircleModal = openCreateCircleModal;
    window.closeCreateCircleModal = closeCreateCircleModal;
    window.submitCreateCircle = submitCreateCircle;
    window.openCircleDetail = openCircleDetail;
    window.closeCircleDetail = closeCircleDetail;
}
