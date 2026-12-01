/**
 * Raven House - Interactive Experience Engine
 * A sanctuary of words, soundscapes, and breathing solace.
 */

// --- Global States ---
function escapeHTML(str) {
    if (!str) return '';
    return str.toString().replace(/[&<>"']/g, function(match) {
        const escapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return escapeMap[match];
    });
}

function getAvatarHtml(avatarId) {
    if (avatarId && (avatarId.startsWith('avatars/') || (avatarId.startsWith('avatar-') && avatarId.includes('.')))) {
        const src = avatarId.startsWith('avatars/') ? `/api/storage?key=${escapeHTML(avatarId)}` : `/api/avatar?key=${escapeHTML(avatarId)}`;
        return `<img src="${src}" class="avatar-svg" style="object-fit: cover; border-radius: 50%; width: 100%; height: 100%;" onerror="this.onerror=null; this.outerHTML='<svg viewBox=\\'0 0 24 24\\' class=\\'avatar-svg\\'><path d=\\'M12 4C10.5 4 8 5.5 7 7c2 .5 3.5 1.5 4 2.5-.5.5-1.5 1.5-1.5 2s1.5.5 2.5 1c.5 2 2 3 3.5 3 2.5 0 4-2.5 4-5.5 0-3-2.5-4-5.5-4z\\' fill=\\'currentColor\\'/><circle cx=\\'15.5\\' cy=\\'7.5\\' r=\\'1\\' fill=\\'var(--color-bg-base)\\'/></svg>';">`;
    }
    if (avatarId && (avatarId.startsWith('data:image/') || avatarId.startsWith('http://') || avatarId.startsWith('https://') || avatarId.startsWith('/'))) {
        return `<img src="${escapeHTML(avatarId)}" class="avatar-svg" style="object-fit: cover; border-radius: 50%; width: 100%; height: 100%;" onerror="this.onerror=null; this.outerHTML='<svg viewBox=\\'0 0 24 24\\' class=\\'avatar-svg\\'><path d=\\'M12 4C10.5 4 8 5.5 7 7c2 .5 3.5 1.5 4 2.5-.5.5-1.5 1.5-1.5 2s1.5.5 2.5 1c.5 2 2 3 3.5 3 2.5 0 4-2.5 4-5.5 0-3-2.5-4-5.5-4z\\' fill=\\'currentColor\\'/><circle cx=\\'15.5\\' cy=\\'7.5\\' r=\\'1\\' fill=\\'var(--color-bg-base)\\'/></svg>';">`;
    }
    const avatarIcons = {
        'avatar-raven': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M12 4C10.5 4 8 5.5 7 7c2 .5 3.5 1.5 4 2.5-.5.5-1.5 1.5-1.5 2s1.5.5 2.5 1c.5 2 2 3 3.5 3 2.5 0 4-2.5 4-5.5 0-3-2.5-4-5.5-4z" fill="currentColor"/><circle cx="15.5" cy="7.5" r="1" fill="var(--color-bg-base)"/></svg>`,
        'avatar-moon': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a7 7 0 1 1-7.64-7.64c.44-.06.9-.1 1.36-.1A9 9 0 0 0 12 3z" fill="currentColor"/></svg>`,
        'avatar-lantern': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M12 2a3 3 0 0 0-3 3v1H8a1 1 0 0 0-1 1v2a4 4 0 0 0 2 3.5V17a2 2 0 0 0 2 2v2h2v-2a2 2 0 0 0 2-2v-4.5a4 4 0 0 0 2-3.5V7a1 1 0 0 0-1-1h-1V5a3 3 0 0 0-3-3zm-1 4V5a1 1 0 0 1 2 0v1h-2z" fill="currentColor" opacity="0.85"/><circle cx="12" cy="11" r="2.5" fill="var(--color-accentgold)"/></svg>`,
        'avatar-pine': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M12 2l-7 8h4l-5 6h7v4h2v-4h7l-5-6h4l-7-8z" fill="currentColor"/></svg>`,
        'avatar-quill': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M18.85 5.15a2.6 2.6 0 0 0-3.7 0L6 14.3a1 1 0 0 0-.25.45l-1 4.5a1 1 0 0 0 1.2 1.2l4.5-1a1 1 0 0 0 .45-.25L20.05 10a2.6 2.6 0 0 0 0-3.7l-1.2-1.15zM7.5 15.5l7-7 1.5 1.5-7 7-1.5-1.5z" fill="currentColor"/></svg>`,
        'avatar-moth': `<svg viewBox="0 0 24 24" class="avatar-svg"><path d="M12 8c-.5 0-1 1-1 3v2c0 2 .5 3 1 3s1-1 1-3v-2c0-2-.5-3-1-3zm-1-3c-1.5.5-3 2-4 4.5s-1.5 4.5-1 5c.5.5 2-.5 4-3V9.5zm2 0c1.5.5 3 2 4 4.5s1.5 4.5 1 5c-.5.5-2-.5-4-3V9.5z" fill="currentColor"/></svg>`
    };
    return avatarIcons[avatarId] || avatarIcons['avatar-raven'];
}
window.getAvatarHtml = getAvatarHtml;

function getVerifiedBadgeHtml(username) {
    if (username && username.trim().toLowerCase() === 'prasenjit') {
        return `<span class="verified-badge" title="Verified Presence" style="display: inline-flex; align-items: center; justify-content: center; vertical-align: middle; margin-left: 4px; color: #1d9bf0; flex-shrink: 0;"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="display: inline-block; vertical-align: middle;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>`;
    }
    return '';
}
window.getVerifiedBadgeHtml = getVerifiedBadgeHtml;

let db = {
    creations: [
        {
            id: 'card-art-1',
            category: 'creation',
            theme: 'theme-raven',
            font: 'font-serif',
            title: 'Release',
            body: 'Some thoughts are too heavy to hold. We bottle them up, watching them glow in the dark, waiting for the courage to let them fly like paper cranes into the night.',
            img: 'https://upload.wikimedia.org/wikipedia/commons/3/30/The_Fighting_Temeraire_JMW_Turner_National_Gallery.jpg',
            author: 'Lost Sailor',
            authorUsername: 'lost_sailor',
            authorAvatarId: 'avatar-moth',
            authorPostCount: 3,
            likes: 14,
            liked: false,
            bookmarked: false,
            timestamp: 1718812800000
        },
        {
            id: 'card-poetry-1',
            category: 'poetry',
            theme: 'theme-twilight',
            font: 'font-serif',
            title: 'Midnight Rainfall',
            body: 'The rain does not ask why it falls,\nIt simply yields to the pull of the earth,\nWashing away the dust on the glass.\nIf only my mind could find such relief,\nFlowing down the dark gutters,\nLeaving behind only clean surfaces\nAnd the smell of damp pine.',
            img: null,
            author: 'Nocturne',
            authorUsername: 'nocturne',
            authorAvatarId: 'avatar-raven',
            authorPostCount: 5,
            likes: 29,
            liked: false,
            bookmarked: false,
            timestamp: 1718813400000
        },
        {
            id: 'card-journal-1',
            category: 'journal',
            theme: 'theme-mist',
            font: 'font-typewriter',
            title: 'June 19 - Quiet Rooms',
            body: 'Walked past the old greenhouse today. The glass is cracked, and wild ivy has claimed the frames. It felt comforting to see something broken become so alive. Maybe that is the trick. You do not fix the glass; you just let the green grow through.',
            img: null,
            author: 'Solitary Crow',
            authorUsername: 'solitary_crow',
            authorAvatarId: 'avatar-pine',
            authorPostCount: 1,
            likes: 18,
            liked: false,
            bookmarked: false,
            timestamp: 1718814000000
        },
        {
            id: 'card-art-2',
            category: 'creation',
            theme: 'theme-raven',
            font: 'font-serif',
            title: 'The Lonely Guide',
            body: 'Even in the storm, the light keeps spinning. It does not promise to stop the wind or calm the waves; it only promises that it will continue to shine. That is enough.',
            img: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Luke_Fildes_-_The_Empty_Chair.jpg',
            author: 'Autumn Wind',
            authorUsername: 'autumn_wind',
            authorAvatarId: 'avatar-moon',
            authorPostCount: 4,
            likes: 42,
            liked: false,
            bookmarked: false,
            timestamp: 1718814600000
        }
    ]
};

// --- Ambient Particles Canvas ---
const canvas = document.getElementById('canvas-mist');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];
let leaves = [];
let windLines = [];
let stars = [];

function createStar(random = false) {
    return {
        x: Math.random() * (canvas.width || window.innerWidth),
        y: Math.random() * (canvas.height || window.innerHeight),
        size: Math.random() * 2.4 + 0.5,
        maxOpacity: Math.random() * 0.8 + 0.15,
        opacity: random ? Math.random() * 0.6 : 0,
        twinkleSpeed: (Math.random() * 0.008 + 0.002),
        direction: Math.random() > 0.5 ? 1 : -1,
        isGlowStar: Math.random() > 0.88, // 12% chance
        glowPhase: Math.random() * Math.PI * 2
    };
}

let nebulaClouds = [];

function createNebulaCloud() {
    return {
        x: Math.random() * (canvas.width || window.innerWidth),
        y: Math.random() * (canvas.height || window.innerHeight),
        radius: Math.random() * 180 + 100,
        driftX: (Math.random() - 0.5) * 0.08,
        driftY: (Math.random() - 0.5) * 0.04,
        hue: Math.random() > 0.5 ? 245 : 270, // indigo or violet
        saturation: Math.random() * 30 + 50,
        opacity: Math.random() * 0.04 + 0.015,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.004 + 0.001
    };
}

function initCanvas() {
    // Canvas background animation disabled for clean editorial performance
}

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createParticle(randomY = false) {
    return {
        x: Math.random() * canvas.width,
        y: randomY ? Math.random() * canvas.height : canvas.height + 20,
        size: Math.random() * 2.5 + 0.5,
        speedY: -(Math.random() * 0.4 + 0.1),
        speedX: (Math.random() * 0.2 - 0.1),
        opacity: Math.random() * 0.4 + 0.1
    };
}

const leafColors = [
    'rgba(157, 141, 241, 0.22)', // light violet
    'rgba(99, 102, 241, 0.18)',   // soft indigo
    'rgba(148, 163, 184, 0.22)', // slate grey
    'rgba(100, 116, 139, 0.18)',  // charcoal
    'rgba(244, 63, 94, 0.1)'     // muted rose
];

function createLeaf(randomY = false) {
    return {
        x: Math.random() * (canvas.width + 100) - 50,
        y: randomY ? Math.random() * canvas.height : -20,
        size: Math.random() * 7 + 4,
        speedY: Math.random() * 0.6 + 0.3,
        speedX: -(Math.random() * 0.6 + 0.4), // drift left with wind
        angle: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.015 - 0.007),
        swayAmplitude: Math.random() * 1.5 + 0.5,
        swaySpeed: Math.random() * 0.015 + 0.005,
        swayOffset: Math.random() * Math.PI * 2,
        color: leafColors[Math.floor(Math.random() * leafColors.length)]
    };
}

function createWindLine(randomX = false) {
    return {
        x: randomX ? Math.random() * canvas.width : -300,
        y: Math.random() * canvas.height,
        length: Math.random() * 250 + 150,
        speed: Math.random() * 1.5 + 1.0,
        width: Math.random() * 1.2 + 0.4,
        opacity: Math.random() * 0.12 + 0.04
    };
}

