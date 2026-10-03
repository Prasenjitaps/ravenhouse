# Raven House · Project & Session Context

> **Last Updated:** 12 September 2026  
> **Repository:** `prasenjitaps/ravenhouse` (`main` branch)  
> **Deployment:** Cloudflare Pages (`ravenhouse.pages.dev`) with Cloudflare D1 SQL

---

## 1. Project Overview & Aesthetic Architecture

Raven House is a quiet sanctuary for reading, writing, and gentle human connection.

### Design System & Theme Rules
- **Permanent Theme: Hello Kitty Sweet Paper House**
  - Permanent default; non-switchable (`body.hello-kitty-theme.light-mode`).
  - Warm blush paper base (`--bg-base: #FAF3F0`)
  - Milk cotton paper surfaces (`--bg-surface: #FFFDFD`)
  - Dusty strawberry peach accents (`--peach: #C25B74`, `--peach-border: #E4C7C2`)
  - Vintage plum ink (`--ink: #2E1E24`, `--ink-mid: #684F57`)
- **Strict Constraints**:
  - **Zero emojis** across all HTML, CSS, JS, and server responses. Use delicate line SVGs (Hello Kitty ribbon bow, cake, quill, heart outline).
  - **Border Radius**: Soft `6px` – `8px` (`--radius-sm: 8px`, `--radius-pill: 6px`). Never use balloon capsules.
  - **Typography**: `Cormorant Garamond` (headings), `EB Garamond` (prose), `Inter` (UI/meta), `Special Elite` (typewriter/journal).

---

## 2. Recent Major Implementations

### A. Sanctuary Main Hero (Hello Kitty Sweet Paper House)
- Serene centerpiece `#hero` featuring the "Room No. 0 · The Threshold" tag, delicate typography, and "Begin Quietly" invitation.
- Delicate line SVG Hello Kitty ribbon divider (`.hk-ribbon-divider`) transitioning into the Threshold hallway pause.
- Ambient sweet paper particle canvas (`#canvas-mist`) floating delicate hearts and sparkles in the background.
- Removed temporary 21 September birthday countdown, ticker, and floating wishes stream as requested, while retaining the entire sweet paper theme.

