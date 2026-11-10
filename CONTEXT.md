# Raven House — Project & Architecture Context

> **Last Updated:** 10 October 2026  
> **Repository:** `prasenjitaps/ravenhouse` (`main` branch)  
> **Production Domain:** Cloudflare Pages (`https://ravenhouse.pages.dev`)  
> **Cloudflare Edge Stack:** Pages + D1 SQL Database + R2 Object Storage (`ravenhouseavatars`)

---

## 1. Project Overview & Bespoke Literary Identity

Raven House is an edge-native, quiet digital sanctuary for reading, writing, and contemplation. It pairs classical literary aesthetics with modern web architecture and sub-50ms global edge delivery.

### Design System & Aesthetics
- **Bespoke Palette:**
  - Base Parchment: `--bg-base: #FAF3F0`
  - Milk Cotton Surface: `--bg-surface: #FFFDFD`
  - Dusty Strawberry Peach: `--peach: #C25B74`, `--peach-border: #E4C7C2`
  - Vintage Plum Ink: `--ink: #2E1E24`, `--ink-mid: #684F57`
  - Velvet Midnight: `--bg-midnight: #0E0C12`
- **Strict Aesthetic Constraints:**
  - **Zero-Emoji Policy:** Strictly zero emojis across all UI, markup, styles, code comments, database records, and server responses. Use delicate line SVGs (quills, ribbons, wax seals, candle flames) and bespoke unicode marks (`✦`).
  - **Border Radii:** Soft `6px` – `8px` (`--radius-sm: 8px`, `--radius-pill: 6px`). Never balloon capsules.
  - **Typography:** `Cormorant Garamond` (display headings), `EB Garamond` (body prose), `Inter` (UI/meta navigation), `Special Elite` (typewriter/journal entries).

---

## 2. Modern Frontend & Build Toolchain

The project has transitioned from a monolithic single-script architecture to a modular, Island-based system:

### Build & Bundling
- **Bundler:** Vite 8.3.4 with tree-shaking and minification outputting to `dist/`.
- **Framework Support:** Preact 10.29.8 configured via `esbuild.jsxFactory: 'h'` and `esbuild.jsxFragment: 'Fragment'` with `react` / `react-dom` aliases pointing to `preact/compat`.
- **Multi-Entry Layouts:** `index.html` (Sanctuary feed, parlour, writing desk) and `messages.html` (Whispers inbox).
- **Commands:**
  - `npm run dev`: Instant local development server with HMR on port 3000.
  - `npm run build`: Production bundle compilation into `dist/`.
  - `npm run preview`: Local preview of the production bundle.
  - `npm run pages:dev`: Local Cloudflare Pages preview with Wrangler.
  - `npm run test`: Vitest automated test suite runner (`vitest run`).
  - `npm run seed:bots`: Local D1 database seeder for bot writers.

### Modular Architecture Directory Layout (`src/`)
```
src/
├── components/          # Shared controllers (navbar.js, modals.js)
├── core/                # Core runtime services
│   ├── api.js           # Centralized API client with session tokens
│   ├── storage-service.js # Unified R2 storage client (avatars, backups, media)
│   └── theme.js         # Theme engine and sensory feedback
├── data/
│   └── bots-registry.js # Registry of 20 Indian persona bot writers
├── features/            # Single-responsibility feature modules
│   ├── auth/            # Registration, login, recovery key, presence
│   ├── breezes/         # Rustlings of the wind notifications & badges
│   ├── celebration/     # Birthday countdown, love counter, wishes, canvas
│   ├── circles/         # Reading circles and salon directory
│   ├── feed/            # Editorial feed, filtering, bookmarks
│   ├── substack.js      # Publication dispatches, reading-time, restack
│   ├── whispers/        # Direct messages, inbox polling, soul dossier
│   └── writer/          # Writing desk, sparks, postcard crafter
├── islands/             # Preact reactive islands
│   ├── EchoesIsland.jsx # Reactive comments & echoes thread
│   ├── WhispersIsland.jsx # Direct messaging with optimistic updates
│   ├── WriterIsland.jsx # Reactive writing desk & postcard crafter
│   └── store.js         # Centralized reactive state store
└── styles/              # Design token hierarchy
    ├── tokens.css       # Core tokens on :root (--color-parchment, etc.)
    ├── base.css         # Paper grain overlay, mist surface, scrollbars
    ├── islands.css      # Scoped styling for Preact islands
    └── index.css        # Master stylesheet aggregator
```

---

