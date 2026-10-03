/* ═══════════════════════════════════════════════════════════════════════════
   RAVEN HOUSE · 3D SCROLL & KINETIC RAVEN CRAFT ENGINE
   ──────────────────────────────────────────────────────────────────────────
   Crafted following impeccable.style principles:
   ✦ Physical realism: 3D aerodynamic flight trajectories with banking & pitch
   ✦ Tactile materiality: Multi-face 3D hardcover books, deckle-edge parchment
   ✦ Zero AI slop: Elegant typography, plum shadows, zero rubber bounce
   ✦ Zero-asset procedural Web Audio: Wing whoosh & parchment rustle
   ✦ Respectful layering & accessibility: 60fps GPU compositing & reduced-motion
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // State Management
  const State = {
    mode: localStorage.getItem('raven_3d_mode') || 'dynamic', // 'dynamic' | 'still'
    soundEnabled: localStorage.getItem('raven_sound_enabled') === 'true',
    isReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    scrollY: window.scrollY || window.pageYOffset,
    scrollVelocity: 0,
    mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2, normX: 0, normY: 0 },
    activeRavens: [],
    perchedRavens: [],
    books: [],
    parchments: [],
    audioCtx: null,
    isLoopRunning: false
  };

  /* ─── PROCEDURAL WEB AUDIO SYNTHESIZER (ZERO-ASSET ORGANIC SFX) ────────── */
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

      // Soft wing whoosh via filtered pink/brown noise
      const bufferSize = ctx.sampleRate * 0.45;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 1.6;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, t);
      filter.frequency.exponentialRampToValueAtTime(360, t + 0.16);
      filter.frequency.exponentialRampToValueAtTime(90, t + 0.42);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.14);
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
        data[i] = (Math.random() * 2 - 1) * 0.4;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1300, t);
      filter.Q.setValueAtTime(1.6, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.045, t + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(t);
      noise.stop(t + 0.28);
    } catch (e) {
      // Fail-safe
    }
  }

  /* ─── VECTOR ASSETS: ANATOMICALLY ACCURATE BLACK RAVEN IN FLIGHT ───────── */
  const FLYING_RAVEN_SVG = `
    <svg viewBox="0 0 110 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Tail / Rectrices -->
      <g class="raven-tail-group">
        <path d="M55 46 L42 70 L55 65 L68 70 Z" fill="#141115"/>
        <path d="M47 48 L38 68 L50 63 Z" fill="#201A22" opacity="0.6"/>
        <path d="M63 48 L72 68 L60 63 Z" fill="#201A22" opacity="0.6"/>
      </g>
      <!-- Raven Body, Head & Beak -->
      <g class="raven-torso">
        <!-- Main body plumage -->
        <path d="M48 24 C48 18 51 12 55 4 C59 12 62 18 62 24 C65 32 62 46 55 48 C48 46 45 32 48 24 Z" fill="#151216"/>
        <!-- Sharp curved beak -->
        <path d="M55 4 L53 0 L57 0 Z" fill="#0D0B0F"/>
        <!-- Intelligent ruby-peach eye sheen -->
        <circle cx="53.5" cy="8.5" r="0.8" fill="#C25B74" opacity="0.85"/>
        <circle cx="56.5" cy="8.5" r="0.8" fill="#C25B74" opacity="0.85"/>
        <!-- Throat feather texture -->
        <path d="M52 16 Q55 22 58 16" stroke="#2B212E" stroke-width="0.8" fill="none"/>
        <path d="M51 22 Q55 28 59 22" stroke="#2B212E" stroke-width="0.8" fill="none"/>
      </g>
      <!-- Articulated Left Wing (rotates from shoulder x=55, y=36) -->
      <g class="raven-wing-l">
        <path d="M50 28 C36 20 22 15 4 11 C1 15 6 20 12 26 C17 30 28 36 40 38 C45 39 48 36 50 28 Z" fill="#161318"/>
        <!-- Primary flight feather tips -->
        <path d="M4 11 L-4 13 L6 18 L0 21 L10 24 Z" fill="#110E13"/>
        <path d="M14 20 C22 24 32 28 42 31" stroke="#2D2330" stroke-width="0.8" fill="none"/>
        <path d="M22 17 C30 21 38 25 46 27" stroke="#2D2330" stroke-width="0.8" fill="none"/>
      </g>
      <!-- Articulated Right Wing (rotates from shoulder x=55, y=36) -->
      <g class="raven-wing-r">
        <path d="M60 28 C74 20 88 15 106 11 C109 15 104 20 98 26 C93 30 82 36 70 38 C65 39 62 36 60 28 Z" fill="#161318"/>
        <!-- Primary flight feather tips -->
        <path d="M106 11 L114 13 L104 18 L110 21 L100 24 Z" fill="#110E13"/>
        <path d="M96 20 C88 24 78 28 68 31" stroke="#2D2330" stroke-width="0.8" fill="none"/>
        <path d="M88 17 C80 21 72 25 64 27" stroke="#2D2330" stroke-width="0.8" fill="none"/>
      </g>
    </svg>
  `;

  const PERCHED_RAVEN_SVG = `
    <svg viewBox="0 0 46 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Branch / Perch -->
      <path d="M14 34 L8 41 M22 34 L20 41" stroke="#100D12" stroke-width="2" stroke-linecap="round"/>
      <!-- Body & Tail -->
      <path d="M15 14 C15 9 19 5 24 2 C26 1 29 1 30 3 C30 4 27 7 27 10 C31 13 35 19 32 28 C30 33 25 36 19 35 C16 34 14 31 15 14 Z" fill="#151216"/>
      <!-- Folded Wing -->
      <path d="M21 12 C27 16 33 22 32 31 C27 33 22 29 19 22 C18 18 19 14 21 12 Z" fill="#201A22"/>
      <path d="M23 15 C27 20 30 26 29 31" stroke="#2E2331" stroke-width="0.8" fill="none"/>
      <!-- Beak -->
      <path d="M30 3 L37 4 L30 6 Z" fill="#0C0A0D"/>
      <!-- Eye -->
      <circle cx="26.5" cy="5.5" r="1.1" fill="#C25B74"/>
      <!-- Tail Feathers extending downward -->
      <path d="M17 30 L9 42 L14 42 L21 33 Z" fill="#120F14"/>
    </svg>
  `;

  const FEATHER_SVG = `
    <svg viewBox="0 0 24 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 C20 9 22 24 12 36 C2 24 4 9 12 2 Z" fill="#161318" opacity="0.92"/>
      <path d="M12 2 L12 37" stroke="#2D2330" stroke-width="0.8"/>
      <path d="M12 10 Q16 12 20 16 M12 16 Q17 19 20 23 M12 22 Q17 25 19 29" stroke="#251E28" stroke-width="0.5"/>
      <path d="M12 10 Q8 12 4 16 M12 16 Q7 19 4 23 M12 22 Q7 25 5 29" stroke="#251E28" stroke-width="0.5"/>
    </svg>
  `;

  /* ─── FLIGHT STAGE OVERLAY ─────────────────────────────────────────────── */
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

  /* ─── SPAWN 3D FLYING RAVEN ────────────────────────────────────────────── */
  function spawnRaven(options = {}) {
    if (State.mode === 'still' || State.isReducedMotion) return;
    const stage = ensureFlightStage();

    const isTap = options.isTap;
    const startX = options.startX !== undefined ? options.startX : (Math.random() > 0.5 ? -120 : window.innerWidth + 120);
    const startY = options.startY !== undefined ? options.startY : (Math.random() * (window.innerHeight * 0.65) + 60);

    // 3D trajectory calculation
    let endX, endY, startZ, endZ, duration, flapDur;

    if (isTap) {
      // Ascend upwards and bank towards horizon in deep perspective
      const toLeft = startX > window.innerWidth / 2;
      endX = toLeft ? -160 : window.innerWidth + 160;
      endY = Math.max(-120, startY - 320 - Math.random() * 220);
      startZ = 80;   // Near viewport
      endZ = -450;   // Fades into atmospheric distance
      duration = 2400 + Math.random() * 600;
      flapDur = 0.38;
    } else {
      // Natural swoop across stage
      const flyRight = startX < window.innerWidth / 2;
      endX = flyRight ? window.innerWidth + 140 : -140;
      endY = startY + (Math.random() * 180 - 90);
      startZ = Math.random() * -240 - 40;
      endZ = startZ + (Math.random() * 200 - 80);
      duration = 3400 + Math.random() * 1000;
      flapDur = 0.48;
    }

    const el = document.createElement('div');
    el.className = 'flying-raven';

    // Set depth attribute
    if (startZ > 20) {
      el.setAttribute('data-depth', 'near');
    } else if (startZ < -150) {
      el.setAttribute('data-depth', 'far');
    } else {
      el.setAttribute('data-depth', 'mid');
    }

    el.innerHTML = FLYING_RAVEN_SVG;
    el.style.setProperty('--flap-dur', `${flapDur}s`);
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
      controlX: (startX + endX) / 2 + (Math.random() * 220 - 110),
      controlY: Math.min(startY, endY) - 100 - Math.random() * 140,
      flapDur,
      isGliding: false
    };

    State.activeRavens.push(raven);
    playSoftWingWhoosh();

    startLoopIfNeeded();
    return raven;
  }

  /* ─── SPAWN FEATHER BURST ──────────────────────────────────────────────── */
  function spawnFeatherBurst(x, y, count = 5) {
    if (State.mode === 'still' || State.isReducedMotion) return;
    const stage = ensureFlightStage();

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'feather-particle';
      p.innerHTML = FEATHER_SVG;

      const dur = 1.8 + Math.random() * 1.2;
      const delay = Math.random() * 0.15;
      const scale = 0.65 + Math.random() * 0.45;
      const rot0 = Math.random() * 180 - 90;
      const rot1 = rot0 + (Math.random() * 80 - 40);
      const rot2 = rot1 + (Math.random() * 90 - 45);
      const rot3 = rot2 + (Math.random() * 90 - 45);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist1 = 20 + Math.random() * 35;
      const dist2 = 35 + Math.random() * 50;
      const dist3 = 50 + Math.random() * 70;

      const dx1 = Math.cos(angle) * dist1;
      const dy1 = Math.sin(angle) * dist1 - 25;
      const dx2 = Math.cos(angle) * dist2 + (Math.random() * 20 - 10);
      const dy2 = Math.sin(angle) * dist2 + 15;
      const dx3 = Math.cos(angle) * dist3 + (Math.random() * 30 - 15);
      const dy3 = Math.sin(angle) * dist3 + 60;

      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty('--fdur', `${dur.toFixed(2)}s`);
      p.style.setProperty('--fdelay', `${delay.toFixed(2)}s`);
      p.style.setProperty('--fscale', scale.toFixed(2));
      p.style.setProperty('--frot0', `${rot0.toFixed(0)}deg`);
      p.style.setProperty('--frot1', `${rot1.toFixed(0)}deg`);
      p.style.setProperty('--frot2', `${rot2.toFixed(0)}deg`);
      p.style.setProperty('--frot3', `${rot3.toFixed(0)}deg`);
      p.style.setProperty('--fdx1', `${dx1.toFixed(0)}px`);
      p.style.setProperty('--fdy1', `${dy1.toFixed(0)}px`);
      p.style.setProperty('--fdx2', `${dx2.toFixed(0)}px`);
      p.style.setProperty('--fdy2', `${dy2.toFixed(0)}px`);
      p.style.setProperty('--fdx3', `${dx3.toFixed(0)}px`);
      p.style.setProperty('--fdy3', `${dy3.toFixed(0)}px`);

      stage.appendChild(p);

      setTimeout(() => {
        if (p.parentNode) p.parentNode.removeChild(p);
      }, (dur + delay + 0.1) * 1000);
    }
  }

  /* ─── TAP RIPPLE EFFECT ─────────────────────────────────────────────────── */
  function spawnTapRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'tap-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    document.body.appendChild(ripple);
    setTimeout(() => {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 850);
  }

  /* ─── 3D BOOK INSPECTOR MODAL ───────────────────────────────────────────── */
  const BOOK_CONTENT = {
    chronicles: {
      tag: 'Volume I · The Threshold',
      left: `
        <span class="book-tag">PROLOGUE</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.75rem;margin:0.5rem 0 0.75rem;color:var(--ink);font-weight:600;">The Art of Stillness</h3>
        <p style="font-family:'EB Garamond',serif;font-size:1.06rem;line-height:1.7;color:var(--ink-mid);margin-bottom:1rem;">
          "Enter gently. The world beyond this porch is frantic with notifications, judgments, and haste. But here, within the paper walls of Raven House, every second is unwound."
        </p>
        <p style="font-family:'EB Garamond',serif;font-size:1.02rem;line-height:1.65;color:var(--ink-mid);">
          "We collect words like pressed rosebuds between heavy vellum folios. Nothing written here is ever too small to matter."
        </p>
      `,
      right: `
        <span class="book-tag">EPIGRAPH</span>
        <blockquote style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.35rem;line-height:1.55;color:var(--peach);margin:1.8rem 0;border-left:2px solid var(--peach-border);padding-left:1.2rem;">
          "The ravens do not hurry their wings; they catch the quiet thermal and let the wind do the work."
        </blockquote>
        <p style="font-family:'Special Elite',monospace;font-size:0.85rem;color:var(--ink-faded);line-height:1.6;">
          [Preserved in the Library Archive under Room No. 0 · Threshold]
        </p>
        <div style="margin-top:auto;text-align:right;padding-top:1.5rem;">
          <button class="book-close-cta" onclick="Raven3D.closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-family:'Quicksand',sans-serif;font-weight:600;font-size:12px;cursor:pointer;">
            Close Folio
          </button>
        </div>
      `
    },
    whispers: {
      tag: 'Volume II · The Sunroom Parlour',
      left: `
        <span class="book-tag">FRAGMENT XVII</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.75rem;margin:0.5rem 0 0.75rem;color:var(--ink);font-weight:600;">Midnight Rainfall</h3>
        <p style="font-family:'EB Garamond',serif;font-size:1.06rem;line-height:1.75;color:var(--ink-mid);">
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
        <span class="book-tag">MARGINALIA</span>
        <p style="font-family:'Special Elite',monospace;font-size:0.92rem;line-height:1.65;color:var(--ink-faded);margin:1.2rem 0 1.8rem;">
          "Written under lamplight while the house slept, listening to the chime of tin gutters outside the sunroom."
        </p>
        <div style="margin-top:auto;text-align:right;padding-top:1.5rem;">
          <button class="book-close-cta" onclick="Raven3D.closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-family:'Quicksand',sans-serif;font-weight:600;font-size:12px;cursor:pointer;">
            Close Folio
          </button>
        </div>
      `
    },
    yearners: {
      tag: 'Volume III · Rosewood Attic',
      left: `
        <span class="book-tag">URDU GHAZAL SELECTION</span>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.75rem;margin:0.5rem 0 0.75rem;color:var(--ink);font-weight:600;">Kashmakash</h3>
        <p style="font-family:'Noto Nastaliq Urdu',serif;font-size:1.35rem;line-height:2.3;direction:rtl;color:var(--peach);margin:1.2rem 0;">
          عمر گزری ہے اسی کشمکش میں<br>
          نہ دل سنبھل سکا نہ ہوش رہا
        </p>
        <p style="font-family:'EB Garamond',serif;font-size:1.02rem;line-height:1.65;color:var(--ink-mid);font-style:italic;">
          "A lifetime was spent in this yearning conflict — neither could the heart be pacified, nor could consciousness remain."
        </p>
      `,
      right: `
        <span class="book-tag">ATTIC CODEX</span>
        <p style="font-family:'EB Garamond',serif;font-size:1.06rem;line-height:1.7;color:var(--ink-mid);margin:1rem 0 1.5rem;">
          In the Rosewood Attic, yearning is not treated as sorrow, but as sacred proof that the human spirit refuses to settle for the mundane.
        </p>
        <div style="margin-top:auto;text-align:right;padding-top:1.5rem;">
          <button class="book-close-cta" onclick="Raven3D.closeBookModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:20px;border:1px solid var(--peach-border);background:var(--peach-pale);color:var(--peach);font-family:'Quicksand',sans-serif;font-weight:600;font-size:12px;cursor:pointer;">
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
      bookModal.setAttribute('role', 'dialog');
      bookModal.setAttribute('aria-modal', 'true');
      bookModal.innerHTML = `
        <div class="book-spread" onclick="event.stopPropagation()">
          <button class="book-close" onclick="Raven3D.closeBookModal()" aria-label="Close book folio">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div class="book-page book-page-left" id="book-modal-page-left"></div>
          <div class="book-page book-page-right" id="book-modal-page-right"></div>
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

  function openBookInspector(bookKey = 'chronicles') {
    const modal = ensureBookModal();
    const data = BOOK_CONTENT[bookKey] || BOOK_CONTENT.chronicles;
    document.getElementById('book-modal-page-left').innerHTML = data.left;
    document.getElementById('book-modal-page-right').innerHTML = data.right;
    modal.classList.add('is-open');
    playPaperRustle();
  }

  function closeBookModal() {
    if (bookModal) {
      bookModal.classList.remove('is-open');
      playPaperRustle();
    }
  }

  /* ─── INJECT 3D BOOKS INTO SECTIONS ─────────────────────────────────────── */
  function inject3DBooks() {
    // Book 1: Hero / Threshold
    const heroContent = document.querySelector('#hero .hero-content');
    if (heroContent && !document.getElementById('book-hero-chronicles')) {
      const bookAnchor = document.createElement('div');
      bookAnchor.className = 'book-3d-anchor';
      bookAnchor.id = 'book-hero-chronicles';
      bookAnchor.innerHTML = `
        <div class="book-3d-wrap" onclick="Raven3D.openBookInspector('chronicles')" title="Click to inspect Sanctuary Chronicles">
          <div class="book-floor-shadow"></div>
          <div class="book-solid">
            <div class="book-face-front">
              <div class="book-specular"></div>
              <div class="book-tag">
                <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2L15 9H22L16 13L18 20L12 16L6 20L8 13L2 9H9L12 2Z"/></svg>
                <span>Folio No. 0</span>
              </div>
              <div>
                <div class="book-title">Sanctuary Chronicles</div>
                <div class="book-subtitle">The Threshold Archive</div>
              </div>
              <div class="book-seal">
                <svg viewBox="0 0 30 20" width="22" height="14" fill="none"><path d="M15 10C10 5 2 4 2 8s8 5 13 2z" fill="currentColor" opacity="0.45"/><path d="M15 10c5-5 13-6 13-2s-8 5-13 2z" fill="currentColor" opacity="0.4"/><circle cx="15" cy="10" r="2.5" fill="currentColor"/></svg>
              </div>
            </div>
            <div class="book-face-spine">
              <div class="book-spine-label">Sanctuary · Vol I</div>
            </div>
            <div class="book-face-pages"></div>
            <div class="book-face-back"></div>
            <div class="book-ribbon"></div>
          </div>
        </div>
      `;
      heroContent.appendChild(bookAnchor);
      const wrap1 = bookAnchor.querySelector('.book-3d-wrap');
      const solid1 = bookAnchor.querySelector('.book-solid');
      if (wrap1 && solid1) State.books.push({ wrap: wrap1, solid: solid1 });
    }

    // Book 2: Yearner's Attic
    const yearnersSection = document.getElementById('yearners');
    if (yearnersSection && !document.getElementById('book-yearners-codex')) {
      const yearnerHeader = yearnersSection.querySelector('.section-header') || yearnersSection.firstElementChild;
      if (yearnerHeader) {
        const bookAnchor = document.createElement('div');
        bookAnchor.className = 'book-3d-anchor';
        bookAnchor.id = 'book-yearners-codex';
        bookAnchor.innerHTML = `
          <div class="book-3d-wrap" onclick="Raven3D.openBookInspector('yearners')" title="Click to inspect Yearner's Codex">
            <div class="book-floor-shadow"></div>
            <div class="book-solid">
              <div class="book-face-front" style="background: linear-gradient(155deg, #FFFDFD 0%, #F5E8E4 85%);">
                <div class="book-specular"></div>
                <div class="book-tag">
                  <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  <span>Rosewood Codex</span>
                </div>
                <div>
                  <div class="book-title">The Yearner's Codex</div>
                  <div class="book-subtitle">Classical Urdu & Sufi Longing</div>
                </div>
                <div class="book-seal">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                </div>
              </div>
              <div class="book-face-spine">
                <div class="book-spine-label">Longing · 1904</div>
              </div>
              <div class="book-face-pages"></div>
              <div class="book-face-back"></div>
              <div class="book-ribbon"></div>
            </div>
          </div>
        `;
        yearnerHeader.appendChild(bookAnchor);
        const wrap2 = bookAnchor.querySelector('.book-3d-wrap');
        const solid2 = bookAnchor.querySelector('.book-solid');
        if (wrap2 && solid2) State.books.push({ wrap: wrap2, solid: solid2 });
      }
    }
  }

  /* ─── INJECT PERCHED RAVENS ON SECTION HEADERS ──────────────────────────── */
  function injectPerchedRavens() {
    const targets = [
      { selector: '#threshold .threshold-rule', label: 'Threshold Sentinel · Tap to startle' },
      { selector: '#sanctuary .section-header', label: 'Sanctuary Raven · Tap to startle' },
      { selector: '#writer .section-header', label: 'Quill Raven · Tap to startle' }
    ];

    targets.forEach((t, idx) => {
      const parent = document.querySelector(t.selector);
      if (parent && !parent.querySelector('.perched-raven')) {
        const perched = document.createElement('div');
        perched.className = 'perched-raven';
        perched.id = `perched-raven-${idx}`;
        perched.setAttribute('data-label', t.label);
        perched.title = t.label;
        perched.innerHTML = PERCHED_RAVEN_SVG;

        perched.addEventListener('click', (e) => {
          e.stopPropagation();
          const rect = perched.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          perched.classList.add('is-startled');
          spawnRaven({ isTap: true, startX: cx, startY: cy });
          spawnFeatherBurst(cx, cy, 6);
          spawnTapRipple(cx, cy);

          setTimeout(() => {
            perched.classList.remove('is-startled');
          }, 6000);
        });

        parent.appendChild(perched);
        State.perchedRavens.push(perched);
      }
    });
  }

  /* ─── INJECT FLOATING PARCHMENT MANUSCRIPTS ──────────────────────────────── */
  function injectParchmentSheets() {
    const sanctuarySec = document.getElementById('sanctuary');
    if (sanctuarySec && !document.getElementById('parchment-sheet-sanctuary')) {
      const sheet = document.createElement('div');
      sheet.className = 'parchment-sheet';
      sheet.id = 'parchment-sheet-sanctuary';
      sheet.style.top = '120px';
      sheet.style.right = '3%';
      sheet.innerHTML = `
        <span class="parchment-tag">LEAFLET · NO. 12</span>
        <p style="font-family:'EB Garamond',serif;font-size:0.96rem;line-height:1.6;margin-bottom:0.75rem;color:var(--ink-mid);">
          "Some thoughts are too heavy to hold in closed fists. Set them down upon milk cotton paper, and watch the ink settle."
        </p>
        <span style="font-family:'Quicksand',sans-serif;font-size:0.8rem;color:var(--peach);font-weight:600;">— Solitary Raven</span>
        <div class="parchment-seal">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
      `;

      sheet.addEventListener('click', () => {
        playPaperRustle();
        const rect = sheet.getBoundingClientRect();
        spawnFeatherBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 4);
      });

      sanctuarySec.style.position = 'relative';
      sanctuarySec.appendChild(sheet);
      State.parchments.push(sheet);
    }
  }

  /* ─── CRAFT INSTRUMENT FLOATING STRIP ───────────────────────────────────── */
  function injectCraftInstrumentStrip() {
    if (document.getElementById('craft-strip-el')) return;

    const strip = document.createElement('div');
    strip.id = 'craft-strip-el';
    strip.className = 'craft-strip';
    strip.setAttribute('role', 'toolbar');
    strip.setAttribute('aria-label', '3D Kinetic Controls');

    strip.innerHTML = `
      <div class="craft-strip-body" style="display:flex;align-items:center;gap:2px;">
        <button class="craft-btn ${State.mode === 'dynamic' ? 'is-on' : ''}" id="btn-toggle-flight-mode" title="Toggle 3D Flight Intensity">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2L15 9H22L16 13L18 20L12 16L6 20L8 13L2 9H9L12 2Z"/></svg>
          <span class="craft-label">Flight: </span><span id="label-flight-mode">${State.mode === 'dynamic' ? 'Active' : 'Still'}</span>
        </button>

        <button class="craft-btn" id="btn-summon-raven" title="Summon a soaring black raven">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
          <span class="craft-label">Summon Raven</span>
        </button>

        <div class="craft-sep" aria-hidden="true"></div>

        <button class="craft-btn ${State.soundEnabled ? 'is-on' : ''}" id="btn-toggle-sound" title="Toggle wing whoosh & paper rustle sounds">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="craft-label">Rustle: </span><span id="label-sound-mode">${State.soundEnabled ? 'On' : 'Mute'}</span>
        </button>
      </div>

      <button class="craft-toggle" id="btn-collapse-strip" aria-label="Minimize or expand 3D controls" title="Minimize / Expand">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
    `;

    document.body.appendChild(strip);

    // Event handlers
    const btnFlight = document.getElementById('btn-toggle-flight-mode');
    const labelFlight = document.getElementById('label-flight-mode');
    btnFlight.addEventListener('click', () => {
      State.mode = State.mode === 'dynamic' ? 'still' : 'dynamic';
      localStorage.setItem('raven_3d_mode', State.mode);
      btnFlight.classList.toggle('is-on', State.mode === 'dynamic');
      labelFlight.textContent = State.mode === 'dynamic' ? 'Active' : 'Still';
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    });

    const btnSummon = document.getElementById('btn-summon-raven');
    btnSummon.addEventListener('click', () => {
      const x = window.innerWidth * 0.5 + (Math.random() * 160 - 80);
      const y = window.innerHeight * 0.65;
      spawnRaven({ isTap: true, startX: x, startY: y });
      spawnFeatherBurst(x, y, 7);
      spawnTapRipple(x, y);
    });

    const btnSound = document.getElementById('btn-toggle-sound');
    const labelSound = document.getElementById('label-sound-mode');
    btnSound.addEventListener('click', () => {
      State.soundEnabled = !State.soundEnabled;
      localStorage.setItem('raven_sound_enabled', String(State.soundEnabled));
      btnSound.classList.toggle('is-on', State.soundEnabled);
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
        ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>'
        : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    });
  }

  /* ─── 3D CARD TILT & SHEEN GLAZE ────────────────────────────────────────── */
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
      card.classList.add('card-3d');

      // Sheen glaze overlay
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

        const rotX = -normY * 5;
        const rotY = normX * 5;

        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px)`;
        sheen.style.setProperty('--sx', `${((normX + 1) / 2 * 100).toFixed(1)}%`);
        sheen.style.setProperty('--sy', `${((normY + 1) / 2 * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── GLOBAL SCREEN TAP LISTENER ────────────────────────────────────────── */
  function setupGlobalTapListener() {
    document.addEventListener('pointerdown', (e) => {
      // Don't trigger on inputs, links, buttons, or modal controls
      if (e.target.closest('button, input, textarea, a, select, .book-modal-backdrop, .craft-strip, .nav-actions, .glass-nav')) {
        return;
      }

      if (State.mode === 'still' || State.isReducedMotion) return;

      const x = e.clientX;
      const y = e.clientY;

      spawnRaven({ isTap: true, startX: x, startY: y });
      spawnFeatherBurst(x, y, 6);
      spawnTapRipple(x, y);
    }, { passive: true });
  }

  /* ─── SCROLL & MOUSE TRACKING ───────────────────────────────────────────── */
  let lastScrollCheck = 0;
  let scrollDeltaAccum = 0;

  function onScroll() {
    const now = performance.now();
    const currentY = window.scrollY || window.pageYOffset;
    const delta = currentY - State.scrollY;
    State.scrollY = currentY;
    State.scrollVelocity = delta;
    scrollDeltaAccum += Math.abs(delta);

    // Fast scroll burst (>600px accumulator) triggers a soaring raven skimming the thermal
    if (scrollDeltaAccum > 550 && now - lastScrollCheck > 1200) {
      scrollDeltaAccum = 0;
      lastScrollCheck = now;
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    }

    startLoopIfNeeded();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  window.addEventListener('pointermove', (e) => {
    State.mouse.x = e.clientX;
    State.mouse.y = e.clientY;
    State.mouse.normX = (e.clientX / window.innerWidth) * 2 - 1;
    State.mouse.normY = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  /* ─── MAIN 60FPS ANIMATION LOOP ─────────────────────────────────────────── */
  function startLoopIfNeeded() {
    if (!State.isLoopRunning) {
      State.isLoopRunning = true;
      requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    // 1. Decay scroll velocity
    State.scrollVelocity *= 0.90;

    // 2. Animate Active Flying Ravens in 3D Space
    for (let i = State.activeRavens.length - 1; i >= 0; i--) {
      const r = State.activeRavens[i];
      const progress = (now - r.startTime) / r.duration;

      if (progress >= 1) {
        if (r.el.parentNode) r.el.parentNode.removeChild(r.el);
        State.activeRavens.splice(i, 1);
        continue;
      }

      // Quadratic Bezier interpolation in 3D space
      const t = progress;
      const invT = 1 - t;
      const curX = invT * invT * r.startX + 2 * invT * t * r.controlX + t * t * r.endX;
      const curY = invT * invT * r.startY + 2 * invT * t * r.controlY + t * t * r.endY;
      const curZ = invT * r.startZ + t * r.endZ;

      // Dynamic Banking & Pitch Angles
      const dx = 2 * (1 - t) * (r.controlX - r.startX) + 2 * t * (r.endX - r.controlX);
      const dy = 2 * (1 - t) * (r.controlY - r.startY) + 2 * t * (r.endY - r.controlY);
      const bankAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      const pitchAngle = Math.min(25, Math.max(-25, -dy * 0.07));

      // Transition to gliding when cruising
      if (progress > 0.45 && progress < 0.85 && !r.isGliding) {
        r.isGliding = true;
        r.el.classList.add('is-gliding');
      } else if (progress >= 0.85 && r.isGliding) {
        r.isGliding = false;
        r.el.classList.remove('is-gliding');
      }

      // 3D Perspective scale
      const scale = Math.max(0.25, (curZ + 650) / 650);

      r.el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, ${curZ.toFixed(1)}px) rotateZ(${bankAngle.toFixed(1)}deg) rotateX(${pitchAngle.toFixed(1)}deg) scale(${scale.toFixed(2)})`;
    }

    // 3. Parallax tilt on 3D Hardcover Books
    if (State.mode !== 'still') {
      State.books.forEach(b => {
        const rect = b.wrap.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        // Dynamic pitch based on scroll velocity and mouse position
        const pitchScroll = State.scrollVelocity * 0.2;
        const tiltX = (State.mouse.normY * -6 + pitchScroll + 8).toFixed(2);
        const tiltY = (State.mouse.normX * 10 - 20).toFixed(2);

        b.solid.style.transform = `rotateY(${tiltY}deg) rotateX(${tiltX}deg) translateZ(8px)`;
      });

      // 4. Parallax sway on floating parchment sheets
      State.parchments.forEach((sheet) => {
        const rect = sheet.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const windSway = Math.sin(now * 0.002) * 4 + State.scrollVelocity * 0.12;
        sheet.style.transform = `rotateZ(${(3 + windSway).toFixed(1)}deg) translateZ(-25px) translateY(${(State.scrollVelocity * 0.35).toFixed(1)}px)`;
      });
    }

    // Keep loop active while ravens fly or velocity persists
    if (State.activeRavens.length > 0 || Math.abs(State.scrollVelocity) > 0.05) {
      requestAnimationFrame(tick);
    } else {
      State.isLoopRunning = false;
    }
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

    // Spawn initial welcoming raven after gentle pause
    setTimeout(() => {
      if (State.mode === 'dynamic') {
        spawnRaven();
      }
    }, 1200);

    // Event-driven card observer instead of CPU-polling setInterval
    const feedTarget = document.querySelector('.container') || document.body;
    if (window.MutationObserver && feedTarget) {
      const cardObserver = new MutationObserver(() => {
        setupInteractiveCards();
      });
      cardObserver.observe(feedTarget, { childList: true, subtree: true });
    }

    startLoopIfNeeded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API
  window.Raven3D = {
    spawnRaven,
    spawnFeatherBurst,
    openBookInspector,
    closeBookModal,
    playSoftWingWhoosh,
    playPaperRustle
  };

})();
