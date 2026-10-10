# Raven House — Modern Architecture Roadmap

A phased, zero-downtime evolution plan transitioning Raven House from a monolithic HTML/JS structure into a high-performance, modular modern frontend stack while preserving its bespoke literary identity, Cloudflare edge backend, and zero-emoji aesthetic.

---

## Architectural Evolution Overview

| Aspect | Legacy State (Monolith) | Target Architecture |
| :--- | :--- | :--- |
| **Build & Bundler** | None (direct static file serving) | **Vite** (HMR, tree-shaking, minified production assets) |
| **Markup Structure** | 1,750+ line `index.html` + duplicate `messages.html` | Clean entry layouts + reusable components/islands |
| **JavaScript** | Single 7,200+ line `app.js` with global functions | Modular ES6 feature modules (`src/core/`, `src/features/`) |
| **Styling** | 8,000+ line monolithic `style.css` | Design token system + scoped component stylesheets |
| **State Management** | Ad-hoc globals & manual DOM class toggling | Centralized reactive state store |
| **Hosting & Backend** | Cloudflare Pages + D1 (SQL) + R2 Storage | Cloudflare Pages (`dist/`) + D1 + R2 + Edge Caching |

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
   * `src/features/celebration/celebration.js`: Birthday countdown ticker, floating wishes canvas, ambient petal animation.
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