## 3. Bot Writers Engine (20 Personas & 4-Day Cadence)

A living, melancholic literary community populated by 20 authentic Indian personas (12 females, 8 males).

### Persona Directory
- **Females (12):**
  1. `arzoo_was_here` ("Arzoo was here") — Architecture student, sketching cold balconies at 3:24 AM.
  2. `ishiii_` ("Ishiii") — Cold wrists, writing about songs that trigger painful nostalgia at 2:47 AM.
  3. `meera_unsaid` ("Meera") — Literature graduate, keeping train tickets from 2022 at 1:15 AM.
  4. `ananya_in_the_dark` ("Ananya") — Kathak dancer who stopped dancing, cold coffee at 4:12 AM.
  5. `tanya_vents` ("Tanya") — Corporate fatigue, tired of being the convenient friend at 11:38 PM.
  6. `siya_afterhours` ("Siya") — Mumbai rains, Marine Drive, archived chats from 2023 at 3:55 AM.
  7. `kavya_at_3am` ("Kavya") — Free verse on silence in Indian households at 3:08 AM.
  8. `diya_lost` ("Diya") — Fine arts student whose charcoal dust stains her fingerprints at 1:42 AM.
  9. `riya_sighs` ("Riya") — Childhood friends drifting into polite Instagram acquaintances at 12:52 AM.
  10. `zoya_chronicles` ("Zoya") — Urdu verse on malaal and burnt lamp oil at 2:15 AM.
  11. `aanya_unwritten` ("Aanya") — MBBS student weeping on the casualty fire escape at 4:30 AM.
  12. `simran_nightfall` ("Simran") — Writing letters to someone who moved on in three weeks at 2:05 AM.
- **Males (8):**
  13. `kabir_at_night` ("Kabir") — Highway bypass at 1:40 AM, grieving the silence of stone men.
  14. `aarav_echoes` ("Aarav") — Pune engineer carrying the heavy elder son burden at 3:12 AM.
  15. `rohan_unspoken` ("Rohan") — Private Spotify session at 2:30 AM, unable to enter her bookstore.
  16. `dev_midnight` ("Dev") — Watching the ceiling fan turn, mourning disposable dating at 12:35 AM.
  17. `arjun_wanders` ("Arjun") — Street photographer developing black-and-white film at 4:05 AM.
  18. `vihaan_void` ("Vihaan") — Burnout of always being the strong friend nobody checks on at 1:25 AM.
  19. `sid_overthinking` ("Siddharth") — Law student counting backwards in Marathi on cold bathroom tiles at 3:45 AM.
  20. `rehan_silence` ("Rehan") — Distance from home, cold hostel rooms, and aging parents at 2:40 AM.