function drawLeaf(ctx, x, y, size, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(-size * 0.6, 0, 0, size);
    ctx.quadraticCurveTo(size * 0.6, 0, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function drawWindLine(ctx, w) {
    const isLightMode = document.body.classList.contains('light-mode');
    ctx.save();
    ctx.strokeStyle = isLightMode
        ? `rgba(181, 143, 56, ${w.opacity * 0.6})`
        : `rgba(157, 141, 241, ${w.opacity})`;
    ctx.lineWidth = w.width;
    ctx.beginPath();
    ctx.moveTo(w.x, w.y);
    for (let i = 0; i < w.length; i += 15) {
        ctx.lineTo(w.x + i, w.y + Math.sin((w.x + i) * 0.008) * 10);
    }
    ctx.stroke();
    ctx.restore();
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLightMode = document.body.classList.contains('light-mode');
    
    // 0. Draw slow-drifting nebula clouds (behind everything)
    nebulaClouds.forEach(nc => {
        nc.x += nc.driftX;
        nc.y += nc.driftY;
        nc.pulsePhase += nc.pulseSpeed;
        
        // Wrap around edges
        if (nc.x < -nc.radius) nc.x = canvas.width + nc.radius;
        if (nc.x > canvas.width + nc.radius) nc.x = -nc.radius;
        if (nc.y < -nc.radius) nc.y = canvas.height + nc.radius;
        if (nc.y > canvas.height + nc.radius) nc.y = -nc.radius;
        
        const pulseFactor = 1 + Math.sin(nc.pulsePhase) * 0.15;
        const r = nc.radius * pulseFactor;
        const grad = ctx.createRadialGradient(nc.x, nc.y, r * 0.1, nc.x, nc.y, r);
        
        if (isLightMode) {
            grad.addColorStop(0, `rgba(196, 150, 53, ${nc.opacity * 1.2})`);
            grad.addColorStop(0.5, `rgba(196, 150, 53, ${nc.opacity * 0.4})`);
            grad.addColorStop(1, 'rgba(196, 150, 53, 0)');
        } else {
            grad.addColorStop(0, `hsla(${nc.hue}, ${nc.saturation}%, 55%, ${nc.opacity * 1.5})`);
            grad.addColorStop(0.5, `hsla(${nc.hue}, ${nc.saturation}%, 45%, ${nc.opacity * 0.5})`);
            grad.addColorStop(1, `hsla(${nc.hue}, ${nc.saturation}%, 35%, 0)`);
        }
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nc.x, nc.y, r, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // 1. Draw Twinkling Stars (Van Gogh Starry Night vibe)
    stars.forEach((s, idx) => {
        // Twinkle logic
        s.opacity += s.twinkleSpeed * s.direction;
        if (s.opacity >= s.maxOpacity) {
            s.opacity = s.maxOpacity;
            s.direction = -1;
        } else if (s.opacity <= 0.05) {
            s.opacity = 0.05;
            s.direction = 1;
            // Reposition stars occasionally to keep it organic
            if (Math.random() > 0.95) {
                s.x = Math.random() * canvas.width;
                s.y = Math.random() * canvas.height;
            }
        }

        // Draw soft glow under larger stars
        if (s.isGlowStar) {
            s.glowPhase += 0.012;
            const currentGlowSize = s.size * (6 + Math.sin(s.glowPhase) * 2.2);
            
            ctx.save();
            const glowGrad = ctx.createRadialGradient(s.x, s.y, s.size * 0.5, s.x, s.y, currentGlowSize);
            if (isLightMode) {
                glowGrad.addColorStop(0, `rgba(181, 143, 56, ${s.opacity * 0.35})`);
                glowGrad.addColorStop(0.3, `rgba(181, 143, 56, ${s.opacity * 0.12})`);
                glowGrad.addColorStop(1, 'rgba(181, 143, 56, 0)');
            } else {
                glowGrad.addColorStop(0, `rgba(165, 148, 249, ${s.opacity * 0.42})`);
                glowGrad.addColorStop(0.3, `rgba(165, 148, 249, ${s.opacity * 0.15})`);
                glowGrad.addColorStop(1, 'rgba(165, 148, 249, 0)');
            }
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(s.x, s.y, currentGlowSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Draw star core
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.isGlowStar ? s.size * 1.4 : s.size, 0, Math.PI * 2);
        if (isLightMode) {
            ctx.fillStyle = `rgba(181, 143, 56, ${s.opacity})`; // gold
        } else {
            ctx.fillStyle = `rgba(232, 200, 122, ${s.opacity})`; // vintage gold star
        }
        ctx.fill();
        
        // Faint constellation lines between close-by glow stars
        for (let j = idx + 1; j < stars.length; j++) {
            const other = stars[j];
            const dist = Math.hypot(s.x - other.x, s.y - other.y);
            if (dist < 100 && s.isGlowStar && other.isGlowStar) {
                ctx.beginPath();
                ctx.moveTo(s.x, s.y);
                ctx.lineTo(other.x, other.y);
                if (isLightMode) {
                    ctx.strokeStyle = `rgba(181, 143, 56, ${Math.min(s.opacity, other.opacity) * 0.08})`;
                } else {
                    ctx.strokeStyle = `rgba(165, 148, 249, ${Math.min(s.opacity, other.opacity) * 0.12})`;
                }
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    });

    // 2. Draw wind lines
    windLines.forEach((w, idx) => {
        w.x += w.speed;
        if (w.x > canvas.width + 100) {
            windLines[idx] = createWindLine(false);
        }
        drawWindLine(ctx, w);
    });

    // 3. Draw dust particles
    particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
            particles[idx] = createParticle(false);
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isLightMode 
            ? `rgba(181, 143, 56, ${p.opacity * 0.45})`
            : `rgba(157, 141, 241, ${p.opacity})`;
        ctx.fill();
    });

    // 4. Draw leaves
    leaves.forEach((l, idx) => {
        l.y += l.speedY;
        l.x += l.speedX + Math.sin(l.y * l.swaySpeed + l.swayOffset) * 0.2;
        l.angle += l.rotationSpeed;
        
        if (l.y > canvas.height + 20 || l.x < -20 || l.x > canvas.width + 20) {
            leaves[idx] = createLeaf(false);
        }
        
        // adapt leaf colors for light mode to look like warm gold/copper leaf outlines
        let finalLeafColor = l.color;
        if (isLightMode) {
            if (l.color.includes('244, 63, 94')) {
                finalLeafColor = 'rgba(194, 56, 74, 0.15)'; // cherry red leaf
            } else {
                finalLeafColor = 'rgba(181, 143, 56, 0.15)'; // gold leaf
            }
        }
        
        drawLeaf(ctx, l.x, l.y, l.size, l.angle, finalLeafColor);
    });
    
    requestAnimationFrame(animateParticles);
}

// --- Poetic Progression & Points System ---
window.getPoeticTitle = function(postsCount) {
    if (postsCount <= 0) return "Silent Observer";
    if (postsCount <= 2) return "Whispering Shadow";
    if (postsCount <= 5) return "Scribe of Solitude";
    if (postsCount <= 10) return "Weaver of Twilight";
    if (postsCount <= 20) return "Archivist of Sorrows";
    return "Sovereign Raven";
};

window.calculateSilverShards = function(postsCount, totalLikes) {
    return (postsCount * 10) + (totalLikes * 2);
};

// --- SPA Hash-Based Routing ---
window.navigateToView = function(viewHash) {
    location.hash = `#${viewHash}`;
};

window.navigateToProfile = function(username) {
    location.hash = `#profile/${encodeURIComponent(username)}`;
};

window.handleRoute = function() {
    try {
        if (document.getElementById('messages-view') && !document.getElementById('home-view')) {
            // Dedicated Whispers page: Keep whispers active and skip main view toggling
            return;
        }

        const hash = location.hash || '#hero';
        const views = document.querySelectorAll('.app-view');
        views.forEach(v => v.classList.add('hidden'));

        // Remove active class from all nav links
        document.querySelectorAll('.nav-link-item').forEach(link => link.classList.remove('active'));

        if (hash.startsWith('#profile/')) {
            const username = decodeURIComponent(hash.substring(9).trim());
            const memoryView = document.getElementById('memory-room-view');
            if (memoryView) {
                memoryView.classList.remove('hidden');
                loadMemoryRoom(username);
            }
            window.scrollTo({ top: 0, behavior: 'instant' });
            return;
        }

        if (hash.startsWith('#post/')) {
            const postId = hash.substring(6).trim();
            const postDetailView = document.getElementById('post-detail-view');
            if (postDetailView) {
                postDetailView.classList.remove('hidden');
                window.loadPostDetailView(postId);
            } else {
                console.error("Missing #post-detail-view in DOM!");
                alert("Missing #post-detail-view in your HTML! Please hard refresh the page or make sure you saved index.html.");
            }
            window.scrollTo({ top: 0, behavior: 'instant' });
            return;
        }

        let activeViewId = '';
        let activeLinkId = '';

        if (hash === '#sanctuary' || hash === '#hero' || hash === '#threshold' || hash === '') {
            activeViewId = 'home-view';
            activeLinkId = '#hero';
        } else if (hash === '#wanderers') {
            activeViewId = 'wanderers-view';
            activeLinkId = '#wanderers';
            
            const input = document.getElementById('search-registry-input');
            if (input) input.value = '';
            const grid = document.getElementById('registry-grid-el');
            if (grid) {
                grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic; margin-top: 2rem;">Type a pen name or celestial coordinate to search for a soul.</div>';
            }
        } else if (hash === '#yearners') {
            activeViewId = 'yearners-view';
            activeLinkId = '#yearners';
        } else if (hash === '#writer') {
            activeViewId = 'writer-view';
            activeLinkId = '#writer';
        } else if (hash === '#well') {
            activeViewId = 'well-view';
            activeLinkId = '#well';
        } else if (hash === '#circles') {
            activeViewId = 'circles-view';
            activeLinkId = '#circles';
            if (typeof window.closeCircleDetail === 'function') {
                window.closeCircleDetail();
            }
            if (typeof window.fetchCircles === 'function') {
                window.fetchCircles();
            } else {
                setTimeout(() => { 
                    if (typeof window.closeCircleDetail === 'function') window.closeCircleDetail();
                    if (typeof window.fetchCircles === 'function') window.fetchCircles(); 
                }, 0);
            }
        } else if (hash === '#messages') {
            if (!sessionState.user) {
                openAuthModal();
                location.hash = '#hero';
                return;
            }
            window.location.href = 'messages.html';
            return;
        }

        const activeView = document.getElementById(activeViewId);
        if (activeView) {
            activeView.classList.remove('hidden');
        }

        const activeLink = document.querySelector(`.nav-link-item[href="${activeLinkId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Update active class on mobile bottom navigation items
        const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
        mobileNavItems.forEach(item => {
            const itemHref = item.getAttribute('href');
            if (itemHref === activeLinkId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        if (activeViewId === 'home-view') {
            const targetId = location.hash ? location.hash.substring(1) : 'hero';
            if (targetId && targetId !== 'hero' && targetId !== 'sanctuary' && targetId !== 'home-view') {
                const targetSec = document.getElementById(targetId);
                if (targetSec) {
                    targetSec.scrollIntoView({ behavior: 'smooth' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'instant' });
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    } catch (e) {
        console.error("handleRoute error:", e);
        alert("handleRoute error: " + e.message);
    }
};

window.addEventListener('hashchange', window.handleRoute);

// --- Ambient Sound Synthesis (Web Audio API) ---
let audioCtx = null;
const audioStates = {
    rain: { playing: false, volume: 0.5, node: null, gainNode: null },
    wind: { playing: false, volume: 0.4, node: null, gainNode: null, lfo: null },
    fire: { playing: false, volume: 0.5, node: null, gainNode: null },
    piano: { playing: false, volume: 0.3, gainNode: null }
};

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Helper to generate noise buffer
function createNoiseBuffer(duration = 2.0) {
    const bufferSize = audioCtx.sampleRate * duration;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    return buffer;
}

function startRain() {
    initAudioContext();
    const state = audioStates.rain;
    
    state.gainNode = audioCtx.createGain();
    state.gainNode.gain.setValueAtTime(state.volume * 0.15, audioCtx.currentTime); // keep rain gentle
    
    // Lowpass-filtered white noise for rain body
    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = createNoiseBuffer(3.0);
    noiseSource.loop = true;
    
    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 750;
    
    noiseSource.connect(lowpass);
    lowpass.connect(state.gainNode);
    state.gainNode.connect(audioCtx.destination);
    
    noiseSource.start();
    state.node = noiseSource;
}

function startWind() {
    initAudioContext();
    const state = audioStates.wind;
    
    state.gainNode = audioCtx.createGain();
    state.gainNode.gain.setValueAtTime(state.volume * 0.18, audioCtx.currentTime);
    
    // Wind is bandpass-filtered noise modulated by LFO
    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = createNoiseBuffer(4.0);
    noiseSource.loop = true;
    
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.value = 5.0;
    bandpass.frequency.value = 400;
    
    // LFO to modulate wind whistling frequency
    const lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.06; // 16s cycle
    
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 250; // swing frequency +/- 250Hz
    
    lfo.connect(lfoGain);
    lfoGain.connect(bandpass.frequency);
    
    noiseSource.connect(bandpass);
    bandpass.connect(state.gainNode);
    state.gainNode.connect(audioCtx.destination);
    
    lfo.start();
    noiseSource.start();
    
    state.node = noiseSource;
    state.lfo = lfo;
}

function startFire() {
    initAudioContext();
    const state = audioStates.fire;
    
    state.gainNode = audioCtx.createGain();
    state.gainNode.gain.setValueAtTime(state.volume * 0.15, audioCtx.currentTime);
    
    // Base low rumble for fireplace
    const rumbleSource = audioCtx.createBufferSource();
    rumbleSource.buffer = createNoiseBuffer(2.0);
    rumbleSource.loop = true;
    
    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 120;
    
    rumbleSource.connect(lowpass);
    lowpass.connect(state.gainNode);
    state.gainNode.connect(audioCtx.destination);
    rumbleSource.start();
    state.node = rumbleSource;
    
    // Start scheduled wood crackle impulses
    scheduleCrackle();
}

function scheduleCrackle() {
    if (!audioStates.fire.playing) return;
    
    const duration = 0.003 + Math.random() * 0.012;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800 + Math.random() * 3000, audioCtx.currentTime);
    
    // Crackle envelope
    gainNode.gain.setValueAtTime(0.04 * audioStates.fire.volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    const hpFilter = audioCtx.createBiquadFilter();
    hpFilter.type = 'highpass';
    hpFilter.frequency.value = 1200;
    
    osc.connect(hpFilter);
    hpFilter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
    
    // Schedule next crackle (random intervals between 80ms and 1100ms)
    const nextTime = 80 + Math.random() * 1020;
    setTimeout(scheduleCrackle, nextTime);
}

function startPiano() {
    initAudioContext();
    const state = audioStates.piano;
    
    state.gainNode = audioCtx.createGain();
    state.gainNode.gain.setValueAtTime(state.volume, audioCtx.currentTime);
    state.gainNode.connect(audioCtx.destination);
    
    // Start lazy piano notes loops
    triggerPianoSequence();
}

// Melancholic A minor pentatonic scale
const pentatonicScale = [110.00, 130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00];

function triggerPianoSequence() {
    if (!audioStates.piano.playing) return;
    
    const noteCount = Math.random() > 0.5 ? 2 : 1; // Play single notes or soft double chords
    
    for (let i = 0; i < noteCount; i++) {
        const pitch = pentatonicScale[Math.floor(Math.random() * pentatonicScale.length)];
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        const lowpass = audioCtx.createBiquadFilter();
        
        // Soft rounded triangle note
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
        
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 650;
        
        // Envelope: slow attack and long tail
        const attack = 0.2 + Math.random() * 0.3;
        const decay = 3.5 + Math.random() * 2.5;
        
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + attack);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + attack + decay);
        
        osc.connect(lowpass);
        lowpass.connect(gainNode);
        gainNode.connect(audioStates.piano.gainNode);
        
        osc.start();
        osc.stop(audioCtx.currentTime + attack + decay + 0.2);
    }
    
    // Next note schedule (every 4 to 8.5 seconds)
    const nextInterval = 4000 + Math.random() * 4500;
    setTimeout(triggerPianoSequence, nextInterval);
}

// Master Toggle sound hook
window.toggleAmbientSound = function(soundKey) {
    const state = audioStates[soundKey];
    const card = document.getElementById(`sound-${soundKey}`);
    const btn = card ? card.querySelector('.btn-sound-play') : null;
    
    if (state.playing) {
        // Stop
        state.playing = false;
        if (state.node) {
            try { state.node.stop(); } catch(e){}
            state.node = null;
        }
        if (state.lfo) {
            try { state.lfo.stop(); } catch(e){}
            state.lfo = null;
        }
        if (card) card.classList.remove('active');
        if (btn) {
            btn.classList.remove('playing');
            btn.textContent = 'Play';
        }
    } else {
        // Start
        state.playing = true;
        if (card) card.classList.add('active');
        if (btn) {
            btn.classList.add('playing');
            btn.textContent = 'Stop';
        }
        if (soundKey === 'rain') startRain();
        else if (soundKey === 'wind') startWind();
        else if (soundKey === 'fire') startFire();
        else if (soundKey === 'piano') startPiano();
    }
};

// Volume Slider Adjustments
['rain', 'wind', 'fire', 'piano'].forEach(key => {
    const slider = document.getElementById(`volume-${key}`);
    if (slider) {
        slider.addEventListener('input', (e) => {
            const vol = parseFloat(e.target.value);
            audioStates[key].volume = vol;
            if (audioStates[key].gainNode) {
                // Keep rain, wind, and fire softer relative scaling
                let scalar = 1;
                if (key === 'rain') scalar = 0.15;
                else if (key === 'wind') scalar = 0.18;
                else if (key === 'fire') scalar = 0.15;
                audioStates[key].gainNode.gain.setTargetAtTime(vol * scalar, audioCtx.currentTime, 0.05);
            }
        });
    }
});


// --- The Writing Desk Customizer ---
const liveEditor = document.getElementById('live-editor-box');
const titleInput = document.getElementById('editor-title-input');
const bodyInput = document.getElementById('editor-body-input');
const authorInput = document.getElementById('editor-author-input');
const publishBtn = document.getElementById('btn-release-writing');

let editorState = {
    category: 'poetry',
    font: 'font-serif',
    theme: 'theme-raven',
    private: '0',
    mood: 'none',
    backdrop: 'none'
};

function setupEditorHooks() {
    if (!liveEditor) return;
    // Setup selectors for Categories, Fonts, Themes
    setupSelector('category-selector', 'category', (val) => {
        // optionally adjust placeholder sizes
    });
    
    setupSelector('font-selector', 'font', (val) => {
        liveEditor.classList.remove('font-serif', 'font-typewriter', 'font-gothic');
        liveEditor.classList.add(val);
    });
    
    setupSelector('theme-selector', 'theme', (val) => {
        liveEditor.classList.remove('theme-raven', 'theme-mist', 'theme-twilight');
        liveEditor.classList.add(val);
    });

    setupSelector('visibility-selector', 'private', (val) => {
        // no callback action needed
    });

    setupSelector('mood-selector', 'mood', (val) => {
        // no callback action needed
    });

    setupSelector('backdrop-selector', 'backdrop', (val) => {
        // no callback action needed
    });
    
    if (publishBtn) {
        publishBtn.addEventListener('click', releaseWriting);
    }
}

function setupSelector(containerId, stateKey, callback) {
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

// Safely parse error messages from backend responses
async function parseErrorResponse(response, defaultMsg, skipSessionClear = false) {
    if (response && response.status === 401 && !skipSessionClear) {
        sessionState.user = null;
        if (typeof saveSession === 'function') saveSession();
        if (typeof updateNavProfileUI === 'function') updateNavProfileUI();
        alert("Your session is invalid or has expired. Please enter the house again.");
        location.hash = '#hero';
        if (typeof fetchPosts === 'function') fetchPosts();
        return "Unauthorized. Stale session cleared.";
    }
    try {
        const text = await response.text();
        try {
            const data = JSON.parse(text);
            return data.error || defaultMsg;
        } catch (e) {
            return text || `${response.status} ${response.statusText}`;
        }
    } catch (err) {
        return defaultMsg;
    }
}

function mapVictorianImages(posts) {
    if (!posts) return [];
    return posts.map(post => {
        if (post && post.img === 'assets/artwork_1.png') {
            post.img = 'https://upload.wikimedia.org/wikipedia/commons/3/30/The_Fighting_Temeraire_JMW_Turner_National_Gallery.jpg';
        } else if (post && post.img === 'assets/artwork_2.png') {
            post.img = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Luke_Fildes_-_The_Empty_Chair.jpg';
        }
        return post;
    });
}

// ═══ INSTANT SWR CACHE FOR SANCTUARY POSTS (ZERO-LATENCY RENDER) ═══
function loadCachedPosts() {
    try {
        const cached = localStorage.getItem('raven_cached_posts');
        if (cached) {
            const posts = JSON.parse(cached);
            if (Array.isArray(posts) && posts.length > 0) {
                db.creations = mapVictorianImages(posts);
                renderSanctuaryCards();
                return true;
            }
        }
    } catch (e) {
        console.warn("Could not read cached posts:", e);
    }
    return false;
}

/// Fetch posts from backend with Stale-While-Revalidate & Instant local cache
async function fetchPosts(skipCacheRender = false) {
    if (!skipCacheRender && (!db.creations || db.creations.length <= 4)) {
        loadCachedPosts();
    }

    try {
        const headers = {};
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }
        
        const response = await fetch('/api/posts', { headers });
        if (response.ok) {
            const data = await response.json();
            if (data && Array.isArray(data.posts)) {
                db.creations = mapVictorianImages(data.posts);
                try {
                    localStorage.setItem('raven_cached_posts', JSON.stringify(data.posts));
                } catch (e) {}
                renderSanctuaryCards();
            }
        } else {
            console.warn("Posts API response not OK. Preserving local cards.");
            renderSanctuaryCards();
        }
    } catch (err) {
        console.warn("Posts API fetch failed (offline or local server). Preserving cards.");
        renderSanctuaryCards();
    }
}

// Publish (Release to the Wind)
async function releaseWriting() {
    if (!sessionState.user) {
        alert("Please enter the house (login) before releasing your words to the wind.");
        openAuthModal();
        return;
    }

    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();
    
    if (!title || !body) {
        alert("Please let your words fill the page before releasing them.");
        return;
    }
    
    publishBtn.disabled = true;
    publishBtn.innerText = "Releasing...";

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({
                title: title,
                body: body,
                category: editorState.category,
                font: editorState.font,
                theme: editorState.theme,
                isPrivate: editorState.private === '1',
                mood: editorState.mood === 'none' ? null : editorState.mood,
                backdrop: editorState.backdrop === 'none' ? null : editorState.backdrop,
                circleId: window.activeCircleId || null
            })
        });

        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('success');
            // Reset editor
            titleInput.value = '';
            bodyInput.value = '';
            
            // Reset selector states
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

            // Visual Publishing Feedback Effect
            publishBtn.innerText = "Released to the Wind...";
            publishBtn.style.background = "#22c55e"; // green success
            publishBtn.style.color = "#ffffff";
            
            const circleIdToLoad = window.activeCircleId;
            window.activeCircleId = null;

            // Refresh cards
            await fetchPosts();
            
            setTimeout(() => {
                publishBtn.disabled = false;
                publishBtn.innerText = "Release to the Wind";
                publishBtn.style.background = ""; // restore css
                publishBtn.style.color = "";
                
                if (circleIdToLoad) {
                    location.hash = '#circles';
                    setTimeout(() => {
                        window.openCircleDetail(circleIdToLoad);
                    }, 150);
                } else {
                    // Scroll user gently up to Sanctuary to see their creation
                    document.getElementById('sanctuary').scrollIntoView({ behavior: 'smooth' });
                }
            }, 1500);
        } else {
            alert(await parseErrorResponse(response, "Failed to release writing."));
            publishBtn.disabled = false;
            publishBtn.innerText = "Release to the Wind";
        }
    } catch (err) {
        alert("Connection error. Please try again.");
        console.error("Error releasing writing:", err);
        publishBtn.disabled = false;
        publishBtn.innerText = "Release to the Wind";
    }
}


// ═════════════════════════════════════════════════════════════════════
// FEATURE: POETIC SPARKS & DAILY WRITING PROMPTS
// ═════════════════════════════════════════════════════════════════════

const POETIC_SPARKS = [
    {
        id: 1,
        title: "The Window in the Hallway",
        theme: "Quiet Solitude",
        prompt: "Describe the room you return to in your thoughts when the entire world has fallen asleep.",
        quote: "Tell me, what is it you plan to do with your one wild and precious life? — Mary Oliver",
        category: "poetry"
    },
    {
        id: 2,
        title: "The Unsent Letter",
        theme: "Unspoken Truths",
        prompt: "Write a confession or a tender apology addressed not to a person, but to the autumn wind.",
        quote: "Words are a net of moonlight; they catch what the sun cannot see. — Jalaluddin Rumi",
        category: "postcard"
    },
    {
        id: 3,
        title: "Midnight Tea & Stillness",
        theme: "Gentle Rest",
        prompt: "What does loneliness feel like when it stops hurting and simply becomes quiet, patient company?",
        quote: "The quieter you become, the more you are able to hear. — Ram Dass",
        category: "journal"
    },
    {
        id: 4,
        title: "The Key Without a Lock",
        theme: "Preserved Memory",
        prompt: "Write of a tiny, fragile moment from years ago that stayed with you forever, though no one else noticed.",
        quote: "Memory is a quiet house with many closed doors. — Khalil Gibran",
        category: "poetry"
    },
    {
        id: 5,
        title: "Rain on the Slate Roof",
        theme: "Natural Solace",
        prompt: "Imagine what the rain whispered to the glass panes before dissolving into the soil.",
        quote: "I want to be with those who know secret things, or else alone. — Rainer Maria Rilke",
        category: "poetry"
    },
    {
        id: 6,
        title: "The Pressed Rose",
        theme: "Endurance",
        prompt: "Write about an innocence that had to be left behind so you could survive and bloom again.",
        quote: "Hope is the thing with feathers that perches in the soul. — Emily Dickinson",
        category: "postcard"
    },
    {
        id: 7,
        title: "A Draft from the Garden",
        theme: "Tender Longing",
        prompt: "Recall a wish that felt too delicate to ever speak out loud. Give it words on parchment.",
        quote: "A thing of beauty is a joy forever; its loveliness increases. — John Keats",
        category: "poetry"
    },
    {
        id: 8,
        title: "The Rosewood Attic of Jaun",
        theme: "Existential Melancholy",
        prompt: "Explore the quiet fatigue of enduring days that pass without answers or fanfare.",
        quote: "Umr guzri hai isi kashmakash mein Jaun... jo ji na sake usey jeete rahe. — Jaun Elia",
        category: "poetry"
    },
    {
        id: 9,
        title: "The Clock's Pendulum",
        theme: "Time & Stillness",
        prompt: "If time paused inside this cottage for one whole hour tonight, where would your heart wander?",
        quote: "Dwell on the beauty of life. Watch the stars, and see yourself running with them. — Marcus Aurelius",
        category: "journal"
    },
    {
        id: 10,
        title: "An Old Postcard to a Friend",
        theme: "Kindred Connection",
        prompt: "Send a vintage postcard across miles and silence to someone whose voice you miss.",
        quote: "Distance is only an illusion when two spirits share the same quiet rooms.",
        category: "postcard"
    },
    {
        id: 11,
        title: "The Frosted Glass",
        theme: "Hidden Truths",
        prompt: "What is the one truth you have written on a fogged window and quickly wiped away before anyone saw?",
        quote: "Out beyond ideas of wrongdoing and rightdoing, there is a field. I'll meet you there. — Rumi",
        category: "poetry"
    },
    {
        id: 12,
        title: "The Shadow of the Rose",
        theme: "Hidden Beauty",
        prompt: "Write about a beauty that only reveals itself to those willing to look patiently in the dim light.",
        quote: "The rose speaks of love silently, in a language known only to the heart.",
        category: "postcard"
    },
    {
        id: 13,
        title: "The Silver Needle",
        theme: "Healing",
        prompt: "Describe how you stitched together the broken edges of yourself without making a sound.",
        quote: "There is a crack in everything; that is how the light gets in. — Leonard Cohen",
        category: "poetry"
    },
    {
        id: 14,
        title: "The Forgotten Melody",
        theme: "Nostalgia",
        prompt: "A song or hummed lullaby from childhood that still makes your chest ache with warmth.",
        quote: "Music expresses that which cannot be said and on which it is impossible to be silent. — Victor Hugo",
        category: "journal"
    },
    {
        id: 15,
        title: "The Threshold of Autumn",
        theme: "Surrender & Grace",
        prompt: "Write about the courage of autumn trees: letting their golden leaves fall without fear.",
        quote: "Autumn is a second spring when every leaf is a flower. — Albert Camus",
        category: "poetry"
    },
    {
        id: 16,
        title: "The Attic of Longing",
        theme: "Sacred Secrets",
        prompt: "What memory have you kept tucked away in the highest, quietest room of your heart?",
        quote: "We are all longing for a home we have never seen. — C.S. Lewis",
        category: "journal"
    },
    {
        id: 17,
        title: "The Blue Hour",
        theme: "Twilight Peace",
        prompt: "The twenty minutes between daylight and dark, when everything softens and whispers.",
        quote: "In the twilight between memory and sleep, the soul speaks without words.",
        category: "poetry"
    },
    {
        id: 18,
        title: "The Raven's Guidance",
        theme: "Inner Strength",
        prompt: "What has deep solitude taught you that the loud world never could?",
        quote: "The bird fights its way out of the egg. The egg is the world. — Hermann Hesse",
        category: "poetry"
    },
    {
        id: 19,
        title: "The Sweet Hearthfire",
        theme: "Gratitude",
        prompt: "Name three unassuming, tender moments that offered warmth to your spirit this week.",
        quote: "Keep a little fire burning; however small, however hidden. — Cormac McCarthy",
        category: "journal"
    },
    {
        id: 20,
        title: "The Tide at Midnight",
        theme: "Releasing Grief",
        prompt: "What heavy thought are you finally ready to let wash out into the ocean tonight?",
        quote: "The sea does not reward those who are too anxious. — Anne Morrow Lindbergh",
        category: "poetry"
    },
    {
        id: 21,
        title: "The Twenty-First of September",
        theme: "Celebration & Blessings",
        prompt: "Pen a joyful blessing, a birthday wish, or an ode to gentle sweetness and dreams come true.",
        quote: "May every quiet year bring sweeter flowers, warmer light, and deeper peace. — Raven House Blessing",
        category: "postcard"
    },
    {
        id: 22,
        title: "The Molten Wax Seal",
        theme: "Enduring Promises",
        prompt: "If you could seal one feeling into a letter that would never fade for fifty years, what would it be?",
        quote: "What is stamped by the heart remains indelible in the wind.",
        category: "postcard"
    },
    {
        id: 23,
        title: "The Well of Solace",
        theme: "Deep Rest",
        prompt: "Lower an imaginary bucket into your deep inner stillness. What words does it pull back up?",
        quote: "Drink your tea slowly and reverently, as if it is the axis of the earth. — Thich Nhat Hanh",
        category: "journal"
    },
    {
        id: 24,
        title: "The Starlit Draft",
        theme: "Cosmic Belonging",
        prompt: "Look into the night sky through the skylight. What makes you feel gently held by the stars?",
        quote: "We are all made of stardust and quiet longings.",
        category: "poetry"
    },
    {
        id: 25,
        title: "The Book Left Open",
        theme: "Literary Reverie",
        prompt: "Recall a sentence from a book you read that permanently changed how you walk through the world.",
        quote: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
        category: "journal"
    },
    {
        id: 26,
        title: "The Quiet Room",
        theme: "Stillness",
        prompt: "Write without rushing. Let every sentence rest on the line as if taking a slow breath.",
        quote: "Nothing strengthens the heart like quiet stillness.",
        category: "poetry"
    },
    {
        id: 27,
        title: "The Whispered Secret",
        theme: "Trust",
        prompt: "A thought that you only allow yourself to hold when the lanterns are turned low.",
        quote: "Tell me your secret, and I will keep it where even the wind cannot reach.",
        category: "postcard"
    },
    {
        id: 28,
        title: "The Lantern in the Mist",
        theme: "Hope in the Fog",
        prompt: "How do you guide yourself forward when the road ahead is uncertain and covered in mist?",
        quote: "Even the smallest candle pierces the deepest night.",
        category: "poetry"
    },
    {
        id: 29,
        title: "The Return Journey",
        theme: "Self-Reconciliation",
        prompt: "Coming home to yourself after wandering too far into what other people wanted you to be.",
        quote: "The longest journey is the journey inwards. — Dag Hammarskjöld",
        category: "journal"
    },
    {
        id: 30,
        title: "The Paper Crane",
        theme: "Gentle Wishes",
        prompt: "Fold your worries into wings and leave them by the parlour hearth.",
        quote: "May your thoughts learn how to fly gently upon the breeze.",
        category: "postcard"
    },
    {
        id: 31,
        title: "The Midnight Hourglass",
        theme: "Gratitude & Time",
        prompt: "Watching the quiet sand fall. What are you grateful to have lived through and survived?",
        quote: "Every ending is a quiet seed planted in the soil of tomorrow.",
        category: "poetry"
    }
];

let activePoeticSpark = null;

function initPoeticSparks() {
    const today = new Date();
    const dayOfMonth = today.getDate();
    const sparkIndex = (dayOfMonth - 1 + POETIC_SPARKS.length) % POETIC_SPARKS.length;
    activePoeticSpark = POETIC_SPARKS[sparkIndex];
    renderPoeticSparks();
}

function renderPoeticSparks() {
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

window.shufflePoeticSpark = function() {
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * POETIC_SPARKS.length);
    } while (POETIC_SPARKS[nextIndex].id === (activePoeticSpark ? activePoeticSpark.id : -1) && POETIC_SPARKS.length > 1);

    activePoeticSpark = POETIC_SPARKS[nextIndex];
    
    // Add visual shimmer effect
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
};

window.applyDailySparkToWriter = function() {
    if (!activePoeticSpark) return;
    location.hash = '#writer';
    switchWriterMode('quill');
    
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
};

window.applyDeskSparkToEditor = function() {
    window.applyDailySparkToWriter();
};

window.applyDailySparkToPostcard = function() {
    if (!activePoeticSpark) return;
    location.hash = '#writer';
    switchWriterMode('postcard');

    setTimeout(() => {
        const bodyEl = document.getElementById('postcard-body-input');
        if (bodyEl) {
            bodyEl.value = `On this quiet day, thinking of: "${activePoeticSpark.prompt}"\n\nSending gentle warmth your way across the house.`;
            bodyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            bodyEl.focus();
        }
    }, 200);
};

window.applyDeskSparkToPostcard = function() {
    window.applyDailySparkToPostcard();
};


// ═════════════════════════════════════════════════════════════════════
// FEATURE: VINTAGE LETTER & WAX SEAL POSTCARD ATELIER
// ═════════════════════════════════════════════════════════════════════

const STAMP_SVGS = {
    'raven': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3a9 9 0 0 0-9 9c0 3.5 2 6.5 5 8l1-3c-1.5-.5-2.5-1.5-2.5-3a5.5 5.5 0 0 1 11 0c0 1.5-1 2.5-2.5 3l1 3c3-1.5 5-4.5 5-8a9 9 0 0 0-9-9z"/><circle cx="12" cy="10" r="1.5"/></svg>',
    'quill': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    'moon': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="5" r="0.8"/></svg>',
    'rose': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4a4 4 0 0 0-4 4c0 1.8 1.2 3.3 2.8 3.8L9 18l3-1 3 1-1.8-6.2C14.8 11.3 16 9.8 16 8a4 4 0 0 0-4-4z"/><circle cx="12" cy="8" r="1.5"/></svg>',
    'key': '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 3-9.5 9.5"/><path d="m15.5 7.5 3 3"/><path d="m18 5 2 2"/></svg>'
};

const WAX_INSIGNIA_SVGS = {
    'raven': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 0 0-9 9c0 3.5 2 6.5 5 8l1-3c-1.5-.5-2.5-1.5-2.5-3a5.5 5.5 0 0 1 11 0c0 1.5-1 2.5-2.5 3l1 3c3-1.5 5-4.5 5-8a9 9 0 0 0-9-9z"/><circle cx="12" cy="10" r="1.5"/></svg>',
    'rose': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4a4 4 0 0 0-4 4c0 1.8 1.2 3.3 2.8 3.8L9 18l3-1 3 1-1.8-6.2C14.8 11.3 16 9.8 16 8a4 4 0 0 0-4-4z"/><circle cx="12" cy="8" r="1.5"/></svg>',
    'crown': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18M3 15l3-7 6 5 6-5 3 7H3z"/></svg>',
    'heart': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    'quill': '<svg class="wax-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
};

let postcardState = {
    paper: 'parchment',
    font: 'font-calligraphy',
    stamp: 'raven',
    waxColor: 'burgundy',
    waxInsignia: 'raven',
    isPrivate: false
};

window.switchWriterMode = function(mode) {
    const liveEditor = document.getElementById('live-editor-box');
    const postcardStudio = document.getElementById('postcard-studio-box');
    const btnQuill = document.getElementById('btn-mode-quill');
    const btnPostcard = document.getElementById('btn-mode-postcard');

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

        // Auto-fill sender if user is logged in
        if (sessionState.user && sessionState.user.display_name) {
            const senderInput = document.getElementById('postcard-sender-input');
            if (senderInput && (!senderInput.value || senderInput.value === 'A Wandering Soul')) {
                senderInput.value = sessionState.user.display_name;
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
};

function setupPostcardStudioHooks() {
    const studio = document.getElementById('postcard-studio-box');
    if (!studio) return;

    const canvas = document.getElementById('postcard-canvas-live');

    // 1. Paper Texture selector
    setupPostcardSelector('postcard-paper-selector', 'paper', (paperVal) => {
        postcardState.paper = paperVal;
        if (canvas) {
            canvas.classList.remove('theme-parchment', 'theme-rose', 'theme-midnight', 'theme-sage');
            canvas.classList.add(`theme-${paperVal}`);
        }
    });

    // 2. Font selector
    setupPostcardSelector('postcard-font-selector', 'font', (fontVal) => {
        postcardState.font = fontVal;
        if (canvas) {
            canvas.classList.remove('font-calligraphy', 'font-typewriter', 'font-serif', 'font-sans');
            canvas.classList.add(fontVal);
        }
    });

    // 3. Stamp selector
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

    // 4. Wax Color selector
    setupPostcardSelector('postcard-wax-color-selector', 'wax', (waxVal) => {
        postcardState.waxColor = waxVal;
        const waxSeal = document.getElementById('postcard-wax-seal');
        if (waxSeal) {
            waxSeal.classList.remove('wax-burgundy', 'wax-gold', 'wax-rose', 'wax-onyx', 'wax-sage');
            waxSeal.classList.add(`wax-${waxVal}`);
        }
    });

    // 5. Wax Insignia selector
    setupPostcardSelector('postcard-wax-insignia-selector', 'insignia', (insigniaVal) => {
        postcardState.waxInsignia = insigniaVal;
        const insigniaBox = document.getElementById('postcard-wax-insignia-box');
        if (insigniaBox && WAX_INSIGNIA_SVGS[insigniaVal]) {
            insigniaBox.innerHTML = WAX_INSIGNIA_SVGS[insigniaVal];
        }
    });

    // 6. Visibility selector
    setupPostcardSelector('postcard-visibility-selector', 'private', (privVal) => {
        postcardState.isPrivate = privVal === '1';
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

function playWaxSound() {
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
    } catch (e) {
        // audio optional
    }
}

window.pressWaxSeal = function() {
    const waxSeal = document.getElementById('postcard-wax-seal');
    if (!waxSeal) return;

    waxSeal.classList.remove('pressing');
    void waxSeal.offsetWidth; // force reflow
    waxSeal.classList.add('pressing');

    playWaxSound();
    if (window.triggerHaptic) window.triggerHaptic('success');

    // Visual confirmation
    const hint = document.querySelector('.wax-press-hint');
    if (hint) {
        const origText = hint.textContent;
        hint.textContent = "✦ Wax stamped firmly into parchment";
        hint.style.color = "#C25B74";
        setTimeout(() => {
            hint.textContent = origText;
            hint.style.color = "";
        }, 1800);
    }
};

window.releasePostcard = async function() {
    if (!sessionState.user) {
        openAuthModal();
        return;
    }

    const salutation = (document.getElementById('postcard-salutation-input')?.value || 'Dearest Kindred Soul,').trim();
    const body = (document.getElementById('postcard-body-input')?.value || '').trim();
    const signoff = (document.getElementById('postcard-signoff-input')?.value || 'With quiet fondness,').trim();
    const sender = (document.getElementById('postcard-sender-input')?.value || sessionState.user.display_name || 'Anonymous Soul').trim();
    const recipient = (document.getElementById('postcard-recipient-input')?.value || 'A Kindred Soul').trim();
    const locationStr = (document.getElementById('postcard-location-input')?.value || 'Somewhere in Raven House').trim();

    if (!body) {
        alert("Please write your words across the postcard before sending it.");
        document.getElementById('postcard-body-input')?.focus();
        return;
    }

    const publishBtn = document.getElementById('btn-release-postcard');
    if (publishBtn) {
        publishBtn.disabled = true;
        publishBtn.innerHTML = `<span>Sealing with wax...</span>`;
    }

    // Format post body with postcard markers
    const formattedPostcardBody = `${salutation}\n\n${body}\n\n${signoff}\n${sender}\n\n[To: ${recipient} | At: ${locationStr}]`;
    const postcardTitle = `Postcard to ${recipient}`;
    const moodMeta = `wax:${postcardState.waxColor}:${postcardState.waxInsignia}|stamp:${postcardState.stamp}|paper:${postcardState.paper}`;

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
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

            // Reset inputs
            const bodyInput = document.getElementById('postcard-body-input');
            if (bodyInput) bodyInput.value = '';

            // Refresh cards
            await fetchPosts();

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
            alert(await parseErrorResponse(response, "Could not release postcard."));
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
};

window.copyPostcardWhisper = function() {
    const salutation = (document.getElementById('postcard-salutation-input')?.value || '').trim();
    const body = (document.getElementById('postcard-body-input')?.value || '').trim();
    const signoff = (document.getElementById('postcard-signoff-input')?.value || '').trim();
    const sender = (document.getElementById('postcard-sender-input')?.value || '').trim();
    const recipient = (document.getElementById('postcard-recipient-input')?.value || 'A Kindred Soul').trim();
    const locationStr = (document.getElementById('postcard-location-input')?.value || 'Raven House').trim();

    const formattedLetter = `✦ A VINTAGE POSTCARD FROM RAVEN HOUSE\nTo: ${recipient} · At: ${locationStr}\n─────────────────────────────────\n${salutation}\n\n${body || '(A blank page filled only with gentle silence...)'}\n\n${signoff}\n${sender}\n─────────────────────────────────\n[Sealed with ${postcardState.waxColor} ${postcardState.waxInsignia} wax · Raven House Post 21 Sept]`;

    navigator.clipboard.writeText(formattedLetter).then(() => {
        if (window.triggerHaptic) window.triggerHaptic('light');
        alert("✦ Postcard letter copied to your clipboard! Ready to paste into Whispers or keep as a memory.");
    }).catch(() => {
        alert("Could not automatically copy letter text.");
    });
};

window.openPostcardInWhispers = function() {
    window.copyPostcardWhisper();
    location.href = 'messages.html';
};

// Postcard Modal View & Inspection
let activeModalPostcardData = null;

window.openPostcardModal = function(cardId) {
    const card = db.creations.find(c => c.id === cardId);
    if (!card) {
        if (typeof openPoemModal === 'function') openPoemModal(cardId);
        return;
    }

    activeModalPostcardData = card;
    const modalTarget = document.getElementById('postcard-modal-render-target');
    const modalEl = document.getElementById('postcard-modal');
    if (!modalTarget || !modalEl) return;

    // Parse metadata from mood
    const moodStr = card.mood || '';
    let waxColor = 'burgundy';
    let waxInsignia = 'raven';
    let stampType = 'raven';
    let paperType = 'parchment';

    if (moodStr.includes('wax:')) {
        const waxPart = moodStr.split('|')[0].replace('wax:', '');
        const [wColor, wInsignia] = waxPart.split(':');
        if (wColor) waxColor = wColor;
        if (wInsignia) waxInsignia = wInsignia;
    }
    if (moodStr.includes('stamp:')) {
        const stampPart = moodStr.split('|').find(p => p.startsWith('stamp:'));
        if (stampPart) stampType = stampPart.replace('stamp:', '');
    }
    if (moodStr.includes('paper:')) {
        const paperPart = moodStr.split('|').find(p => p.startsWith('paper:'));
        if (paperPart) paperType = paperPart.replace('paper:', '');
    }

    // Split letter lines
    const bodyText = card.body || '';
    const bodyFormatted = escapeHTML(bodyText).replace(/\n/g, '<br>');

    const stampSvg = STAMP_SVGS[stampType] || STAMP_SVGS['raven'];
    const waxSvg = WAX_INSIGNIA_SVGS[waxInsignia] || WAX_INSIGNIA_SVGS['raven'];

    modalTarget.innerHTML = `
        <div class="postcard-canvas theme-${escapeHTML(paperType)} ${escapeHTML(card.font || 'font-calligraphy')}" style="margin: 0 auto; box-shadow: 0 25px 60px rgba(0,0,0,0.45);">
            <div class="postcard-grid">
                <div class="postcard-left-pane">
                    <div style="font-size: 1.1em; line-height: 1.6; color: inherit; white-space: pre-wrap; font-family: inherit;">${bodyFormatted}</div>
                </div>
                <div class="postcard-divider-column" aria-hidden="true">
                    <span class="postcard-divider-line"></span>
                    <span class="postcard-divider-rosette">❦</span>
                    <span class="postcard-divider-line"></span>
                </div>
                <div class="postcard-right-pane">
                    <div class="postcard-stamp-cluster">
                        <div class="vintage-postage-stamp stamp-${escapeHTML(stampType)}">
                            <div class="stamp-inner-frame">
                                <div class="stamp-header">RAVEN HOUSE</div>
                                <div class="stamp-artwork">${stampSvg}</div>
                                <div class="stamp-footer">
                                    <span class="stamp-date">21 SEPT</span>
                                    <span class="stamp-price">21¢</span>
                                </div>
                            </div>
                        </div>
                        <div class="postal-cancellation-mark" aria-hidden="true">
                            <svg viewBox="0 0 120 70" width="120" height="70" class="cancellation-svg">
                                <circle cx="36" cy="35" r="28" fill="none" stroke="#2c2725" stroke-width="1.3" opacity="0.65" stroke-dasharray="3,1"/>
                                <circle cx="36" cy="35" r="22" fill="none" stroke="#2c2725" stroke-width="1" opacity="0.5"/>
                                <text x="36" y="27" font-size="6.5" font-family="'Fredoka', sans-serif" font-weight="700" fill="#2c2725" opacity="0.7" text-anchor="middle">RAVEN HOUSE</text>
                                <text x="36" y="37" font-size="7" font-family="'Fredoka', sans-serif" font-weight="700" fill="#2c2725" opacity="0.75" text-anchor="middle">21 SEPT</text>
                                <text x="36" y="47" font-size="6" font-family="'Fredoka', sans-serif" font-weight="600" fill="#2c2725" opacity="0.65" text-anchor="middle">EXPRESSED</text>
                                <path d="M68 25 C80 20, 95 30, 115 25" fill="none" stroke="#2c2725" stroke-width="1.4" opacity="0.6"/>
                                <path d="M68 35 C80 30, 95 40, 115 35" fill="none" stroke="#2c2725" stroke-width="1.4" opacity="0.6"/>
                                <path d="M68 45 C80 40, 95 50, 115 45" fill="none" stroke="#2c2725" stroke-width="1.4" opacity="0.6"/>
                            </svg>
                        </div>
                    </div>
                    <div class="postcard-address-lines" style="margin-top: 1.5rem;">
                        <div class="address-line-row">
                            <span class="address-prefix">From:</span>
                            <span style="font-family: inherit; font-size: 1.05em;">${escapeHTML(card.author)}</span>
                        </div>
                        <div class="address-line-row">
                            <span class="address-prefix">Date:</span>
                            <span class="address-static-date">${card.timestamp ? timeAgo(card.timestamp) : '21 September'}</span>
                        </div>
                    </div>
                    <div class="postcard-wax-seal-wrapper" style="margin-top: auto; padding-top: 1.2rem;">
                        <div class="wax-seal wax-${escapeHTML(waxColor)}" title="Sealed with hot wax">
                            <div class="wax-seal-puddle"></div>
                            <div class="wax-seal-rim">
                                <div class="wax-seal-inner">${waxSvg}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    modalEl.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

window.closePostcardModal = function() {
    const modalEl = document.getElementById('postcard-modal');
    if (modalEl) modalEl.classList.add('hidden');
    document.body.style.overflow = '';
};

window.copyActiveModalPostcard = function() {
    if (!activeModalPostcardData) return;
    const text = `✦ VINTAGE POSTCARD FROM RAVEN HOUSE\nBy ${activeModalPostcardData.author}\n─────────────────────────────────\n${activeModalPostcardData.body}\n─────────────────────────────────`;
    navigator.clipboard.writeText(text).then(() => {
        alert("✦ Postcard letter copied to clipboard!");
    });
};

// ═════════════════════════════════════════════════════════════════════
// POSTCARD EXPORT: HIGH-RES PNG & PRINT-READY PDF KEEPSAKE
// ═════════════════════════════════════════════════════════════════════

async function exportPostcardElementToCanvas(element) {
    if (typeof html2canvas === 'undefined') {
        alert("Preparing image rendering engine. Please click again in 2 seconds...");
        return null;
    }

    return await html2canvas(element, {
        scale: 2.5, // Crisp 300+ DPI retina export
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        onclone: (clonedDoc) => {
            // Replace form inputs and textareas with clean rendered spans
            const inputs = clonedDoc.querySelectorAll('input.postcard-input-inline, textarea.postcard-textarea-body');
            inputs.forEach(inp => {
                const textContent = inp.value || inp.placeholder || '';
                const div = clonedDoc.createElement('div');
                div.textContent = textContent;
                
                // Copy typography styles
                div.style.fontFamily = window.getComputedStyle(inp).fontFamily;
                div.style.fontSize = window.getComputedStyle(inp).fontSize;
                div.style.lineHeight = window.getComputedStyle(inp).lineHeight;
                div.style.letterSpacing = window.getComputedStyle(inp).letterSpacing;
                div.style.color = window.getComputedStyle(inp).color;
                div.style.whiteSpace = 'pre-wrap';
                div.style.wordBreak = 'break-word';
                div.style.width = '100%';
                
                if (inp.tagName.toLowerCase() === 'textarea') {
                    div.style.minHeight = '180px';
                }
                if (inp.classList.contains('postcard-signature')) {
                    div.style.fontWeight = '600';
                }
                
                inp.parentNode.replaceChild(div, inp);
            });

            // Ensure deckle drop shadows look gorgeous on clean background
            const clonedCanvas = clonedDoc.querySelector('.postcard-canvas');
            if (clonedCanvas) {
                clonedCanvas.style.transform = 'none';
                clonedCanvas.style.margin = '0 auto';
            }
        }
    });
}

async function triggerPostcardDownload(element, format, filenamePrefix, triggerBtn) {
    if (!element) return;

    let originalBtnHtml = '';
    if (triggerBtn) {
        originalBtnHtml = triggerBtn.innerHTML;
        triggerBtn.disabled = true;
        triggerBtn.innerHTML = `<span>Preparing ${format.toUpperCase()}...</span>`;
    }

    try {
        const canvas = await exportPostcardElementToCanvas(element);
        if (!canvas) {
            if (triggerBtn) {
                triggerBtn.disabled = false;
                triggerBtn.innerHTML = originalBtnHtml;
            }
            return;
        }

        const dateStr = new Date().toISOString().slice(0, 10);
        const filename = `${filenamePrefix}-${dateStr}`;

        if (format === 'png') {
            const dataUrl = canvas.toDataURL('image/png', 1.0);
            const downloadLink = document.createElement('a');
            downloadLink.download = `${filename}.png`;
            downloadLink.href = dataUrl;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);

            if (window.triggerHaptic) window.triggerHaptic('success');
        } else if (format === 'pdf') {
            if (window.jspdf && window.jspdf.jsPDF) {
                const { jsPDF } = window.jspdf;
                // Authentic 6" x 4" landscape postcard proportions (152.4mm x 101.6mm)
                const pdf = new jsPDF({
                    orientation: 'landscape',
                    unit: 'mm',
                    format: [152.4, 101.6]
                });
                
                const imgData = canvas.toDataURL('image/png', 1.0);
                pdf.addImage(imgData, 'PNG', 0, 0, 152.4, 101.6, undefined, 'FAST');
                pdf.save(`${filename}.pdf`);

                if (window.triggerHaptic) window.triggerHaptic('success');
            } else {
                // Fallback to print
                window.print();
            }
        }
    } catch (err) {
        console.error("Postcard download failed:", err);
        alert("Could not complete download. Please try again.");
    } finally {
        if (triggerBtn) {
            triggerBtn.disabled = false;
            triggerBtn.innerHTML = originalBtnHtml;
        }
    }
}

window.downloadPostcardLive = async function(format) {
    const canvasEl = document.getElementById('postcard-canvas-live');
    if (!canvasEl) return;
    const btn = event?.currentTarget || null;
    await triggerPostcardDownload(canvasEl, format, 'raven-house-postcard', btn);
};

window.downloadModalPostcard = async function(format) {
    const targetEl = document.querySelector('#postcard-modal-render-target .postcard-canvas');
    if (!targetEl) return;
    const btn = event?.currentTarget || null;
    const authorName = activeModalPostcardData ? (activeModalPostcardData.author || 'card').replace(/\s+/g, '-').toLowerCase() : 'keepsake';
    await triggerPostcardDownload(targetEl, format, `postcard-${authorName}`, btn);
};



// --- Sanctuary Layout Grid Rendering ---
const sanctuaryGrid = document.getElementById('sanctuary-grid');
let activeFilter = 'all';

function renderSanctuaryCards() {
    if (!sanctuaryGrid) return;
    sanctuaryGrid.innerHTML = '';
    
    db.creations.forEach(card => {
        // Apply filter logic
        if (activeFilter === 'saved') {
            if (!card.bookmarked) return;
        } else if (activeFilter !== 'all' && card.category !== activeFilter) {
            return; // skip
        }
        
        const cardEl = document.createElement('div');
        cardEl.className = `glass gallery-card ${card.theme} ${card.font}`;
        cardEl.dataset.category = card.category;
        cardEl.id = card.id;
        
        // Truncate contents visually if it's too long, add lightbox click
        const needsFade = card.body.length > 150 || card.img;
        const bodyHtml = needsFade 
            ? `<div class="card-content fade-out">${escapeHTML(card.body)}</div>`
            : `<div class="card-content">${escapeHTML(card.body)}</div>`;
            
        const imgHtml = card.img 
            ? `<img src="${card.img}" alt="${escapeHTML(card.title)}" class="card-image">`
            : '';
            
        // Show delete button only if current user is the author
        const isAuthor = sessionState.user && card.authorUsername === sessionState.user.username;
            
        const authorTitle = getPoeticTitle(card.authorPostCount || 0);
        
        const backdropHtml = card.backdrop && card.backdrop !== 'none'
            ? `<div class="card-backdrop-overlay ${escapeHTML(card.backdrop)}">${card.backdrop === 'stars' ? '<span class="star-decor-1"></span><span class="star-decor-2"></span>' : ''}</div>`
            : '';

        const moodEmojis = {
            'fog': '🌫️',
            'drizzle': '🌧️',
            'dusk': '🌇',
            'wind': '🍃',
            'night': '🌌'
        };
        const moodBadgeHtml = card.mood && moodEmojis[card.mood]
            ? `<span class="card-mood-badge" title="Mood: ${escapeHTML(card.mood)}">${moodEmojis[card.mood]} ${escapeHTML(card.mood)}</span>`
            : '';

        const privateBadgeHtml = card.isPrivate
            ? `<span class="card-mood-badge" style="border-color: rgba(239, 68, 68, 0.2); color: rgba(239, 68, 68, 0.8);">🔒 Private</span>`
            : '';
            
        const dateStr = card.timestamp ? timeAgo(card.timestamp) : 'some time ago';
        const isPostcard = card.category === 'postcard';
        const clickHandler = isPostcard ? `openPostcardModal('${card.id}')` : `openPoemModal('${card.id}')`;

        const postcardMiniStamp = isPostcard ? `
            <div class="postcard-feed-badge-stamp" aria-hidden="true" title="Raven House Postcard">
                <span style="font-size:6.5px;font-family:'Fredoka',sans-serif;font-weight:700;color:#785A62;">RH POST</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#C25B74" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 2v20M2 12h20"/></svg>
                <span style="font-size:6.5px;font-family:'Fredoka',sans-serif;font-weight:700;color:#785A62;">21¢</span>
            </div>
        ` : '';

        cardEl.innerHTML = `
            ${backdropHtml}
            ${postcardMiniStamp}
            <div class="gallery-card-header">
                <div class="gallery-card-avatar" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">
                    ${getAvatarHtml(card.authorAvatarId)}
                </div>
                <div class="gallery-card-meta">
                    <div class="gallery-card-author-row">
                        <span class="gallery-card-author" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">${escapeHTML(card.author)}${getVerifiedBadgeHtml(card.authorUsername)}</span>
                    </div>
                    <div class="gallery-card-date-row">
                        <span class="gallery-card-level">${escapeHTML(authorTitle)}</span>
                        <span class="gallery-card-separator">·</span>
                        <span class="gallery-card-date">${dateStr}</span>
                    </div>
                </div>
            </div>
            <div onclick="${clickHandler}" class="gallery-card-body" style="cursor: pointer;">
                ${imgHtml}
                <h3 class="card-title" style="margin-top: 0.5rem;">${escapeHTML(card.title)}</h3>
                ${bodyHtml}
            </div>
            <div class="card-footer">
                <div class="card-category-footer">
                    <span class="card-footer-category">${escapeHTML(card.category)}</span>
                    ${isPostcard ? '<span class="postcard-feed-seal-badge"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg> Wax Sealed</span>' : ''}
                    ${moodBadgeHtml}
                    ${privateBadgeHtml}
                </div>
                <div class="card-actions">
                    ${isAuthor ? `
                        <button class="btn-card-action" onclick="deleteCard('${card.id}')" aria-label="Delete entry">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    ` : ''}
                    <button class="btn-card-action btn-bookmark ${card.bookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${card.id}')" aria-label="Bookmark entry">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="${card.bookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                    <button class="btn-card-action btn-like ${card.liked ? 'liked' : ''}" onclick="toggleLike('${card.id}')" aria-label="Like entry">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <span class="like-count">${card.likes}</span>
                    </button>
                </div>
            </div>
        `;
        
        sanctuaryGrid.appendChild(cardEl);
    });
}

// Card Filters Navigation
function setupFilterHooks() {
    const filters = document.querySelectorAll('.btn-filter');
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            
            activeFilter = btn.dataset.filter;
            renderSanctuaryCards();
        });
    });
}

// Like Button Toggle Handler
window.toggleLike = async function(cardId) {
    if (!sessionState.user) {
        alert("Please enter the house (login) before liking expressions.");
        openAuthModal();
        return;
    }
    
    try {
        const response = await fetch('/api/likes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ postId: cardId })
        });
        
        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('light');
            const data = await response.json();
            const card = db.creations.find(c => c.id === cardId);
            if (card) {
                card.liked = data.liked;
                card.likes = data.likes;
                renderSanctuaryCards();
            }
        } else {
            alert(await parseErrorResponse(response, "Failed to update like."));
        }
    } catch (err) {
        console.error("Error liking post:", err);
    }
};

// Delete user cards
window.deleteCard = async function(cardId) {
    if (!sessionState.user) return;
    
    if (confirm("Are you sure you want to let these words dissolve from the sanctuary?")) {
        try {
            const response = await fetch(`/api/posts?id=${encodeURIComponent(cardId)}`, {
                method: 'DELETE',
                headers: {
                    'X-Auth-Username': sessionState.user.username,
                    'X-Auth-Password-Hash': sessionState.user.passwordHash
                }
            });
            
            if (response.ok) {
                db.creations = db.creations.filter(c => c.id !== cardId);
                renderSanctuaryCards();
            } else {
                alert(await parseErrorResponse(response, "Failed to delete post."));
            }
        } catch (err) {
            console.error("Error deleting post:", err);
        }
    }
};

// Bookmark Button Toggle Handler
window.toggleBookmark = async function(cardId) {
    if (!sessionState.user) {
        alert("Please enter the house (login) before bookmarking expressions.");
        openAuthModal();
        return;
    }
    
    try {
        const response = await fetch('/api/bookmarks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ postId: cardId })
        });
        
        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('light');
            const data = await response.json();
            const card = db.creations.find(c => c.id === cardId);
            if (card) {
                card.bookmarked = data.bookmarked;
                renderSanctuaryCards();
                if (currentMemoryUser) loadMemoryRoom(currentMemoryUser.username);
            }
        } else {
            alert(await parseErrorResponse(response, "Failed to update bookmark."));
        }
    } catch (err) {
        console.error("Error bookmarking post:", err);
    }
};