### E. Post Detail View Contrast & Paper Styling Fix
- Resolved dark-mode fallback where journal posts (e.g. *"Like a Horror Encounter"*) appeared pitch black (`#161311`) with black text.
- Replaced dark styles in [`style.css`](file:///d:/Raven%20House/style.css) so `.pd-genre-journal`, `.pd-genre-poetry`, and `.pd-genre-creation` all render on clean milk paper (`#FFFDFD`) with soft peach spine borders.
- Enforced high-contrast ink (`color: var(--ink) !important;`) on titles, author info, and body prose.
- Added `light-mode` to `document.body` along with `hello-kitty-theme` to prevent `:not(.light-mode)` rules from activating.

### F. Security Enhancements
- **Account Lockout Prevention**: In [`functions/api/auth.js`](file:///d:/Raven%20House/functions/api/auth.js), unclaimed pre-reserved usernames (`UNCLAIMED_RESERVED_*`) can be claimed legitimately during registration, preventing lockout when `@fateha_fate` creates her account.
- **Input Sanitization**: Tag brackets and control characters stripped server-side before D1 insertion.
- **Anti-Flood Throttling**: Duplicate submissions within 20s blocked.

### G. Full-Stack Performance & Query Optimization
- **Zero-Waterfall Font Loading**: Removed render-blocking `@import` from [`style.css`](file:///d:/Raven%20House/style.css); added Google Fonts preconnect and unified `<link rel="stylesheet">` with `display=swap` across [`index.html`](file:///d:/Raven%20House/index.html) and [`messages.html`](file:///d:/Raven%20House/messages.html).
- **Dead Code & Canvas Loop Elimination**: Purged obsolete Starry Night particle code (~300 lines) from [`app.js`](file:///d:/Raven%20House/app.js); enhanced `initGirlypopCanvas` with tab visibility detection (`document.hidden`) to pause rendering in the background and throttled resize listener.
- **Cloudflare D1 SQL Query Tuning**:
  - Replaced correlated subquery `(SELECT COUNT(*) FROM posts ...)` with pre-aggregated `LEFT JOIN` in [`functions/api/posts.js`](file:///d:/Raven%20House/functions/api/posts.js) and added public feed caching headers (`Cache-Control: public, max-age=15, stale-while-revalidate=45`).
  - Removed repetitive DDL table checks and notification backfills from the read hot paths in [`functions/api/love.js`](file:///d:/Raven%20House/functions/api/love.js) and [`functions/api/wishes.js`](file:///d:/Raven%20House/functions/api/wishes.js).
  - Added 11 performance indexes across [`schema.sql`](file:///d:/Raven%20House/schema.sql) and [`migrations.sql`](file:///d:/Raven%20House/migrations.sql) for `posts`, `notifications`, `comments`, `likes`, `bookmarks`, and `direct_messages`.


---

## 3. Database Schema Overview (`schema.sql` & `migrations.sql`)

1. **`users`**: `username` (PK), `password_hash`, `display_name`, `avatar_id`, `created_at`
2. **`posts`**: `id` (PK), `title`, `body`, `author_username`, `category`, `font`, `theme`, `likes_count`, `mood`, `backdrop`, `created_at`
3. **`comments`**: `id` (PK), `post_id`, `author_username`, `body`, `created_at`
4. **`likes`**: `username`, `post_id`
5. **`bookmarks`**: `username`, `post_id`
6. **`notifications`**: `id` (PK), `recipient_username`, `sender_username`, `type` (`follow`, `like`, `comment`, `wish`), `post_id`, `is_read`, `created_at`
7. **`birthday_wishes`**: `id` (PK), `author_name`, `author_username`, `message`, `created_at`
8. **`reading_circles`** & **`circle_members`**: Sunroom reading groups
9. **`direct_messages`**: Whispers / DM chat system
10. **`web_subscriptions`**: Push notification endpoints

---

## 4. Key File Map

| File | Purpose |
| :--- | :--- |
| [`index.html`](file:///d:/Raven%20House/index.html) | Main HTML markup (Hero, Sunroom, Wanderers, Attic, Writing Desk, Well, Wishes Modal) |
| [`style.css`](file:///d:/Raven%20House/style.css) | Core stylesheet, design tokens, Hello Kitty Paper styles, post detail layouts |
| [`app.js`](file:///d:/Raven%20House/app.js) | Frontend logic, routing, countdown, floating stream, Breezes notifications |
| [`functions/api/wishes.js`](file:///d:/Raven%20House/functions/api/wishes.js) | D1 SQL endpoints (`GET` / `POST`) for global birthday wishes & notifications |
| [`functions/api/notifications.js`](file:///d:/Raven%20House/functions/api/notifications.js) | "Rustlings of the Wind" notification endpoints |
| [`functions/api/auth.js`](file:///d:/Raven%20House/functions/api/auth.js) | Authentication, sessions, registration, recovery key logic |
| [`functions/api/posts.js`](file:///d:/Raven%20House/functions/api/posts.js) | Sanctuary post feeds and creation endpoints |
| [`schema.sql`](file:///d:/Raven%20House/schema.sql) | D1 database table definitions and seed data |
| [`migrations.sql`](file:///d:/Raven%20House/migrations.sql) | Incremental SQL migration scripts |

---

## 5. Developer Workflow Guidelines

1. **Deployment**: Push directly to `origin/main` via `git push origin main`. Cloudflare Pages builds automatically.
2. **Terminal Execution**: On Windows PowerShell, chain commands using `;` (not `&&`).
3. **Autonomy**: Apply edits cleanly with native tools, verify, and push without repetitive permission prompts.
