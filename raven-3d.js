/* ═══════════════════════════════════════════════════════════════════════════
   RAVEN HOUSE · 3D SCROLL & KINETIC RAVEN CRAFT ENGINE
   Inspired by: impeccable.style
   Physical realism · Anti-slop · Tactile 3D Books · Flapping Ravens · Fluttering Parchment
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // State Management
  const State = {
    mode: localStorage.getItem('raven_3d_mode') || 'dynamic', // 'dynamic' | 'subtle' | 'still'
    soundEnabled: localStorage.getItem('raven_sound_enabled') === 'true',
    isReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    scrollY: window.scrollY || window.pageYOffset,
    targetScrollY: window.scrollY || window.pageYOffset,
    scrollVelocity: 0,
    lastScrollTime: performance.now(),
    mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2, normX: 0, normY: 0 },
    activeRavens: [],
    perchedRavens: [],
    books: [],
    parchments: [],
    interactiveCards: [],
    audioCtx: null
  };

  /* ─── WEB AUDIO SYNTHESIZER (ZERO-ASSET ORGANIC SFX) ───────────────────── */
  function getAudioContext() {
    if (!State.audioCtx && typeof (window.AudioContext || window.webkitAudioContext) !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      State.audioCtx = new AudioCtx();
    }
    if (State.audioCtx && State.audioCtx.state === 'suspended') {
      State.audioCtx.resume();
    }
    return State.audioCtx;
  }

  function playSoftWingWhoosh() {
    if (!State.soundEnabled || State.isReducedMotion) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      
      // Pink/Brown noise buffer for soft wing whoosh
      const bufferSize = ctx.sampleRate * 0.45;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 1.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, t);
      filter.frequency.exponentialRampToValueAtTime(380, t + 0.15);
      filter.frequency.exponentialRampToValueAtTime(90, t + 0.42);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.44);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(t);
      noise.stop(t + 0.45);
    } catch (e) {
      // Audio autoplay policy fail-safe
    }
  }

  function playPaperRustle() {
    if (!State.soundEnabled || State.isReducedMotion) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      const bufferSize = ctx.sampleRate * 0.28;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, t);
      filter.Q.setValueAtTime(1.8, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.04, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.27);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(t);
      noise.stop(t + 0.28);
    } catch (e) {
      // Fail-safe
    }
  }

  /* ─── RAVEN SVG VECTOR GRAPHICS ────────────────────────────────────────── */
  const RAVEN_IN_FLIGHT_SVG = `
    <svg class="flying-raven-svg" viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Tail Feathers -->
      <g class="raven-tail">
        <path d="M48 42 L38 68 L50 64 L62 68 L52 42 Z" fill="#141115"/>
        <path d="M42 45 L34 65 L46 62 Z" fill="#201A22" opacity="0.6"/>
        <path d="M58 45 L66 65 L54 62 Z" fill="#201A22" opacity="0.6"/>
      </g>
      <!-- Raven Body & Head -->
      <g class="raven-body">
        <path d="M42 22 C42 16 46 10 50 4 C54 10 58 16 58 22 C61 30 58 44 50 46 C42 44 39 30 42 22 Z" fill="#151216"/>
        <!-- Beak -->
        <path d="M50 4 L48 0 L52 0 Z" fill="#0C0A0D"/>
        <!-- Eye Sheen -->
        <circle cx="48.5" cy="8.5" r="0.75" fill="#D996A5" opacity="0.7"/>
        <circle cx="51.5" cy="8.5" r="0.75" fill="#D996A5" opacity="0.7"/>
        <!-- Chest Plumage Details -->
        <path d="M47 18 Q50 24 53 18" stroke="#2B212E" stroke-width="0.8" fill="none"/>
        <path d="M46 25 Q50 31 54 25" stroke="#2B212E" stroke-width="0.8" fill="none"/>
      </g>
      <!-- Left Wing with Primary/Secondary Feathers -->
      <g class="raven-wing-left">
        <path d="M44 26 C32 18 18 14 2 10 C0 14 4 18 10 24 C14 27 24 33 34 36 C39 37 42 34 44 26 Z" fill="#161318"/>
        <!-- Feather Tips -->
        <path d="M2 10 L-6 12 L4 16 L-2 19 L8 22 Z" fill="#120F14"/>
        <path d="M12 18 C20 22 28 26 36 29" stroke="#2B212E" stroke-width="0.7" fill="none"/>
      </g>
      <!-- Right Wing with Primary/Secondary Feathers -->
      <g class="raven-wing-right">
        <path d="M56 26 C68 18 82 14 98 10 C100 14 96 18 90 24 C86 27 76 33 66 36 C61 37 58 34 56 26 Z" fill="#161318"/>
        <!-- Feather Tips -->
        <path d="M98 10 L106 12 L96 16 L102 19 L92 22 Z" fill="#120F14"/>
        <path d="M88 18 C80 22 72 26 64 29" stroke="#2B212E" stroke-width="0.7" fill="none"/>
      </g>
    </svg>
  `;

  const RAVEN_PERCHED_SVG = `
    <svg class="perched-raven-svg" viewBox="0 0 50 45" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 36 L12 43 M24 36 L22 43" stroke="#100D12" stroke-width="2" stroke-linecap="round"/>
      <!-- Body & Tail -->
      <path d="M16 16 C16 10 20 6 25 3 C27 2 30 2 31 4 C31 5 28 8 28 11 C32 14 36 20 33 29 C31 34 26 37 20 36 C17 35 15 32 16 16 Z" fill="#151216"/>
      <!-- Folded Wing -->
      <path d="M22 14 C28 18 34 24 33 33 C28 35 23 31 20 24 C19 20 20 16 22 14 Z" fill="#201A22"/>
      <path d="M24 17 C28 22 31 28 30 33" stroke="#2E2331" stroke-width="0.8" fill="none"/>
      <!-- Beak -->
      <path d="M31 4 L38 5 L31 7 Z" fill="#0C0A0D"/>
      <!-- Intelligent Eye -->
      <circle cx="27.5" cy="6.5" r="1" fill="#C25B74"/>
      <!-- Tail Extension -->
      <path d="M18 32 L10 44 L15 44 L22 35 Z" fill="#120F14"/>
    </svg>
  `;

  const FEATHER_SVG = `
    <svg class="raven-feather-svg" viewBox="0 0 30 45" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 2 C24 10 26 28 15 43 C4 28 6 10 15 2 Z" fill="#161318" opacity="0.88"/>
      <path d="M15 2 L15 44" stroke="#2F2533" stroke-width="0.8"/>
      <path d="M15 12 Q20 14 24 18 M15 18 Q21 21 24 26 M15 24 Q20 27 22 33" stroke="#251E28" stroke-width="0.5"/>
      <path d="M15 12 Q10 14 6 18 M15 18 Q9 21 6 26 M15 24 Q10 27 8 33" stroke="#251E28" stroke-width="0.5"/>
    </svg>
  `;

  /* ─── RAVEN FLIGHT STAGE SETUP ─────────────────────────────────────────── */
  let flightStage = null;

  function ensureFlightStage() {
    if (!flightStage) {
      flightStage = document.getElementById('raven-flight-stage');
      if (!flightStage) {
        flightStage = document.createElement('div');
        flightStage.id = 'raven-flight-stage';
        flightStage.className = 'raven-flight-stage';
        flightStage.setAttribute('aria-hidden', 'true');
        document.body.appendChild(flightStage);
      }
    }
    return flightStage;
  }

  /* ─── SPAWN A FLYING RAVEN ─────────────────────────────────────────────── */
  function spawnRaven(options = {}) {
    if (State.mode === 'still' || State.isReducedMotion) return;
    const stage = ensureFlightStage();

    const isTapSpawn = options.isTap;
    const startX = options.startX !== undefined ? options.startX : (Math.random() > 0.5 ? -100 : window.innerWidth + 100);
    const startY = options.startY !== undefined ? options.startY : (Math.random() * (window.innerHeight * 0.7) + 50);

    // Flight target & trajectory in 3D
    let endX, endY, startZ, endZ, duration;

    if (isTapSpawn) {
      // Launch upwards and bank towards left or right horizon in deep 3D
      const toLeft = startX > window.innerWidth / 2;
      endX = toLeft ? -150 : window.innerWidth + 150;
      endY = Math.max(-100, startY - 350 - Math.random() * 200);
      startZ = 80;  // Starts close to user screen
      endZ = -450;  // Soars into the distant foggy horizon
      duration = 2400 + Math.random() * 800;
    } else {
      // Ambient or scroll swoop across the screen
      const flyingRight = startX < window.innerWidth / 2;
      endX = flyingRight ? window.innerWidth + 120 : -120;
      endY = startY + (Math.random() * 200 - 100);
      startZ = Math.random() * -300 - 50;
      endZ = startZ + (Math.random() * 300 - 100);
      duration = 3200 + Math.random() * 1200;
    }

    const el = document.createElement('div');
    el.className = 'flying-raven-entity';
    if (startZ > 0) el.classList.add('soaring-close');
    el.innerHTML = RAVEN_IN_FLIGHT_SVG;
    stage.appendChild(el);

    const raven = {
      el,
      startTime: performance.now(),
      duration,
      startX,
      startY,
      startZ,
      endX,
      endY,
      endZ,
      controlX: (startX + endX) / 2 + (Math.random() * 200 - 100),
      controlY: Math.min(startY, endY) - 120 - Math.random() * 150,
      flapSpeed: isTapSpawn ? 0.22 : 0.36
    };

    // Adjust wing flap speed
    const wings = el.querySelectorAll('.raven-wing-left, .raven-wing-right');
    wings.forEach(w => {
      w.style.animationDuration = `${raven.flapSpeed}s`;
    });

    State.activeRavens.push(raven);
    playSoftWingWhoosh();

    return raven;
  }

  /* ─── SPAWN FEATHER PARTICLES ───────────────────────────────────────────── */
  function spawnFeatherBurst(x, y, count = 5) {
    if (State.mode === 'still' || State.isReducedMotion) return;
    const stage = ensureFlightStage();

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'raven-feather-particle';
      p.innerHTML = FEATHER_SVG;
      stage.appendChild(p);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 45 + 20;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed - 15;
      const rotZ = Math.random() * 360;
      const rotSpeed = (Math.random() - 0.5) * 8;
      const scale = Math.random() * 0.4 + 0.6;

      const particle = {
        el: p,
        x,
        y,
        vx,
        vy,
        rotZ,
        rotSpeed,
        scale,
        opacity: 1,
        startTime: performance.now(),
        duration: 1800 + Math.random() * 1200
      };

      animateParticle(particle);
    }
  }

  function animateParticle(p) {
    function step(now) {
      const elapsed = now - p.startTime;
      const progress = elapsed / p.duration;

      if (progress >= 1) {
        if (p.el.parentNode) p.el.parentNode.removeChild(p.el);
        return;
      }

      // Air resistance and drift
      p.vx *= 0.96;
      p.vy += 0.25; // gentle gravity
      p.vy *= 0.97;
      p.x += p.vx;
      p.y += p.vy + Math.sin(progress * 10) * 0.5; // fluttering sway
      p.rotZ += p.rotSpeed;
      p.opacity = 1 - Math.pow(progress, 1.8);

      p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 20px) rotateZ(${p.rotZ}deg) rotateX(${Math.sin(progress * 6) * 35}deg) scale(${p.scale})`;
      p.el.style.opacity = p.opacity;

      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ─── TAP RIPPLE EFFECT ─────────────────────────────────────────────────── */
  function spawnTapRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'tap-sanctuary-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    document.body.appendChild(ripple);
    setTimeout(() => {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 800);
  }

  /* ─── 3D BOOK INSPECTOR MODAL ───────────────────────────────────────────── */
  const BOOK_CONTENT = {
    chronicles: {
      title: 'Sanctuary Chronicles',
      tag: 'Volume I · The Threshold',
      left: `
        <span class="parchment-caption">PROLOGUE</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;margin-bottom:0.75rem;color:var(--ink);">The Art of Stillness</h3>
        <p style="font-family:'EB Garamond',serif;font-size:1.05rem;line-height:1.65;color:var(--ink-mid);margin-bottom:1rem;">
          "Enter gently. The world beyond this porch is frantic with deadlines, judgments, and noise. But here, within the paper walls of Raven House, every second is unwound."
        </p>
        <p style="font-family:'EB Garamond',serif;font-size:1.02rem;line-height:1.65;color:var(--ink-mid);">
          "We collect words like pressed rosebuds between heavy pages. Nothing written here is ever too small to matter."
        </p>
      `,
      right: `
        <span class="parchment-caption">EPIGRAPH</span>
        <blockquote style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;line-height:1.55;color:var(--peach);margin:1.5rem 0;border-left:2px solid var(--peach-border);padding-left:1rem;">
          "The ravens do not hurry their wings; they catch the thermal and let the quiet wind do the work."
        </blockquote>
        <div style="margin-top:auto;text-align:right;">
          <button class="btn-card-action" onclick="closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-weight:600;cursor:pointer;">
            Close Folio
          </button>
        </div>
      `
    },
    poet: {
      title: 'Anthology of Whispers',
      tag: 'The Parlour · Room No. 1',
      left: `
        <span class="parchment-caption">FRAGMENT XVII</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;margin-bottom:0.75rem;color:var(--ink);">Midnight Rainfall</h3>
        <p style="font-family:'EB Garamond',serif;font-size:1.05rem;line-height:1.7;color:var(--ink-mid);">
          The rain does not ask why it falls,<br>
          It simply yields to the pull of the earth,<br>
          Washing away the dust on the glass.<br>
          If only my mind could find such relief,<br>
          Flowing down the dark gutters,<br>
          Leaving behind only clean surfaces<br>
          And the smell of damp pine.
        </p>
      `,
      right: `
        <span class="parchment-caption">MARGINALIA</span>
        <p style="font-family:'Special Elite',monospace;font-size:0.92rem;line-height:1.6;color:var(--ink-faded);margin-bottom:1.5rem;">
          [Written under lamplight while the house slept, listening to the chime of tin gutters outside the library.]
        </p>
        <div style="margin-top:auto;text-align:right;">
          <button class="btn-card-action" onclick="closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-weight:600;cursor:pointer;">
            Close Folio
          </button>
        </div>
      `
    },
    yearners: {
      title: 'The Yearner\'s Codex',
      tag: 'Rosewood Attic · Room No. 5',
      left: `
        <span class="parchment-caption">URDU GHAZAL SELECTION</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.55rem;margin-bottom:0.5rem;color:var(--ink);">Kashmakash</h3>
        <p style="font-family:'Noto Nastaliq Urdu',serif;font-size:1.35rem;line-height:2.2;direction:rtl;color:var(--peach);margin:1.2rem 0;">
          عمر گزری ہے اسی کشمکش میں<br>
          نہ دل سنبھل سکا نہ ہوش رہا
        </p>
        <p style="font-family:'EB Garamond',serif;font-size:1.02rem;line-height:1.6;color:var(--ink-mid);font-style:italic;">
          "A lifetime was spent in this yearning conflict — neither could the heart be pacified, nor could consciousness remain."
        </p>
      `,
      right: `
        <span class="parchment-caption">ATTIC REFLECTION</span>
        <p style="font-family:'EB Garamond',serif;font-size:1.05rem;line-height:1.65;color:var(--ink-mid);margin-bottom:1.5rem;">
          In the Rosewood Attic, yearning is not treated as sorrow, but as sacred proof that the spirit refuses to settle for the mundane.
        </p>
        <div style="margin-top:auto;text-align:right;">
          <button class="btn-card-action" onclick="closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-weight:600;cursor:pointer;">
            Close Codex
          </button>
        </div>
      `
    }
  };

  let bookModal = null;

  function ensureBookModal() {
    if (!bookModal) {
      bookModal = document.createElement('div');
      bookModal.className = 'book-modal-backdrop';
      bookModal.id = 'book-inspector-modal';
      bookModal.innerHTML = `
        <div class="book-spread-container" onclick="event.stopPropagation()">
          <button class="book-spread-close" onclick="closeBookModal()" aria-label="Close book">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div class="book-page-half book-page-left" id="book-modal-page-left"></div>
          <div class="book-page-half book-page-right" id="book-modal-page-right"></div>
        </div>
      `;
      bookModal.addEventListener('click', closeBookModal);
      document.body.appendChild(bookModal);

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bookModal.classList.contains('is-open')) {
          closeBookModal();
        }
      });
    }
    return bookModal;
  }

  window.openBookInspector = function (bookKey = 'chronicles') {
    const modal = ensureBookModal();
    const data = BOOK_CONTENT[bookKey] || BOOK_CONTENT.chronicles;
    document.getElementById('book-modal-page-left').innerHTML = data.left;
    document.getElementById('book-modal-page-right').innerHTML = data.right;
    modal.classList.add('is-open');
    playPaperRustle();
  };

  window.closeBookModal = function () {
    if (bookModal) {
      bookModal.classList.remove('is-open');
      playPaperRustle();
    }
  };

  /* ─── BUILD 3D BOOKS IN SECTIONS ────────────────────────────────────────── */
  function inject3DBooks() {
    // Book 1: Hero / Threshold
    const heroContent = document.querySelector('#hero .hero-content');
    if (heroContent && !document.getElementById('book-hero-chronicles')) {
      const bookWrap = document.createElement('div');
      bookWrap.className = 'book-3d-anchor';
      bookWrap.id = 'book-hero-chronicles';
      bookWrap.innerHTML = `
        <div class="book-3d-wrap" onclick="openBookInspector('chronicles')" title="Click to inspect Sanctuary Chronicles">
          <div class="book-3d-shadow"></div>
          <div class="book-3d">
            <div class="book-cover-front">
              <div class="book-cover-inlay"></div>
              <div class="book-specular"></div>
              <div class="book-cover-tag">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 2L15 9H22L16 13L18 20L12 16L6 20L8 13L2 9H9L12 2Z"/></svg>
                <span>Folio No. 0</span>
              </div>
              <div>
                <div class="book-cover-title">Sanctuary Chronicles</div>
                <div class="book-cover-sub">The Threshold Archive</div>
              </div>
              <div class="book-cover-seal">
                <svg viewBox="0 0 30 20" width="22" height="14" fill="none"><path d="M15 10C10 5 2 4 2 8s8 5 13 2z" fill="currentColor" opacity="0.45"/><path d="M15 10c5-5 13-6 13-2s-8 5-13 2z" fill="currentColor" opacity="0.4"/><circle cx="15" cy="10" r="2.5" fill="currentColor"/></svg>
              </div>
            </div>
            <div class="book-spine">
              <div class="book-spine-text">Sanctuary · Vol I</div>
            </div>
            <div class="book-pages-right"></div>
            <div class="book-ribbon"></div>
          </div>
        </div>
      `;
      heroContent.appendChild(bookWrap);
    }

    // Book 2: Yearner's Corner (Attic)
    const yearnersSection = document.getElementById('yearners');
    if (yearnersSection && !document.getElementById('book-yearners-codex')) {
      const yearnerHeader = yearnersSection.querySelector('.section-header') || yearnersSection.firstElementChild;
      if (yearnerHeader) {
        const bookAnchor = document.createElement('div');
        bookAnchor.className = 'book-3d-anchor';
        bookAnchor.id = 'book-yearners-codex';
        bookAnchor.innerHTML = `
          <div class="book-3d-wrap" onclick="openBookInspector('yearners')" title="Click to inspect Yearner's Codex">
            <div class="book-3d-shadow"></div>
            <div class="book-3d">
              <div class="book-cover-front" style="background: linear-gradient(135deg, #FFFDFD 0%, #F5E8E4 100%); border-color: var(--peach-border);">
                <div class="book-cover-inlay"></div>
                <div class="book-specular"></div>
                <div class="book-cover-tag">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  <span>Rosewood Codex</span>
                </div>
                <div>
                  <div class="book-cover-title">The Yearner's Codex</div>
                  <div class="book-cover-sub">Classical Urdu & Sufi Longing</div>
                </div>
                <div class="book-cover-seal">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                </div>
              </div>
              <div class="book-spine">
                <div class="book-spine-text">Longing · 1904</div>
              </div>
              <div class="book-pages-right"></div>
              <div class="book-ribbon"></div>
            </div>
          </div>
        `;
        yearnerHeader.appendChild(bookAnchor);
      }
    }
  }

  /* ─── INJECT PERCHED RAVENS ON SECTION HEADERS ──────────────────────────── */
  function injectPerchedRavens() {
    const targets = [
      { selector: '#threshold .threshold-rule', label: 'Tap to startle raven' },
      { selector: '#sanctuary .section-header', label: 'Sanctuary Sentinel' },
      { selector: '#writer .section-header', label: 'Quill Raven' }
    ];

    targets.forEach((t, idx) => {
      const parent = document.querySelector(t.selector);
      if (parent && !parent.querySelector('.perched-raven-trigger')) {
        const trigger = document.createElement('div');
        trigger.className = 'perched-raven-trigger';
        trigger.id = `perched-raven-${idx}`;
        trigger.title = t.label;
        trigger.innerHTML = `
          ${RAVEN_PERCHED_SVG}
          <span class="perched-raven-badge">${t.label}</span>
        `;
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const rect = trigger.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          spawnRaven({ isTap: true, startX: cx, startY: cy });
          spawnFeatherBurst(cx, cy, 6);
          spawnTapRipple(cx, cy);

          // Subtle bounce and temporary hide
          trigger.style.transform = 'scale(0) translateY(-20px)';
          trigger.style.opacity = '0';
          setTimeout(() => {
            trigger.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.8s ease';
            trigger.style.transform = 'scale(1) translateY(0)';
            trigger.style.opacity = '1';
          }, 4500);
        });

        parent.appendChild(trigger);
        State.perchedRavens.push(trigger);
      }
    });
  }

  /* ─── INJECT FLOATING PARCHMENT MANUSCRIPTS ──────────────────────────────── */
  function injectParchmentSheets() {
    const sanctuarySec = document.getElementById('sanctuary');
    if (sanctuarySec && !document.getElementById('parchment-sheet-sanctuary')) {
      const sheet = document.createElement('div');
      sheet.className = 'parchment-3d-sheet';
      sheet.id = 'parchment-sheet-sanctuary';
      sheet.style.top = '140px';
      sheet.style.right = '4%';
      sheet.style.transform = 'rotateZ(4deg) translateZ(-40px)';
      sheet.innerHTML = `
        <div class="parchment-deckle-edge"></div>
        <span class="parchment-caption">LEAFLET · NO. 12</span>
        <p style="font-family:'EB Garamond',serif;font-size:0.95rem;line-height:1.5;margin-bottom:0.75rem;">
          "Some thoughts are too heavy to hold in closed fists. Set them down upon milk cotton paper, and watch the ink settle."
        </p>
        <span style="font-size:0.8rem;color:var(--peach);font-style:italic;">— Solitary Crow</span>
        <div class="parchment-seal">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
      `;
      sheet.addEventListener('click', () => {
        playPaperRustle();
        spawnFeatherBurst(sheet.getBoundingClientRect().left + 90, sheet.getBoundingClientRect().top + 100, 4);
      });
      sanctuarySec.style.position = 'relative';
      sanctuarySec.appendChild(sheet);
      State.parchments.push(sheet);
    }
  }

  /* ─── IMPECCABLE CRAFT INSTRUMENT STRIP (FLOATING TOOLBAR) ──────────────── */
  function injectCraftInstrumentStrip() {
    if (document.getElementById('ks-sanctuary-strip')) return;

    const strip = document.createElement('div');
    strip.id = 'ks-sanctuary-strip';
    strip.className = 'ks-sanctuary-strip';
    strip.setAttribute('role', 'toolbar');
    strip.setAttribute('aria-label', '3D Sanctuary Controls');

    strip.innerHTML = `
      <div class="ks-strip-content">
        <button class="ks-strip-btn ${State.mode === 'dynamic' ? 'is-active' : ''}" id="btn-toggle-flight-mode" title="Toggle 3D Flight Intensity">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2L15 9H22L16 13L18 20L12 16L6 20L8 13L2 9H9L12 2Z"/></svg>
          <span class="label-full">Flight: </span><span id="label-flight-mode">${State.mode === 'dynamic' ? 'Active' : 'Still'}</span>
        </button>

        <button class="ks-strip-btn" id="btn-summon-raven" title="Summon a soaring black raven">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
          <span>Summon Raven</span>
        </button>

        <div class="ks-strip-sep" aria-hidden="true"></div>

        <button class="ks-strip-btn ${State.soundEnabled ? 'is-active' : ''}" id="btn-toggle-sound" title="Toggle gentle wing & paper rustle sounds">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="label-full">Rustle: </span><span id="label-sound-mode">${State.soundEnabled ? 'On' : 'Mute'}</span>
        </button>
      </div>

      <button class="ks-strip-toggle" id="btn-collapse-strip" aria-label="Collapse 3D Controls" title="Collapse / Expand Controls">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
    `;

    document.body.appendChild(strip);

    // Event handlers
    const btnFlight = document.getElementById('btn-toggle-flight-mode');
    const labelFlight = document.getElementById('label-flight-mode');
    btnFlight.addEventListener('click', () => {
      State.mode = State.mode === 'dynamic' ? 'still' : 'dynamic';
      localStorage.setItem('raven_3d_mode', State.mode);
      btnFlight.classList.toggle('is-active', State.mode === 'dynamic');
      labelFlight.textContent = State.mode === 'dynamic' ? 'Active' : 'Still';
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    });

    const btnSummon = document.getElementById('btn-summon-raven');
    btnSummon.addEventListener('click', () => {
      const x = window.innerWidth * 0.5 + (Math.random() * 200 - 100);
      const y = window.innerHeight * 0.6;
      spawnRaven({ isTap: true, startX: x, startY: y });
      spawnFeatherBurst(x, y, 7);
      spawnTapRipple(x, y);
    });

    const btnSound = document.getElementById('btn-toggle-sound');
    const labelSound = document.getElementById('label-sound-mode');
    btnSound.addEventListener('click', () => {
      State.soundEnabled = !State.soundEnabled;
      localStorage.setItem('raven_sound_enabled', String(State.soundEnabled));
      btnSound.classList.toggle('is-active', State.soundEnabled);
      labelSound.textContent = State.soundEnabled ? 'On' : 'Mute';
      if (State.soundEnabled) {
        playPaperRustle();
      }
    });

    const btnCollapse = document.getElementById('btn-collapse-strip');
    btnCollapse.addEventListener('click', () => {
      strip.classList.toggle('is-minimized');
      const isMin = strip.classList.contains('is-minimized');
      btnCollapse.innerHTML = isMin
        ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>'
        : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    });
  }

  /* ─── 3D CARD INTERACTION & PLINTH TILT ─────────────────────────────────── */
  function setupInteractiveCards() {
    const selectors = [
      '.gallery-card',
      '.yearners-invitation-banner',
      '.circle-card',
      '.memory-card',
      '.reading-entry-card'
    ];

    document.querySelectorAll(selectors.join(',')).forEach((card) => {
      if (card.dataset.has3dTilt) return;
      card.dataset.has3dTilt = 'true';
      card.classList.add('card-3d-interactive');

      // Sheen overlay
      const sheen = document.createElement('div');
      sheen.className = 'card-3d-sheen';
      card.appendChild(sheen);

      card.addEventListener('pointermove', (e) => {
        if (State.mode === 'still' || State.isReducedMotion) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const normX = (x / rect.width) * 2 - 1;
        const normY = (y / rect.height) * 2 - 1;

        const rotX = -normY * 6; // Max 6 deg
        const rotY = normX * 6;

        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(12px)`;
        sheen.style.setProperty('--sheen-x', `${((normX + 1) / 2) * 100}%`);
        sheen.style.setProperty('--sheen-y', `${((normY + 1) / 2) * 100}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── GLOBAL TAP & CLICK LISTENER ───────────────────────────────────────── */
  function setupGlobalTapListener() {
    document.addEventListener('pointerdown', (e) => {
      // Don't trigger on interactive form controls or navigation buttons
      if (e.target.closest('button, input, textarea, a, select, .book-modal-backdrop, .ks-sanctuary-strip')) {
        return;
      }

      if (State.mode === 'still' || State.isReducedMotion) return;

      const x = e.clientX;
      const y = e.clientY;

      // Spawn a dynamic raven ascending from the tap point
      spawnRaven({ isTap: true, startX: x, startY: y });
      spawnFeatherBurst(x, y, 6);
      spawnTapRipple(x, y);
    }, { passive: true });
  }

  /* ─── MAIN 60FPS ANIMATION & SCROLL VELOCITY LOOP ───────────────────────── */
  let lastScrollCheck = 0;
  let scrollDeltaAccum = 0;

  function onScroll() {
    const now = performance.now();
    const currentY = window.scrollY || window.pageYOffset;
    const delta = currentY - State.scrollY;
    State.scrollY = currentY;
    State.scrollVelocity = delta;
    scrollDeltaAccum += Math.abs(delta);

    // If fast scrolling (speed > 80px), launch a raven soaring across!
    if (scrollDeltaAccum > 600 && now - lastScrollCheck > 1200) {
      scrollDeltaAccum = 0;
      lastScrollCheck = now;
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  window.addEventListener('pointermove', (e) => {
    State.mouse.x = e.clientX;
    State.mouse.y = e.clientY;
    State.mouse.normX = (e.clientX / window.innerWidth) * 2 - 1;
    State.mouse.normY = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  // Main Render Frame
  function tick(now) {
    // 1. Decay scroll velocity
    State.scrollVelocity *= 0.92;

    // 2. Animate Active Flying Ravens in 3D Space
    for (let i = State.activeRavens.length - 1; i >= 0; i--) {
      const r = State.activeRavens[i];
      const progress = (now - r.startTime) / r.duration;

      if (progress >= 1) {
        if (r.el.parentNode) r.el.parentNode.removeChild(r.el);
        State.activeRavens.splice(i, 1);
        continue;
      }

      // Quadratic Bezier interpolation in 3D (X, Y, Z)
      const t = progress;
      const invT = 1 - t;
      const curX = invT * invT * r.startX + 2 * invT * t * r.controlX + t * t * r.endX;
      const curY = invT * invT * r.startY + 2 * invT * t * r.controlY + t * t * r.endY;
      const curZ = invT * r.startZ + t * r.endZ;

      // Dynamic Banking Angles (Pitch, Yaw, Roll)
      const dx = 2 * (1 - t) * (r.controlX - r.startX) + 2 * t * (r.endX - r.controlX);
      const dy = 2 * (1 - t) * (r.controlY - r.startY) + 2 * t * (r.endY - r.controlY);
      const bankAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      const pitchAngle = Math.min(30, Math.max(-30, -dy * 0.08));

      // 3D Perspective scale
      const scale = Math.max(0.2, (curZ + 600) / 600);

      r.el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, ${curZ.toFixed(1)}px) rotateZ(${bankAngle.toFixed(1)}deg) rotateX(${pitchAngle.toFixed(1)}deg) scale(${scale.toFixed(2)})`;
    }

    // 3. Parallax tilt on floating books
    if (State.mode !== 'still') {
      const bookWraps = document.querySelectorAll('.book-3d-wrap');
      bookWraps.forEach(wrap => {
        const book = wrap.querySelector('.book-3d');
        if (!book) return;
        const rect = wrap.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        // Dynamic pitch based on scroll velocity and mouse position
        const pitchScroll = State.scrollVelocity * 0.25;
        const tiltX = (State.mouse.normY * -8 + pitchScroll).toFixed(2);
        const tiltY = (State.mouse.normX * 12 - 20).toFixed(2);

        book.style.transform = `rotateY(${tiltY}deg) rotateX(${tiltX}deg) translateZ(10px)`;
      });

      // 4. Parallax sway on floating parchment sheets
      State.parchments.forEach((sheet) => {
        const rect = sheet.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const windSway = Math.sin(now * 0.002) * 5 + State.scrollVelocity * 0.15;
        sheet.style.transform = `rotateZ(${(4 + windSway).toFixed(1)}deg) translateZ(-30px) translateY(${(State.scrollVelocity * 0.4).toFixed(1)}px)`;
      });
    }

    requestAnimationFrame(tick);
  }

  /* ─── INITIALIZATION ON DOM READY ──────────────────────────────────────── */
  function init() {
    ensureFlightStage();
    inject3DBooks();
    injectPerchedRavens();
    injectParchmentSheets();
    injectCraftInstrumentStrip();
    setupInteractiveCards();
    setupGlobalTapListener();

    // Spawn an opening welcoming raven after 1.5 seconds
    setTimeout(() => {
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    }, 1200);

    // Periodically refresh card observer for dynamically loaded cards
    setInterval(setupInteractiveCards, 2000);

    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose API for external scripts
  window.Raven3D = {
    spawnRaven,
    spawnFeatherBurst,
    openBookInspector,
    closeBookModal,
    playSoftWingWhoosh,
    playPaperRustle
  };

})();