// LocalStorage session helpers
function saveSession() {
    if (sessionState.user) {
        localStorage.setItem('ravenhouse_session', JSON.stringify(sessionState.user));
    } else {
        localStorage.removeItem('ravenhouse_session');
    }
}

function loadSession() {
    const raw = localStorage.getItem('ravenhouse_session');
    if (raw) {
        try {
            sessionState.user = JSON.parse(raw);
        } catch(e) {
            sessionState.user = null;
        }
    }
}


// --- Lightbox / Modal for Reading Entries ---
const modal = document.getElementById('poem-modal');
const modalCat = document.getElementById('modal-category-el');
const modalTitle = document.getElementById('modal-title-el');
const modalBody = document.getElementById('modal-body-el');
const modalAuthor = document.getElementById('modal-author-el');
const closeModalBtn = document.getElementById('btn-close-modal-el');
let activeModalCardId = null;

async function fetchAndRenderEchoes(cardId) {
    const echoesList = document.getElementById('modal-echoes-list');
    if (!echoesList) return;
    
    echoesList.innerHTML = '<div style="color: var(--text-muted); font-style: italic; font-size: 0.82rem; padding: 1rem 0;">Gleaning echoes...</div>';
    
    try {
        const response = await fetch(`/api/comments?postId=${encodeURIComponent(cardId)}`);
        if (response.ok) {
            const data = await response.json();
            echoesList.innerHTML = '';
            if (data.comments.length === 0) {
                echoesList.innerHTML = '<div style="color: var(--text-muted); font-style: italic; font-size: 0.82rem; padding: 1rem 0;">Silence. No echoes whisper here yet.</div>';
                return;
            }
            
            data.comments.forEach(comment => {
                const echoEl = document.createElement('div');
                echoEl.className = 'echo-item';
                
                const avatarSvg = getAvatarHtml(comment.avatarId);
                const timeStr = timeAgo(comment.createdAt);
                
                echoEl.innerHTML = `
                    <div class="echo-avatar">${avatarSvg}</div>
                    <div class="echo-content">
                        <div class="echo-header">
                            <span class="echo-author" style="display: inline-flex; align-items: center;" onclick="navigateToProfile('${escapeHTML(comment.authorUsername)}')">${escapeHTML(comment.authorDisplayName)}${getVerifiedBadgeHtml(comment.authorUsername)}</span>
                            <span class="echo-time">${timeStr}</span>
                        </div>
                        <div class="echo-body">${escapeHTML(comment.body)}</div>
                    </div>
                `;
                echoesList.appendChild(echoEl);
            });
            // Auto scroll to bottom
            echoesList.scrollTop = echoesList.scrollHeight;
        } else {
            echoesList.innerHTML = '<div style="color: var(--color-accent-crimson); font-size: 0.85rem;">Failed to fetch echoes.</div>';
        }
    } catch (err) {
        console.error("Error fetching comments:", err);
        echoesList.innerHTML = '<div style="color: var(--color-accent-crimson); font-size: 0.85rem;">Error loading echoes.</div>';
    }
}

window.submitEcho = async function() {
    if (!sessionState.user || !activeModalCardId) return;
    
    const inputEl = document.getElementById('modal-echo-input');
    if (!inputEl) return;
    
    const commentText = inputEl.value.trim();
    if (!commentText) return;
    
    const submitBtn = document.getElementById('btn-submit-echo');
    if (submitBtn) submitBtn.disabled = true;
    
    try {
        const response = await fetch('/api/comments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({
                postId: activeModalCardId,
                commentText: commentText
            })
        });
        
        if (response.ok) {
            inputEl.value = '';
            await fetchAndRenderEchoes(activeModalCardId);
        } else {
            alert(await parseErrorResponse(response, "Failed to whisper echo."));
        }
    } catch (err) {
        console.error("Error posting echo:", err);
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
};

window.openPoemModal = function(cardId) {
    // Close modal scroll freeze if active
    document.body.style.overflow = '';
    // Redirect to routing hash
    location.hash = `#post/${cardId}`;
};

// Dedicated Post Detail View State and Controllers
let activeDetailPostId = null;

window.loadPostDetailView = async function(postId) {
    try {
        activeDetailPostId = postId;
        
        let card = db.creations.find(c => c.id === postId);
        if (!card) {
            card = memoryRoomPosts.find(c => c.id === postId);
        }
        if (!card && typeof currentCirclePosts !== 'undefined') {
            card = currentCirclePosts.find(c => c.id === postId);
        }
        if (!card) {
            try {
                const headers = {};
                if (sessionState.user) {
                    headers['X-Auth-Username'] = sessionState.user.username;
                    headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
                }
                const response = await fetch(`/api/posts?id=${encodeURIComponent(postId)}`, { headers });
                if (response.ok) {
                    const data = await response.json();
                    if (data.posts && data.posts.length > 0) {
                        card = mapVictorianImages([data.posts[0]])[0];
                    }
                }
            } catch (err) {
                console.error("Error fetching single post for detail view:", err);
            }
        }
        
        const container = document.getElementById('post-detail-layout-container');
        if (!container) return;
        
        if (!card) {
            container.innerHTML = `<div class="pd-echo-empty" style="padding: 4rem 0;">The creation has vanished into the wind.</div>`;
            return;
        }

        // ── Data prep ──
        const imgSrc = card.img || card.imagePath;
        const bodyHtml = (card.body || '').replace(/\n/g, '<br>');
        const authorAvatar = getAvatarHtml(card.authorAvatarId || 'avatar-raven');
        const postsCount = card.authorPostCount || card.authorPostsCount || 0;
        const authorLevelTitle = window.getPoeticTitle ? window.getPoeticTitle(postsCount) : 'Silent Observer';
        const isLiked = card.liked;
        const resonancesCount = card.likes || 0;

        let dateStr = '';
        try {
            const dateVal = card.createdAt || card.timestamp;
            if (dateVal) {
                const d = new Date(dateVal);
                if (!isNaN(d.getTime())) {
                    dateStr = d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
                }
            }
        } catch (e) {}

        const backdropHtml = card.backdrop && card.backdrop !== 'none'
            ? `<div class="card-backdrop-overlay ${escapeHTML(card.backdrop)}">${card.backdrop === 'stars' ? '<span class="star-decor-1"></span><span class="star-decor-2"></span>' : ''}</div>`
            : '';

        let genreClass = 'pd-genre-creation';
        if (card.category === 'poetry') genreClass = 'pd-genre-poetry';
        else if (card.category === 'journal') genreClass = 'pd-genre-journal';

        // ── Dynamic Font & Line-Height Scaling based on text length ──
        const bodyLength = card.body ? card.body.length : 0;
        let proseStyle = '';
        
        if (card.category === 'journal') {
            let fontSize = '16px';
            let lineHeight = '1.8';
            
            if (bodyLength > 600) {
                fontSize = '13.5px';
                lineHeight = '1.6';
            } else if (bodyLength > 300) {
                fontSize = '14.8px';
                lineHeight = '1.7';
            }
            
            proseStyle = `font-family: 'Special Elite', monospace; font-size: ${fontSize} !important; line-height: ${lineHeight} !important; margin-top: 1rem !important; padding: 0.5rem 0 !important; color: var(--ink) !important;`;
        } else if (card.category === 'poetry') {
            let fontSize = '17px';
            let lineHeight = '1.75';
            
            if (bodyLength > 600) {
                fontSize = '14px';
                lineHeight = '1.55';
            } else if (bodyLength > 300) {
                fontSize = '15.5px';
                lineHeight = '1.65';
            }
            
            proseStyle = `font-style: italic; text-align: left; display: inline-block; margin: 0 auto; font-size: ${fontSize} !important; line-height: ${lineHeight} !important; color: var(--ink) !important;`;
        } else {
            // creation / standard
            let fontSize = '16px';
            let lineHeight = '1.7';
            
            if (bodyLength > 600) {
                fontSize = '14.2px';
                lineHeight = '1.55';
            }
            proseStyle = `font-size: ${fontSize} !important; line-height: ${lineHeight} !important; color: var(--ink) !important;`;
        }

        // Substack Reading Time calculation
        const wordCount = (card.body || '').trim().split(/\s+/).filter(Boolean).length;
        const readingMinutes = Math.max(1, Math.ceil(wordCount / 180));
        const readingTimeStr = card.category === 'poetry' ? '1 min poem' : `${readingMinutes} min read`;

        // ── Render ──
        container.innerHTML = `

            <!-- Back navigation link (Cottage styled) -->
            <div style="margin-bottom: 1.5rem; text-align: left;">
                <a href="javascript:history.back()" class="link-invitation" style="padding: 0.4rem 1.2rem; font-size: 0.9rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <span><svg class="svg-icon" viewBox="0 0 24 24" width="12" height="12" style="display:inline-block;vertical-align:middle;margin-right:4px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> Return to Parlour</span>
                </a>
            </div>

            <!-- Integrated work card with theme styles -->
            <div class="glass gallery-card ${card.theme || ''} ${card.font || ''} ${genreClass}" style="margin-bottom: 1rem; transform: none; pointer-events: auto; cursor: default;">
                ${backdropHtml}
                
                <!-- Integrated Author Header -->
                <div class="gallery-card-header" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem;">
                    <div style="display: flex; align-items: center; gap: 0.7rem;">
                        <div class="gallery-card-avatar" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">
                            ${authorAvatar}
                        </div>
                        <div class="gallery-card-meta">
                            <div class="gallery-card-author-row">
                                <span class="gallery-card-author" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">
                                    ${escapeHTML(card.author)}${getVerifiedBadgeHtml(card.authorUsername)}
                                </span>
                            </div>
                            <div class="gallery-card-date-row">
                                <span class="gallery-card-level">${escapeHTML(authorLevelTitle)}</span>
                                <span class="gallery-card-separator">·</span>
                                <span class="gallery-card-date">${dateStr}</span>
                                <span class="gallery-card-separator">·</span>
                                <span class="pd-reading-time">${readingTimeStr}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="gallery-card-body" style="padding: 2.2rem 1.8rem !important; cursor: default;">
                    <span class="card-footer-category" style="font-family: 'Special Elite', monospace; font-size: 0.75rem; text-transform: uppercase; color: var(--peach); letter-spacing: 0.1em; display: block; margin-bottom: 0.8rem;">
                        ${escapeHTML(card.category || '')}
                    </span>
                    <h2 class="card-title" style="font-size: clamp(1.7rem, 4vw, 2.4rem); font-family: inherit; color: var(--ink); border: none; padding: 0; margin-top: 0.2rem; margin-bottom: 1.5rem;">
                        ${escapeHTML(card.title)}
                    </h2>
                    ${imgSrc ? `
                    <div class="writer-image-preview" style="margin-bottom: 1.5rem; border-radius: var(--radius-sm); overflow: hidden; border: 1px solid var(--peach-border);">
                        <img src="${imgSrc}" alt="${escapeHTML(card.title)}" style="width: 100%; height: auto; display: block; filter: sepia(0.12) contrast(1.05);">
                    </div>` : ''}
                    <div class="modal-body-prose" style="${proseStyle}">
                        ${bodyHtml}
                    </div>

                    <!-- Substack Author Byline & Subscribe Callout -->
                    <div class="substack-author-sub-card">
                        <div class="substack-author-sub-avatar">
                            ${authorAvatar}
                        </div>
                        <div class="substack-author-sub-info">
                            <h4 class="substack-author-name">${escapeHTML(card.author)}</h4>
                            <p class="substack-author-bio">Dispatches in Raven House · ${escapeHTML(authorLevelTitle)}</p>
                        </div>
                        <button class="btn-substack-author-sub" id="btn-author-sub-${card.authorUsername}" onclick="window.toggleAuthorSubscription('${escapeHTML(card.authorUsername)}', '${escapeHTML(card.author)}')">
                            ${window.isAuthorSubscribed(card.authorUsername) ? 'Subscribed' : 'Subscribe'}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Action bar (Positioned at bottom of card, compact vertical space) -->
            <div class="pd-action-bar" style="display: flex; align-items: center; gap: 0.75rem; padding: 0.8rem 0; border-top: 1px solid var(--ink-rule); border-bottom: 1px solid var(--ink-rule); margin-bottom: 2rem; margin-top: 0.5rem; flex-wrap: wrap;">
                <button class="btn-card-action btn-like ${isLiked ? 'liked' : ''}" onclick="window.toggleDetailPostLike('${card.id}')" aria-label="Resonate" style="font-size: 0.95rem; padding: 0.4rem 0.7rem; cursor: pointer;">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    <span id="detail-likes-count">${resonancesCount} ${resonancesCount === 1 ? 'resonance' : 'resonances'}</span>
                </button>
                <button class="btn-card-action btn-restack" onclick="window.restackDetailPost('${card.id}', '${escapeHTML(card.title)}', '${escapeHTML(card.author)}')" aria-label="Restack" title="Restack with quote">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M17 1l4 4-4 4"/>
                        <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                        <path d="M7 23l-4-4 4-4"/>
                        <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                    </svg>
                    <span>Restack</span>
                </button>
                <button class="btn-card-action btn-share-post" onclick="window.shareDetailPost('${card.id}', '${escapeHTML(card.title)}')" aria-label="Share" title="Share Piece">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
                        <polyline points="16 6 12 2 8 6"/>
                        <line x1="12" y1="2" x2="12" y2="15"/>
                    </svg>
                    <span>Share</span>
                </button>
                <span class="pd-comment-count" style="font-family: 'EB Garamond', serif; font-size: 0.95rem; color: var(--ink-faded); font-style: italic; display: inline-flex; align-items: center; gap: 0.35rem; margin-left: auto;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    <span id="detail-comment-count-el">echoes</span>
                </span>
            </div>

            <!-- Comments section -->
            <div class="pd-comments-section">
                <p class="pd-comments-heading">Echoes in the Hallway</p>

                <!-- Comment input (shown only when logged in) -->
                <div id="detail-echo-input-group-el" class="pd-comment-input-row" style="display: none;">
                    <div class="pd-input-avatar">
                        ${sessionState.user ? getAvatarHtml(sessionState.user.avatarId || 'avatar-raven') : ''}
                    </div>
                    <div class="pd-comment-input-wrap">
                        <textarea id="detail-echo-input-el" class="pd-comment-textarea" rows="1"
                            placeholder="Add your echo…"
                            oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'"
                        ></textarea>
                        <button class="pd-submit-echo-btn" onclick="window.submitDetailEcho('${card.id}')">Echo</button>
                    </div>
                </div>

                <!-- Comments list -->
                <div id="detail-echoes-list-el">
                    <div class="pd-echo-empty">Gleaning echoes…</div>
                </div>
            </div>
        `;

        // Show comment input if logged in
        const inputGroup = document.getElementById('detail-echo-input-group-el');
        if (inputGroup && sessionState.user) {
            inputGroup.style.display = 'flex';
        }

        // Load echoes
        fetchAndRenderDetailEchoes(postId);

    } catch (e) {
        console.error("loadPostDetailView error:", e);
        alert("loadPostDetailView error: " + e.message + "\nStack: " + e.stack);
    }
};


