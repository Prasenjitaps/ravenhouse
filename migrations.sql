-- Migration to support comments, bookmarks, private reflections, moods, and backdrops.

-- Add columns to posts
ALTER TABLE posts ADD COLUMN is_private INTEGER DEFAULT 0;
ALTER TABLE posts ADD COLUMN mood TEXT;
ALTER TABLE posts ADD COLUMN backdrop TEXT;

-- Create comments table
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

-- Create bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
    username TEXT NOT NULL,
    post_id TEXT NOT NULL,
    PRIMARY KEY (username, post_id),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

-- Create birthday_wishes table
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

-- Performance Indexes for high-frequency queries & polling
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_author ON posts(author_username);
CREATE INDEX IF NOT EXISTS idx_posts_circle ON posts(circle_id);
CREATE INDEX IF NOT EXISTS idx_posts_privacy ON posts(is_private);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient_created ON notifications(recipient_username, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_post_created ON comments(post_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_bookmarks_post ON bookmarks(post_id);
CREATE INDEX IF NOT EXISTS idx_likes_post ON likes(post_id);
CREATE INDEX IF NOT EXISTS idx_dm_recipient_read ON direct_messages(recipient_username, is_read);
CREATE INDEX IF NOT EXISTS idx_dm_pair_time ON direct_messages(sender_username, recipient_username, created_at);
CREATE INDEX IF NOT EXISTS idx_wishes_created ON birthday_wishes(created_at DESC);