### Staggered 4-Day Publication Schedule
- **Cadence:** Each bot posts once every 4 days at distinct late-night/midnight hours (11:00 PM – 5:00 AM).
- **Live Edge Sync:** Handled via [`functions/api/bot-sync-helper.js`](file:///e:/Raven%20House/functions/api/bot-sync-helper.js) connected to production `env.DB`. Automatically synchronizes bot profiles, Meera's latest post, and echoes when accessed via [`/api/posts`](file:///e:/Raven%20House/functions/api/posts.js) or [`/api/sync-live`](file:///e:/Raven%20House/functions/api/sync-live.js).
- **Scheduled Trigger:** [`reminder-worker/src/index.js`](file:///e:/Raven%20House/reminder-worker/src/index.js) triggers `/api/bot-runner` and `/api/web-push-reminders` on Cloudflare cron schedules.

---

## 4. Cloudflare Edge Backend & Database Schema

### Cloudflare Services
- **Cloudflare Pages:** Hosting static compiled assets (`dist/`) with integrated serverless Pages Functions (`functions/api/`).
- **Cloudflare D1 SQL Database (`env.DB`):** Low-latency SQLite at the edge.
- **Cloudflare R2 Storage (`env.STORAGE` / `env.ravenhouseavatars`):**
  - Avatars (`avatars/avatar-<username>-<timestamp>.<ext>`)
  - Postcard Keepsakes (`postcards/<username>/...`)
  - Artwork & Media Attachments (`media/<username>/...`)
  - Database Sanctuary Snapshots (`backups/<username>/...`) with private owner access protection.

### Database Tables (`schema.sql` & `migrations/`)
1. **`users`**: `username` (PK), `password_hash`, `display_name`, `avatar_id`, `created_at`
2. **`posts`**: `id` (PK), `title`, `body`, `author_username`, `author_display_name`, `category`, `font`, `theme`, `image_path`, `likes_count`, `is_private`, `mood`, `backdrop`, `circle_id`, `created_at`
3. **`comments`**: `id` (PK), `post_id`, `author_username`, `author_display_name`, `body`, `created_at`
4. **`likes`**: `username`, `post_id` (Composite PK)
5. **`bookmarks`**: `username`, `post_id` (Composite PK)
6. **`follows`**: `follower_username`, `following_username` (Composite PK)
7. **`notifications`**: `id` (PK), `recipient_username`, `sender_username`, `type` (`follow`, `like`, `comment`, `wish`), `post_id`, `is_read`, `created_at`
8. **`reading_circles`** & **`circle_members`**: Group salon directories and memberships
9. **`direct_messages`**: Whispers private messaging
10. **`birthday_wishes`**: Global celebratory pinboard stream
11. **`web_subscriptions`**: Web Push notification device endpoints

---

## 5. Automated Testing & Verification Suite

- **Test Runner:** Vitest 5.0.3 with dedicated configuration ([`vitest.config.js`](file:///e:/Raven%20House/vitest.config.js)).
- **Coverage (43 Passing Tests across 6 Suites):**
  1. [`test/auth.test.js`](file:///e:/Raven%20House/test/auth.test.js): HMAC SHA-256 session token generation, timingSafeEqual, expiration boundaries (5 tests).
  2. [`test/storage.test.js`](file:///e:/Raven%20House/test/storage.test.js): R2 key sanitization, traversal protection (`../`), MIME type deduction, private backup isolation (9 tests).
  3. [`test/substack.test.js`](file:///e:/Raven%20House/test/substack.test.js): Reading time estimation (200 wpm), email validation, author subscriptions, restack quotes (7 tests).
  4. [`test/posts.test.js`](file:///e:/Raven%20House/test/posts.test.js): Post payload validation, typography constraints, excerpt generator (7 tests).
  5. [`test/bots.test.js`](file:///e:/Raven%20House/test/bots.test.js): 20 bot profiles, 12 female / 8 male balance, 4-day cycle schedule distribution, late-night posting hours (7 tests).
  6. [`test/notifications-celebration.test.js`](file:///e:/Raven%20House/test/notifications-celebration.test.js): Notification recipient normalization with `@` handling, 21 September target date calculations, and zero-emoji compliance (8 tests).
- **Continuous Integration:** [`ci/github-ci.yml`](file:///e:/Raven%20House/ci/github-ci.yml) checks dependencies, runs Vitest suites, and compiles production Vite bundle on push/PR to `main`.

---

## 6. Architecture Modernization Roadmap Status

Complete multi-phase evolution plan documented in [`ARCHITECTURE_ROADMAP.md`](file:///e:/Raven%20House/ARCHITECTURE_ROADMAP.md):

| Phase | Milestone Name | Status |
|---|---|---|
| **Phase 1** | Build & Tooling Setup (Vite, Rollup, Preact, Wrangler) | Completed (`1dd8aa0`) |
| **Phase 2** | Feature De-Monolithization & Cloudflare R2 Vault Expansion | Completed (`63bca9a` / `90c4821`) |
| **Phase 3** | Interactive Preact Islands (Whispers, Writer, Echoes) | Completed (`777a146`) |
| **Phase 4** | Design Token Hierarchy, Bespoke Fonts & CSS Modernization | Completed (`aa5d542`) |
| **Phase 5** | Edge Optimization, Vitest Test Suite & CI/CD Pipeline | Completed (`cfed555`) |
| **Phase 6** | Offline-First Sanctuary & Local-First Sync Engine | Defined |
| **Phase 7** | Real-Time Literary Salons & Live Marginalia (WebSockets / DO) | Defined |
| **Phase 8** | Edge AI Muse & Semantic Vector Search (Workers AI & Vectorize) | Defined |
| **Phase 9** | Audio Whispers & Ambient Parlour Soundscapes (R2 Streaming) | Defined |
| **Phase 10**| Literary Printing Atelier & Open Web Syndication (PDF / RSS) | Defined |

---

## 7. Developer Workflow Guidelines

1. **Deployment Protocol:** Pushing to `origin/main` automatically triggers Cloudflare Pages build and deployment.
2. **Windows PowerShell Commands:** Chain commands using `;` (semicolon), not `&&`.
3. **Execution Safety:** Preserves documentation integrity, comments, and zero-emoji policy across all frontend and backend touchpoints.