async function fetchAndRenderDetailEchoes(postId) {
    const echoesList = document.getElementById('detail-echoes-list-el');
    if (!echoesList) return;

    // Helper to build a comment item element
    function buildCommentEl(avatarId, displayName, username, timeStr, body) {
        const el = document.createElement('div');
        el.className = 'pd-comment-item';
        el.innerHTML = `
            <div class="pd-comment-avatar">${getAvatarHtml(avatarId)}</div>
            <div class="pd-comment-body-wrap">
                <div class="pd-comment-meta-row">
                    <span class="pd-comment-author" onclick="navigateToProfile('${escapeHTML(username)}')">
                        ${escapeHTML(displayName)}${getVerifiedBadgeHtml(username)}
                    </span>
                    <span class="pd-comment-time">${timeStr}</span>
                </div>
                <div class="pd-comment-text">${escapeHTML(body)}</div>
            </div>
        `;
        return el;
    }

    try {
        if (location.protocol === 'file:') {
            echoesList.innerHTML = '';
            const mockComments = [
                { authorDisplayName: 'Silent Poet', authorUsername: 'silent_poet', avatarId: 'avatar-moth', createdAt: Date.now() - 3600000 * 2, body: 'This resonates deeply with my soul. The night is quiet here too.' },
                { authorDisplayName: 'Solitude Seeker', authorUsername: 'seeker', avatarId: 'avatar-pine', createdAt: Date.now() - 60000, body: 'Beautifully written. I found a moment of peace reading this.' }
            ];
            mockComments.forEach(c => {
                echoesList.appendChild(buildCommentEl(c.avatarId, c.authorDisplayName, c.authorUsername, timeAgo(c.createdAt), c.body));
            });
            // Update comment count
            const countEl = document.getElementById('detail-comment-count-el');
            if (countEl) countEl.textContent = `${mockComments.length} echoes`;
            return;
        }

        const response = await fetch(`/api/comments?postId=${encodeURIComponent(postId)}`);
        if (response.ok) {
            const data = await response.json();
            echoesList.innerHTML = '';
            const comments = data.comments || [];
            // Update comment count
            const countEl = document.getElementById('detail-comment-count-el');
            if (countEl) countEl.textContent = `${comments.length} ${comments.length === 1 ? 'echo' : 'echoes'}`;

            if (comments.length === 0) {
                echoesList.innerHTML = '<div class="pd-echo-empty">Silence. No echoes whisper here yet.</div>';
                return;
            }
            comments.forEach(c => {
                echoesList.appendChild(buildCommentEl(c.avatarId, c.authorDisplayName, c.authorUsername, timeAgo(c.createdAt), c.body));
            });
        } else {
            echoesList.innerHTML = '<div class="pd-echo-empty" style="color:var(--error)">Failed to fetch echoes.</div>';
        }
    } catch (err) {
        console.error("Error fetching comments for detail view:", err);
        echoesList.innerHTML = '<div class="pd-echo-empty" style="color:var(--error)">Error loading echoes.</div>';
    }
}

window.submitDetailEcho = async function(postId) {
    if (!sessionState.user || !postId) return;

    const inputEl = document.getElementById('detail-echo-input-el');
    if (!inputEl) return;

    const commentText = inputEl.value.trim();
    if (!commentText) return;

    if (location.protocol === 'file:') {
        const echoesList = document.getElementById('detail-echoes-list-el');
        if (echoesList) {
            // Clear placeholder if present
            if (echoesList.querySelector('.pd-echo-empty')) echoesList.innerHTML = '';
            const el = document.createElement('div');
            el.className = 'pd-comment-item';
            el.innerHTML = `
                <div class="pd-comment-avatar">${getAvatarHtml(sessionState.user.avatarId || 'avatar-raven')}</div>
                <div class="pd-comment-body-wrap">
                    <div class="pd-comment-meta-row">
                        <span class="pd-comment-author" onclick="navigateToProfile('${escapeHTML(sessionState.user.username)}')">
                            ${escapeHTML(sessionState.user.displayName || sessionState.user.username)}${getVerifiedBadgeHtml(sessionState.user.username)}
                        </span>
                        <span class="pd-comment-time">just now</span>
                    </div>
                    <div class="pd-comment-text">${escapeHTML(commentText)}</div>
                </div>
            `;
            echoesList.appendChild(el);
        }
        inputEl.value = '';
        inputEl.style.height = 'auto';
        return;
    }

    try {
        const response = await fetch('/api/comments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ postId, commentText })
        });
        if (response.ok) {
            inputEl.value = '';
            inputEl.style.height = 'auto';
            await fetchAndRenderDetailEchoes(postId);
        } else {
            alert(await parseErrorResponse(response, "Failed to whisper echo."));
        }
    } catch (err) {
        console.error("Error posting echo:", err);
    }
};

window.toggleDetailPostLike = async function(postId) {
    if (!sessionState.user) {
        alert("Please enter the house (login) before liking expressions.");
        openAuthModal();
        return;
    }
    
    if (location.protocol === 'file:') {
        // Toggle like locally for file://
        let card = db.creations.find(c => c.id === postId);
        if (card) {
            card.liked = !card.liked;
            card.likes = card.liked ? (card.likes + 1) : Math.max(0, card.likes - 1);
        }
        window.loadPostDetailView(postId);
        renderSanctuaryCards();
        return;
    }
    
    try {
        const response = await fetch('/api/likes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ postId })
        });
        
        if (response.ok) {
            const data = await response.json();
            
            // Reload local view info
            window.loadPostDetailView(postId);
            
            // Keep creations array in sync
            let card = db.creations.find(c => c.id === postId);
            if (card) {
                card.liked = data.liked;
                card.likes = data.likes;
            }
            renderSanctuaryCards();
            
            if (currentMemoryUser) {
                loadMemoryRoom(currentMemoryUser.username);
            }
        } else {
            alert(await parseErrorResponse(response, "Failed to update like."));
        }
    } catch (err) {
        console.error("Error toggling like in detail view:", err);
    }
};

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    activeModalCardId = null;
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// --- Authentication Modals (Step 1) ---
const authModal = document.getElementById('auth-modal');
let selectedAvatarId = 'avatar-raven';

window.openAuthModal = function() {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    toggleAuthForm('login'); // default to login form
};

window.closeAuthModal = function() {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
    // Clear forms
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('register-username').value = '';
    document.getElementById('register-password').value = '';
    document.getElementById('register-display-name').value = '';
    document.getElementById('login-error-el').innerText = '';
    document.getElementById('register-error-el').innerText = '';

    if (sessionState.user && typeof window.loadInbox === 'function' && document.getElementById('chat-inbox-list-el')) {
        window.loadInbox();
        window.startDMPolling();
    }
};

window.toggleAuthForm = function(formType) {
    document.getElementById('login-error-el').innerText = '';
    document.getElementById('register-error-el').innerText = '';
    
    const recoverError = document.getElementById('recover-error-el');
    if (recoverError) recoverError.innerText = '';

    const forms = ['login', 'register', 'recover', 'register-success'];
    forms.forEach(type => {
        const el = document.getElementById(`auth-form-${type}`);
        if (el) {
            if (type === formType) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        }
    });
};

window.selectAvatar = function(avatarId) {
    selectedAvatarId = avatarId;
    const options = document.querySelectorAll('.avatar-option');
    options.forEach(opt => {
        if (opt.dataset.avatarId === avatarId) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
};

// Local storage session mock for testability
let sessionState = {
    user: null
};

function updateNavProfileUI() {
    const loginBtn = document.getElementById('btn-nav-login');
    const badge = document.getElementById('profile-badge-el');
    const nameEl = document.getElementById('nav-profile-name');
    const avatarIconEl = document.getElementById('nav-avatar-icon-el');
    const breezesTrigger = document.getElementById('btn-breezes-trigger');
    const breezesDropdown = document.getElementById('breezes-dropdown-el');
    const savedFilter = document.getElementById('filter-saved-el');
    const messagesTrigger = document.getElementById('btn-messages-trigger');
    
    if (sessionState.user) {
        if (loginBtn) loginBtn.classList.add('hidden');
        if (badge) badge.classList.remove('hidden');
        if (breezesTrigger) breezesTrigger.classList.remove('hidden');
        if (savedFilter) savedFilter.classList.remove('hidden');
        if (messagesTrigger) messagesTrigger.classList.remove('hidden');
        if (nameEl) nameEl.innerHTML = `${escapeHTML(sessionState.user.displayName)}${getVerifiedBadgeHtml(sessionState.user.username)}`;
        
        // Pre-populate Writing Desk pen name with user's display name
        const authorInput = document.getElementById('editor-author-input');
        if (authorInput) {
            authorInput.value = sessionState.user.displayName;
        }
        
        if (avatarIconEl) avatarIconEl.innerHTML = getAvatarHtml(sessionState.user.avatarId);

        // Start polling notifications
        if (typeof startBreezesPolling === 'function') startBreezesPolling();
        // Start DM notifications polling
        if (typeof startDMPolling === 'function') startDMPolling();
        
        // Trigger browser push subscription flow
        if (typeof subscribeUserToPush === 'function') {
            subscribeUserToPush();
        }
    } else {
        if (loginBtn) loginBtn.classList.remove('hidden');
        if (badge) badge.classList.add('hidden');
        if (breezesTrigger) breezesTrigger.classList.add('hidden');
        if (breezesDropdown) breezesDropdown.classList.add('hidden');
        if (savedFilter) savedFilter.classList.add('hidden');
        if (messagesTrigger) messagesTrigger.classList.remove('hidden'); // Keep visible so guests can access Whispers login prompt
        
        // Reset Pen Name input
        const authorInput = document.getElementById('editor-author-input');
        if (authorInput) {
            authorInput.value = '';
        }

        // Reset Saved Library filter if it was active
        if (activeFilter === 'saved') {
            activeFilter = 'all';
            document.querySelectorAll('.btn-filter').forEach(f => {
                if (f.dataset.filter === 'all') f.classList.add('active');
                else f.classList.remove('active');
            });
            if (typeof renderSanctuaryCards === 'function') renderSanctuaryCards();
        }

        // Stop polling notifications
        if (typeof stopBreezesPolling === 'function') stopBreezesPolling();
        // Stop DM notifications polling
        if (typeof stopDMPolling === 'function') stopDMPolling();
    }
}

window.openMessagesOrLogin = function() {
    if (!sessionState.user) {
        openAuthModal();
        return;
    }
    window.location.href = 'messages.html';
};

window.submitLogin = async function() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error-el');
    
    if (!username || !password) {
        errorEl.innerText = "Please complete all credentials.";
        return;
    }
    
    errorEl.innerText = "";
    
    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'login', username, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            sessionState.user = data.user;
            saveSession();
            updateNavProfileUI();
            closeAuthModal();
            // Re-fetch posts to reflect user's liked status if on main page
            if (sanctuaryGrid && typeof fetchPosts === 'function') {
                await fetchPosts();
            }
            if (typeof window.loadInbox === 'function' && document.getElementById('chat-inbox-list-el')) {
                window.loadInbox();
                window.startDMPolling();
            }
        } else {
            errorEl.innerText = await parseErrorResponse(response, "Authentication failed.", true);
        }
    } catch (err) {
        errorEl.innerText = "Connection error. Please try again.";
        console.error("Login error:", err);
    }
};

window.submitRegister = async function() {
    const displayName = document.getElementById('register-display-name').value.trim();
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value.trim();
    const errorEl = document.getElementById('register-error-el');
    
    // Extract Turnstile token
    let turnstileToken = null;
    if (typeof turnstile !== 'undefined') {
        turnstileToken = turnstile.getResponse();
    }
    
    if (!displayName || !username || !password) {
        errorEl.innerText = "Please complete all profile fields.";
        return;
    }
    
    if (!turnstileToken) {
        errorEl.innerText = "Security check is preparing. Please click again in a moment.";
        if (typeof turnstile !== 'undefined') {
            turnstile.execute('#registration-turnstile');
        }
        return;
    }
    
    errorEl.innerText = "";
    
    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                action: 'register', 
                username, 
                password, 
                displayName, 
                avatarId: selectedAvatarId,
                turnstileToken
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            
            // Show the registration success screen with the recovery key
            const keyEl = document.getElementById('register-success-key');
            if (keyEl) keyEl.innerText = data.recoveryKey || 'XXXX-XXXX-XXXX-XXXX';
            
            // Clear registration inputs
            document.getElementById('register-display-name').value = '';
            document.getElementById('register-username').value = '';
            document.getElementById('register-password').value = '';
            
            // Store session
            sessionState.user = data.user;
            saveSession();
            updateNavProfileUI();
            if (typeof window.loadInbox === 'function' && document.getElementById('chat-inbox-list-el')) {
                window.loadInbox();
                window.startDMPolling();
            }
            
            toggleAuthForm('register-success');
        } else {
            errorEl.innerText = await parseErrorResponse(response, "Registration failed.", true);
            // Reset Turnstile widget on failure
            if (typeof turnstile !== 'undefined') {
                turnstile.reset();
            }
        }
    } catch (err) {
        errorEl.innerText = "Connection error. Please try again.";
        console.error("Registration error:", err);
        // Reset Turnstile widget on failure
        if (typeof turnstile !== 'undefined') {
            turnstile.reset();
        }
    }
};

window.submitPasswordReset = async function() {
    const username = document.getElementById('recover-username').value.trim();
    const recoveryKey = document.getElementById('recover-key').value.trim();
    const newPassword = document.getElementById('recover-new-password').value.trim();
    const errorEl = document.getElementById('recover-error-el');

    if (!username || !recoveryKey || !newPassword) {
        errorEl.innerText = "Please fill in all recovery fields.";
        return;
    }

    errorEl.innerText = "";

    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'reset_password',
                username,
                recoveryKey,
                password: newPassword
            })
        });

        if (response.ok) {
            alert("Your presence has been restored! Please step inside using your new password.");
            
            // Clear recover fields
            document.getElementById('recover-username').value = '';
            document.getElementById('recover-key').value = '';
            document.getElementById('recover-new-password').value = '';
            
            // Toggle to login form
            toggleAuthForm('login');
        } else {
            errorEl.innerText = await parseErrorResponse(response, "Recovery failed.", true);
        }
    } catch (err) {
        errorEl.innerText = "Connection error. Please try again.";
        console.error("Password reset error:", err);
    }
};

// --- Profile Room Modal Operations ---
window.openProfileModal = async function() {
    if (!sessionState.user) return;
    
    // Set fields with artistic names (supports both index.html and messages.html element IDs)
    const displayNameEl = document.getElementById('profile-display-name-el') || document.getElementById('profile-modal-display-name');
    if (displayNameEl) {
        displayNameEl.innerHTML = `${escapeHTML(sessionState.user.displayName)}${typeof getVerifiedBadgeHtml === 'function' ? getVerifiedBadgeHtml(sessionState.user.username) : ''}`;
    }
    
    const usernameEl = document.getElementById('profile-username-el') || document.getElementById('profile-modal-username');
    if (usernameEl) {
        const uName = sessionState.user.username;
        usernameEl.innerText = uName.startsWith('@') ? uName : `@${uName}`;
    }
    
    // Set recovery key in profile settings
    const recoveryTextEl = document.getElementById('profile-recovery-key-text');
    const warningEl = document.getElementById('profile-recovery-key-warning');
    if (recoveryTextEl) {
        if (sessionState.user.recoveryKey) {
            recoveryTextEl.innerText = sessionState.user.recoveryKey;
            if (warningEl) warningEl.style.display = 'block';
        } else {
            recoveryTextEl.innerText = "••••-••••-••••-••••";
            if (warningEl) warningEl.style.display = 'none';
        }
    }
    
    const avatarNames = {
        'avatar-raven': 'Raven',
        'avatar-moon': 'Moon',
        'avatar-lantern': 'Lantern',
        'avatar-pine': 'Pine',
        'avatar-quill': 'Quill',
        'avatar-moth': 'Moth'
    };
    const avatarName = avatarNames[sessionState.user.avatarId] || 'Custom Representation';
    const avatarNameEl = document.getElementById('profile-avatar-name-el');
    if (avatarNameEl) {
        avatarNameEl.innerText = avatarName;
    }
    
    // Load avatar
    const avatarDisplay = document.getElementById('profile-avatar-display-el') || document.getElementById('profile-modal-avatar-el');
    if (avatarDisplay) {
        avatarDisplay.innerHTML = typeof getAvatarHtml === 'function' ? getAvatarHtml(sessionState.user.avatarId) : '';
    }

    // Populate name input
    const displayNameInput = document.getElementById('profile-display-name-input');
    if (displayNameInput) {
        displayNameInput.value = sessionState.user.displayName;
    }

    // Populate username input and reset password confirmation
    const usernameInput = document.getElementById('profile-username-input');
    if (usernameInput) {
        usernameInput.value = sessionState.user.username;
    }
    const confirmPasswordInput = document.getElementById('profile-confirm-password-input');
    if (confirmPasswordInput) {
        confirmPasswordInput.value = "";
    }
    const confirmPasswordContainer = document.getElementById('profile-confirm-password-container');
    if (confirmPasswordContainer) {
        confirmPasswordContainer.style.display = 'none';
    }

    // Reset pending avatar state
    window.pendingAvatarDataUrl = null;
    
    // Set loading placeholders
    const levelEl = document.getElementById('profile-level-el');
    const shardsEl = document.getElementById('profile-shards-el');
    const socialEl = document.getElementById('profile-social-el');
    
    if (levelEl) levelEl.innerText = "Gleaning title...";
    if (shardsEl) shardsEl.innerText = "Calculating shards...";
    if (socialEl) socialEl.innerText = "Syncing winds...";
    
    const profileModal = document.getElementById('profile-modal');
    profileModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch(`/api/users?username=${encodeURIComponent(sessionState.user.username)}`, { headers });
        if (response.ok) {
            const data = await response.json();
            const user = data.user;
            
            const title = getPoeticTitle(user.postsCount);
            const shards = calculateSilverShards(user.postsCount, user.totalLikes);
            
            if (levelEl) levelEl.innerText = title;
            if (shardsEl) shardsEl.innerText = `✦ ${shards} Shards`;
            if (socialEl) socialEl.innerHTML = `${user.followingCount} Winds Joined &middot; ${user.followersCount} Breezes Aligned`;
        } else {
            if (levelEl) levelEl.innerText = "Error loading details";
        }
    } catch (err) {
        console.error("Error fetching self profile stats:", err);
    }
};

window.closeProfileModal = function() {
    const profileModal = document.getElementById('profile-modal');
    profileModal.classList.remove('active');
    document.body.style.overflow = '';
};

window.pendingAvatarDataUrl = null;

window.handleAvatarUpload = function(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert("Please select a valid image file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            // Resize and crop to 160x160 square
            const canvas = document.createElement('canvas');
            canvas.width = 160;
            canvas.height = 160;
            const ctx = canvas.getContext('2d');

            const size = Math.min(img.width, img.height);
            const sx = (img.width - size) / 2;
            const sy = (img.height - size) / 2;

            ctx.drawImage(img, sx, sy, size, size, 0, 0, 160, 160);

            // Compress to JPEG Base64
            const base64DataUrl = canvas.toDataURL('image/jpeg', 0.85);
            window.pendingAvatarDataUrl = base64DataUrl;

            // Update preview in modal
            const avatarDisplay = document.getElementById('profile-avatar-display-el');
            if (avatarDisplay) {
                avatarDisplay.innerHTML = `<img src="${base64DataUrl}" class="avatar-svg" style="object-fit: cover; border-radius: 50%; width: 100%; height: 100%;">`;
            }
            document.getElementById('profile-avatar-name-el').innerText = "Custom Representation";
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

window.saveProfileChanges = async function() {
    if (!sessionState.user) return;

    const displayNameInput = document.getElementById('profile-display-name-input');
    const usernameInput = document.getElementById('profile-username-input');
    const confirmPasswordInput = document.getElementById('profile-confirm-password-input');
    const saveBtn = document.getElementById('btn-save-profile');
    if (!displayNameInput || !usernameInput || !confirmPasswordInput || !saveBtn) return;

    const newDisplayName = displayNameInput.value.trim();
    if (!newDisplayName) {
        alert("Pen name cannot be empty.");
        return;
    }

    const newUsername = usernameInput.value.trim().toLowerCase();
    if (!newUsername) {
        alert("Username cannot be empty.");
        return;
    }

    const confirmPassword = confirmPasswordInput.value;
    const isChangingUsername = newUsername !== sessionState.user.username;

    if (isChangingUsername && !confirmPassword) {
        alert("Confirm password is required to change username.");
        return;
    }

    saveBtn.disabled = true;
    saveBtn.innerText = "Saving Presence...";

    try {
        // 1. If user uploaded a new avatar, save it to R2 first
        let updatedAvatarId = sessionState.user.avatarId;
        if (window.pendingAvatarDataUrl) {
            const response = await fetch('/api/avatar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': sessionState.user.username,
                    'X-Auth-Password-Hash': sessionState.user.passwordHash
                },
                body: JSON.stringify({ image: window.pendingAvatarDataUrl })
            });

            if (response.ok) {
                const data = await response.json();
                updatedAvatarId = data.avatarId;
            } else {
                throw new Error(await parseErrorResponse(response, "Failed to upload profile picture."));
            }
        }

        // 2. Save pen name and/or username changes
        const requestBody = { displayName: newDisplayName };
        if (isChangingUsername) {
            requestBody.newUsername = newUsername;
            requestBody.confirmPassword = confirmPassword;
        }

        const response = await fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(await parseErrorResponse(response, "Failed to save profile details."));
        }

        const resultData = await response.json();

        // 3. Update local session state
        const oldProfileHash = `#profile/${encodeURIComponent(sessionState.user.username)}`;
        
        sessionState.user.displayName = resultData.user.displayName;
        sessionState.user.avatarId = updatedAvatarId;
        
        if (isChangingUsername) {
            sessionState.user.username = resultData.user.username;
            sessionState.user.passwordHash = resultData.user.passwordHash;
            
            // Redirect the URL hash if they were viewing their own profile page
            if (location.hash === oldProfileHash) {
                location.hash = `#profile/${encodeURIComponent(sessionState.user.username)}`;
            }
        }
        
        saveSession();

        // 4. Update UI elements
        updateNavProfileUI();
        document.getElementById('profile-display-name-el').innerHTML = `${escapeHTML(resultData.user.displayName)}${getVerifiedBadgeHtml(resultData.user.username)}`;
        document.getElementById('profile-username-el').innerText = resultData.user.username;
        
        // Reset pending avatar and confirmation state
        window.pendingAvatarDataUrl = null;
        confirmPasswordInput.value = "";
        const confirmPasswordContainer = document.getElementById('profile-confirm-password-container');
        if (confirmPasswordContainer) {
            confirmPasswordContainer.style.display = 'none';
        }

        alert("Your Presence has been saved to the wind.");
        closeProfileModal();
        
        // Refresh posts to show updated author details
        fetchPosts();

    } catch (err) {
        alert(err.message);
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerText = "Save Presence";
    }
};

