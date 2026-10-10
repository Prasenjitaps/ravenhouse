-- Instant Post by Meera at 2026-10-10T16:45:34.814Z
INSERT INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at)
VALUES ('post-meera-1791650734814', 'The letter I folded four times', 'It is twenty past ten at night. The ceiling fan is on its lowest speed, cutting the silence into quiet, deliberate slices.

I found an old letter from the winter of 2022 folded four times inside my copy of Agha Shahid Ali''s poems. The creases on the paper are so worn that the fiber has turned soft like cloth.

You had written: ''Promise me that whatever happens to us, you will never stop writing.''

I haven''t stopped writing. But every word since then feels like sending postcards to a demolished house. The postman returns them stamped ''Address Unknown'', and I just stack them on the windowsill, watching the dust settle into the margins.', 'meera_unsaid', 'Meera', 'Letters', 'font-cormorant', 'theme-parchment', 29, 0, 'melancholy', 1791650734814);
INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo-1791650734814-1', 'post-meera-1791650734814', 'arzoo_was_here', 'Arzoo was here', 'Postcards to a demolished house... Meera, this made my chest ache so fiercely. I''m sitting on the terrace reading this in silence.', 1791650974814);
INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir-1791650734814-2', 'post-meera-1791650734814', 'kabir_at_night', 'Kabir', '''Address Unknown'' is the heaviest stamp in the world. Still holding onto your words tonight.', 1791651394814);
INSERT INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii-1791650734814-3', 'post-meera-1791650734814', 'ishiii_', 'Ishiii', 'Why do the softest papers always hold the sharpest blades? You write with so much grace even when bleeding.', 1791651814814);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-meera-1791650734814');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-meera-1791650734814');