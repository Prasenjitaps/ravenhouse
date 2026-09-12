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

### A. Hero Birthday Centerpiece (Fateha Fazal's 21 September Birthday)
- Located in `#hero` as the centerpiece greeting card (`#fateha-countdown-card`).
- Real-time countdown tiles (Days, Hours, Minutes, Seconds) targeting 21 September.
- Interactive actions:
  - **Send Love**: Plays gentle Web Audio chime, increments counter, and floats outline hearts.
  - **Confetti**: Showers pastel paper confetti.
  - **Leave a Wish**: Opens modal to write a birthday note.

### B. Dual-Lane Infinite Floating Birthday Wishes Stream
- Located below the hero greeting card (`.floating-wishes-showcase`).
- Two alternating infinite marquee tracks (`#floating-wishes-row-1`, `#floating-wishes-row-2`).
- Washi-taped stationery notes with gentle organic bobbing (`gentleWishBob`), italic quotes, and sender pen names.
- Tracks pause on hover for easy reading.
- Submitting a wish immediately joins the stream with zero latency.

### C. Global Cloudflare D1 SQL Integration for Wishes
- **Table**: `birthday_wishes` (`id`, `author_name`, `author_username`, `message`, `created_at`).
- **Endpoint**: [`/api/wishes`](file:///d:/Raven%20House/functions/api/wishes.js)
  - `GET /api/wishes`: Fetches latest 100 wishes ordered by `created_at DESC`.
  - `POST /api/wishes`: Sanitizes input (tags and control characters stripped), limits lengths (name: 60, message: 500), and saves to D1.
  - **Anti-Spam**: Prevents duplicate message floods within 20 seconds (`429 Too Many Requests`).
  - **Frontend Sync**: [`app.js`](file:///d:/Raven%20House/app.js) fetches global stream on load and syncs automatically every 45s.

### D. "Rustlings of the Wind" Notifications for `@fateha_fate`
- Whenever anyone leaves a wish, a notification (`type: 'wish'`) is dispatched to `@fateha_fate`.
- [`functions/api/notifications.js`](file:///d:/Raven%20House/functions/api/notifications.js) joins `birthday_wishes` to return the sender's pen name and message quote.
- In the "Rustlings of the Wind" navbar dropdown:
  - Displays with a custom peach ribbon bow SVG icon.
  - Displays sender pen name and quoted wish snippet.
  - Clicking the notification opens the birthday wishes pinboard.
- Also triggers background Web Push via [`web-push-helper.js`](file:///d:/Raven%20House/functions/api/web-push-helper.js).

### E. Post Detail View Contrast & Paper Styling Fix
- Resolved dark-mode fallback where journal posts (e.g. *"Like a Horror Encounter"*) appeared pitch black (`#161311`) with black text.
- Replaced dark styles in [`style.css`](file:///d:/Raven%20House/style.css) so `.pd-genre-journal`, `.pd-genre-poetry`, and `.pd-genre-creation` all render on clean milk paper (`#FFFDFD`) with soft peach spine borders.
- Enforced high-contrast ink (`color: var(--ink) !important;`) on titles, author info, and body prose.
- Added `light-mode` to `document.body` along with `hello-kitty-theme` to prevent `:not(.light-mode)` rules from activating.

### F. Security Enhancements
- **Account Lockout Prevention**: In [`functions/api/auth.js`](file:///d:/Raven%20House/functions/api/auth.js), unclaimed pre-reserved usernames (`UNCLAIMED_RESERVED_*`) can be claimed legitimately during registration, preventing lockout when `@fateha_fate` creates her account.
- **Input Sanitization**: Tag brackets and control characters stripped server-side before D1 insertion.
- **Anti-Flood Throttling**: Duplicate submissions within 20s blocked.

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