window.performLogout = function() {
    if (confirm("Do you wish to step out of the house (logout)?")) {
        sessionState.user = null;
        saveSession();
        updateNavProfileUI();
        closeProfileModal();
        if (window.location.pathname.includes('messages.html')) {
            window.location.href = 'index.html#hero';
        } else {
            location.hash = '#hero';
            if (typeof fetchPosts === 'function') fetchPosts();
        }
    }
};
window.logout = window.performLogout;
window.toggleAvatarEditor = function() {
    window.location.href = 'index.html#profile';
};

window.triggerSanctuaryVaultBackup = async function() {
    const btn = document.getElementById('btn-backup-sanctuary');
    const statusText = document.getElementById('backup-status-text');
    if (!sessionState.user) return;

    if (btn) {
        btn.disabled = true;
        btn.innerText = "Vaulting...";
    }
    if (statusText) statusText.innerText = "Snapshotting to Cloudflare R2...";

    try {
        let result;
        if (window.backupSanctuaryToR2) {
            result = await window.backupSanctuaryToR2();
        } else {
            const res = await fetch('/api/storage', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': sessionState.user.username,
                    'X-Auth-Password-Hash': sessionState.user.passwordHash
                },
                body: JSON.stringify({ type: 'backup' })
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || "Failed to backup to R2.");
            }
            result = await res.json();
        }

        if (statusText) {
            statusText.innerText = `Preserved (${result.postsCount || 0} writings in R2)`;
            statusText.style.color = "var(--peach)";
        }
        if (btn) {
            btn.innerText = "Archived";
            setTimeout(() => {
                btn.disabled = false;
                btn.innerText = "Backup Vault";
            }, 3000);
        }
        if (window.triggerHaptic) window.triggerHaptic('success');
    } catch (err) {
        if (statusText) {
            statusText.innerText = "Backup failed";
            statusText.style.color = "var(--ink-faded)";
        }
        if (btn) {
            btn.disabled = false;
            btn.innerText = "Retry";
        }
    }
};

// Close modal by clicking outside
const profileModal = document.getElementById('profile-modal');
if (profileModal) {
    profileModal.addEventListener('click', (e) => {
        if (e.target === profileModal) closeProfileModal();
    });
}

// Check if user is logged in on startup
function checkSessionOnLoad() {
    updateNavProfileUI();
}

// Click outside auth modal to close
if (authModal) {
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) closeAuthModal();
    });
}

// --- The Yearner's Corner Accordion ---
window.toggleYearnerDepth = function(lyricId) {
    const card = document.querySelector(`.yearners-card[data-lyric-id="${lyricId}"]`);
    if (card) {
        const btn = card.querySelector('.yearners-expand-btn');
        const content = card.querySelector('.yearners-depth-content');
        
        const isActive = card.classList.toggle('active');
        if (btn) btn.classList.toggle('active', isActive);
        if (content) {
            content.classList.toggle('active', isActive);
            if (isActive) {
                // Set max-height to scrollHeight plus some padding for expansion
                content.style.maxHeight = (content.scrollHeight + 50) + "px";
            } else {
                content.style.maxHeight = null;
            }
        }
    }
};

// --- The Whispering Well Breathing & Grounding ---
const breathCircle = document.getElementById('breath-circle-el');
const breathStatus = document.getElementById('breath-status-text');
const quoteEl = document.getElementById('well-quote-el');
const nextPromptBtn = document.getElementById('btn-next-prompt');

let breathInterval = null;
const comfortPrompts = [
    "Draw a deep breath. Let it fill you. Let it go. You do not have to carry everything all at once.",
    "The night is long, but it is quiet. There is peace to be found in the still hours.",
    "You are allowed to feel heavy. The stars do not apologize for shining in the dark.",
    "Let your thoughts rest. The world can wait until tomorrow.",
    "Like the raven, your dark wings can carry you through the storm.",
    "You are here. You are breathing. In this single moment, that is more than enough.",
    "Quiet your mind. Let the shadows hold you safely. You are not broken, just resting.",
    "It is okay if all you did today was survive. Tomorrow has its own path."
];

function initBreathingGuide() {
    if (!breathStatus || !breathCircle) return;
    let phase = 0; // 0: inhale, 1: hold, 2: exhale, 3: hold
    
    const ringOut = document.getElementById('breath-ring-out');
    const ringMid = document.getElementById('breath-ring-mid');
    
    function runBreathingCycle() {
        if (window.triggerHaptic) window.triggerHaptic('light');
        
        if (phase === 0) {
            breathStatus.innerText = "Inhale...";
            if (breathCircle) {
                breathCircle.style.transform = "scale(1.4)";
                breathCircle.style.backgroundColor = "rgba(230, 185, 170, 0.25)";
            }
            if (ringOut) {
                ringOut.style.transform = "scale(1.2)";
                ringOut.style.opacity = "0.75";
                ringOut.style.borderColor = "var(--peach)";
            }
            if (ringMid) {
                ringMid.style.transform = "scale(1.35)";
                ringMid.style.opacity = "0.45";
                ringMid.style.borderColor = "var(--peach)";
            }
            phase = 1;
        } else if (phase === 1) {
            breathStatus.innerText = "Hold...";
            if (breathCircle) {
                breathCircle.style.boxShadow = "0 0 25px var(--peach-border)";
            }
            if (ringOut) {
                ringOut.style.transform = "scale(1.25)";
                ringOut.style.opacity = "0.9";
            }
            if (ringMid) {
                ringMid.style.transform = "scale(1.3)";
                ringMid.style.opacity = "0.6";
            }
            phase = 2;
        } else if (phase === 2) {
            breathStatus.innerText = "Exhale...";
            if (breathCircle) {
                breathCircle.style.transform = "scale(1)";
                breathCircle.style.backgroundColor = "var(--peach-pale)";
                breathCircle.style.boxShadow = "none";
            }
            if (ringOut) {
                ringOut.style.transform = "scale(1)";
                ringOut.style.opacity = "0.2";
                ringOut.style.borderColor = "var(--peach-border)";
            }
            if (ringMid) {
                ringMid.style.transform = "scale(1)";
                ringMid.style.opacity = "0.3";
                ringMid.style.borderColor = "var(--peach-border)";
            }
            phase = 3;
        } else if (phase === 3) {
            breathStatus.innerText = "Hold...";
            phase = 0;
        }
    }
    
    runBreathingCycle(); // immediate start
    breathInterval = setInterval(runBreathingCycle, 4000); // 4 seconds cycles
}

function nextComfortPrompt() {
    quoteEl.style.opacity = '0';
    
    setTimeout(() => {
        let currentPrompt = quoteEl.innerText;
        let nextPrompt = currentPrompt;
        
        // Prevent showing the exact same prompt consecutively
        while (nextPrompt === currentPrompt) {
            nextPrompt = comfortPrompts[Math.floor(Math.random() * comfortPrompts.length)];
        }
        
        quoteEl.innerHTML = nextPrompt;
        quoteEl.style.opacity = '1';
    }, 800);
}

// 5-4-3-2-1 Grounding Journey State and Logic
const groundingSteps = [
    { title: "Look around you...", desc: "Observe your surroundings. Focus on the details of your room. Find and name <strong>5 things you can see</strong>." },
    { title: "Reach out...", desc: "Feel the weight of your body, the textures around you. Reach out, touch, and name <strong>4 things you can feel</strong>." },
    { title: "Listen closely...", desc: "Close your eyes for a moment. Listen to the ambient sounds. Name <strong>3 things you can hear</strong>." },
    { title: "Inhale deeply...", desc: "Draw a slow breath. Notice any scents in the room. Name <strong>2 things you can smell</strong>." },
    { title: "Taste the air...", desc: "Sip some water, or notice the taste on your tongue. Name <strong>1 thing you can taste</strong>." }
];
let groundingIndex = -1;

window.startGroundingJourney = function() {
    if (window.triggerHaptic) window.triggerHaptic('medium');
    groundingIndex = 0;
    
    const groundingPromptBtn = document.getElementById('btn-grounding-prompt');
    if (groundingPromptBtn) {
        groundingPromptBtn.style.display = 'none';
    }
    
    showGroundingStep();
};

function showGroundingStep() {
    if (groundingIndex < 0 || groundingIndex >= groundingSteps.length) return;
    
    const step = groundingSteps[groundingIndex];
    quoteEl.style.opacity = '0';
    
    setTimeout(() => {
        quoteEl.innerHTML = `<span style="font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; color: var(--peach); display: block; margin-bottom: 0.5rem; font-style: normal; font-weight: bold;">${step.title}</span> ${step.desc}`;
        quoteEl.style.opacity = '1';
        
        if (nextPromptBtn) {
            nextPromptBtn.innerText = groundingIndex === groundingSteps.length - 1 ? "Complete Journey" : `Next Step (${5 - groundingIndex - 1}/5)`;
        }
    }, 400);
}

function stepGroundingJourney() {
    if (window.triggerHaptic) window.triggerHaptic('light');
    groundingIndex++;
    if (groundingIndex >= groundingSteps.length) {
        groundingIndex = -1;
        const groundingPromptBtn = document.getElementById('btn-grounding-prompt');
        if (groundingPromptBtn) {
            groundingPromptBtn.style.display = '';
        }
        if (nextPromptBtn) {
            nextPromptBtn.innerText = "Seek Another Prompt";
        }
        nextComfortPrompt();
    } else {
        showGroundingStep();
    }
}

if (nextPromptBtn) {
    nextPromptBtn.addEventListener('click', () => {
        if (groundingIndex !== -1) {
            stepGroundingJourney();
        } else {
            nextComfortPrompt();
        }
    });
}

// Sleep Timer State and Logic
let sleepTimerInterval = null;
let sleepTimeRemaining = 0;

window.changeWellSleepTimer = function() {
    const selector = document.getElementById('well-sleep-timer');
    const display = document.getElementById('well-timer-display');
    if (!selector || !display) return;
    
    const val = selector.value;
    
    if (sleepTimerInterval) {
        clearInterval(sleepTimerInterval);
        sleepTimerInterval = null;
    }
    
    if (val === 'off') {
        display.style.display = 'none';
        sleepTimeRemaining = 0;
        return;
    }
    
    const minutes = parseInt(val, 10);
    sleepTimeRemaining = minutes * 60;
    display.style.display = 'inline';
    updateTimerDisplay();
    
    sleepTimerInterval = setInterval(() => {
        if (sleepTimeRemaining > 0) {
            sleepTimeRemaining--;
            updateTimerDisplay();
            
            if (sleepTimeRemaining <= 0) {
                clearInterval(sleepTimerInterval);
                sleepTimerInterval = null;
                fadeAndStopAmbientSounds();
            }
        }
    }, 1000);
};

function updateTimerDisplay() {
    const display = document.getElementById('well-timer-display');
    if (!display) return;
    
    const m = Math.floor(sleepTimeRemaining / 60);
    const s = sleepTimeRemaining % 60;
    display.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

async function fadeAndStopAmbientSounds() {
    const activeKeys = Object.keys(audioStates).filter(k => audioStates[k].playing);
    if (activeKeys.length === 0) {
        const selector = document.getElementById('well-sleep-timer');
        if (selector) selector.value = 'off';
        const display = document.getElementById('well-timer-display');
        if (display) display.style.display = 'none';
        return;
    }
    
    const originalVolumes = {};
    activeKeys.forEach(k => {
        originalVolumes[k] = audioStates[k].volume;
    });
    
    const steps = 10;
    const intervalTime = 500;
    let stepCount = 0;
    
    const fadeInterval = setInterval(() => {
        stepCount++;
        const factor = 1 - (stepCount / steps);
        
        activeKeys.forEach(k => {
            const tempVol = originalVolumes[k] * factor;
            if (audioStates[k].gainNode) {
                let scalar = 1;
                if (k === 'rain') scalar = 0.15;
                else if (k === 'wind') scalar = 0.18;
                else if (k === 'fire') scalar = 0.15;
                audioStates[k].gainNode.gain.setTargetAtTime(tempVol * scalar, audioCtx.currentTime, 0.05);
            }
        });
        
        if (stepCount >= steps) {
            clearInterval(fadeInterval);
            
            activeKeys.forEach(k => {
                window.toggleAmbientSound(k);
                audioStates[k].volume = originalVolumes[k];
                
                const slider = document.getElementById(`volume-${k}`);
                if (slider) slider.value = originalVolumes[k];
            });
            
            const selector = document.getElementById('well-sleep-timer');
            if (selector) selector.value = 'off';
            const display = document.getElementById('well-timer-display');
            if (display) display.style.display = 'none';
            
            alert("The Well has closed. Sweet dreams.");
        }
    }, intervalTime);
}


// --- Wanderers Registry & Memory Room Controllers ---
let currentMemoryUser = null;
let memoryRoomPosts = [];
let currentCirclePosts = [];
let activeProfileTab = 'writings';

window.performRegistrySearch = async function() {
    const input = document.getElementById('search-registry-input');
    const query = input ? input.value.trim() : '';
    const grid = document.getElementById('registry-grid-el');
    if (!grid) return;
    
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">Seeking wandering souls...</div>';
    
    try {
        const headers = {};
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }
        
        const url = `/api/users?q=${encodeURIComponent(query)}`;
        const response = await fetch(url, { headers });
        if (response.ok) {
            const data = await response.json();
            renderRegistryCards(data.users);
        } else {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Error finding souls: ${await parseErrorResponse(response, "Query failed.")}</div>`;
        }
    } catch (err) {
        console.error("Error searching registry:", err);
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to connect.</div>';
    }
};

function renderRegistryCards(users) {
    const grid = document.getElementById('registry-grid-el');
    grid.innerHTML = '';
    
    if (users.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">No souls found matching those runes.</div>';
        return;
    }
    
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'glass registry-card font-serif';
        card.onclick = () => {
            navigateToProfile(user.username);
        };
        
        const avatarSvg = getAvatarHtml(user.avatarId);
        const title = getPoeticTitle(user.postsCount);
        const shards = calculateSilverShards(user.postsCount, user.totalLikes);
        
        card.innerHTML = `
            <div class="registry-card-header">
                <div class="registry-avatar">${avatarSvg}</div>
                <div>
                    <h4 class="registry-display-name" style="display: flex; align-items: center;">${escapeHTML(user.displayName)}${getVerifiedBadgeHtml(user.username)}</h4>
                    <span class="registry-username">@${escapeHTML(user.username)}</span>
                </div>
            </div>
            <div class="registry-card-stats">
                <span class="registry-title-tag">${escapeHTML(title)}</span>
                <span class="registry-shards-count">✦ ${shards} Shards</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.loadMemoryRoom = async function(username) {
    currentMemoryUser = null; // Prevent race conditions
    
    const avatarDisplay = document.getElementById('memory-avatar-display-el');
    const displayNameEl = document.getElementById('memory-display-name-el');
    const levelBadgeEl = document.getElementById('memory-level-badge-el');
    const usernameEl = document.getElementById('memory-username-el');
    const joinedEl = document.getElementById('memory-joined-el');
    
    const shardsEl = document.getElementById('memory-shards-count-el');
    const postsEl = document.getElementById('memory-posts-count-el');
    const followersEl = document.getElementById('memory-followers-count-el');
    const followingEl = document.getElementById('memory-following-count-el');
    const followBtn = document.getElementById('btn-follow-user');
    const postsGrid = document.getElementById('memory-room-grid');

    // Instantly reset UI elements to prevent showing stale user data while loading
    if (displayNameEl) displayNameEl.innerText = "Gleaning soul details...";
    if (usernameEl) usernameEl.innerText = "...";
    if (levelBadgeEl) levelBadgeEl.innerText = "";
    if (joinedEl) joinedEl.innerText = "";
    if (shardsEl) shardsEl.innerText = "...";
    if (postsEl) postsEl.innerText = "...";
    if (followersEl) followersEl.innerText = "...";
    if (followingEl) followingEl.innerText = "...";
    if (followBtn) followBtn.style.display = 'none';
    if (avatarDisplay) avatarDisplay.innerHTML = "";

    if (!postsGrid) return;
    postsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">Gleaning creations...</div>';
    
    try {
        const headers = {};
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }

        const response = await fetch(`/api/users?username=${encodeURIComponent(username)}`, { headers });
        if (!response.ok) {
            postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to load soul registry: ${await parseErrorResponse(response, "Loading failed.")}</div>`;
            return;
        }

        const data = await response.json();
        const user = data.user;
        currentMemoryUser = user;

        if (displayNameEl) displayNameEl.innerHTML = `${escapeHTML(user.displayName)}${getVerifiedBadgeHtml(user.username)}`;
        if (usernameEl) usernameEl.innerText = `@${user.username}`;
        
        const date = new Date(user.createdAt);
        if (joinedEl) joinedEl.innerText = `Arrived ${date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}`;

        const title = getPoeticTitle(user.postsCount);
        if (levelBadgeEl) levelBadgeEl.innerText = title;

        const shards = calculateSilverShards(user.postsCount, user.totalLikes);
        if (shardsEl) shardsEl.innerText = shards;
        if (postsEl) postsEl.innerText = user.postsCount;
        if (followersEl) followersEl.innerText = user.followersCount;
        if (followingEl) followingEl.innerText = user.followingCount;

        if (avatarDisplay) {
            avatarDisplay.innerHTML = getAvatarHtml(user.avatarId);
        }

        // Follow Button & Message Button config
        const messageBtn = document.getElementById('btn-message-user');
        if (followBtn) {
            if (sessionState.user && sessionState.user.username.trim().toLowerCase() === user.username.trim().toLowerCase()) {
                followBtn.style.display = 'none';
                if (messageBtn) messageBtn.style.display = 'none';
            } else {
                followBtn.style.display = 'inline-flex';
                followBtn.innerText = user.isFollowing ? 'Wind Joined' : 'Join Wind';
                if (user.isFollowing) {
                    followBtn.classList.add('active');
                } else {
                    followBtn.classList.remove('active');
                }
                
                if (messageBtn) {
                    if (sessionState.user) {
                        messageBtn.style.display = 'inline-flex';
                    } else {
                        messageBtn.style.display = 'none';
                    }
                }
            }
        }

        // Fetch user posts
        const postsRes = await fetch(`/api/posts?author=${encodeURIComponent(user.username)}`, { headers });
        if (postsRes.ok) {
            const postsData = await postsRes.json();
            memoryRoomPosts = mapVictorianImages(postsData.posts);
            
            const libTab = document.getElementById('profile-tab-library-el');
            if (libTab) {
                if (sessionState.user && sessionState.user.username.trim().toLowerCase() === user.username.trim().toLowerCase()) {
                    libTab.classList.remove('hidden');
                } else {
                    libTab.classList.add('hidden');
                }
            }
            
            await switchProfileTab('writings');
        } else {
            postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to load creations: ${await parseErrorResponse(postsRes, "Load failed.")}</div>`;
        }

    } catch (err) {
        console.error("Error loading Memory Room:", err);
        postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Connection error.</div>`;
    }
};

function renderMemoryRoomCards(posts, grid) {
    grid.innerHTML = '';
    if (posts.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">No creations released into the wind yet.</div>';
        return;
    }

    posts.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.className = `glass gallery-card ${card.theme} ${card.font}`;
        cardEl.id = `memory-card-${card.id}`;

        const needsFade = card.body.length > 150 || card.img;
        const bodyHtml = needsFade 
            ? `<div class="card-content fade-out">${escapeHTML(card.body)}</div>`
            : `<div class="card-content">${escapeHTML(card.body)}</div>`;
            
        const imgHtml = card.img 
            ? `<img src="${card.img}" alt="${escapeHTML(card.title)}" class="card-image">`
            : '';
            
        const isAuthor = sessionState.user && card.authorUsername === sessionState.user.username;

        const backdropHtml = card.backdrop && card.backdrop !== 'none'
            ? `<div class="card-backdrop-overlay ${escapeHTML(card.backdrop)}">${card.backdrop === 'stars' ? '<span class="star-decor-1"></span><span class="star-decor-2"></span>' : ''}</div>`
            : '';

        const moodEmojis = {
            'fog': '🌫️',
            'drizzle': '🌧️',
            'dusk': '🌇',
            'wind': '🍃',
            'night': '🌌'
        };
        const moodBadgeHtml = card.mood && moodEmojis[card.mood]
            ? `<span class="card-mood-badge" title="Mood: ${escapeHTML(card.mood)}">${moodEmojis[card.mood]} ${escapeHTML(card.mood)}</span>`
            : '';

        const privateBadgeHtml = card.isPrivate
            ? `<span class="card-mood-badge" style="border-color: rgba(239, 68, 68, 0.2); color: rgba(239, 68, 68, 0.8);">🔒 Private</span>`
            : '';

        const authorTitle = getPoeticTitle(card.authorPostCount || 0);
        const dateStr = card.timestamp ? timeAgo(card.timestamp) : 'some time ago';

        cardEl.innerHTML = `
            ${backdropHtml}
            <div class="gallery-card-header">
                <div class="gallery-card-avatar" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">
                    ${getAvatarHtml(card.authorAvatarId)}
                </div>
                <div class="gallery-card-meta">
                    <div class="gallery-card-author-row">
                        <span class="gallery-card-author" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">${escapeHTML(card.author)}${getVerifiedBadgeHtml(card.authorUsername)}</span>
                    </div>
                    <div class="gallery-card-date-row">
                        <span class="gallery-card-level">${escapeHTML(authorTitle)}</span>
                        <span class="gallery-card-separator">·</span>
                        <span class="gallery-card-date">${dateStr}</span>
                    </div>
                </div>
            </div>
            <div onclick="openPoemModal('${card.id}')" class="gallery-card-body" style="cursor: pointer;">
                ${imgHtml}
                <h3 class="card-title" style="margin-top: 0.5rem;">${escapeHTML(card.title)}</h3>
                ${bodyHtml}
            </div>
            <div class="card-footer">
                <div class="card-category-footer">
                    <span class="card-footer-category">${escapeHTML(card.category)}</span>
                    ${moodBadgeHtml}
                    ${privateBadgeHtml}
                </div>
                <div class="card-actions">
                    ${isAuthor ? `
                        <button class="btn-card-action" onclick="deleteCard('${card.id}').then(() => { if (currentMemoryUser) loadMemoryRoom(currentMemoryUser.username); })" aria-label="Delete entry">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    ` : ''}
                    <button class="btn-card-action btn-bookmark ${card.bookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${card.id}')" aria-label="Bookmark entry">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="${card.bookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                    <button class="btn-card-action btn-like ${card.liked ? 'liked' : ''}" onclick="toggleLike('${card.id}').then(() => { if (currentMemoryUser) loadMemoryRoom(currentMemoryUser.username); })" aria-label="Like entry">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <span class="like-count">${card.likes}</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(cardEl);
    });
}

window.switchProfileTab = async function(tabName) {
    activeProfileTab = tabName;
    
    // Toggle active tab class
    const tabButtons = document.querySelectorAll('.profile-tab');
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const postsGrid = document.getElementById('memory-room-grid');
    const moodsPanel = document.getElementById('profile-moods-panel');
    if (!postsGrid || !moodsPanel) return;

    if (tabName === 'writings') {
        postsGrid.classList.remove('hidden');
        moodsPanel.classList.add('hidden');
        renderMemoryRoomCards(memoryRoomPosts, postsGrid);
    } else if (tabName === 'library') {
        postsGrid.classList.remove('hidden');
        moodsPanel.classList.add('hidden');
        
        postsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic; padding: 2rem 0;">Gleaning saved library...</div>';
        
        try {
            const headers = {};
            if (sessionState.user) {
                headers['X-Auth-Username'] = sessionState.user.username;
                headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
            }
            const response = await fetch(`/api/posts?bookmarked=true`, { headers });
            if (response.ok) {
                const data = await response.json();
                renderMemoryRoomCards(data.posts, postsGrid);
            } else {
                postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to load library: ${await parseErrorResponse(response, "Load failed.")}</div>`;
            }
        } catch (err) {
            console.error("Error loading library bookmarks:", err);
            postsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Connection error.</div>';
        }
    } else if (tabName === 'moods') {
        postsGrid.classList.add('hidden');
        moodsPanel.classList.remove('hidden');
        renderAtmosphereLogs(memoryRoomPosts);
    }
};

function renderAtmosphereLogs(posts) {
    const moodsPanel = document.getElementById('profile-moods-panel');
    if (!moodsPanel) return;

    // Count moods
    const counts = {
        'fog': 0,
        'drizzle': 0,
        'dusk': 0,
        'wind': 0,
        'night': 0
    };
    let totalTracked = 0;
    
    posts.forEach(post => {
        if (post.mood && counts[post.mood] !== undefined) {
            counts[post.mood]++;
            totalTracked++;
        }
    });

    // Find dominant mood
    let dominantMood = 'None';
    let maxCount = 0;
    for (const [mood, count] of Object.entries(counts)) {
        if (count > maxCount) {
            maxCount = count;
            dominantMood = mood;
        }
    }

    const moodNames = {
        'none': 'None',
        'fog': 'Heavy Fog',
        'drizzle': 'Drizzling Rain',
        'dusk': 'Quiet Dusk',
        'wind': 'Autumn Wind',
        'night': 'Clear Night'
    };
    
    const dominantName = maxCount > 0 ? moodNames[dominantMood] : 'No Mood Logged';

    const moodEmojis = {
        'fog': '🌫️',
        'drizzle': '🌧️',
        'dusk': '🌇',
        'wind': '🍃',
        'night': '🌌'
    };

    const dominantEmoji = maxCount > 0 ? moodEmojis[dominantMood] : '🍃';

    // Build the weather cards HTML
    let weatherCardsHtml = '';
    const moodKeys = ['fog', 'drizzle', 'dusk', 'wind', 'night'];
    moodKeys.forEach(key => {
        const count = counts[key];
        const isActive = dominantMood === key;
        const emoji = moodEmojis[key];
        const name = moodNames[key];
        weatherCardsHtml += `
            <div class="moods-weather-card ${isActive ? 'active' : ''}">
                <div style="font-size: 1.6rem; margin-bottom: 0.25rem;">${emoji}</div>
                <div class="moods-weather-count">${count}</div>
                <div class="moods-weather-lbl">${name}</div>
            </div>
        `;
    });

    moodsPanel.innerHTML = `
        <div class="moods-panel-header">
            <div class="moods-panel-title">
                <h4>Atmospheric Weather Dashboard</h4>
                <p>A history of sentiments and emotional weather released by this soul</p>
            </div>
            <div class="moods-summary-stats">
                <div class="moods-summary-stat-box">
                    <span class="moods-summary-stat-lbl">Tracked Entries</span>
                    <span class="moods-summary-stat-val">${totalTracked}</span>
                </div>
                <div class="moods-summary-stat-box">
                    <span class="moods-summary-stat-lbl">Dominant Climate</span>
                    <span class="moods-summary-stat-val" style="display: flex; align-items: center; gap: 0.4rem;">
                        <span style="font-size: 1.2rem;">${dominantEmoji}</span> ${dominantName}
                    </span>
                </div>
            </div>
        </div>
        <div class="section-header" style="margin-top: 2rem;">
            <h5>Emotional Weather Frequency</h5>
        </div>
        <div class="moods-weather-grid">
            ${weatherCardsHtml}
        </div>
    `;
}

window.toggleFollowUser = async function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) before joining a wind.");
        openAuthModal();
        return;
    }
    if (!currentMemoryUser) return;

    const followBtn = document.getElementById('btn-follow-user');
    if (!followBtn) return;
    followBtn.disabled = true;

    try {
        const response = await fetch('/api/follows', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ username: currentMemoryUser.username })
        });

        if (response.ok) {
            const data = await response.json();
            currentMemoryUser.isFollowing = data.followed;
            currentMemoryUser.followersCount = data.followersCount;
            
            // Update UI
            document.getElementById('memory-followers-count-el').innerText = data.followersCount;
            followBtn.innerText = data.followed ? 'Wind Joined' : 'Join Wind';
            if (data.followed) {
                followBtn.classList.add('active');
            } else {
                followBtn.classList.remove('active');
            }
        } else {
            alert(await parseErrorResponse(response, "Failed to toggle follow state."));
        }
    } catch (err) {
        console.error("Error toggling follow:", err);
        alert("Connection error.");
    } finally {
        followBtn.disabled = false;
    }
};


// --- Breezes (Notifications) Helper Functions ---
let breezesInterval = null;

function timeAgo(timestamp) {
    const diffMs = Date.now() - timestamp;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffSec < 60) return 'just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHour < 24) return `${diffHour}h ago`;
    return `${diffDay}d ago`;
}

window.fetchBreezes = async function() {
    if (!sessionState.user) return;

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };

        const response = await fetch('/api/notifications', { headers });
        if (response.ok) {
            const data = await response.json();
            renderBreezes(data.notifications);
        }
    } catch (err) {
        console.error("Error fetching breezes:", err);
    }
};

function renderBreezes(notifications) {
    const badge = document.getElementById('breezes-unread-badge-el');
    const list = document.getElementById('breezes-list-el');
    if (!badge || !list) return;

    const unreadCount = notifications.filter(n => !n.isRead).length;

    if (unreadCount > 0) {
        badge.innerText = unreadCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }

    list.innerHTML = '';

    if (notifications.length === 0) {
        list.innerHTML = '<div class="breezes-empty">The wind is still. No whispers have reached your soul yet.</div>';
        return;
    }


    notifications.forEach(notif => {
        const item = document.createElement('div');
        item.className = `breeze-item ${notif.isRead ? '' : 'unread'}`;
        
        // Handle click on notification
        item.addEventListener('click', async () => {
            await window.markBreezeAsRead(notif.id);
            
            // Close dropdown
            const dropdown = document.getElementById('breezes-dropdown-el');
            if (dropdown) dropdown.classList.add('hidden');

            if (notif.type === 'follow') {
                navigateToProfile(notif.senderUsername);
            } else if ((notif.type === 'like' || notif.type === 'comment') && notif.postId) {
                openPoemModal(notif.postId);
            } else if (notif.type === 'wish') {
                window.openWishModal();
            }
        });

        let avatarSvg = getAvatarHtml(notif.senderAvatarId);
        let notifText = '';
        if (notif.type === 'follow') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> joined your wind.`;
        } else if (notif.type === 'like') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> found resonance in your creation <em>${escapeHTML(notif.postTitle || 'Untitled')}</em>.`;
        } else if (notif.type === 'comment') {
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> left an echo on your creation <em>${escapeHTML(notif.postTitle || 'Untitled')}</em>.`;
        } else if (notif.type === 'wish') {
            avatarSvg = `<svg class="svg-icon" viewBox="0 0 24 24" width="16" height="16" style="color:var(--peach);margin:auto;"><path d="M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/><path d="M9.5 10.5C6.5 8 3 8.5 2.5 10.5c-.5 2 2.5 3.5 7 1.5z"/><path d="M14.5 10.5c3-2.5 6.5-2 7 0 .5 2-2.5 3.5-7 1.5z"/><path d="M10.5 13L8 19"/><path d="M13.5 13L16 19"/></svg>`;
            const quote = notif.wishText ? `: “${escapeHTML(notif.wishText)}”` : '';
            notifText = `<strong>${escapeHTML(notif.senderDisplayName)}</strong> sent you a birthday wish${quote}`;
        }

        const timeStr = timeAgo(notif.createdAt);

        item.innerHTML = `
            <div class="breeze-item-avatar">${avatarSvg}</div>
            <div class="breeze-item-body">
                <span class="breeze-item-text">${notifText}</span>
                <span class="breeze-item-time">${timeStr}</span>
            </div>
        `;

        list.appendChild(item);
    });
}

