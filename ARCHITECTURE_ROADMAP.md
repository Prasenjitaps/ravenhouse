# Raven House — Modern Architecture Roadmap

A phased, zero-downtime evolution plan transitioning Raven House from a monolithic HTML/JS structure into a high-performance, modular modern frontend stack while preserving its bespoke literary identity, Cloudflare edge backend, and zero-emoji aesthetic.

---

## Architectural Evolution Overview

| Aspect | Legacy State (Monolith) | Target Architecture (Phases 1 - 10) |
| :--- | :--- | :--- |
| **Build & Bundler** | None (direct static file serving) | **Vite** (HMR, tree-shaking, minified production assets) |
| **Markup Structure** | 1,750+ line `index.html` + duplicate `messages.html` | Clean entry layouts + reusable Preact interactive islands |
| **JavaScript** | Single 7,200+ line `app.js` with global functions | Modular ES6 feature modules (`src/core/`, `src/features/`) |
| **Styling** | 8,000+ line monolithic `style.css` | Design token hierarchy (`tokens.css`, `base.css`, `islands.css`) |
| **State Management** | Ad-hoc globals & manual DOM class toggling | Centralized reactive state store + Local-First IndexedDB vault |
| **Hosting & Backend** | Cloudflare Pages + D1 (SQL) + R2 Storage | Cloudflare Pages (`dist/`) + D1 + R2 Vault + Edge Caching |
| **Offline & Resilience** | Online-only; loss of unposted drafts on refresh | Local-First IndexedDB vault + Service Worker PWA cache (Phase 6) |
| **Real-Time & Salons** | High-overhead client polling | Persistent WebSockets + Cloudflare Durable Objects (Phase 7) |
| **Discovery & Creation** | Basic substring SQL queries | Cloudflare Vectorize semantic search + Workers AI Muse (Phase 8) |
| **Audio & Atmosphere** | Silent visual interface | R2 range streaming + Web Audio ambient soundscapes (Phase 9) |
| **Physical & Federation**| Screen-bound web pages only | Printing Atelier (PDF chapbooks) + RSS + ActivityPub (Phase 10) |

---

## Phase 1: Vite + Modular ES6 Architecture *(Completed)*

### Objectives
* Establish a modern, lightning-fast developer toolchain without altering user-facing features or breaking Cloudflare Pages deployments.
* Decouple core runtime services (API client, theme engine, Substack features) from monolithic global script scope into organized ES6 modules.
* Support multi-page bundling (`index.html` and `messages.html`) while keeping full backward compatibility with existing HTML `onclick` handlers.

