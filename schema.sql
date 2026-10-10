CREATE TABLE IF NOT EXISTS users (
    username TEXT PRIMARY KEY,
    password_hash TEXT NOT NULL,
    display_name TEXT NOT NULL,
    avatar_id TEXT NOT NULL,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    author_username TEXT NOT NULL,
    author_display_name TEXT NOT NULL,
    category TEXT NOT NULL,
    font TEXT NOT NULL,
    theme TEXT NOT NULL,
    image_path TEXT,
    likes_count INTEGER DEFAULT 0,
    is_private INTEGER DEFAULT 0,
    mood TEXT,
    backdrop TEXT,
    circle_id TEXT,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (author_username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS likes (
    username TEXT,
    post_id TEXT,
    PRIMARY KEY (username, post_id),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

-- Insert seed users
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES 
('lost_sailor', 'dummy_hash', 'Lost Sailor', 'avatar-moth', 1718812800000),
('nocturne', 'dummy_hash', 'Nocturne', 'avatar-raven', 1718812800000),
('solitary_crow', 'dummy_hash', 'Solitary Crow', 'avatar-pine', 1718812800000),
('autumn_wind', 'dummy_hash', 'Autumn Wind', 'avatar-moon', 1718812800000);

-- Insert seed posts
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, image_path, likes_count, created_at) VALUES
('card-art-1', 'Release', 'Some thoughts are too heavy to hold. We bottle them up, watching them glow in the dark, waiting for the courage to let them fly like paper cranes into the night.', 'lost_sailor', 'Lost Sailor', 'creation', 'font-serif', 'theme-raven', 'assets/artwork_1.png', 14, 1718812800000),
('card-poetry-1', 'Midnight Rainfall', 'The rain does not ask why it falls,
It simply yields to the pull of the earth,
Washing away the dust on the glass.
If only my mind could find such relief,
Flowing down the dark gutters,
Leaving behind only clean surfaces
And the smell of damp pine.', 'nocturne', 'Nocturne', 'poetry', 'font-serif', 'theme-twilight', NULL, 29, 1718813400000),
('card-journal-1', 'June 19 - Quiet Rooms', 'Walked past the old greenhouse today. The glass is cracked, and wild ivy has claimed the frames. It felt comforting to see something broken become so alive. Maybe that is the trick. You do not fix the glass; you just let the green grow through.', 'solitary_crow', 'Solitary Crow', 'journal', 'font-typewriter', 'theme-mist', NULL, 18, 1718814000000),
('card-art-2', 'The Lonely Guide', 'Even in the storm, the light keeps spinning. It does not promise to stop the wind or calm the waves; it only promises that it will continue to shine. That is enough.', 'autumn_wind', 'Autumn Wind', 'creation', 'font-serif', 'theme-raven', 'assets/artwork_2.png', 42, 1718814600000);

CREATE TABLE IF NOT EXISTS follows (
    follower_username TEXT,
    following_username TEXT,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (follower_username, following_username),
    FOREIGN KEY (follower_username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (following_username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    recipient_username TEXT NOT NULL,
    sender_username TEXT NOT NULL,
    type TEXT NOT NULL, -- 'follow', 'like'
    post_id TEXT, -- nullable, for 'like' notifications
    is_read INTEGER DEFAULT 0, -- 0 for false, 1 for true
    created_at INTEGER NOT NULL,
    FOREIGN KEY (recipient_username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (sender_username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    author_username TEXT NOT NULL,
    author_display_name TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (author_username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookmarks (
    username TEXT NOT NULL,
    post_id TEXT NOT NULL,
    PRIMARY KEY (username, post_id),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reading_circles (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    creator_username TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (creator_username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS circle_members (
    circle_id TEXT NOT NULL,
    username TEXT NOT NULL,
    joined_at INTEGER NOT NULL,
    PRIMARY KEY (circle_id, username),
    FOREIGN KEY (circle_id) REFERENCES reading_circles(id) ON DELETE CASCADE,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS direct_messages (
    id TEXT PRIMARY KEY,
    sender_username TEXT NOT NULL,
    recipient_username TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    is_read INTEGER DEFAULT 0,
    FOREIGN KEY (sender_username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (recipient_username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS web_subscriptions (
    username TEXT NOT NULL,
    endpoint TEXT PRIMARY KEY,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS birthday_wishes (
    id TEXT PRIMARY KEY,
    author_name TEXT NOT NULL,
    author_username TEXT,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS site_counters (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO site_counters (key, count) VALUES ('fateha_love', 136);

CREATE TABLE IF NOT EXISTS login_attempts (
    key TEXT PRIMARY KEY,
    attempts INTEGER NOT NULL,
    last_attempt INTEGER NOT NULL
);

-- ═══ PERFORMANCE INDEXES FOR HIGH-SPEED D1 QUERIES (ULTRA-LOW LATENCY) ═══
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_author ON posts(author_username);
CREATE INDEX IF NOT EXISTS idx_posts_circle ON posts(circle_id);
CREATE INDEX IF NOT EXISTS idx_likes_post ON likes(post_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_post ON likes(username, post_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_post ON bookmarks(post_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_post ON bookmarks(username, post_id);
CREATE INDEX IF NOT EXISTS idx_comments_post ON comments(post_id, created_at);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON notifications(recipient_username, is_read, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient_clean ON notifications(recipient_username, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_direct_messages_chat ON direct_messages(recipient_username, sender_username, created_at);
CREATE INDEX IF NOT EXISTS idx_direct_messages_sender ON direct_messages(sender_username, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_birthday_wishes_created ON birthday_wishes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_circle_members_user ON circle_members(username);