window.toggleBreezesDropdown = function() {
    const dropdown = document.getElementById('breezes-dropdown-el');
    if (!dropdown) return;

    dropdown.classList.toggle('hidden');
    if (!dropdown.classList.contains('hidden')) {
        window.fetchBreezes();
    }
};

window.markBreezeAsRead = async function(id) {
    if (!sessionState.user) return;

    try {
        const response = await fetch('/api/notifications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ action: 'mark_read', id: id })
        });
        
        if (response.ok) {
            await window.fetchBreezes();
        }
    } catch (err) {
        console.error("Error marking breeze as read:", err);
    }
};

window.clearAllBreezes = async function(event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    if (!sessionState.user) return;

    if (confirm("Do you wish to clear all rustlings from the wind?")) {
        try {
            const response = await fetch('/api/notifications', {
                method: 'DELETE',
                headers: {
                    'X-Auth-Username': sessionState.user.username,
                    'X-Auth-Password-Hash': sessionState.user.passwordHash
                }
            });
            
            if (response.ok) {
                await window.fetchBreezes();
            }
        } catch (err) {
            console.error("Error clearing breezes:", err);
        }
    }
};

function startBreezesPolling() {
    stopBreezesPolling();
    window.fetchBreezes();
    breezesInterval = setInterval(window.fetchBreezes, 60000); // every 60s
}

function stopBreezesPolling() {
    if (breezesInterval) {
        clearInterval(breezesInterval);
        breezesInterval = null;
    }
}

// --- Native App Integrations (Capacitor) ---
window.triggerHaptic = async function(type = 'light') {
    if (window.Capacitor && window.Capacitor.isPluginAvailable('Haptics')) {
        try {
            const { Haptics, ImpactStyle } = window.Capacitor.Plugins;
            if (type === 'light') {
                await Haptics.impact({ style: ImpactStyle.Light });
            } else if (type === 'medium') {
                await Haptics.impact({ style: ImpactStyle.Medium });
            } else if (type === 'heavy') {
                await Haptics.impact({ style: ImpactStyle.Heavy });
            } else if (type === 'success') {
                await Haptics.notification({ type: 'SUCCESS' });
            }
        } catch (e) {
            console.warn('Haptics failed:', e);
        }
    }
};

window.setupDailyReminders = async function(enabled) {
    if (window.Capacitor && window.Capacitor.isPluginAvailable('LocalNotifications')) {
        try {
            const { LocalNotifications } = window.Capacitor.Plugins;
            
            const perm = await LocalNotifications.requestPermissions();
            if (perm.display !== 'granted') {
                console.warn('LocalNotifications permission not granted');
                return false;
            }

            // Cancel existing
            await LocalNotifications.cancel({ notifications: [{ id: 100 }] });

            if (enabled) {
                // Schedule reminder at 9:00 PM daily
                await LocalNotifications.schedule({
                    notifications: [
                        {
                            title: "Time for Quiet Reflection",
                            body: "The night is quiet. Draw a breath and release your thoughts to the wind.",
                            id: 100,
                            schedule: {
                                on: {
                                    hour: 21,
                                    minute: 0
                                },
                                repeats: true
                            }
                        }
                    ]
                });
                console.log('Daily notification scheduled at 9:00 PM');
                localStorage.setItem('daily_reminders_enabled', 'true');
            } else {
                console.log('Daily notification disabled');
                localStorage.setItem('daily_reminders_enabled', 'false');
            }
            return true;
        } catch (e) {
            console.error('LocalNotifications setup failed:', e);
            return false;
        }
    } else {
        // Web Push implementation for standard browsers
        if (enabled) {
            try {
                // Request notification permission and subscribe device to Web Push
                if (typeof window.subscribeUserToPush === 'function') {
                    await window.subscribeUserToPush();
                }
                
                // If permission was granted, return true
                if (Notification.permission === 'granted') {
                    localStorage.setItem('daily_reminders_enabled', 'true');
                    return true;
                } else {
                    return false;
                }
            } catch (err) {
                console.error('Web push subscription failed:', err);
                return false;
            }
        } else {
            localStorage.setItem('daily_reminders_enabled', 'false');
            return true;
        }
    }
};

window.toggleAppReminders = async function() {
    const btn = document.getElementById('btn-toggle-reminders');
    const statusText = document.getElementById('reminder-status-text');
    const isCurrentlyEnabled = localStorage.getItem('daily_reminders_enabled') === 'true';
    
    // Toggle state
    const targetState = !isCurrentlyEnabled;
    const success = await window.setupDailyReminders(targetState);
    
    if (success) {
        if (typeof window.triggerHaptic === 'function') window.triggerHaptic('success');
        if (targetState) {
            if (btn) btn.innerText = "Disable";
            if (statusText) statusText.innerText = "Active: Daily writing reminder";
        } else {
            if (btn) btn.innerText = "Enable";
            if (statusText) statusText.innerText = "Quiet evening notifications";
        }
    } else {
        alert("Could not update notification schedule. Check system permissions.");
    }
};

// ═════════════════════════════════════════════════════════════════════
// ═══ THEME CONTROLLER: DAYLIGHT COTTAGE / VELVET MIDNIGHT (MAST NIGHT MODE) ═══
// ═════════════════════════════════════════════════════════════════════

window.initAppTheme = function() {
    const savedNight = localStorage.getItem('raven_night_mode');
    let isNight = false;

    if (savedNight !== null) {
        isNight = savedNight === 'true';
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        isNight = true;
    }

    window.applyTheme(isNight, false);
};

window.applyTheme = function(isNight, withAudio = false) {
    if (isNight) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        document.documentElement.classList.add('dark-mode');
        localStorage.setItem('raven_night_mode', 'true');
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        document.documentElement.classList.remove('dark-mode');
        localStorage.setItem('raven_night_mode', 'false');
    }

    // Preserve Hello Kitty cottage theme only when seasonal celebration is active
    if (typeof window.isBirthdayCelebrationEnabled === 'function' && window.isBirthdayCelebrationEnabled()) {
        document.body.classList.add('hello-kitty-theme');
    } else {
        document.body.classList.remove('hello-kitty-theme');
    }

    updateThemeToggleButtons(isNight);

    if (withAudio) {
        playThemeAudioChime(isNight);
    }

    if (typeof window.triggerHaptic === 'function') {
        window.triggerHaptic('light');
    }
};

window.toggleTheme = function() {
    const isCurrentlyNight = document.body.classList.contains('dark-mode');
    window.applyTheme(!isCurrentlyNight, true);
};

window.setAppTheme = function(theme) {
    if (theme === 'dark' || theme === 'midnight' || theme === 'night') {
        window.applyTheme(true, false);
    } else {
        window.applyTheme(false, false);
    }
};

function playThemeAudioChime(isNight) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const startFreq = isNight ? 380 : 540;
        const endFreq = isNight ? 520 : 360;
        osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.19);
    } catch(e) {}
}

function updateThemeToggleButtons(isNight) {
    const toggleBtns = document.querySelectorAll('.btn-theme-toggle');
    toggleBtns.forEach(btn => {
        const textEl = btn.querySelector('.theme-toggle-text');
        if (textEl) {
            textEl.textContent = isNight ? 'Day' : 'Night';
        }
        btn.setAttribute('aria-label', isNight ? 'Switch to Daylight Cottage' : 'Switch to Velvet Midnight');
        btn.setAttribute('title', isNight ? 'Switch to Daylight Cottage' : 'Switch to Velvet Midnight');
    });
}

// --- App Initialization Hook ---
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize day / night theme
    window.initAppTheme();

    if (typeof initFatehaBirthdayCelebration === 'function') {
        initFatehaBirthdayCelebration();
    }
    if (typeof initHelloKittyAmbientPetals === 'function') {
        initHelloKittyAmbientPetals();
    }

    loadSession();

    // Read persisted setting and configure UI
    const btn = document.getElementById('btn-toggle-reminders');
    const statusText = document.getElementById('reminder-status-text');
    const isEnabled = localStorage.getItem('daily_reminders_enabled') === 'true';
    if (isEnabled) {
        if (btn) btn.innerText = "Disable";
        if (statusText) statusText.innerText = "Active: Daily writing reminder";
    } else {
        if (btn) btn.innerText = "Enable";
        if (statusText) statusText.innerText = "Quiet evening notifications";
    }

    // Initialize Capacitor mobile plugins if available
    if (window.Capacitor) {
        console.log('Running inside Capacitor Native App environment');
        
        // Show app settings in profile modal
        const appSettingEl = document.getElementById('app-notifications-setting');
        if (appSettingEl) {
            appSettingEl.style.display = 'flex';
        }
        
        // Ensure Capacitor scheduling is active if enabled
        if (isEnabled) {
            window.setupDailyReminders(true);
        }

        // Configure Status Bar
        if (window.Capacitor.isPluginAvailable('StatusBar')) {
            try {
                const { StatusBar } = window.Capacitor.Plugins;
                StatusBar.setStyle({ style: 'DARK' });
                StatusBar.setBackgroundColor({ color: '#08090c' });
            } catch (err) {
                console.warn('StatusBar Plugin failed:', err);
            }
        }
        
        // Setup Haptics for navigation items
        document.querySelectorAll('.mobile-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                window.triggerHaptic('light');
            });
        });
        
        // Add haptics to standard option select buttons
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.classList && (target.classList.contains('btn-option') || target.classList.contains('btn-filter') || target.classList.contains('btn-nav-auth'))) {
                window.triggerHaptic('light');
            }
        });
    }

    // Close breezes dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('breezes-dropdown-el');
        const trigger = document.getElementById('btn-breezes-trigger');
        if (dropdown && !dropdown.classList.contains('hidden')) {
            if (trigger && !trigger.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.add('hidden');
            }
        }
    });
    
    initCanvas();
    if (sanctuaryGrid) {
        loadCachedPosts();
        setupFilterHooks();
        // Background revalidation without blocking DOMContentLoaded or user interface
        fetchPosts(true);
    }
    setupEditorHooks();
    setupPostcardStudioHooks();
    initPoeticSparks();
    initBreathingGuide();
    checkSessionOnLoad();
    window.handleRoute();

    // If on messages page, initialize Whispers inbox & partner chat
    const isMessagesPage = !!document.getElementById('messages-view') && !document.getElementById('home-view');
    if (isMessagesPage) {
        const msgView = document.getElementById('messages-view');
        if (msgView) msgView.classList.remove('hidden');
        if (sessionState.user) {
            window.loadInbox();
            window.startDMPolling();
            const urlParams = new URLSearchParams(window.location.search);
            const withUser = urlParams.get('with');
            if (withUser) {
                setTimeout(() => {
                    window.openChat(withUser);
                }, 200);
            }
        } else {
            const inboxList = document.getElementById('chat-inbox-list-el');
            if (inboxList) {
                inboxList.innerHTML = `
                    <div style="text-align:center; padding: 2.5rem 1rem;">
                        <p style="font-family:'Fredoka','Quicksand',sans-serif; color:var(--ink); font-size:1rem; margin-bottom:0.8rem;">A quiet sanctuary for your private letters.</p>
                        <p style="font-size:0.85rem; color:var(--ink-mid); line-height:1.5; margin-bottom:1.2rem;">Please enter the house to read and send whispers.</p>
                        <button class="btn-nav-auth" onclick="openAuthModal()" style="font-size:0.85rem; padding:0.45rem 1.1rem;">Enter House</button>
                    </div>
                `;
            }
        }
    }

    // Profile Modal Open capability
    const badge = document.getElementById('profile-badge-el');
    if (badge) {
        badge.style.cursor = 'pointer';
        badge.addEventListener('click', () => {
            if (typeof window.openProfileModal === 'function') window.openProfileModal();
        });
    }

    // Username edit input listener to dynamically show confirm password field
    const usernameInputEl = document.getElementById('profile-username-input');
    const confirmPasswordContainerEl = document.getElementById('profile-confirm-password-container');
    if (usernameInputEl && confirmPasswordContainerEl) {
        usernameInputEl.addEventListener('input', () => {
            if (!sessionState.user) return;
            const currentVal = usernameInputEl.value.trim().toLowerCase();
            if (currentVal !== sessionState.user.username) {
                confirmPasswordContainerEl.style.display = '';
            } else {
                confirmPasswordContainerEl.style.display = 'none';
            }
        });
    }

    // Wanderers Registry Search Input keydown hook
    const searchInput = document.getElementById('search-registry-input');
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                performRegistrySearch();
            }
        });
    }

    // --- Mobile Navigation Drawer Toggle ---
    const menuToggle = document.getElementById('menu-toggle-el');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
        
        // Close menu when user taps any section link
        document.querySelectorAll('.nav-link-item').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }

    // --- Scroll Reveal ---
    if (typeof IntersectionObserver !== 'undefined') {
        const revealEls = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '-40px 0px' });
        revealEls.forEach(el => revealObserver.observe(el));
    }

});

// --- READING CIRCLES CONTROLLER ---
window.activeCircleId = null;
let currentCirclesFilter = 'all';
let currentCircle = null;

window.fetchCircles = async function(filterType = currentCirclesFilter) {
    currentCirclesFilter = filterType;
    const grid = document.getElementById('circles-grid-el');
    if (!grid) return;

    // Toggle active filter button
    const btnAll = document.getElementById('btn-circles-all');
    const btnJoined = document.getElementById('btn-circles-joined');
    if (btnAll && btnJoined) {
        if (filterType === 'all') {
            btnAll.classList.add('active');
            btnJoined.classList.remove('active');
        } else {
            btnAll.classList.remove('active');
            btnJoined.classList.add('active');
        }
    }

    // Render cached circles immediately if available for zero latency
    let hasRenderedCache = false;
    const cacheKey = `raven_cached_circles_${filterType}`;
    try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed) && parsed.length > 0) {
                renderCirclesGrid(parsed);
                hasRenderedCache = true;
            }
        }
    } catch (e) {}

    if (!hasRenderedCache) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic;">Seeking circles...</div>';
    }

    try {
        const headers = {};
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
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
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to load circles: ${await parseErrorResponse(response, "Load failed.")}</div>`;
        }
    } catch (err) {
        console.error("Error fetching circles:", err);
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Connection error.</div>';
    }
};

window.filterCircles = function(type) {
    if (type === 'joined' && !sessionState.user) {
        alert("Please enter the house (login) to view your joined circles.");
        openAuthModal();
        return;
    }
    window.fetchCircles(type);
};

function renderCirclesGrid(circles) {
    const grid = document.getElementById('circles-grid-el');
    grid.innerHTML = '';

    if (circles.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic; padding: 3rem 0;">No reading circles found.</div>';
        return;
    }

    circles.forEach(circle => {
        const card = document.createElement('div');
        card.className = 'glass gallery-card circle-card font-serif';
        card.onclick = () => window.openCircleDetail(circle.id);

        card.innerHTML = `
            <div>
                <h3 class="circle-card-title">${escapeHTML(circle.name)}</h3>
                <p class="circle-card-desc">${escapeHTML(circle.description || 'No description provided.')}</p>
            </div>
            <div class="circle-card-footer">
                <span>By ${escapeHTML(circle.creatorDisplayName)}</span>
                <span class="circle-badge-member">${circle.memberCount} ${circle.memberCount === 1 ? 'soul' : 'souls'}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.openCreateCircleModal = function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) to establish a circle.");
        openAuthModal();
        return;
    }
    const modal = document.getElementById('create-circle-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset inputs
        document.getElementById('circle-name-input').value = '';
        document.getElementById('circle-desc-input').value = '';
        document.getElementById('create-circle-error-el').innerText = '';
    }
};

window.closeCreateCircleModal = function() {
    const modal = document.getElementById('create-circle-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

window.submitCreateCircle = async function() {
    if (!sessionState.user) return;

    const name = document.getElementById('circle-name-input').value.trim();
    const description = document.getElementById('circle-desc-input').value.trim();
    const errorEl = document.getElementById('create-circle-error-el');

    if (!name) {
        errorEl.innerText = "Please specify a name for the circle.";
        return;
    }

    errorEl.innerText = "";

    try {
        const response = await fetch('/api/circles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ name, description })
        });

        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('success');
            window.closeCreateCircleModal();
            window.fetchCircles();
        } else {
            errorEl.innerText = await parseErrorResponse(response, "Establishment failed.");
        }
    } catch (err) {
        errorEl.innerText = "Connection error.";
        console.error("Error creating circle:", err);
    }
};

window.openCircleDetail = async function(circleId) {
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
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }

        const response = await fetch(`/api/circles?id=${circleId}`, { headers });
        if (response.ok) {
            const data = await response.json();
            currentCircle = data.circle;

            // Fill header details
            document.getElementById('circle-detail-title').innerText = currentCircle.name;
            document.getElementById('circle-detail-desc').innerText = currentCircle.description || 'No description';
            document.getElementById('circle-detail-meta').innerText = `By ${currentCircle.creatorDisplayName} • ${currentCircle.memberCount} ${currentCircle.memberCount === 1 ? 'member' : 'members'}`;

            // Configure Join Toggle Button
            const joinBtn = document.getElementById('btn-circle-join-toggle');
            if (joinBtn) {
                if (currentCircle.isMember) {
                    joinBtn.innerText = "Leave Circle";
                    joinBtn.style.background = "var(--color-bg-card)";
                    joinBtn.style.color = "var(--text-primary)";
                    joinBtn.style.borderColor = "var(--color-border-subtle)";
                } else {
                    joinBtn.innerText = "Join Circle";
                    joinBtn.style.background = ""; // restore default styling
                    joinBtn.style.color = "";
                    joinBtn.style.borderColor = "";
                }
            }

            // Configure Write Trigger block visibility
            const writeTrigger = document.getElementById('circle-write-trigger-el');
            if (writeTrigger) {
                if (currentCircle.isMember) {
                    writeTrigger.classList.remove('hidden');
                } else {
                    writeTrigger.classList.add('hidden');
                }
            }

            // Load and render posts
            const postsResponse = await fetch(`/api/posts?circle=${circleId}`, { headers });
            if (postsResponse.ok) {
                const postsData = await postsResponse.json();
                currentCirclePosts = mapVictorianImages(postsData.posts);
                renderCirclePosts(currentCirclePosts);
            } else {
                postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-accent-crimson);">Failed to load expressions: ${await parseErrorResponse(postsResponse, "Query failed.")}</div>`;
            }
        } else {
            alert("Failed to load circle details.");
            window.closeCircleDetail();
        }
    } catch (err) {
        console.error("Error loading circle details:", err);
        window.closeCircleDetail();
    }
};

window.closeCircleDetail = function() {
    const detailPane = document.getElementById('circle-detail-pane-el');
    const circlesGrid = document.getElementById('circles-grid-el');
    const controlsBar = document.querySelector('.circles-sidebar-box');
    
    if (detailPane && circlesGrid && controlsBar) {
        detailPane.classList.add('hidden');
        circlesGrid.classList.remove('hidden');
        controlsBar.classList.remove('hidden');
        currentCircle = null;
    }
};

window.toggleCircleJoin = function() {
    return window.toggleJoinCircle();
};

window.toggleJoinCircle = async function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) to join this circle.");
        openAuthModal();
        return;
    }
    if (!currentCircle) return;

    const joinBtn = document.getElementById('btn-circle-join-toggle');
    if (joinBtn) joinBtn.disabled = true;

    try {
        const response = await fetch(`/api/circles?action=join`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ circleId: currentCircle.id })
        });

        if (response.ok) {
            const data = await response.json();
            if (window.triggerHaptic) window.triggerHaptic('success');
            // Refresh detail view
            await window.openCircleDetail(currentCircle.id);
        } else {
            alert(await parseErrorResponse(response, "Action failed."));
        }
    } catch (err) {
        console.error("Error joining/leaving circle:", err);
    } finally {
        if (joinBtn) joinBtn.disabled = false;
    }
};

window.writeInCircle = function() {
    if (!currentCircle) return;
    window.activeCircleId = currentCircle.id;
    navigateToView('writer');
};

window.openWriterForCircle = function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) to share an expression.");
        openAuthModal();
        return;
    }
    window.writeInCircle();
};