### Key Deliverables
* **Vite Toolchain:** Configured [`vite.config.js`](file:///e:/Raven%20House/vite.config.js) and added development/production scripts in [`package.json`](file:///e:/Raven%20House/package.json).
* **Modular Core (`src/`):**
  * [`src/core/api.js`](file:///e:/Raven%20House/src/core/api.js): Centralized API client with automatic session authentication headers and error handling.
  * [`src/core/theme.js`](file:///e:/Raven%20House/src/core/theme.js): Celestial Day/Night theme switcher with micro-sound cues and responsive pill button syncing.
  * [`src/features/substack.js`](file:///e:/Raven%20House/src/features/substack.js): Publication Dispatches newsletter subscription, Reading Time calculation, Restack with note, and Author Subscribe suite.
  * [`src/main.js`](file:///e:/Raven%20House/src/main.js): Unified application entry point.
* **Developer Workflow Commands:**
  * `npm run dev`: Instant local development server with Hot Module Replacement.
  * `npm run build`: Production build with tree-shaking and minification (`dist/`).
  * `npm run preview`: Local preview of the production bundle.
  * `npm run pages:dev`: Local Cloudflare Pages preview with Wrangler.

---

## Phase 2: Feature De-Monolithization & Shared UI Components

### Objectives
* Dismantle the remaining 7,000+ lines in `app.js` into focused, single-responsibility feature directories.
* Eliminate HTML code duplication between `index.html` and `messages.html` (shared header navbar, auth modal, profile modal, ticker ribbon).
* Extract reusable DOM component templates to prevent markup drift.

### Detailed Scope & Milestones
1. **Feature Module Extraction (Completed in `63bca9a`):**
   * `src/features/feed/feed-service.js`: Feed fetching, category filtering (`poetry`, `journal`, `creation`, `postcard`), bookmarking, liking.
   * `src/features/writer/`: Writing Desk parchment editor, typography controls, daily spark prompt application, vintage postcard crafter with wax seal (`sparks-data.js`, `sparks.js`, `writer-service.js`).
   * `src/features/whispers/whispers-service.js`: Direct messages feed, inbox polling, conversations search, live reply preview, soul dossier modal.
   * `src/features/circles/circles-service.js`: Reading room directory, circle creation modal, member management.
   * `src/features/celebration/celebration.js`: Complete modularization of 21 September birthday countdown, solace love counter sync (`/api/love`), soft paper confetti, gentle Web Audio chimes, wishes board, and ambient canvas particle engine.
   * `src/features/breezes/breezes-service.js`: Rustlings in the wind notifications polling, unread badges, mark-as-read, clear-all, and dropdown interaction.
   * `src/features/auth/auth-service.js`: Registration with Turnstile, login, password recovery key restoration, profile presence management, and session bridge.
   * `src/features/substack.js`: Substack newsletter integration, reader circles, publication notes.
2. **Shared Component Controllers (Completed in `63bca9a`):**
   * `src/components/navbar.js`: Two-tier navigation header, unread count badges, and presence updates.
   * `src/components/modals.js`: Unified modal orchestration, click-outside dismissal, and Escape key handling.
3. **Cloudflare R2 Storage & Vault System (Completed in `bb30c59`):**
   * Configured R2 bucket bindings `ravenhouseavatars` and `STORAGE` in `wrangler.toml`.
   * Built unified storage endpoint `functions/api/storage.js` handling avatars, postcard keepsakes, artwork media attachments, and database snapshots.
   * Created client service `src/core/storage-service.js` and wired seamless R2 vault backups into the user profile modal.

---

## Phase 3: Interactive Islands (React / Preact Migration)

### Objectives
* Introduce component-driven UI for high-interaction views that suffer from manual DOM state mutation.
* Retain ultra-fast static HTML for content-heavy reading rooms and editorial feeds to maintain optimal First Contentful Paint (FCP).

### Detailed Scope & Milestones
1. **Interactive Islands Architecture (Initialized in `3142643`):**
   * Configured Vite esbuild JSX transform with Preact (`jsxFactory: 'h'`, `jsxFragment: 'Fragment'`, `react` / `react-dom` alias to `preact/compat`).
   * **Island 1: Whispers Direct Messaging (`src/islands/WhispersIsland.jsx`):** Reactive conversation feed, optimistic delivery, quote replies, and quick hearts.
   * **Island 2: Writing Desk & Postcard Crafter (`src/islands/WriterIsland.jsx`):** Reactive parchment state, real-time word & reading-time metrics, typography selection, live deckle postcard preview, and wax seal stamping.
   * **Island 3: Comments & Echoes Thread (`src/islands/EchoesIsland.jsx`):** Reactive echo submission, optimistic updates, and deletion without full feed reload.
2. **Unified Reactive Store (`src/islands/store.js`):**
   * Subscription-based reactive store synchronizing user presence, active conversation partner, and draft states.

---

## Phase 4: Design System & Styling Modernization (Tailwind / CSS Tokens)

### Objectives
* Modularize the 8,000-line `style.css` without compromising Raven House’s bespoke literary, warm parchment, and velvet midnight identity.
* Prevent generic "cookie-cutter" utility styling by enforcing custom design tokens.

### Detailed Scope & Milestones
1. **Design Token Hierarchy (Completed in `86fa639`):**
   * `src/styles/tokens.css`: Core design tokens for `--bg-base`, `--bg-surface`, `--peach`, `--ink`, typography stacks (`Cormorant Garamond`, `EB Garamond`, `Inter`, `Special Elite`), elevation shadows, radii, and transitions.
   * `src/styles/base.css`: Reset, authentic grain overlay, canvas mist surface, and literary scrollbars.
   * `src/styles/islands.css`: Scoped component styling for Whispers, Writer Desk, Postcard Atelier, and Echoes.
   * `src/styles/index.css`: Master aggregator imported directly into the application pipeline.
2. **Tailwind & Semantic Token Strategy (Completed in `86fa639`):**
   * Established semantic variables on `:root` (`--color-parchment`, `--color-peach`, `--color-ink`) ensuring full interoperability with Tailwind utility classes without relying on unvalidated CSS rules.

---

## Phase 5: Edge Optimization, Testing & CI/CD Pipeline (Completed)

### Objectives
* Ensure rock-solid stability, zero regressions on Cloudflare D1/R2, and automated deployment verification.

### Detailed Scope & Milestones
1. **Automated Testing Suite (Completed):**
   * Configured Vitest test runner with dedicated `vitest.config.js`.
   * `test/auth.test.js`: Validated subtle crypto HMAC SHA-256 session tokens, timingSafeEqual, and expiration boundaries (5 tests).
   * `test/storage.test.js`: Validated R2 key sanitization, path traversal prevention (`../`), MIME type detection, and private backup security isolation (9 tests).
   * `test/substack.test.js`: Validated reading time estimation (200 wpm), newsletter subscriber validation, and restack dispatches (7 tests).
   * `test/posts.test.js`: Validated post payload requirements, category whitelisting, typography constraints, and excerpt generation (7 tests).
   * Total suite: 28 automated tests passing green.
2. **CI/CD & Cloudflare Deployment (Completed):**
   * Configured CI workflow in `ci/github-ci.yml` running automated dependency caching, Vitest unit test suite, and Vite production bundle compilation on push and pull requests to `main`.
   * Edge caching optimizations: Tuned `_headers` with immutable cache headers for `/assets/*` (`max-age=31536000, immutable`), conditional GET ETag handling with 304 Not Modified in `avatar.js` and `storage.js`, and `stale-while-revalidate` caching in `posts.js` and `circles.js`.

---

## Phase 6: Offline-First Sanctuary & Local-First Sync Engine

### Objectives
* Ensure writers can compose uninterrupted in disconnected environments (travel, quiet retreats, intermittent connectivity) with zero risk of lost prose.
* Transition Raven House from a strictly online web client to a resilient, installable Progressive Web App (PWA) with local-first draft persistence and automatic conflict-free synchronization.

### Detailed Scope & Milestones
1. **Local-First Sanctuary Vault (`src/core/vault.js`):**
   * IndexedDB persistence layer wrapping drafts, active compositions, unsent whispers, and daily sparks.
   * Debounced automatic saving (400ms) with local version hashing and rollback checkpoints.
   * Optimistic synchronization engine: Queues pending drafts and postcard crafts in an offline mutation queue, seamlessly synchronizing with Cloudflare D1 and R2 once connectivity resumes without interrupting the author.
2. **Service Worker Cache Orchestration (`sw.js`):**
   * Stale-while-revalidate caching strategy for typography assets (`Cormorant Garamond`, `EB Garamond`, `Inter`, `Special Elite`) and bespoke paper grain textures.
   * Cache-first strategy for static deckle borders, wax seal vector glyphs, and audio assets.
   * Offline reading digest: Automatically retains the user's 30 most recently bookmarked chronicles and saved whispers for offline contemplation.
3. **PWA Sanctuary Manifest & OS Shell Integration:**
   * Bespoke web app manifest configured with parchment (`#FAF3F0`) and midnight (`#0E0C12`) system chrome titlebars.
   * Custom maskable icon set and offline fallback canvas displaying the quiet parlour and offline drafting desk.

---

## Phase 7: Real-Time Literary Salons & Live Marginalia (WebSockets / Durable Objects)

### Objectives
* Elevate Raven House from an asynchronous bulletin into a living, ambient salon where authors and readers share synchronized moments of contemplation.
* Eliminate client-side polling for whispers and notifications in favor of high-efficiency, battery-friendly persistent edge connections.

### Detailed Scope & Milestones
1. **Cloudflare Durable Objects & WebSockets Gateway:**
   * Edge-resident salon actors powered by Cloudflare Durable Objects (`functions/api/salon.js`).
   * Sub-15ms live dispatch delivery for direct whispers, typing cadence indicators, and instant read acknowledgments without continuous interval polling.
   * Ambient candlelight presence indicator: Renders a subtle, non-intrusive count of active readers gathered around a piece ("Three souls reading by candlelight") rather than aggressive commercial view counters.
2. **Live Marginalia & Shared Glosses (`src/features/marginalia/`):**
   * Literary highlighting engine: Readers can select poetry stanzas or prose passages to append notes, historical glosses, or personal impressions.
   * Privacy toggles: Private Marginalia (stored in the reader's personal vault) versus Circle Marginalia (shared with fellow reading circle companions).
   * Contemplation indicator: Subtle glowing parchment underline marking passages actively annotated by circle peers.
3. **Synchronized Salon Readings:**
   * Scheduled quiet salon gatherings where reading circles can review a curated chronicle simultaneously, featuring synchronized scroll milestones and quiet discussion sidebars.

---

## Phase 8: Edge AI Muse & Semantic Vector Search (Workers AI & Vectorize)

### Objectives
* Provide an optional, private, edge-native creative companion for writers and an atmospheric discovery mechanism for readers, entirely hosted on Cloudflare's edge infrastructure with zero external telemetry or data tracking.
* Move beyond primitive keyword searches to atmospheric and thematic discovery.

### Detailed Scope & Milestones
1. **The Quiet Muse Creative Assistant (`functions/api/muse.js`):**
   * Edge inference powered by Cloudflare Workers AI (`@cf/meta/llama-3-8b-instruct`).
   * Dedicated literary modes:
     * Rhyme & Meter Analyzer: Checks scansion, syllabic count, and classical rhyming schemes (iambic pentameter, sonnet form, ballad meter).
     * Lexicon Refiner: Suggests authentic 19th-century synonyms, evocative adjectives, and period-accurate metaphors.
     * Constructive Critique: Evaluates rhythm, narrative tone, and cadence without rewriting the author's authentic voice.
   * Zero-retention policy: Prompts and compositions are processed ephemerally in edge memory and never stored or used for model training.
2. **Atmospheric Semantic Vector Search (Cloudflare Vectorize):**
   * Automatic generation of high-dimensional embeddings upon chronicle publication via Workers AI embedding models (`@cf/baai/bge-small-en-v1.5`).
   * Indexed in Cloudflare Vectorize and tagged by literary mood (`nocturnal`, `melancholic`, `pastoral`, `philosophical`, `gothic`).
   * Atmospheric query bar: Allows readers to search by evocative feeling (e.g., "rain striking leaded windowpanes at dusk") and retrieve contextually resonant poetry and essays.
3. **Daily Literary Sparks Engine:**
   * Dynamic spark generation combining historical literary anniversaries, archaic vocabulary challenges, and philosophical writing prompts.

---

## Phase 9: Audio Whispers & Ambient Parlour Soundscapes (R2 Streaming & Web Audio)

### Objectives
* Deepen immersion by transforming Raven House into a multi-sensory reading sanctuary, pairing typography with spoken-word audio and soothing auditory backgrounds.
* Provide authors with first-class vocal narration tools for poetry and dispatches.

### Detailed Scope & Milestones
1. **R2 Audio Streaming & Spoken Chronicles (`functions/api/audio.js`):**
   * Dedicated storage and streaming pipeline in Cloudflare R2 for author-recorded audio readings and spoken whispers.
   * HTTP 206 Partial Content range streaming for low-latency audio playback and instant scrubbing.
   * Minimalist literary audio player component (`src/islands/AudioPlayerIsland.jsx`) featuring vintage brass scrubbing bar, reading speed controls (0.8x to 1.2x), and live waveform canvas rendering.
2. **Generative Parlour Soundscapes (`src/features/ambience/`):**
   * Multi-track Web Audio API acoustic mixer built directly into the reading and writing interface.
   * Curated ambient stems:
     * Gentle rain against leaded glass
     * Crackling cedar fireplace hearth
     * Antique pendulum clock ticking in an empty hall
     * Autumn breeze through hollow branches
     * Soft turning of parchment pages in a quiet library
   * Independent track volume balancing, binaural stereo panning, and automatic sleep timer.
3. **Edge Text-to-Speech Dispatches:**
   * Optional narration generated via Cloudflare Workers AI speech synthesis for accessible listening to long-form essays and dispatches.

---

## Phase 10: Literary Printing Atelier & Open Web Syndication (Vector Typesetting & ActivityPub)

### Objectives
* Bridge ephemeral screen reading with the permanent tactile beauty of traditional bookbinding and fine letterpress printing.
* Establish Raven House as an open node in the decentralized literary web through RSS, Atom, and ActivityPub federation.

### Detailed Scope & Milestones
1. **The Printing Atelier Vector Engine (`src/features/atelier/`):**
   * Client-side vector PDF typesetting engine generating publication-grade documents formatted for physical printing.
   * Bespoke print formats:
     * Postcard Keepsakes: 4x6 inch double-sided vintage postcards with deckle edge guides, wax seal emblem, and custom stamps.
     * Eight-Page Folio Chapbooks: Single-sheet foldable poetry zines and mini-anthologies with imposition layout.
     * Broadside Prints: Single-column archival poetry broadsides with ornate drop caps, woodcut ornaments, and justified typography.
   * High-DPI print export presets formatted with CMYK simulation and trim marks.
2. **Dynamic RSS & Atom Publication Feeds:**
   * Edge-rendered dynamic feeds at `/api/feed/:username.rss` and `/api/feed/:username.atom`.
   * Preserves literary formatting: Retains line breaks, stanza gaps, custom fonts, and audio enclosure tags for podcast and RSS readers.
3. **ActivityPub & Fediverse Federation (`functions/api/federation/`):**
   * ActivityPub actor endpoints enabling readers on Mastodon, Threads, or Fediverse clients to follow Raven House writers directly (`@writer@ravenhouse.pages.dev`).
   * Webfinger discovery (`/.well-known/webfinger`) and cryptographic HTTP signature verification.
   * Outbox dispatch broadcast: Automatically pushes newly published public essays and poems to remote subscribers across the decentralized web.


