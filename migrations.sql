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

-- Create site_counters table for global Send Love counter
CREATE TABLE IF NOT EXISTS site_counters (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO site_counters (key, count) VALUES ('fateha_love', 136);