function renderCirclePosts(posts) {
    const grid = document.getElementById('circle-posts-grid');
    grid.innerHTML = '';

    if (posts.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-style: italic; padding: 2rem 0;">Silence. No expressions shared in this circle yet.</div>';
        return;
    }

    posts.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.className = `glass gallery-card ${card.theme} ${card.font}`;
        cardEl.id = `circle-post-card-${card.id}`;

        const needsFade = card.body.length > 150 || card.img;
        const bodyHtml = needsFade 
            ? `<div class="card-content fade-out">${escapeHTML(card.body)}</div>`
            : `<div class="card-content">${escapeHTML(card.body)}</div>`;
            
        const imgHtml = card.img 
            ? `<img src="${card.img}" alt="${escapeHTML(card.title)}" class="card-image">`
            : '';
            
        const isAuthor = sessionState.user && card.authorUsername === sessionState.user.username;
        const authorTitle = getPoeticTitle(card.authorPostCount || 0);

        const backdropHtml = card.backdrop && card.backdrop !== 'none'
            ? `<div class="card-backdrop-overlay ${escapeHTML(card.backdrop)}">${card.backdrop === 'stars' ? '<span class="star-decor-1"></span><span class="star-decor-2"></span>' : ''}</div>`
            : '';

        const moodEmojis = {
            'fog': '🌫️',
            'drizzle': '🌧️',
            'dusk': '🌇',
            'wind': '🍃',
            'night': '🌌'
        };
        const moodBadgeHtml = card.mood && moodEmojis[card.mood]
            ? `<span class="card-mood-badge" title="Mood: ${escapeHTML(card.mood)}">${moodEmojis[card.mood]} ${escapeHTML(card.mood)}</span>`
            : '';

        const dateStr = card.timestamp ? timeAgo(card.timestamp) : 'some time ago';

        cardEl.innerHTML = `
            ${backdropHtml}
            <div class="gallery-card-header">
                <div class="gallery-card-avatar" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">
                    ${getAvatarHtml(card.authorAvatarId)}
                </div>
                <div class="gallery-card-meta">
                    <div class="gallery-card-author-row">
                        <span class="gallery-card-author" onclick="navigateToProfile('${escapeHTML(card.authorUsername)}')">${escapeHTML(card.author)}${getVerifiedBadgeHtml(card.authorUsername)}</span>
                    </div>
                    <div class="gallery-card-date-row">
                        <span class="gallery-card-level">${escapeHTML(authorTitle)}</span>
                        <span class="gallery-card-separator">·</span>
                        <span class="gallery-card-date">${dateStr}</span>
                    </div>
                </div>
            </div>
            <div onclick="openPoemModal('${card.id}')" class="gallery-card-body" style="cursor: pointer;">
                ${imgHtml}
                <h3 class="card-title" style="margin-top: 0.5rem;">${escapeHTML(card.title)}</h3>
                ${bodyHtml}
            </div>
            <div class="card-footer">
                <div class="card-category-footer">
                    <span class="card-footer-category">${escapeHTML(card.category)}</span>
                    ${moodBadgeHtml}
                </div>
                <div class="card-actions">
                    ${isAuthor ? `
                        <button class="btn-card-action" onclick="deleteCard('${card.id}').then(() => { if (currentCircle) openCircleDetail(currentCircle.id); })" aria-label="Delete entry">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    ` : ''}
                    <button class="btn-card-action btn-bookmark ${card.bookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${card.id}').then(() => { if (currentCircle) openCircleDetail(currentCircle.id); })" aria-label="Bookmark entry">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="${card.bookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                    <button class="btn-card-action btn-like ${card.liked ? 'liked' : ''}" onclick="toggleLike('${card.id}').then(() => { if (currentCircle) openCircleDetail(currentCircle.id); })" aria-label="Like entry">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <span class="like-count">${card.likes}</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(cardEl);
    });
}

// --- DIRECT MESSAGES CONTROLLER (INSTAGRAM-CALIBRE UX) ---
window.activeChatPartner = null;
let dmInterval = null;
window.activeChatReplyTarget = null;
window.cachedInboxList = [];
let newWhisperSearchTimer = null;

function parseMessageBody(body) {
    try {
        if (typeof body === 'string' && body.startsWith('{') && body.endsWith('}')) {
            const data = JSON.parse(body);
            if (data && (data.text !== undefined || data.body !== undefined)) {
                return {
                    text: data.text || data.body || '',
                    replyTo: data.replyTo || null,
                    reaction: (data.reaction === 'heart' || (typeof data.reaction === 'string' && data.reaction.includes('\u2764'))) ? 'heart' : (data.reaction || null),
                    isHeart: !!data.isHeart || (data.text === 'heart' && !!data.isHeart)
                };
            }
        }
    } catch (e) {}
    return {
        text: body || '',
        replyTo: null,
        reaction: null,
        isHeart: false
    };
}

function formatChatDateSeparator(date) {
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const isYesterday = date.toDateString() === yesterday.toDateString();

    const timeStr = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `Today · ${timeStr}`;
    if (isYesterday) return `Yesterday · ${timeStr}`;
    return `${date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${timeStr}`;
}

window.loadInbox = async function() {
    if (!sessionState.user) return;
    const inboxList = document.getElementById('chat-inbox-list-el');
    if (!inboxList) return;

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch('/api/messages?list=true', { headers });
        if (response.ok) {
            const data = await response.json();
            window.cachedInboxList = (data.inbox || []).map(item => {
                const parsed = parseMessageBody(item.body);
                return { ...item, body: parsed.text, isHeart: parsed.isHeart };
            });
            const searchInput = document.getElementById('chat-search-input-el');
            if (searchInput && searchInput.value.trim().length > 0) {
                window.handleInboxSearch(searchInput.value);
            } else {
                renderInboxList(window.cachedInboxList);
            }
        }
    } catch (err) {
        console.error("Error loading chat inbox:", err);
    }
};

window.handleInboxSearch = function(val) {
    const clearBtn = document.getElementById('chat-search-clear-el');
    if (clearBtn) clearBtn.style.display = val && val.trim().length > 0 ? 'block' : 'none';

    if (!val || !val.trim()) {
        renderInboxList(window.cachedInboxList);
        return;
    }
    const q = val.trim().toLowerCase();
    const filtered = window.cachedInboxList.filter(conv => {
        return (conv.displayName && conv.displayName.toLowerCase().includes(q)) ||
               (conv.username && conv.username.toLowerCase().includes(q)) ||
               (conv.body && conv.body.toLowerCase().includes(q));
    });
    renderInboxList(filtered);
};

window.clearInboxSearch = function() {
    const input = document.getElementById('chat-search-input-el');
    const clearBtn = document.getElementById('chat-search-clear-el');
    if (input) input.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
    renderInboxList(window.cachedInboxList);
};

function renderInboxList(inbox) {
    const inboxList = document.getElementById('chat-inbox-list-el');
    if (!inboxList) return;
    inboxList.innerHTML = '';

    if (!inbox || inbox.length === 0) {
        inboxList.innerHTML = '<div style="text-align: center; color: var(--ink-faded); font-style: italic; font-size: 0.85rem; padding: 2.5rem 1rem;">No correspondence yet. Seek a soul above to whisper.</div>';
        return;
    }

    inbox.forEach(conv => {
        const item = document.createElement('div');
        const isActive = window.activeChatPartner === conv.username;
        const isUnread = conv.unreadCount > 0;
        item.className = `chat-inbox-item ${isActive ? 'active' : ''} ${isUnread ? 'unread' : ''}`;
        item.onclick = () => window.openChat(conv.username);

        const initials = (conv.displayName || conv.username).substring(0, 2).toUpperCase();
        const avatarHtml = (typeof getAvatarHtml === 'function') ? getAvatarHtml(conv.avatarId) : `<div class="inbox-avatar-fallback">${initials}</div>`;
        const timeStr = timeAgo(conv.sentAt);
        const unreadBadge = isUnread ? `<span class="inbox-unread-count">${conv.unreadCount}</span>` : '';

        const previewText = conv.isHeart || conv.body === 'heart' ? 'Sent a heart' : (conv.body || '');

        item.innerHTML = `
            <div class="inbox-avatar-wrap">
                <div class="inbox-avatar">${avatarHtml}</div>
                <span class="chat-presence-dot"></span>
            </div>
            <div class="inbox-info">
                <div class="inbox-name-row">
                    <span class="inbox-name">${escapeHTML(conv.displayName || conv.username)}</span>
                    <span class="inbox-time">${timeStr}</span>
                </div>
                <div class="inbox-preview-row">
                    <span class="inbox-preview">${escapeHTML(previewText)}</span>
                    ${unreadBadge}
                </div>
            </div>
        `;
        inboxList.appendChild(item);
    });
}

window.openChat = async function(targetUsername) {
    if (!sessionState.user) return;
    
    window.activeChatPartner = targetUsername;
    window.clearReplyTarget();
    
    const emptyState = document.getElementById('chat-empty-state-el');
    const activePane = document.getElementById('chat-active-pane-el');
    if (emptyState && activePane) {
        emptyState.classList.add('hidden');
        activePane.classList.remove('hidden');
    }

    const chatLayout = document.querySelector('.chat-layout');
    if (chatLayout) {
        chatLayout.classList.add('has-active-chat');
    }
    document.body.classList.add('in-active-chat');

    try {
        if (!history.state || history.state.chatWith !== targetUsername) {
            history.pushState({ chatWith: targetUsername }, '', window.location.href);
        }
    } catch (_) {}

    const textarea = document.getElementById('chat-input-textarea');
    if (textarea) {
        textarea.value = '';
        textarea.style.height = '24px';
        window.handleComposerInput(textarea);
    }

    let savedMood = 'mist';
    try {
        const stored = localStorage.getItem('ravenhouse_chat_moods');
        if (stored) {
            const moods = JSON.parse(stored);
            if (moods[targetUsername]) savedMood = moods[targetUsername];
        }
    } catch (e) {
        console.error("Error reading saved chat mood:", e);
    }
    if (typeof applyChatMood === 'function') {
        applyChatMood(savedMood);
    } else {
        const activePane = document.getElementById('chat-active-pane-el');
        if (activePane) {
            activePane.className = `chat-theme-${savedMood}`;
        }
    }

    document.getElementById('chat-partner-name-el').innerText = "Loading...";
    document.getElementById('chat-partner-username-el').innerText = `@${targetUsername}`;
    document.getElementById('chat-partner-avatar-el').innerText = targetUsername.substring(0, 2).toUpperCase();
    const dot = document.getElementById('chat-online-status-dot-el');
    if (dot) dot.style.display = 'block';

    await fetchChatMessages();
    window.loadInbox();
};

window.closeActiveChat = function() {
    window.activeChatPartner = null;
    window.clearReplyTarget();
    const emptyState = document.getElementById('chat-empty-state-el');
    const activePane = document.getElementById('chat-active-pane-el');
    if (emptyState && activePane) {
        emptyState.classList.remove('hidden');
        activePane.classList.add('hidden');
    }

    const chatLayout = document.querySelector('.chat-layout');
    if (chatLayout) {
        chatLayout.classList.remove('has-active-chat');
    }
    document.body.classList.remove('in-active-chat');

    window.loadInbox();
};

window.addEventListener('popstate', (e) => {
    if (window.activeChatPartner && (!e.state || !e.state.chatWith)) {
        window.closeActiveChat();
    }
});

window.viewPartnerProfile = async function() {
    if (!window.activeChatPartner) return;
    const targetUsername = window.activeChatPartner;
    const modal = document.getElementById('partner-dossier-modal');
    if (!modal) {
        window.location.href = `index.html#profile/${encodeURIComponent(targetUsername)}`;
        return;
    }

    modal.classList.add('active');
    
    const nameEl = document.getElementById('partner-dossier-name-el');
    const handleEl = document.getElementById('partner-dossier-handle-el');
    const avatarEl = document.getElementById('partner-dossier-avatar-el');
    const titleEl = document.getElementById('partner-dossier-title-el');
    const postsEl = document.getElementById('partner-dossier-posts-el');
    const followersEl = document.getElementById('partner-dossier-followers-el');
    const followingEl = document.getElementById('partner-dossier-following-el');
    const followBtn = document.getElementById('partner-dossier-follow-btn');
    const roomLink = document.getElementById('partner-dossier-room-link');

    if (nameEl) nameEl.innerText = "Gleaning dossier...";
    if (handleEl) handleEl.innerText = `@${targetUsername}`;
    if (avatarEl) avatarEl.innerHTML = `<div style="font-size:1.1rem;font-weight:bold;color:var(--peach);">${targetUsername.substring(0, 2).toUpperCase()}</div>`;
    if (titleEl) titleEl.innerText = "Wandering Soul";
    if (postsEl) postsEl.innerText = "...";
    if (followersEl) followersEl.innerText = "...";
    if (followingEl) followingEl.innerText = "...";
    if (roomLink) roomLink.href = `index.html#profile/${encodeURIComponent(targetUsername)}`;

    try {
        const headers = {};
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }
        const resp = await fetch(`/api/users?username=${encodeURIComponent(targetUsername)}`, { headers });
        if (resp.ok) {
            const data = await resp.json();
            const u = data.user;
            window.activePartnerDossierUser = u;

            if (nameEl) nameEl.innerHTML = `${escapeHTML(u.displayName || u.username)}${typeof getVerifiedBadgeHtml === 'function' ? getVerifiedBadgeHtml(u.username) : ''}`;
            if (handleEl) handleEl.innerText = `@${u.username}`;
            if (avatarEl) {
                avatarEl.innerHTML = (typeof getAvatarHtml === 'function') 
                    ? getAvatarHtml(u.avatarId) 
                    : `<div style="font-size:1.2rem;font-weight:bold;color:var(--peach);">${u.username.substring(0, 2).toUpperCase()}</div>`;
            }
            if (titleEl && typeof getPoeticTitle === 'function') {
                titleEl.innerText = getPoeticTitle(u.postsCount);
            }
            if (postsEl) postsEl.innerText = u.postsCount || 0;
            if (followersEl) followersEl.innerText = u.followersCount || 0;
            if (followingEl) followingEl.innerText = u.followingCount || 0;

            if (followBtn) {
                if (sessionState.user && sessionState.user.username === u.username) {
                    followBtn.style.display = 'none';
                } else {
                    followBtn.style.display = 'block';
                    followBtn.innerText = u.isFollowing ? 'Wind Joined' : 'Join Wind';
                    if (u.isFollowing) followBtn.classList.add('active');
                    else followBtn.classList.remove('active');
                }
            }
        }
    } catch(err) {
        console.error("Error loading partner dossier:", err);
    }
};

window.closePartnerDossierModal = function() {
    const modal = document.getElementById('partner-dossier-modal');
    if (modal) modal.classList.remove('active');
};

window.togglePartnerDossierFollow = async function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) before joining a wind.");
        openAuthModal();
        return;
    }
    const u = window.activePartnerDossierUser;
    if (!u) return;

    const followBtn = document.getElementById('partner-dossier-follow-btn');
    if (followBtn) followBtn.disabled = true;

    try {
        const resp = await fetch('/api/follows', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ username: u.username })
        });
        if (resp.ok) {
            const data = await resp.json();
            u.isFollowing = data.followed;
            u.followersCount = data.followersCount;
            const followersEl = document.getElementById('partner-dossier-followers-el');
            if (followersEl) followersEl.innerText = data.followersCount;
            if (followBtn) {
                followBtn.innerText = data.followed ? 'Wind Joined' : 'Join Wind';
                if (data.followed) followBtn.classList.add('active');
                else followBtn.classList.remove('active');
            }
        }
    } catch(err) {
        console.error("Error toggling follow from dossier:", err);
    } finally {
        if (followBtn) followBtn.disabled = false;
    }
};

async function fetchChatMessages() {
    if (!sessionState.user || !window.activeChatPartner) return;

    const feed = document.getElementById('chat-messages-feed-el');
    if (!feed) return;

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch(`/api/messages?username=${encodeURIComponent(window.activeChatPartner)}`, { headers });
        if (response.ok) {
            const data = await response.json();
            
            if (data.partner) {
                document.getElementById('chat-partner-name-el').innerText = data.partner.displayName;
                document.getElementById('chat-partner-username-el').innerText = `@${data.partner.username}`;
                const partnerAvatarHtml = (typeof getAvatarHtml === 'function') ? getAvatarHtml(data.partner.avatarId) : data.partner.displayName.substring(0, 2).toUpperCase();
                document.getElementById('chat-partner-avatar-el').innerHTML = partnerAvatarHtml;
            }

            renderChatMessages(data.messages || []);
        }
    } catch (err) {
        console.error("Error fetching chat messages:", err);
    }
}

function renderChatMessages(messages) {
    const feed = document.getElementById('chat-messages-feed-el');
    if (!feed) return;
    const isAtBottom = feed.scrollHeight - feed.clientHeight <= feed.scrollTop + 60;
    
    window.currentChatMessages = messages || [];
    feed.innerHTML = '';
    if (!messages || messages.length === 0) {
        feed.innerHTML = `
            <div style="text-align: center; color: var(--ink-faded); font-style: italic; font-size: 0.95rem; padding: 4rem 1rem;">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" style="color:var(--peach);margin-bottom:0.75rem;">
                    <path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>
                </svg>
                <div>A silence hangs between you. Send a quiet word or a heart to begin.</div>
            </div>
        `;
        return;
    }

    let lastDate = null;

    messages.forEach((msg, idx) => {
        const msgDate = new Date(msg.sentAt);
        const isSent = (msg.senderUsername || '').toLowerCase() === (sessionState.user.username || '').toLowerCase();

        if (!lastDate || (msgDate - lastDate > 4 * 3600 * 1000) || msgDate.toDateString() !== lastDate.toDateString()) {
            const sep = document.createElement('div');
            sep.className = 'chat-date-separator';
            sep.innerHTML = `<span class="chat-date-badge">${formatChatDateSeparator(msgDate)}</span>`;
            feed.appendChild(sep);
        }
        lastDate = msgDate;

        const prevMsg = idx > 0 ? messages[idx - 1] : null;
        const nextMsg = idx < messages.length - 1 ? messages[idx + 1] : null;

        const sameSenderPrev = prevMsg && (prevMsg.senderUsername || '').toLowerCase() === (msg.senderUsername || '').toLowerCase() && (msgDate - new Date(prevMsg.sentAt) < 300000);
        const sameSenderNext = nextMsg && (nextMsg.senderUsername || '').toLowerCase() === (msg.senderUsername || '').toLowerCase() && (new Date(nextMsg.sentAt) - msgDate < 300000);

        let groupClass = '';
        if (!sameSenderPrev && sameSenderNext) groupClass = 'group-top';
        else if (sameSenderPrev && sameSenderNext) groupClass = 'group-mid';
        else if (sameSenderPrev && !sameSenderNext) groupClass = 'group-end';
        else groupClass = 'group-end';

        const row = document.createElement('div');
        row.id = `msg-${msg.id}`;
        row.className = `chat-msg-row ${isSent ? 'sent' : 'received'} ${groupClass}`;

        const parsed = parseMessageBody(msg.body);
        const timeStr = msgDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

        let avatarElHtml = '';
        if (!isSent) {
            const showAvatar = !sameSenderNext;
            const partnerAvatar = (typeof getAvatarHtml === 'function') 
                ? getAvatarHtml(msg.senderAvatarId) 
                : `<div class="inbox-avatar-fallback">${(msg.senderUsername || 'SO').substring(0, 2).toUpperCase()}</div>`;
            avatarElHtml = `<div class="chat-msg-avatar ${showAvatar ? '' : 'avatar-hidden'}">${partnerAvatar}</div>`;
        }

        let replyHtml = '';
        if (parsed.replyTo) {
            replyHtml = `
                <div class="chat-bubble-reply-quote" onclick="window.scrollToParentMessage('${parsed.replyTo.id}')">
                    <span class="chat-bubble-reply-sender">@${escapeHTML(parsed.replyTo.sender)}</span>
                    <span class="chat-bubble-reply-body">${escapeHTML(parsed.replyTo.text)}</span>
                </div>
            `;
        }

        let bubbleContent = '';
        if (parsed.isHeart || parsed.text === 'heart') {
            bubbleContent = `
                <div style="display:flex; align-items:center; justify-content:center; padding: 0.2rem 0;">
                    <svg viewBox="0 0 24 24" width="42" height="42" fill="var(--peach)" style="filter: drop-shadow(0 2px 8px rgba(194,91,116,0.35));">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </div>
            `;
        } else {
            bubbleContent = `
                ${replyHtml}
                <div class="chat-bubble-text">${escapeHTML(parsed.text)}</div>
            `;
        }

        let reactionBadgeHtml = '';
        if (parsed.reaction === 'heart') {
            reactionBadgeHtml = `
                <div class="chat-bubble-reaction-badge" onclick="event.stopPropagation(); window.toggleMessageReaction('${msg.id}')" title="Heart reaction">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="var(--peach)"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
            `;
        }

        const isLastMsg = idx === messages.length - 1;
        let seenStatusHtml = '';
        if (isSent && isLastMsg) {
            seenStatusHtml = `<div class="chat-msg-seen-status ${msg.isRead ? 'seen' : ''}">${msg.isRead ? 'Seen' : 'Delivered'}</div>`;
        }

        row.innerHTML = `
            ${avatarElHtml}
            <div class="chat-bubble-container">
                <div class="chat-bubble-actions">
                    <button class="btn-bubble-action" onclick="window.toggleMessageReaction('${msg.id}')" title="Heart" aria-label="Heart reaction">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button class="btn-bubble-action" onclick="window.setReplyTarget('${msg.id}')" title="Reply" aria-label="Reply">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>
                    </button>
                </div>
                <div class="chat-bubble" ondblclick="window.handleBubbleDoubleClick('${msg.id}', this)" title="${timeStr}">
                    ${bubbleContent}
                    ${reactionBadgeHtml}
                </div>
                ${seenStatusHtml}
            </div>
        `;

        feed.appendChild(row);

        const bubble = row.querySelector('.chat-bubble');
        if (bubble) {
            let startX = 0, currentX = 0, isSwiping = false;
            bubble.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                bubble.style.transition = 'none';
            }, { passive: true });
            bubble.addEventListener('touchmove', (e) => {
                currentX = e.touches[0].clientX;
                const diffX = currentX - startX;
                if (diffX > 0) {
                    isSwiping = true;
                    bubble.style.transform = `translateX(${Math.min(diffX, 55)}px)`;
                }
            }, { passive: true });
            bubble.addEventListener('touchend', () => {
                bubble.style.transition = 'transform 0.25s cubic-bezier(0.1, 0.8, 0.2, 1)';
                const diffX = currentX - startX;
                if (isSwiping && diffX > 40) {
                    window.setReplyTarget(msg.id, msg.senderUsername, parsed.text);
                    if (window.triggerHaptic) window.triggerHaptic('light');
                }
                bubble.style.transform = 'translateX(0)';
                startX = 0;
                currentX = 0;
                isSwiping = false;
            });
        }
    });

    if (isAtBottom || feed.innerHTML.includes('A silence hangs')) {
        feed.scrollTop = feed.scrollHeight;
    }
}

window.popHeartOnBubble = function(bubbleEl) {
    if (!bubbleEl) return;
    const pop = document.createElement('div');
    pop.className = 'chat-heart-pop-anim';
    pop.innerHTML = `<svg viewBox="0 0 24 24" width="48" height="48" fill="var(--peach)"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    bubbleEl.appendChild(pop);
    setTimeout(() => pop.remove(), 750);
};

window.handleBubbleDoubleClick = function(msgId, bubbleEl) {
    window.popHeartOnBubble(bubbleEl);
    window.toggleMessageReaction(msgId, 'heart');
};

window.clearReplyTarget = function() {
    window.activeChatReplyTarget = null;
    const bar = document.getElementById('chat-reply-preview-bar-el');
    if (bar) bar.classList.add('hidden');
};

window.setReplyTarget = function(msgId, senderUsername, messageText) {
    let sender = senderUsername;
    let text = messageText;
    if ((!sender || !text) && window.currentChatMessages) {
        const found = window.currentChatMessages.find(m => m.id === msgId);
        if (found) {
            sender = found.senderUsername;
            const parsed = parseMessageBody(found.body);
            text = parsed.isHeart ? 'Sent a heart' : parsed.text;
        }
    }
    if (!sender) return;
    window.activeChatReplyTarget = { id: msgId, sender: sender, text: text || 'whisper' };
    const bar = document.getElementById('chat-reply-preview-bar-el');
    const bodyEl = document.getElementById('chat-reply-body-el');
    const titleEl = document.getElementById('chat-reply-title-el');
    if (bar && bodyEl && titleEl) {
        titleEl.innerText = `Replying to @${sender}`;
        bodyEl.innerText = text || 'whisper';
        bar.classList.remove('hidden');
    }
    const textarea = document.getElementById('chat-input-textarea');
    if (textarea) textarea.focus();
};

window.scrollToParentMessage = function(msgId) {
    const target = document.getElementById(`msg-${msgId}`);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('chat-msg-flash');
        setTimeout(() => target.classList.remove('chat-msg-flash'), 1500);
    }
};

window.toggleMessageReaction = async function(msgId, forceReaction) {
    if (!sessionState.user || !window.activeChatPartner) return;
    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch(`/api/messages?username=${encodeURIComponent(window.activeChatPartner)}`, { headers });
        if (response.ok) {
            const data = await response.json();
            const msg = data.messages.find(m => m.id === msgId);
            if (msg) {
                const parsed = parseMessageBody(msg.body);
                let newReaction = null;
                if (forceReaction) {
                    newReaction = forceReaction;
                } else {
                    newReaction = parsed.reaction === 'heart' ? null : 'heart';
                }
                const updatedBody = JSON.stringify({
                    text: parsed.text,
                    replyTo: parsed.replyTo,
                    reaction: newReaction,
                    isHeart: parsed.isHeart
                });
                
                const patchResp = await fetch('/api/messages', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json', ...headers },
                    body: JSON.stringify({ messageId: msgId, newBody: updatedBody, reaction: newReaction })
                });
                if (patchResp.ok) {
                    if (window.triggerHaptic) window.triggerHaptic('selection');
                    await fetchChatMessages();
                }
            }
        }
    } catch (err) { console.error("Error toggling reaction:", err); }
};

window.handleComposerInput = function(textarea) {
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';

    const hasText = textarea.value.trim().length > 0;
    const heartBtn = document.getElementById('btn-composer-heart');
    const sendBtn = document.getElementById('btn-chat-send');
    if (heartBtn && sendBtn) {
        if (hasText) {
            heartBtn.style.display = 'none';
            sendBtn.style.display = 'block';
        } else {
            heartBtn.style.display = 'flex';
            sendBtn.style.display = 'none';
        }
    }
};

window.handleComposerKey = function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        window.sendDirectMessage();
    }
};

window.sendQuickHeart = async function() {
    if (!sessionState.user || !window.activeChatPartner) return;
    const heartBtn = document.getElementById('btn-composer-heart');
    if (heartBtn) heartBtn.style.transform = 'scale(1.35)';
    setTimeout(() => { if (heartBtn) heartBtn.style.transform = ''; }, 200);

    const heartPayload = JSON.stringify({
        text: 'heart',
        isHeart: true,
        replyTo: window.activeChatReplyTarget || null
    });
    window.clearReplyTarget();

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ recipientUsername: window.activeChatPartner, messageText: heartPayload })
        });
        if (response.ok) {
            if (window.triggerHaptic) window.triggerHaptic('light');
            await fetchChatMessages();
            window.loadInbox();
        }
    } catch(err) {
        console.error("Error sending quick heart:", err);
    }
};

window.sendDirectMessage = async function() {
    if (!sessionState.user || !window.activeChatPartner) return;
    const textarea = document.getElementById('chat-input-textarea');
    if (!textarea) return;
    const text = textarea.value.trim();
    if (!text) return;
    const sendBtn = document.getElementById('btn-chat-send');
    if (sendBtn) sendBtn.disabled = true;

    let finalBody = text;
    if (window.activeChatReplyTarget) {
        finalBody = JSON.stringify({ text: text, replyTo: window.activeChatReplyTarget });
    }

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': sessionState.user.username,
                'X-Auth-Password-Hash': sessionState.user.passwordHash
            },
            body: JSON.stringify({ recipientUsername: window.activeChatPartner, messageText: finalBody })
        });
        if (response.ok) {
            window.clearReplyTarget();
            textarea.value = '';
            textarea.style.height = '24px';
            window.handleComposerInput(textarea);
            if (window.triggerHaptic) window.triggerHaptic('light');
            await fetchChatMessages();
            window.loadInbox();
        } else {
            alert(await parseErrorResponse(response, "Failed to send message."));
        }
    } catch (err) {
        console.error("Error sending direct message:", err);
    } finally {
        if (sendBtn) sendBtn.disabled = false;
    }
};

window.openNewWhisperModal = function() {
    const modal = document.getElementById('new-whisper-modal');
    const input = document.getElementById('new-whisper-search-input');
    const results = document.getElementById('new-whisper-results-el');
    if (modal) {
        modal.classList.add('active');
        if (input) {
            input.value = '';
            input.focus();
        }
        if (results) results.innerHTML = '<div style="text-align:center; padding:1.5rem; color:var(--ink-faded); font-size:0.85rem; font-style:italic;">Type a pen name or username to seek a soul...</div>';
    }
};

window.closeNewWhisperModal = function() {
    const modal = document.getElementById('new-whisper-modal');
    if (modal) modal.classList.remove('active');
};

window.handleNewWhisperSearch = function(query) {
    if (newWhisperSearchTimer) clearTimeout(newWhisperSearchTimer);
    const results = document.getElementById('new-whisper-results-el');
    if (!query || query.trim().length === 0) {
        if (results) results.innerHTML = '<div style="text-align:center; padding:1.5rem; color:var(--ink-faded); font-size:0.85rem; font-style:italic;">Type a pen name or username to seek a soul...</div>';
        return;
    }

    newWhisperSearchTimer = setTimeout(async () => {
        try {
            const resp = await fetch(`/api/users?q=${encodeURIComponent(query.trim())}`);
            if (resp.ok) {
                const data = await resp.json();
                const users = (data.users || []).filter(u => !sessionState.user || u.username !== sessionState.user.username);
                if (users.length === 0) {
                    results.innerHTML = '<div style="text-align:center; padding:1.5rem; color:var(--ink-faded); font-size:0.85rem; font-style:italic;">No wandering soul found with that name.</div>';
                    return;
                }
                results.innerHTML = users.map(u => {
                    const avatarHtml = (typeof getAvatarHtml === 'function') ? getAvatarHtml(u.avatarId) : `<div class="inbox-avatar-fallback">${(u.displayName || u.username).substring(0, 2).toUpperCase()}</div>`;
                    return `
                        <div class="new-whisper-user-item" onclick="window.selectNewWhisperUser('${escapeHTML(u.username)}')">
                            <div class="inbox-avatar">${avatarHtml}</div>
                            <div style="flex:1; min-width:0;">
                                <div style="font-family:'Cormorant Garamond',serif; font-size:1.05rem; font-weight:600; color:var(--ink); line-height:1.2;">${escapeHTML(u.displayName || u.username)}</div>
                                <div style="font-size:0.78rem; color:var(--ink-faded);">@${escapeHTML(u.username)}</div>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        } catch(e) {
            console.error("Error searching souls for whisper:", e);
        }
    }, 250);
};

window.selectNewWhisperUser = function(username) {
    window.closeNewWhisperModal();
    window.openChat(username);
};

window.startChatFromProfile = function() {
    if (!currentMemoryUser || !sessionState.user) return;
    const target = currentMemoryUser.username;
    if (window.location.pathname.includes('messages.html')) {
        window.openChat(target);
    } else {
        window.location.href = `messages.html?with=${encodeURIComponent(target)}`;
    }
};

window.initiatePrivateChat = function() {
    if (!sessionState.user) {
        alert("Please enter the house (login) to send whispers.");
        openAuthModal();
        return;
    }
    window.startChatFromProfile();
};

window.startDMPolling = function() {
    window.stopDMPolling();
    pollDMUpdates();
    dmInterval = setInterval(pollDMUpdates, 12000);
};

window.stopDMPolling = function() {
    if (dmInterval) {
        clearInterval(dmInterval);
        dmInterval = null;
    }
};

async function pollDMUpdates() {
    if (!sessionState.user) return;

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch('/api/messages?list=true', { headers });
        if (response.ok) {
            const data = await response.json();
            let totalUnread = 0;
            (data.inbox || []).forEach(conv => {
                totalUnread += conv.unreadCount || 0;
            });

            const unreadBadge = document.getElementById('messages-unread-badge-el');
            if (unreadBadge) {
                if (totalUnread > 0) {
                    unreadBadge.innerText = totalUnread;
                    unreadBadge.style.display = 'block';
                } else {
                    unreadBadge.style.display = 'none';
                }
            }

            if (window.location.pathname.includes('messages.html') || location.hash === '#messages') {
                window.cachedInboxList = (data.inbox || []).map(item => {
                    const parsed = parseMessageBody(item.body);
                    return { ...item, body: parsed.text, isHeart: parsed.isHeart };
                });
                const searchInput = document.getElementById('chat-search-input-el');
                if (!searchInput || !searchInput.value.trim()) {
                    renderInboxList(window.cachedInboxList);
                }
                if (window.activeChatPartner) {
                    await fetchChatMessages();
                }
            }
        }
    } catch (err) {
        console.error("Error polling DMs:", err);
    }
}

// --- Web Push Notifications Subscription ---
function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/\-/g, '+')
        .replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

async function subscribeUserToPush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !sessionState.user) {
        return;
    }

    try {
        // Register the background service worker
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker registered with scope:', registration.scope);

        // Fetch the VAPID public key from backend
        const keyRes = await fetch('/api/web-push-subscribe');
        if (!keyRes.ok) {
            console.warn('Failed to retrieve VAPID public key.');
            return;
        }
        const { publicKey } = await keyRes.json();
        if (!publicKey) {
            console.log('Web Push VAPID key is not configured on the server. Skipping subscription.');
            return;
        }

        // Wait for service worker to be ready
        await navigator.serviceWorker.ready;

        // Check if user is already subscribed
        let subscription = await registration.pushManager.getSubscription();

        if (!subscription) {
            // Request permission & subscribe
            const convertedVapidKey = urlBase64ToUint8Array(publicKey);
            subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: convertedVapidKey
            });
            console.log('Successfully subscribed device to Browser Push notifications.');
        }

        // Send subscription object to D1 backend to link with username
        const headers = {
            'Content-Type': 'application/json',
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };

        const subscribeRes = await fetch('/api/web-push-subscribe', {
            method: 'POST',
            headers,
            body: JSON.stringify({ subscription })
        });

        if (subscribeRes.ok) {
            console.log('Browser push subscription linked successfully with username:', sessionState.user.username);
        } else {
            console.error('Failed to link browser push subscription with backend.');
        }

    } catch (error) {
        console.error('Error establishing browser push subscription:', error);
    }
}
window.subscribeUserToPush = subscribeUserToPush;

// ═══════════════════════════════════════════════════════════════════════════
//  SOUL ODYSSEY — Progression Map
// ═══════════════════════════════════════════════════════════════════════════

const ODYSSEY_TIERS = [
    {
        title: 'Silent Observer',
        minPosts: 0,
        maxPosts: 0,
        req: '0 Writings',
        icon: `<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><line x1="1" y1="1" x2="23" y2="23" stroke-width="1.5"/><circle cx="12" cy="12" r="3"/></svg>`
    },
    {
        title: 'Whispering Shadow',
        minPosts: 1,
        maxPosts: 2,
        req: '1 – 2 Writings',
        icon: `<svg viewBox="0 0 24 24"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`
    },
    {
        title: 'Scribe of Solitude',
        minPosts: 3,
        maxPosts: 5,
        req: '3 – 5 Writings',
        icon: `<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`
    },
    {
        title: 'Weaver of Twilight',
        minPosts: 6,
        maxPosts: 10,
        req: '6 – 10 Writings',
        icon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    },
    {
        title: 'Archivist of Sorrows',
        minPosts: 11,
        maxPosts: 20,
        req: '11 – 20 Writings',
        icon: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="13" y2="11"/></svg>`
    },
    {
        title: 'Sovereign Raven',
        minPosts: 21,
        maxPosts: Infinity,
        req: '21+ Writings',
        icon: `<svg viewBox="0 0 24 24"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M3 20h18"/></svg>`
    }
];

function getOdysseyTierIndex(postsCount) {
    if (postsCount <= 0)  return 0;
    if (postsCount <= 2)  return 1;
    if (postsCount <= 5)  return 2;
    if (postsCount <= 10) return 3;
    if (postsCount <= 20) return 4;
    return 5;
}

function getOdysseyProgressPercent(postsCount, tierIndex) {
    const tier = ODYSSEY_TIERS[tierIndex];
    if (tierIndex === ODYSSEY_TIERS.length - 1) return 100; // max tier
    const nextTier = ODYSSEY_TIERS[tierIndex + 1];
    const rangeStart = tier.minPosts;
    const rangeEnd = nextTier.minPosts;
    const progress = ((postsCount - rangeStart) / (rangeEnd - rangeStart)) * 100;
    return Math.min(Math.max(progress, 0), 100);
}

window.openSoulOdyssey = function(userOverride) {
    const modal = document.getElementById('soul-odyssey-modal');
    if (!modal) return;

    // Use provided user or fall back to currently viewed memory room user
    const user = userOverride || currentMemoryUser;
    if (!user) {
        console.warn('Soul Odyssey: No user data available.');
        return;
    }

    const postsCount = user.postsCount || 0;
    const shards = calculateSilverShards(postsCount, user.totalLikes || 0);
    const currentTier = getOdysseyTierIndex(postsCount);
    const progressPercent = getOdysseyProgressPercent(postsCount, currentTier);

    // Update header
    const usernameEl = document.getElementById('odyssey-username-el');
    if (usernameEl) usernameEl.textContent = user.displayName || user.username;

    const shardsEl = document.getElementById('odyssey-shard-count');
    if (shardsEl) shardsEl.textContent = shards;

    // Render the track
    const track = document.getElementById('odyssey-track');
    if (!track) return;
    track.innerHTML = '';

    const isMobile = window.innerWidth <= 640;

    ODYSSEY_TIERS.forEach((tier, i) => {
        // Add connecting segment before each node (except first)
        if (i > 0) {
            const seg = document.createElement('div');
            seg.className = 'odyssey-segment';
            if (i <= currentTier) {
                seg.classList.add('completed');
            } else if (i === currentTier + 1) {
                seg.classList.add('active');
            } else {
                seg.classList.add('upcoming');
            }
            seg.innerHTML = '<div class="odyssey-segment-line"></div>';
            track.appendChild(seg);
        }

        // Node
        const node = document.createElement('div');
        node.className = 'odyssey-node';

        if (i < currentTier) {
            node.classList.add('completed');
        } else if (i === currentTier) {
            node.classList.add('active');
        } else {
            node.classList.add('locked');
        }

        // Build medallion
        let medallionInner = tier.icon;

        // Add badge for completed nodes
        if (i < currentTier) {
            medallionInner += `
                <span class="odyssey-check">
                    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                </span>`;
        }

        // Add lock for locked nodes
        if (i > currentTier) {
            medallionInner += `
                <span class="odyssey-lock">
                    <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>`;
        }

        // Add progress ring for active node
        if (i === currentTier) {
            const circumference = 2 * Math.PI * 36; // r=36 for 80px SVG
            const dashOffset = circumference - (circumference * progressPercent / 100);
            medallionInner += `
                <svg class="odyssey-progress-ring" viewBox="0 0 80 80">
                    <circle class="ring-bg" cx="40" cy="40" r="36" stroke-dasharray="${circumference}" stroke-dashoffset="0"/>
                    <circle class="ring-fill" cx="40" cy="40" r="36" stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"/>
                </svg>`;
        }

        if (isMobile) {
            // Mobile: horizontal row layout
            node.innerHTML = `
                <div class="odyssey-medallion">${medallionInner}</div>
                <div class="odyssey-node-info-mobile">
                    <span class="odyssey-tier-badge">Tier ${i + 1}</span>
                    <span class="odyssey-node-title">${tier.title}</span>
                    <span class="odyssey-node-req">${tier.req}</span>
                </div>`;
        } else {
            // Desktop: vertical column layout
            node.innerHTML = `
                <span class="odyssey-tier-badge">Tier ${i + 1}</span>
                <div class="odyssey-medallion">${medallionInner}</div>
                <span class="odyssey-node-title">${tier.title}</span>
                <span class="odyssey-node-req">${tier.req}</span>`;
        }

        track.appendChild(node);
    });

    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Auto-scroll track to center the active node (desktop horizontal)
    if (!isMobile) {
        const wrapper = document.getElementById('odyssey-scroll-wrapper');
        if (wrapper) {
            requestAnimationFrame(() => {
                const activeNode = track.querySelector('.odyssey-node.active');
                if (activeNode) {
                    const nodeCenter = activeNode.offsetLeft + activeNode.offsetWidth / 2;
                    const scrollTarget = nodeCenter - wrapper.clientWidth / 2;
                    wrapper.scrollTo({ left: Math.max(0, scrollTarget), behavior: 'smooth' });
                }
            });
        }
    }
};

window.closeSoulOdyssey = function() {
    const modal = document.getElementById('soul-odyssey-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
};

// Open Soul Odyssey for the logged-in user (from Soul Profile modal)
window.openSoulOdysseyOwn = async function() {
    if (!sessionState.user) {
        alert('You must be logged in to view your Soul Odyssey.');
        return;
    }

    try {
        const headers = {
            'X-Auth-Username': sessionState.user.username,
            'X-Auth-Password-Hash': sessionState.user.passwordHash
        };
        const response = await fetch(`/api/users?username=${encodeURIComponent(sessionState.user.username)}`, { headers });
        if (!response.ok) {
            alert('Could not load your soul data. Please try again.');
            return;
        }
        const data = await response.json();
        const user = data.user;

        // Close the profile modal first so odyssey opens cleanly on top
        closeProfileModal();

        // Open odyssey with the fetched user data
        openSoulOdyssey(user);
    } catch (err) {
        console.error('Error fetching own profile for Soul Odyssey:', err);
        alert('Something went wrong. Please try again.');
    }
};

// Close on overlay click (outside the chrome)
document.addEventListener('click', (e) => {
    const modal = document.getElementById('soul-odyssey-modal');
    if (modal && !modal.classList.contains('hidden') && e.target === modal) {
        closeSoulOdyssey();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('soul-odyssey-modal');
        if (modal && !modal.classList.contains('hidden')) {
            closeSoulOdyssey();
        }
    }
});

// Regenerate Soul Recovery Key from Profile Modal
window.triggerRegenerateRecoveryKey = async function() {
    if (!sessionState.user) return;
    
    const password = prompt("Enter your password to regenerate your Soul Recovery Key:");
    if (password === null) return; // User cancelled
    if (!password.trim()) {
        alert("Password cannot be empty.");
        return;
    }
    
    const btn = document.getElementById('btn-regenerate-recovery');
    if (btn) {
        btn.disabled = true;
        btn.innerText = "Generating...";
    }
    
    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'regenerate_recovery_key',
                username: sessionState.user.username,
                password: password
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            const newKey = data.recoveryKey;
            
            // Update the local sessionState user object
            sessionState.user.recoveryKey = newKey;
            saveSession();
            
            // Display the new recovery key in the text element
            const textEl = document.getElementById('profile-recovery-key-text');
            if (textEl) {
                textEl.innerText = newKey;
                textEl.style.color = 'var(--success)';
                setTimeout(() => { textEl.style.color = ''; }, 5000);
            }
            
            const warningEl = document.getElementById('profile-recovery-key-warning');
            if (warningEl) {
                warningEl.style.display = 'block';
            }
            
            alert("New Soul Recovery Key generated successfully! Please write it down safely.");
        } else {
            alert(await parseErrorResponse(response, "Failed to regenerate recovery key. Ensure your password is correct."));
        }
    } catch (e) {
        console.error("Error regenerating recovery key:", e);
        alert("Connection error. Please try again.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerText = "Generate New";
        }
    }
};

// ═══════════════════════════════════════════════════════════════════════════
//  Aesthetic Whisper Moods
// ═══════════════════════════════════════════════════════════════════════════

window.toggleChatMoodDropdown = function(event) {
    if (event) event.stopPropagation();
    const dropdown = document.getElementById('chat-mood-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
};

window.changeChatMood = function(moodName) {
    if (!window.activeChatPartner) return;
    
    // Close the dropdown
    const dropdown = document.getElementById('chat-mood-dropdown');
    if (dropdown) dropdown.classList.add('hidden');
    
    // Save to localStorage
    let moods = {};
    try {
        const stored = localStorage.getItem('ravenhouse_chat_moods');
        if (stored) moods = JSON.parse(stored);
    } catch (e) {
        console.error("Error reading stored chat moods:", e);
    }
    moods[window.activeChatPartner] = moodName;
    localStorage.setItem('ravenhouse_chat_moods', JSON.stringify(moods));
    
    // Apply to chat pane
    applyChatMood(moodName);
};

window.applyChatMood = function(moodName) {
    const activePane = document.getElementById('chat-active-pane-el');
    if (!activePane) return;
    
    // Remove any existing theme classes
    activePane.classList.remove('chat-theme-mist', 'chat-theme-raven', 'chat-theme-twilight', 'chat-theme-crimson');
    
    // Add the new theme class
    activePane.classList.add(`chat-theme-${moodName}`);
    
    // Set active class on dropdown options
    document.querySelectorAll('.chat-mood-option').forEach(opt => {
        if (opt.dataset.mood === moodName) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
};

// Close chat mood dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('chat-mood-dropdown');
    const btn = document.getElementById('btn-chat-mood-el');
    if (dropdown && !dropdown.classList.contains('hidden') && btn && !btn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add('hidden');
    }
});

/* ═══════════════════════════════════════════════════════════════════════════
   FATEHA FAZAL'S 21 SEPTEMBER BIRTHDAY COUNTDOWN & HELLO KITTY SPECIAL
   ═══════════════════════════════════════════════════════════════════════════ */

let fatehaCountdownInterval = null;
let isCelebrationPreviewActive = false;

window.initFatehaBirthdayCelebration = function() {
    // 1. Initialize Love Counter from storage and fetch latest global count
    const storedLove = localStorage.getItem('fateha_love_count');
    const loveCount = storedLove ? parseInt(storedLove, 10) : 136;
    const countEl = document.getElementById('fateha-love-count');
    if (countEl) countEl.textContent = loveCount;
    fetchGlobalLoveCount();
    setInterval(fetchGlobalLoveCount, 30000);

    // 2. Start Countdown Timer
    updateFatehaCountdown();
    if (fatehaCountdownInterval) clearInterval(fatehaCountdownInterval);
    fatehaCountdownInterval = setInterval(updateFatehaCountdown, 1000);

    // 3. Render Initial Birthday Wishes Board & Floating Stream
    renderFatehaWishes();
    renderFloatingWishes();
    fetchFatehaWishes();
    setInterval(fetchFatehaWishes, 45000);

    // 4. Initialize Background Girlypop Canvas
    initGirlypopCanvas();
};

async function fetchGlobalLoveCount() {
    try {
        const res = await fetch('/api/love');
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.count === 'number') {
            const currentLocal = parseInt(localStorage.getItem('fateha_love_count') || '136', 10);
            const best = Math.max(data.count, currentLocal);
            localStorage.setItem('fateha_love_count', best);
            const countEl = document.getElementById('fateha-love-count');
            if (countEl) countEl.textContent = best;
        }
    } catch (e) {
        // Quiet fallback if offline or local server without backend
    }
}

function getFatehaTargetDate() {
    const now = new Date();
    const currentYear = now.getFullYear();
    // September is month index 8 (0 = January ... 8 = September)
    let target = new Date(currentYear, 8, 21, 0, 0, 0);

    // If today is past September 21 23:59:59 this year, point to next year
    const endOfCurrentYearBday = new Date(currentYear, 8, 21, 23, 59, 59);
    if (now.getTime() > endOfCurrentYearBday.getTime()) {
        target = new Date(currentYear + 1, 8, 21, 0, 0, 0);
    }
    return target;
}

function updateFatehaCountdown() {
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

    // Update numbers with tick animation if changed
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
        // Force reflow
        void el.offsetWidth;
        el.classList.add('tick');
    }
}

let pendingLoveBatch = 0;
let loveSyncTimeout = null;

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
                    const currentLocal = parseInt(localStorage.getItem('fateha_love_count') || '136', 10);
                    const best = Math.max(data.count, currentLocal);
                    localStorage.setItem('fateha_love_count', best);
                    const countEl = document.getElementById('fateha-love-count');
                    if (countEl) countEl.textContent = best;
                }
            }
        } catch (err) {
            // Restore batch to retry next time
            pendingLoveBatch += toSend;
        }
    }, 300);
}

// ─── Interactive Love Burst ────────────────────────────────────────────────
window.sendFatehaLove = function(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // 1. Optimistic Local Increment
    const countEl = document.getElementById('fateha-love-count');
    let current = parseInt(localStorage.getItem('fateha_love_count') || '136', 10);
    current += 1;
    localStorage.setItem('fateha_love_count', current);
    if (countEl) {
        countEl.textContent = current;
        countEl.style.transform = 'scale(1.2)';
        setTimeout(() => { countEl.style.transform = 'scale(1)'; }, 200);
    }

    // 2. Play Melodic Audio Chime
    playCuteChime([523.25, 659.25, 783.99, 1046.50]); // C5 - E5 - G5 - C6

    // 3. Spawn Floating Paper Petals
    const originX = e && e.clientX ? e.clientX : window.innerWidth / 2;
    const originY = e && e.clientY ? e.clientY : window.innerHeight / 2;
    spawnFlyingParticles(originX, originY);

    // 4. Batch & Sync Globally to Cloudflare D1 SQL
    syncLoveCountToServer(1);
};

// ─── Confetti Shower — Soft Sweet Paper Confetti ───────────────────────────
window.popBirthdayConfetti = function(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    playCuteChime([440, 554.37, 659.25, 880]); // A4 - C#5 - E5 - A5

    // Soft paper pastel tones: blush, rosewood, milk paper, petal pink, dusty rose
    const colors = ['#E4B1BD', '#DDA2B0', '#F2DDD9', '#E8C5BE', '#C25B74', '#F7EBE8', '#D996A5'];
    const originX = e && e.clientX ? e.clientX : window.innerWidth / 2;
    const originY = e && e.clientY ? e.clientY : window.innerHeight / 2;

    for (let i = 0; i < 40; i++) {
        createConfettiPiece(originX, originY, colors[Math.floor(Math.random() * colors.length)]);
    }
};

function createConfettiPiece(x, y, color) {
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
        vy += 0.4; // gravity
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

// ─── Preview Birthday Mode Toggle ──────────────────────────────────────────
window.toggleCelebrationPreview = function() {
    isCelebrationPreviewActive = !isCelebrationPreviewActive;
    const btn = document.getElementById('btn-toggle-celebrate-preview');
    if (btn) {
        btn.innerHTML = isCelebrationPreviewActive 
            ? '<svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> <span>Exit Birthday Mode</span>' 
            : '<svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> <span>Preview 21 Sept</span>';
    }

    if (isCelebrationPreviewActive) {
        window.popBirthdayConfetti();
        playCuteChime([523.25, 659.25, 783.99, 1046.50]);
    }
    updateFatehaCountdown();
};

// ─── Soft Melodic Web Audio Chime ──────────────────────────────────────────
function playCuteChime(freqs) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();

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
        // Audio playback gracefully optional
    }
}

// ─── Wishes Pinboard & Floating Stream Logic ─────────────────────────────────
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

let globalFatehaWishes = null;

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

function getFatehaWishes() {
    if (Array.isArray(globalFatehaWishes) && globalFatehaWishes.length > 0) {
        return globalFatehaWishes;
    }
    const raw = localStorage.getItem('fateha_birthday_wishes');
    if (!raw) return DEFAULT_FATEHA_WISHES;
    try {
        const parsed = JSON.parse(raw);
        return (Array.isArray(parsed) && parsed.length > 0) ? parsed : DEFAULT_FATEHA_WISHES;
    } catch (e) {
        return DEFAULT_FATEHA_WISHES;
    }
}

async function fetchFatehaWishes() {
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
                // Combine with default wishes if total count is small
                const combined = [...serverWishes];
                DEFAULT_FATEHA_WISHES.forEach(def => {
                    if (!combined.some(c => c.text === def.text)) {
                        combined.push(def);
                    }
                });
                globalFatehaWishes = combined;
                localStorage.setItem('fateha_birthday_wishes', JSON.stringify(combined));
                renderFatehaWishes();
                renderFloatingWishes();
                return;
            }
        }
    } catch (e) {
        // Fall back gracefully to cache or defaults if server unreachable
    }
}

function renderFatehaWishes() {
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

function renderFloatingWishes() {
    const row1 = document.getElementById('floating-wishes-row-1');
    const row2 = document.getElementById('floating-wishes-row-2');
    if (!row1 || !row2) return;

    const wishes = getFatehaWishes();
    if (!wishes || wishes.length === 0) return;

    // Distribute wishes across row 1 and row 2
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

    // Repeat items so the horizontal marquee loops smoothly
    const buildRowHtml = (items) => {
        let repeated = [...items];
        while (repeated.length < 6) {
            repeated = repeated.concat(items);
        }
        // Duplicate once more for seamless looping track
        repeated = repeated.concat(repeated);
        return repeated.map((w, i) => createCardHtml(w, i)).join('');
    };

    row1.innerHTML = buildRowHtml(list1);
    row2.innerHTML = buildRowHtml(list2);
}

window.openWishModal = function() {
    const modal = document.getElementById('fateha-wish-modal');
    if (modal) {
        modal.classList.remove('hidden');
        const nameInput = document.getElementById('wish-sender-name');
        if (nameInput && sessionState.user && !nameInput.value) {
            nameInput.value = sessionState.user.displayName || sessionState.user.username;
        }
        fetchFatehaWishes();
        renderFatehaWishes();
    }
};

window.closeWishModal = function() {
    const modal = document.getElementById('fateha-wish-modal');
    if (modal) modal.classList.add('hidden');
};

window.submitFatehaWish = async function(e) {
    e.preventDefault();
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

    // Optimistically update local stream and cache immediately
    const wishes = getFatehaWishes();
    wishes.unshift(newWish);
    globalFatehaWishes = wishes;
    localStorage.setItem('fateha_birthday_wishes', JSON.stringify(wishes));

    nameInput.value = '';
    msgInput.value = '';
    renderFatehaWishes();
    renderFloatingWishes();

    window.closeWishModal();
    window.popBirthdayConfetti();
    playCuteChime([523.25, 659.25, 783.99, 1046.50]);

    // Send to Cloudflare D1 SQL backend for global storage
    try {
        const headers = { 'Content-Type': 'application/json' };
        if (sessionState.user) {
            headers['X-Auth-Username'] = sessionState.user.username;
            headers['X-Auth-Password-Hash'] = sessionState.user.passwordHash;
        }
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
};

// ─── Ticker & Navigation Helpers ───────────────────────────────────────────
window.scrollToCountdown = function() {
    const el = document.getElementById('fateha-birthday-celebration');
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
};

window.dismissTicker = function() {
    const ticker = document.getElementById('hk-birthday-ticker');
    if (ticker) ticker.style.display = 'none';
};

// ─── Ambient Canvas Particle Engine ────────────────────────────────────────
function initGirlypopCanvas() {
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

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[m]));
}

// ═════════════════════════════════════════════════════════════════════
// SUBSTACK PUBLICATION & READER SUITE (DISPATCHES, RESTACK, SUBSCRIBE)
// ═════════════════════════════════════════════════════════════════════

window.handleSubstackSubscribe = function(event) {
    if (event) event.preventDefault();
    const input = document.getElementById('substack-email-input');
    const email = (input ? input.value : '').trim().toLowerCase();
    const footnote = document.getElementById('substack-footnote');

    if (!email || !email.includes('@') || !email.includes('.')) {
        alert("Please enter a valid email address.");
        return;
    }

    try {
        const subs = JSON.parse(localStorage.getItem('raven_dispatches_subscribers') || '[]');
        if (!subs.includes(email)) {
            subs.push(email);
            localStorage.setItem('raven_dispatches_subscribers', JSON.stringify(subs));
        }
    } catch(e) {}

    if (input) input.value = '';
    if (footnote) {
        footnote.innerHTML = '<span style="color:var(--success);font-weight:600;">✦ You are subscribed to Letters from Raven House. Welcome to the quiet parlour.</span>';
    } else {
        alert("✦ You are subscribed to Letters from Raven House!");
    }
};

window.isAuthorSubscribed = function(authorUsername) {
    if (!authorUsername) return false;
    try {
        const subs = JSON.parse(localStorage.getItem('raven_author_subscriptions') || '[]');
        return subs.includes(authorUsername.toLowerCase());
    } catch(e) {
        return false;
    }
};

window.toggleAuthorSubscription = function(authorUsername, authorName) {
    if (!authorUsername) return;
    const key = authorUsername.toLowerCase();
    try {
        let subs = JSON.parse(localStorage.getItem('raven_author_subscriptions') || '[]');
        const isSubbed = subs.includes(key);
        if (isSubbed) {
            subs = subs.filter(u => u !== key);
            localStorage.setItem('raven_author_subscriptions', JSON.stringify(subs));
        } else {
            subs.push(key);
            localStorage.setItem('raven_author_subscriptions', JSON.stringify(subs));
        }

        const btn = document.getElementById(`btn-author-sub-${authorUsername}`);
        if (btn) {
            const nextSubbed = !isSubbed;
            btn.textContent = nextSubbed ? 'Subscribed' : 'Subscribe';
            btn.classList.toggle('subscribed', nextSubbed);
        }

        alert(isSubbed 
            ? `✦ Unsubscribed from ${authorName || authorUsername}'s dispatches.` 
            : `✦ Subscribed to ${authorName || authorUsername}'s dispatches in Raven House.`);
    } catch(e) {}
};

window.restackDetailPost = function(postId, title, author) {
    const postUrl = window.location.origin + window.location.pathname + `?post=${encodeURIComponent(postId)}`;
    const restackText = `✦ RESTACK FROM RAVEN HOUSE\n"${title}" by ${author}\nRead piece: ${postUrl}`;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(restackText).then(() => {
            alert("✦ Restacked! Quote & link copied to clipboard. You can paste it into Whispers or pen it on your Writing Desk.");
        }).catch(() => {
            alert(`✦ Restacked: "${title}" by ${author}`);
        });
    } else {
        alert(`✦ Restacked: "${title}" by ${author}`);
    }
};

window.shareDetailPost = function(postId, title) {
    const postUrl = window.location.origin + window.location.pathname + `?post=${encodeURIComponent(postId)}`;
    if (navigator.share) {
        navigator.share({
            title: title || 'Raven House',
            text: `Read "${title}" on Raven House`,
            url: postUrl
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(postUrl).then(() => {
            alert("✦ Link to piece copied to clipboard!");
        });
    } else {
        prompt("Copy link:", postUrl);
    }
};


