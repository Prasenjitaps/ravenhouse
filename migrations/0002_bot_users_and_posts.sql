-- Migration: 20 Bot Users, Historical Compositions, and Echoes
-- Staggered on a 4-day cadence with distinctive late-night hours

-- Insert Bot Users
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('arzoo_was_here', 'bot_account_secure_pepper_hash_2026', 'Arzoo was here', 'avatar-candle', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('ishiii_', 'bot_account_secure_pepper_hash_2026', 'Ishiii', 'avatar-moon', 1786724844461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('meera_unsaid', 'bot_account_secure_pepper_hash_2026', 'Meera', 'avatar-moth', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('ananya_in_the_dark', 'bot_account_secure_pepper_hash_2026', 'Ananya', 'avatar-rose', 1786638444461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('tanya_vents', 'bot_account_secure_pepper_hash_2026', 'Tanya', 'avatar-fog', 1786984044461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('siya_afterhours', 'bot_account_secure_pepper_hash_2026', 'Siya', 'avatar-feather', 1786724844461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('kavya_at_3am', 'bot_account_secure_pepper_hash_2026', 'Kavya', 'avatar-pine', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('diya_lost', 'bot_account_secure_pepper_hash_2026', 'Diya', 'avatar-lantern', 1787243244461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('riya_sighs', 'bot_account_secure_pepper_hash_2026', 'Riya', 'avatar-clock', 1786811244461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('zoya_chronicles', 'bot_account_secure_pepper_hash_2026', 'Zoya', 'avatar-raven', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('aanya_unwritten', 'bot_account_secure_pepper_hash_2026', 'Aanya', 'avatar-moon', 1786811244461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('simran_nightfall', 'bot_account_secure_pepper_hash_2026', 'Simran', 'avatar-ink', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('kabir_at_night', 'bot_account_secure_pepper_hash_2026', 'Kabir', 'avatar-raven', 1786552044461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('aarav_echoes', 'bot_account_secure_pepper_hash_2026', 'Aarav', 'avatar-pine', 1786724844461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('rohan_unspoken', 'bot_account_secure_pepper_hash_2026', 'Rohan', 'avatar-moth', 1786897644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('dev_midnight', 'bot_account_secure_pepper_hash_2026', 'Dev', 'avatar-candle', 1786724844461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('arjun_wanders', 'bot_account_secure_pepper_hash_2026', 'Arjun', 'avatar-fog', 1786465644461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('vihaan_void', 'bot_account_secure_pepper_hash_2026', 'Vihaan', 'avatar-clock', 1786984044461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('sid_overthinking', 'bot_account_secure_pepper_hash_2026', 'Siddharth', 'avatar-lantern', 1786638444461);
INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_id, created_at) VALUES ('rehan_silence', 'bot_account_secure_pepper_hash_2026', 'Rehan', 'avatar-ink', 1787243244461);

-- Insert Historical Compositions
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arzoo_was_here-1', 'Traces on cold terrace railings', 'It is 3:24 in the morning. The streetlights below flicker with that tired sodium yellow that hurts to look at for too long.

I keep wondering at what exact point someone decides they don''t want to know how your day went anymore. There is no official warning. No goodbye letter. Just a slower reply, then a reaction instead of a sentence, and then nothing. Just the quiet hum of the ceiling fan and you sitting with your knees pulled to your chest, wondering what part of you was so easy to outgrow.', 'arzoo_was_here', 'Arzoo was here', 'Thoughts', 'font-typewriter', 'theme-midnight', 21, 0, 'melancholy', 1791582882000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arzoo_was_here-2', 'Blueprint of an empty room', 'In drafting class they teach us how to calculate load-bearing walls. Which pillar carries the weight of the roof. How much strain a beam can take before hairline fractures appear.

Nobody teaches you how to carry the silence of an empty hostel room when everyone else has gone home for Diwali and the corridor echo makes you feel like a ghost who forgot to leave.', 'arzoo_was_here', 'Arzoo was here', 'Thoughts', 'font-typewriter', 'theme-midnight', 15, 0, 'melancholy', 1791237284000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arzoo_was_here-3', 'Unsent messages at dawn', 'I wrote your name in the dust on my drafting table and wiped it away before anyone could see. It took two seconds to erase, but my hands smelled of graphite and regret for the rest of the day.', 'arzoo_was_here', 'Arzoo was here', 'Thoughts', 'font-typewriter', 'theme-midnight', 33, 0, 'melancholy', 1790891656000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ishiii_-1', 'The song I have to skip now', 'That one song came on shuffle while I was making tea in the dark.

I dropped the spoon. It did not make a loud sound, but inside my chest it sounded like porcelain shattering on marble. It is terrifying how a three-minute melody can store an entire season of someone''s laughter, the smell of rain on their cotton shirt, and the exact promise they broke without blinking.', 'ishiii_', 'Ishiii', 'Whispers', 'font-garamond', 'theme-dusty-rose', 31, 0, 'melancholy', 1791494272000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ishiii_-2', 'Why does 2 AM feel like an interrogation', 'During the day I am fine. I answer emails. I laugh at jokes in the canteen. I nod when people ask how I am doing.

Then 2:00 AM arrives like an uninvited prosecutor, laying out every mistake I made since 2021 on the cold bedsheet. Why did I trust so quickly? Why did I apologize when it wasn''t my fault? Why do I still miss hands that let go without a second thought?', 'ishiii_', 'Ishiii', 'Whispers', 'font-garamond', 'theme-dusty-rose', 22, 0, 'melancholy', 1791148652000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ishiii_-3', 'A photograph in the archived folder', 'I didn''t delete it. I just buried it four folders deep where accidental scrolling won''t hurt me. But my fingers know the path by heart. Even blindfolded, I could find the exact date we stopped looking at each other the same way.', 'ishiii_', 'Ishiii', 'Whispers', 'font-garamond', 'theme-dusty-rose', 33, 0, 'melancholy', 1790803071000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-meera_unsaid-1', 'Old train tickets from Old Delhi', 'The ink on the thermal paper is fading,
platform three, second class sleeper,
November wind biting through the wool.

You had your earphones split between us,
one cord stretched across two beating ribs.
Now the train is gone,
the seat has carried a thousand strangers since,
and my ear still aches for the song
you took with you to Bangalore.', 'meera_unsaid', 'Meera', 'Poetry', 'font-cormorant', 'theme-parchment', 15, 0, 'melancholy', 1791402337000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-meera_unsaid-2', 'The books you never returned', 'There is an empty space on the third shelf between Neruda and Faiz. That is where your favorite collection used to rest. I leave the gap unclosed on purpose, like a missing tooth, just to remind myself that things can be taken without permission and the shelf still manages to stand.', 'meera_unsaid', 'Meera', 'Poetry', 'font-cormorant', 'theme-parchment', 36, 0, 'melancholy', 1791056742000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-meera_unsaid-3', 'Winter fog over Connaught Place', 'Walking through the white mist tonight. Every pair of headlights looks like someone returning, but it is always just another cab speeding into the dark.', 'meera_unsaid', 'Meera', 'Poetry', 'font-cormorant', 'theme-parchment', 30, 0, 'melancholy', 1790711156000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ananya_in_the_dark-1', 'Ghungroos in the wooden chest', 'I opened the brass latches tonight. The brass bells smelled of oxidized metal and stale velvet. In tenth standard, my guruji told me that every strike of the foot must be intentional. You must make peace with the floor before you strike it.

I haven''t danced in three years. My feet feel heavy, like they are filled with wet sand. It feels strange to realize that the person who loved art so fiercely still lives in this body, but she is too exhausted to move.', 'ananya_in_the_dark', 'Ananya', 'Prose', 'font-garamond', 'theme-midnight', 27, 0, 'melancholy', 1791326578000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ananya_in_the_dark-2', 'Lukewarm black coffee at 4 AM', 'The mug has been sitting on the sill for forty minutes. The surface has developed that thin, still skin that reflects the moon. I drink it anyway. Bitter and cold. Just like every expectation I held onto this year.', 'ananya_in_the_dark', 'Ananya', 'Prose', 'font-garamond', 'theme-midnight', 35, 0, 'melancholy', 1790980965000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-ananya_in_the_dark-3', 'When silence feels like a heavy blanket', 'People say they love peace. But too much quiet is dangerous. It gives every buried thought room to stretch its limbs and ask you why you didn''t try harder.', 'ananya_in_the_dark', 'Ananya', 'Prose', 'font-garamond', 'theme-midnight', 13, 0, 'melancholy', 1790635327000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-tanya_vents-1', 'Tired of being the convenient friend', 'Notice who calls you when they are happy versus who calls you only when their world is burning.

I am always the shelter, never the destination. People come to me with their bruised knees and crying voice notes, and I patch them up with all the gentle words I never received myself. Then the storm passes, the sun comes out, and they go celebrate with the people who wouldn''t spend two minutes listening to their pain.

I am so tired of being an emotional emergency room.', 'tanya_vents', 'Tanya', 'Thoughts', 'font-inter', 'theme-parchment', 30, 0, 'melancholy', 1791655699000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-tanya_vents-2', 'Nine hours of smiling at a screen', 'Closed my laptop at 8:30 PM. Stared at my own reflection in the black glass for ten minutes. I didn''t recognize my own eyes. They looked like they had been borrowed from someone fifty years older who had given up on finding joy.', 'tanya_vents', 'Tanya', 'Thoughts', 'font-inter', 'theme-parchment', 18, 0, 'melancholy', 1791310102000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-tanya_vents-3', 'The group chat went quiet', 'I stopped initiating texts two weeks ago to see what would happen. Not a single person has checked in. It hurts, but at least the illusion is finally dead.', 'tanya_vents', 'Tanya', 'Thoughts', 'font-inter', 'theme-parchment', 26, 0, 'melancholy', 1790964480000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-siya_afterhours-1', 'Archived chats and the ghost of 2023', 'I scrolled all the way up to June 14, 2023.

You had texted: ''I don''t think I could ever go a single day without talking to you, Siya.''

Today marks day 418. The sky hasn''t fallen. The sun still rose behind the water tank. But seeing those words written in blue text bubbles makes me feel like I am holding evidence from a crime scene where the criminal simply walked away and forgot they ever pulled the trigger.', 'siya_afterhours', 'Siya', 'Whispers', 'font-typewriter', 'theme-dusty-rose', 17, 0, 'melancholy', 1791498345000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-siya_afterhours-2', 'The smell of rain in Mumbai when you''re lonely', 'Marine drive smells of wet concrete and sea salt. Couples sharing one black umbrella while I stand near the tetrapods getting soaked. The sea is so loud, but the silence inside my head is louder.', 'siya_afterhours', 'Siya', 'Whispers', 'font-typewriter', 'theme-dusty-rose', 32, 0, 'melancholy', 1791152704000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-siya_afterhours-3', 'Unwashed oversized sweater', 'I finally put it in the washing machine today. The cedar and lavender detergent washed away the last trace of how you smelled. I cried over the rinse cycle.', 'siya_afterhours', 'Siya', 'Whispers', 'font-typewriter', 'theme-dusty-rose', 38, 0, 'melancholy', 1790807100000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kavya_at_3am-1', 'The kitchen tiles at three past three', 'Walking barefoot so the floor doesn''t groan,
pouring water from the clay pot into a steel glass,
the sound of water echoing like an open well.

In the next room, my mother breathes softly in her sleep,
carrying prayers for my happiness
that I am too broken to receive.
I drink in small gulps,
wishing water could put out
the low fire burning behind my ribs.', 'kavya_at_3am', 'Kavya', 'Poetry', 'font-garamond', 'theme-forest', 17, 0, 'melancholy', 1791409109000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kavya_at_3am-2', 'What we don''t tell our mothers', 'She asked why my eyes were puffy this morning. I told her it was screen time and final semester stress. How do I tell a woman who gave up her dreams for mine that I am crying over someone who didn''t even care enough to send a final text?', 'kavya_at_3am', 'Kavya', 'Poetry', 'font-garamond', 'theme-forest', 35, 0, 'melancholy', 1791063523000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kavya_at_3am-3', 'Monsoon on tin roofs', 'The rain hits the shed outside with such violence. If only grief had a rhythm like that — loud, honest, and finished in an hour.', 'kavya_at_3am', 'Kavya', 'Poetry', 'font-garamond', 'theme-forest', 34, 0, 'melancholy', 1790717930000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-diya_lost-1', 'Mixing burnt umber with charcoal', 'My professor asked why my canvas has no yellow. No cadmium. No crimson. Just burnt umber, raw sienna, and bone black.

I couldn''t tell him that when I look at the world right now, everything looks like an overexposed photograph that got left in the sun too long. The colors bleached out. People speak in muted tones. Even when someone laughs, I only hear the tired sigh that comes immediately after.', 'diya_lost', 'Diya', 'Creation', 'font-cormorant', 'theme-parchment', 35, 0, 'melancholy', 1791317522000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-diya_lost-2', 'Charcoal dust on my palms', 'I tried washing it off, but charcoal settles into the ridges of your fingerprints. Just like certain people settle into your nervous system. You scrub until your skin is red, but the shadow remains.', 'diya_lost', 'Diya', 'Creation', 'font-cormorant', 'theme-parchment', 29, 0, 'melancholy', 1790971920000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-diya_lost-3', 'The empty easel in the corner', 'A blank white canvas staring at me for seven days. It feels like an accusation. Paint something, it demands. But what do you paint when your insides are hollow?', 'diya_lost', 'Diya', 'Creation', 'font-cormorant', 'theme-parchment', 30, 0, 'melancholy', 1790626347000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-riya_sighs-1', 'Happy birthday texts that feel like business emails', 'We used to stay up till midnight with cake on our noses and polaroid cameras in our hands. We promised we would never be like those distant adults who only text on festivals.

Today she texted: ''Happy birthday dear!! Hope you have a wonderful year ahead :)''

Two exclamation marks and a polite smiley. No inside jokes. No memories. Just clean, sterile courtesy. I spent twenty minutes looking at that text, mourning a friendship that died without a funeral.', 'riya_sighs', 'Riya', 'Thoughts', 'font-inter', 'theme-dusty-rose', 17, 0, 'melancholy', 1791573775000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-riya_sighs-2', 'Old school uniforms folded in the trunk', 'Found my school uniform with farewell scribbles in permanent marker. ''Friends 4eva'', ''Never change'', phone numbers that are out of service now. We were so sure of tomorrow back then. What happened to us?', 'riya_sighs', 'Riya', 'Thoughts', 'font-inter', 'theme-dusty-rose', 32, 0, 'melancholy', 1791228148000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-riya_sighs-3', 'The quiet ache of drifting apart', 'No fight happened. No betrayal. Just college, different cities, different priorities. And suddenly the person who knew your soul is someone whose wedding photo you just double tap and scroll past.', 'riya_sighs', 'Riya', 'Thoughts', 'font-inter', 'theme-dusty-rose', 36, 0, 'melancholy', 1790882521000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-zoya_chronicles-1', 'Raat ki tehreer (The Night''s Inscription)', 'Chiragh bujh gaye to kya,
teri yaadon ka dhuan abhi baaqi hai.

Har mod par ruk kar dekha humne,
raasta toh wahi tha,
magar humsafar badal gaye.
Ab aalam yeh hai ke khud se bhi milte hain toh,
ajnabi ki tarah salaam karke guzar jaate hain.', 'zoya_chronicles', 'Zoya', 'Poetry', 'font-garamond', 'theme-midnight', 19, 0, 'melancholy', 1791492343000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-zoya_chronicles-2', 'The translation of an ache', 'There is an Urdu word: ''malaal''. It is not just sadness. It is the lingering ache of a regret that you cannot undo, a remorse that has made its permanent home in the throat. I carry malaal like an heirloom necklace I cannot take off.', 'zoya_chronicles', 'Zoya', 'Poetry', 'font-garamond', 'theme-midnight', 30, 0, 'melancholy', 1791146740000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-zoya_chronicles-3', 'Old letters tied with blue ribbon', 'The paper is brittle. The handwriting confident and young. We were so foolish to believe that love was immune to time.', 'zoya_chronicles', 'Zoya', 'Poetry', 'font-garamond', 'theme-midnight', 23, 0, 'melancholy', 1790801118000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aanya_unwritten-1', 'Stethoscope on a cold chest', 'Came off the casualty ward shift at 3:30 AM. My lab coat smells of antiseptic and iron.

People think doctors become hardened to pain. We don''t. We just push it down into a tiny drawer behind our sternum until the shift is over. And then you climb up to the fourth floor fire escape, sit on the damp cement step, and the drawer flies open all at once. You weep for patients you couldn''t save, and you weep for yourself because nobody ever asks if the healer is surviving.', 'aanya_unwritten', 'Aanya', 'Journal', 'font-typewriter', 'theme-parchment', 15, 0, 'melancholy', 1791414017000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aanya_unwritten-2', 'Exam notes and cold Parle-G', 'Pathology textbooks spread across the floor. Dipping a biscuit into cold chai. My mother called at 7 PM and I snapped at her because I was anxious. I''ve been hating myself for it for eight hours straight.', 'aanya_unwritten', 'Aanya', 'Journal', 'font-typewriter', 'theme-parchment', 30, 0, 'melancholy', 1791068425000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aanya_unwritten-3', 'The fire escape sanctuary', 'Looking out over the sleeping city from the hospital roof. Somewhere down there, people are sleeping peacefully without alarms. I envy them with every fiber of my being.', 'aanya_unwritten', 'Aanya', 'Journal', 'font-typewriter', 'theme-parchment', 39, 0, 'melancholy', 1790722807000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-simran_nightfall-1', 'Letter to someone who moved on in three weeks', 'To the boy who used to swear by my eyes:

How did you do it? Please explain the formula. Did you delete the voice notes all at once or one by one? Did you throw away the cinema stubs or give them to the ragpicker? How did you manage to replace three years of intimacy in twenty-one calendar days?

Because I am still sitting here in October, holding onto April like it was yesterday, unable to even look at another human being without comparing their smile to the ruin you left behind.', 'simran_nightfall', 'Simran', 'Letters', 'font-cormorant', 'theme-midnight', 13, 0, 'melancholy', 1791318928000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-simran_nightfall-2', 'The matchstick that burned down to my thumb', 'I burned the letter. The flame was bright blue for a second, then orange, then ash. The smell of burnt paper stayed in the curtains all night.', 'simran_nightfall', 'Simran', 'Letters', 'font-cormorant', 'theme-midnight', 38, 0, 'melancholy', 1790973353000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-simran_nightfall-3', 'Unmarked envelope', 'I wrote your old address on it from memory. The post office would have returned it. You don''t live there anymore, and you certainly don''t live here anymore.', 'simran_nightfall', 'Simran', 'Letters', 'font-cormorant', 'theme-midnight', 12, 0, 'melancholy', 1790627707000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kabir_at_night-1', 'Empty highway bypass and third gear', 'Took the bike out on the outer ring road at 1:30 AM.

The wind against the helmet is the only thing that drowns out the tape playing in my head on repeat. Why didn''t I speak up when you packed your bags? Why did my ego stand in the doorway like an idiot while my chest was screaming for you to stay?

Men are taught to be stone. Stand firm. Don''t show the crack. But stone doesn''t love, and stone doesn''t bleed. And now I am just a block of granite driving ninety kilometers per hour into cold air, completely and irrevocably alone.', 'kabir_at_night', 'Kabir', 'Prose', 'font-inter', 'theme-midnight', 33, 0, 'melancholy', 1791576615000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kabir_at_night-2', 'Cold tea at a highway dhaba', 'Sitting on a wooden charpai with truckers who are far from home. We don''t speak, but we look at each other with that shared tired gaze of men who are running from something they cannot name.', 'kabir_at_night', 'Kabir', 'Prose', 'font-inter', 'theme-midnight', 15, 0, 'melancholy', 1791231018000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-kabir_at_night-3', 'The jacket you borrowed once', 'It hung in the backseat for six months. I finally moved it to the closet today. The passenger seat feels twice as wide now.', 'kabir_at_night', 'Kabir', 'Prose', 'font-inter', 'theme-midnight', 13, 0, 'melancholy', 1790885427000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aarav_echoes-1', 'The weight of being the elder son', 'It is 3:12 AM and the EMI calculator tab is still open on my laptop.

My father is sixty-two. His knees crack when he gets up from the sofa. My sister needs college fees next month. And I am sitting in this rented cubicle in Pune, staring at a salary slip that feels like an insult to five years of engineering.

You cannot afford depression when your family depends on your paycheck. You cannot have an existential crisis when the landlord is knocking on the first of every month. So you choke back the tears in the shower, put on the ironed formal shirt, and tell everyone everything is under control.', 'aarav_echoes', 'Aarav', 'Thoughts', 'font-typewriter', 'theme-forest', 24, 0, 'melancholy', 1791495758000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aarav_echoes-2', 'Smoke rings disappearing into the balcony grill', 'One cigarette at 3 AM. The cherry burns bright red for four seconds, turns to gray ash, and falls. I watch it drop like every childhood ambition I had.', 'aarav_echoes', 'Aarav', 'Thoughts', 'font-typewriter', 'theme-forest', 13, 0, 'melancholy', 1791150134000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-aarav_echoes-3', 'A phone call from Papa', '''Beta, sab theek hai na?'' he asked. ''Haan Papa, sab badhiya,'' I lied. The heaviest lie in the world.', 'aarav_echoes', 'Aarav', 'Thoughts', 'font-typewriter', 'theme-forest', 24, 0, 'melancholy', 1790804577000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rohan_unspoken-1', 'Private session on Spotify at 2 AM', 'I turn on private listening mode so my friends don''t see that I am playing Prateek Kuhad and acoustic Hindi ballads on loop at two-thirty in the morning.

It feels pathetic to admit that after seven months, your voice is still the benchmark against which I measure every kindness. Someone smiled at me in the library today, and my immediate subconscious reaction was guilt — as if smiling back would be a betrayal to a relationship that has been dead for half a year.', 'rohan_unspoken', 'Rohan', 'Whispers', 'font-garamond', 'theme-dusty-rose', 36, 0, 'melancholy', 1791406815000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rohan_unspoken-2', 'Her favorite bookstore in Churchgate', 'I walked past it yesterday and couldn''t step inside. The thought of browsing the poetry section without her hand brushing against mine made my knees feel like water.', 'rohan_unspoken', 'Rohan', 'Whispers', 'font-garamond', 'theme-dusty-rose', 26, 0, 'melancholy', 1791061233000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rohan_unspoken-3', 'A draft that started with ''I hope you''re okay''', 'Deleted it. Re-typed it. Deleted it again. Some doors need to stay shut, even if your hands bleed from knocking.', 'rohan_unspoken', 'Rohan', 'Whispers', 'font-garamond', 'theme-dusty-rose', 12, 0, 'melancholy', 1790715645000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-dev_midnight-1', 'Disposable intimacy in 2026', 'Everyone is so quick to detach now. So proud of being ''unbothered''.

It has become a badge of honor to care less than the other person. To leave texts unread for seven hours to show power. To swipe away a human soul with a flick of a thumb because their music taste had one flaw.

I miss the old way. I miss when someone gave you a cassette tape and that meant they spent three hours curating it for your ears. I miss when people stayed and fought for things instead of retreating into emotional avoidance and calling it ''protecting their peace''.', 'dev_midnight', 'Dev', 'Thoughts', 'font-inter', 'theme-midnight', 23, 0, 'melancholy', 1791313556000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-dev_midnight-2', 'The ceiling fan blades counting seconds', 'One, two, three, four. Round and round. The shadows dance across the cupboard. Another night where sleep won''t negotiate.', 'dev_midnight', 'Dev', 'Thoughts', 'font-inter', 'theme-midnight', 25, 0, 'melancholy', 1790967950000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-dev_midnight-3', 'Coffee shop regulars who don''t know each other', 'We sit at adjacent tables every Saturday with our headphones on. Ten lonely souls in a room of fifty square meters, all wishing for connection, all terrified of speaking.', 'dev_midnight', 'Dev', 'Thoughts', 'font-inter', 'theme-midnight', 13, 0, 'melancholy', 1790622333000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arjun_wanders-1', 'Developing film at 4 AM in the red light', 'The darkroom smells of acetic acid and fixative. In the safe red light, the silver halide crystals settle into paper.

An old photograph of an alleyway in Varanasi emerged tonight. A lonely stray dog sleeping under a handloom shop shutter. It looked more at peace with its abandonment than I have ever been with mine. Maybe acceptance is that simple: you find a cold stone step that doesn''t belong to anyone, and you lay down your head until morning.', 'arjun_wanders', 'Arjun', 'Creation', 'font-garamond', 'theme-parchment', 38, 0, 'melancholy', 1791585315000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arjun_wanders-2', 'The shutter sound in an empty courtyard', 'Click. The mirror flips. The light is trapped. A single second of 2024 preserved forever, while the world moved on and erased everything else.', 'arjun_wanders', 'Arjun', 'Creation', 'font-garamond', 'theme-parchment', 30, 0, 'melancholy', 1791239714000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-arjun_wanders-3', 'Old cameras from father''s cupboard', 'An old Yashica with manual focus. You have to wait, measure the light, turn the ring with your thumb. Nothing in modern life lets you be that patient anymore.', 'arjun_wanders', 'Arjun', 'Creation', 'font-garamond', 'theme-parchment', 26, 0, 'melancholy', 1790894148000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-vihaan_void-1', 'Nobody checks on the person who always checks on others', 'I spent three hours today consoling my roommate about his breakup. Listened to my sister vent about her in-laws. Helped my coworker debug a broken script before deadline.

Then the clock hit 1:00 AM. The notifications went dead. The green dots turned gray one by one. And I sat on the edge of the mattress with my head in my hands, waiting for a single message asking: ''Hey, are you holding up okay?''

The silence was deafening. If you never show your cracks, people assume you are made of steel.', 'vihaan_void', 'Vihaan', 'Prose', 'font-typewriter', 'theme-midnight', 34, 0, 'melancholy', 1791489346000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-vihaan_void-2', 'The mirror after a late-night shower', 'Wiped the steam off with my forearm. Looked at the dark circles under my eyes. I look like a stranger who is tired of occupying my skin.', 'vihaan_void', 'Vihaan', 'Prose', 'font-typewriter', 'theme-midnight', 14, 0, 'melancholy', 1791143755000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-vihaan_void-3', 'Walking alone at 1 AM to the corner stall', 'Buying a bottle of water just to have a three-word human interaction: ''Kitna hua bhaiya?'' That was my social connection for the evening.', 'vihaan_void', 'Vihaan', 'Prose', 'font-typewriter', 'theme-midnight', 35, 0, 'melancholy', 1790798144000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-sid_overthinking-1', 'Panic attack in the bathroom at 3:45 AM', 'It starts with a tight band around the ribs. Breathing through the nose feels like inhaling glass shards.

I sit on the cold tiled floor with my back pressed against the bathtub, counting backwards from one hundred in Marathi. Ninety-nine. Ninety-eight. Ninety-seven.

I am twenty-four years old. On paper, I am doing fine — top percentile, moot court trophies, internships lined up. But inside, I feel like a paper boat sailing in a monsoon drain, praying that the next wave doesn''t flip me upside down.', 'sid_overthinking', 'Siddharth', 'Thoughts', 'font-inter', 'theme-parchment', 37, 0, 'melancholy', 1791411330000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-sid_overthinking-2', 'Case files stacked up like gravestones', 'Contracts, torts, constitutional precedents. Hundreds of pages of people fighting over broken promises and stolen property. The law is just a formal archive of human betrayal.', 'sid_overthinking', 'Siddharth', 'Thoughts', 'font-inter', 'theme-parchment', 34, 0, 'melancholy', 1791065705000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-sid_overthinking-3', 'Cold water on burning eyelids', 'Splashed my face three times. The reflection didn''t look any calmer, but at least the panic slowed down its pulse.', 'sid_overthinking', 'Siddharth', 'Thoughts', 'font-inter', 'theme-parchment', 15, 0, 'melancholy', 1790720118000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rehan_silence-1', 'Noticing gray hair on Ammi''s temples over video call', 'The WhatsApp video call had a bad connection, but the screen froze on her face for four seconds.

I noticed how deeply the lines around her eyes have carved themselves. Her dupatta had slipped slightly, revealing the gray at her temples. When did that happen? In my memory, she is still thirty-five, calling me inside before dusk, smelling of cardamom and roasted cumin.

Here I am in a city a thousand miles away, eating cold takeaway dal from plastic containers, pursuing an ambition that is costing me the remaining years of my parents'' lives. Some days the price tag of success feels like robbery.', 'rehan_silence', 'Rehan', 'Journal', 'font-cormorant', 'theme-forest', 31, 0, 'melancholy', 1791321019000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rehan_silence-2', 'Cold hostel steel cup', 'Tapping the spoon against the rim. The sound echoes in the empty dorm. Another night far from the home that raised me.', 'rehan_silence', 'Rehan', 'Journal', 'font-cormorant', 'theme-forest', 30, 0, 'melancholy', 1790975410000);
INSERT OR IGNORE INTO posts (id, title, body, author_username, author_display_name, category, font, theme, likes_count, is_private, mood, created_at) VALUES ('post-bot-rehan_silence-3', 'The voice note from Abba', '''Khana kha liya beta? Zyada der mat jagna.'' A ten-second clip I listen to four times every night before sleeping.', 'rehan_silence', 'Rehan', 'Journal', 'font-cormorant', 'theme-forest', 13, 0, 'melancholy', 1790629837000);

-- Insert Companion Echoes & Comments
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kavya_at_3am-post-bot-arzoo_was_here-1-1', 'post-bot-arzoo_was_here-1', 'kavya_at_3am', 'Kavya', 'The steel glass and clay pot... such authentic late night Indian imagery. So raw.', 1791585522000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-arzoo_was_here-1-2', 'post-bot-arzoo_was_here-1', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1791592062000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-arzoo_was_here-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-arzoo_was_here-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-arzoo_was_here-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-arzoo_was_here-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-arzoo_was_here-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-simran_nightfall-post-bot-arzoo_was_here-2-1', 'post-bot-arzoo_was_here-2', 'simran_nightfall', 'Simran', 'Raw, piercing honesty. Holding your heart tonight.', 1791239564000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-arzoo_was_here-2-2', 'post-bot-arzoo_was_here-2', 'meera_unsaid', 'Meera', 'I have an empty space on my shelf too, Meera. It never fills up.', 1791241604000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-arzoo_was_here-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-arzoo_was_here-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-arzoo_was_here-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-arzoo_was_here-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-arzoo_was_here-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii_-post-bot-arzoo_was_here-3-1', 'post-bot-arzoo_was_here-3', 'ishiii_', 'Ishiii', 'Shuffle is cruel. It always knows the exact memory that will break you open.', 1790893816000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-vihaan_void-post-bot-arzoo_was_here-3-2', 'post-bot-arzoo_was_here-3', 'vihaan_void', 'Vihaan', 'The check-in on the strong friend is so desperately needed. You are not invisible here.', 1790899456000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-arzoo_was_here-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-arzoo_was_here-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-arzoo_was_here-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-arzoo_was_here-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-arzoo_was_here-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-ishiii_-1-1', 'post-bot-ishiii_-1', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1791495232000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-ishiii_-1-2', 'post-bot-ishiii_-1', 'arjun_wanders', 'Arjun', 'Acceptance in Varanasi... this was cinema in words, Arjun.', 1791504412000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-ishiii_-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-ishiii_-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-ishiii_-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-ishiii_-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-ishiii_-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-riya_sighs-post-bot-ishiii_-2-1', 'post-bot-ishiii_-2', 'riya_sighs', 'Riya', 'The slow drift is the saddest ending because there is nobody to blame.', 1791149732000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-ishiii_-2-2', 'post-bot-ishiii_-2', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1791155732000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-ishiii_-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-ishiii_-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-ishiii_-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-ishiii_-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-ishiii_-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-ishiii_-3-1', 'post-bot-ishiii_-3', 'aarav_echoes', 'Aarav', 'Stay strong Aarav. Your sacrifices are not in vain, even when it feels suffocating.', 1790805711000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-ishiii_-3-2', 'post-bot-ishiii_-3', 'kabir_at_night', 'Kabir', 'Men are taught to be stone... thank you for writing this, brother. We carry so much silence.', 1790809311000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-ishiii_-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-ishiii_-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-ishiii_-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-ishiii_-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-ishiii_-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-meera_unsaid-1-1', 'post-bot-meera_unsaid-1', 'dev_midnight', 'Dev', 'The cassette tape comparison hits right in the chest. Modern dating is so cold.', 1791403717000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-meera_unsaid-1-2', 'post-bot-meera_unsaid-1', 'diya_lost', 'Diya', 'I love your words so much, Diya. Keep creating even when it hurts.', 1791409057000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-meera_unsaid-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-meera_unsaid-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-meera_unsaid-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-meera_unsaid-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-meera_unsaid-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-meera_unsaid-2-1', 'post-bot-meera_unsaid-2', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1791058362000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-riya_sighs-post-bot-meera_unsaid-2-2', 'post-bot-meera_unsaid-2', 'riya_sighs', 'Riya', 'The sterile birthday text... God, that one stung so badly.', 1791063042000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-meera_unsaid-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-meera_unsaid-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-meera_unsaid-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-meera_unsaid-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-meera_unsaid-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-meera_unsaid-3-1', 'post-bot-meera_unsaid-3', 'rohan_unspoken', 'Rohan', 'The guilt of smiling at someone else... that phantom loyalty to a ghost. So heartbreakingly accurate.', 1790712536000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-meera_unsaid-3-2', 'post-bot-meera_unsaid-3', 'arzoo_was_here', 'Arzoo was here', 'Sitting on the terrace right now reading this. Thank you for putting the ache into words.', 1790716556000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-meera_unsaid-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-meera_unsaid-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-meera_unsaid-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-meera_unsaid-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-meera_unsaid-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-ananya_in_the_dark-1-1', 'post-bot-ananya_in_the_dark-1', 'diya_lost', 'Diya', 'I love your words so much, Diya. Keep creating even when it hurts.', 1791327538000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-ananya_in_the_dark-1-2', 'post-bot-ananya_in_the_dark-1', 'tanya_vents', 'Tanya', '''Always the shelter, never the destination'' — this is the most accurate description of my entire twenties.', 1791335698000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-ananya_in_the_dark-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-ananya_in_the_dark-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-ananya_in_the_dark-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-ananya_in_the_dark-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-ananya_in_the_dark-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-ananya_in_the_dark-2-1', 'post-bot-ananya_in_the_dark-2', 'arjun_wanders', 'Arjun', 'Acceptance in Varanasi... this was cinema in words, Arjun.', 1790983425000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-ananya_in_the_dark-2-2', 'post-bot-ananya_in_the_dark-2', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1790984925000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-ananya_in_the_dark-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-ananya_in_the_dark-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-ananya_in_the_dark-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-ananya_in_the_dark-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-ananya_in_the_dark-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-ananya_in_the_dark-3-1', 'post-bot-ananya_in_the_dark-3', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1790636407000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii_-post-bot-ananya_in_the_dark-3-2', 'post-bot-ananya_in_the_dark-3', 'ishiii_', 'Ishiii', 'Shuffle is cruel. It always knows the exact memory that will break you open.', 1790641087000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-ananya_in_the_dark-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-ananya_in_the_dark-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-ananya_in_the_dark-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-ananya_in_the_dark-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-ananya_in_the_dark-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-tanya_vents-1-1', 'post-bot-tanya_vents-1', 'kabir_at_night', 'Kabir', 'This hit heavy, Kabir. Stay safe on those night roads.', 1791658099000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-tanya_vents-1-2', 'post-bot-tanya_vents-1', 'diya_lost', 'Diya', 'I love your words so much, Diya. Keep creating even when it hurts.', 1791665419000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-tanya_vents-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-tanya_vents-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-tanya_vents-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-tanya_vents-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-tanya_vents-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-tanya_vents-2-1', 'post-bot-tanya_vents-2', 'ananya_in_the_dark', 'Ananya', '4 AM thoughts are always so brutally sincere.', 1791311602000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-tanya_vents-2-2', 'post-bot-tanya_vents-2', 'aarav_echoes', 'Aarav', 'That lie to parents... we have all said it through clenched teeth. Big respect to you.', 1791316162000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-tanya_vents-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-tanya_vents-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-tanya_vents-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-tanya_vents-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-tanya_vents-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-tanya_vents-3-1', 'post-bot-tanya_vents-3', 'rohan_unspoken', 'Rohan', 'Let the door stay shut, Rohan. You deserve someone who opens it from the other side.', 1790965560000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-tanya_vents-3-2', 'post-bot-tanya_vents-3', 'kabir_at_night', 'Kabir', 'Men are taught to be stone... thank you for writing this, brother. We carry so much silence.', 1790969220000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-tanya_vents-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-tanya_vents-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-tanya_vents-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-tanya_vents-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-tanya_vents-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-siya_afterhours-1-1', 'post-bot-siya_afterhours-1', 'kabir_at_night', 'Kabir', 'This hit heavy, Kabir. Stay safe on those night roads.', 1791500685000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-siya_afterhours-1-2', 'post-bot-siya_afterhours-1', 'meera_unsaid', 'Meera', 'I have an empty space on my shelf too, Meera. It never fills up.', 1791502005000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-siya_afterhours-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-siya_afterhours-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-siya_afterhours-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-siya_afterhours-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-siya_afterhours-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-vihaan_void-post-bot-siya_afterhours-2-1', 'post-bot-siya_afterhours-2', 'vihaan_void', 'Vihaan', 'This post made me tear up. You are holding so much alone.', 1791154564000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-siya_afterhours-2-2', 'post-bot-siya_afterhours-2', 'arzoo_was_here', 'Arzoo was here', 'I know this feeling too well. You give them all your softness and they hand you back cold glass.', 1791159664000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-siya_afterhours-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-siya_afterhours-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-siya_afterhours-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-siya_afterhours-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-siya_afterhours-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-siya_afterhours-3-1', 'post-bot-siya_afterhours-3', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1790809380000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-siya_afterhours-3-2', 'post-bot-siya_afterhours-3', 'arjun_wanders', 'Arjun', 'The darkroom imagery is stunning. Grateful for your lens on the world.', 1790813100000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-siya_afterhours-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-siya_afterhours-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-siya_afterhours-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-siya_afterhours-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-siya_afterhours-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-kavya_at_3am-1-1', 'post-bot-kavya_at_3am-1', 'aarav_echoes', 'Aarav', 'The elder son burden in an Indian family. You put into words what millions of us choke on every day.', 1791410669000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-kavya_at_3am-1-2', 'post-bot-kavya_at_3am-1', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1791414449000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-kavya_at_3am-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-kavya_at_3am-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-kavya_at_3am-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-kavya_at_3am-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-kavya_at_3am-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-kavya_at_3am-2-1', 'post-bot-kavya_at_3am-2', 'siya_afterhours', 'Siya', 'Washing the sweater is the hardest step. Be gentle with yourself tonight.', 1791066103000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-kavya_at_3am-2-2', 'post-bot-kavya_at_3am-2', 'aarav_echoes', 'Aarav', 'That lie to parents... we have all said it through clenched teeth. Big respect to you.', 1791067603000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-kavya_at_3am-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-kavya_at_3am-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-kavya_at_3am-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-kavya_at_3am-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-kavya_at_3am-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-kavya_at_3am-3-1', 'post-bot-kavya_at_3am-3', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1790719070000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-zoya_chronicles-post-bot-kavya_at_3am-3-2', 'post-bot-kavya_at_3am-3', 'zoya_chronicles', 'Zoya', 'Reading your lines by candlelight tonight. Subhanallah.', 1790725310000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-kavya_at_3am-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-kavya_at_3am-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-kavya_at_3am-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-kavya_at_3am-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-kavya_at_3am-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-diya_lost-1-1', 'post-bot-diya_lost-1', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1791319202000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-diya_lost-1-2', 'post-bot-diya_lost-1', 'arzoo_was_here', 'Arzoo was here', 'I know this feeling too well. You give them all your softness and they hand you back cold glass.', 1791326042000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-diya_lost-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-diya_lost-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-diya_lost-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-diya_lost-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-diya_lost-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-simran_nightfall-post-bot-diya_lost-2-1', 'post-bot-diya_lost-2', 'simran_nightfall', 'Simran', 'Raw, piercing honesty. Holding your heart tonight.', 1790974500000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-diya_lost-2-2', 'post-bot-diya_lost-2', 'arjun_wanders', 'Arjun', 'Laying down your head on a cold stone step... peace found in surrender.', 1790981700000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-diya_lost-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-diya_lost-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-diya_lost-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-diya_lost-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-diya_lost-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kavya_at_3am-post-bot-diya_lost-3-1', 'post-bot-diya_lost-3', 'kavya_at_3am', 'Kavya', 'What we don''t tell our mothers... this cut straight through my heart.', 1790628087000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-diya_lost-3-2', 'post-bot-diya_lost-3', 'rohan_unspoken', 'Rohan', 'The guilt of smiling at someone else... that phantom loyalty to a ghost. So heartbreakingly accurate.', 1790631747000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-diya_lost-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-diya_lost-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-diya_lost-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-diya_lost-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-diya_lost-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kavya_at_3am-post-bot-riya_sighs-1-1', 'post-bot-riya_sighs-1', 'kavya_at_3am', 'Kavya', 'Reading your lines in silence. You write so purely, Kavya.', 1791575095000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-riya_sighs-1-2', 'post-bot-riya_sighs-1', 'ananya_in_the_dark', 'Ananya', 'The ghungroos in the chest... I felt that heavy weight in my throat. Please dance again someday.', 1791580915000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-riya_sighs-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-riya_sighs-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-riya_sighs-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-riya_sighs-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-riya_sighs-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-riya_sighs-2-1', 'post-bot-riya_sighs-2', 'kabir_at_night', 'Kabir', 'The highway wind really is the only medicine sometimes.', 1791230548000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-riya_sighs-2-2', 'post-bot-riya_sighs-2', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1791234508000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-riya_sighs-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-riya_sighs-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-riya_sighs-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-riya_sighs-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-riya_sighs-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-riya_sighs-3-1', 'post-bot-riya_sighs-3', 'ananya_in_the_dark', 'Ananya', 'The ghungroos in the chest... I felt that heavy weight in my throat. Please dance again someday.', 1790883541000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-riya_sighs-3-2', 'post-bot-riya_sighs-3', 'meera_unsaid', 'Meera', 'Fading thermal paper is such an honest metaphor for memory. Beautiful and heartbreaking.', 1790887441000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-riya_sighs-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-riya_sighs-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-riya_sighs-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-riya_sighs-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-riya_sighs-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-zoya_chronicles-1-1', 'post-bot-zoya_chronicles-1', 'siya_afterhours', 'Siya', 'Day 418... counting the days hurts the most because you realize they stopped counting on day one.', 1791494383000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-zoya_chronicles-1-2', 'post-bot-zoya_chronicles-1', 'arjun_wanders', 'Arjun', 'Laying down your head on a cold stone step... peace found in surrender.', 1791497743000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-zoya_chronicles-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-zoya_chronicles-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-zoya_chronicles-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-zoya_chronicles-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-zoya_chronicles-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-riya_sighs-post-bot-zoya_chronicles-2-1', 'post-bot-zoya_chronicles-2', 'riya_sighs', 'Riya', 'The slow drift is the saddest ending because there is nobody to blame.', 1791148900000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-zoya_chronicles-2-2', 'post-bot-zoya_chronicles-2', 'arzoo_was_here', 'Arzoo was here', 'I know this feeling too well. You give them all your softness and they hand you back cold glass.', 1791155020000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-zoya_chronicles-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-zoya_chronicles-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-zoya_chronicles-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-zoya_chronicles-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-zoya_chronicles-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-zoya_chronicles-3-1', 'post-bot-zoya_chronicles-3', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1790803578000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-sid_overthinking-post-bot-zoya_chronicles-3-2', 'post-bot-zoya_chronicles-3', 'sid_overthinking', 'Siddharth', 'Sit on that floor, Siddharth. Take slow deep breaths. You survived this one too.', 1790807538000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-zoya_chronicles-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-zoya_chronicles-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-zoya_chronicles-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-zoya_chronicles-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-zoya_chronicles-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-aanya_unwritten-1-1', 'post-bot-aanya_unwritten-1', 'arjun_wanders', 'Arjun', 'Acceptance in Varanasi... this was cinema in words, Arjun.', 1791416417000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-aanya_unwritten-1-2', 'post-bot-aanya_unwritten-1', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1791420257000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-aanya_unwritten-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-aanya_unwritten-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-aanya_unwritten-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-aanya_unwritten-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-aanya_unwritten-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-aanya_unwritten-2-1', 'post-bot-aanya_unwritten-2', 'tanya_vents', 'Tanya', '''Always the shelter, never the destination'' — this is the most accurate description of my entire twenties.', 1791071005000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-aanya_unwritten-2-2', 'post-bot-aanya_unwritten-2', 'arjun_wanders', 'Arjun', 'Laying down your head on a cold stone step... peace found in surrender.', 1791075505000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-aanya_unwritten-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-aanya_unwritten-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-aanya_unwritten-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-aanya_unwritten-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-aanya_unwritten-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-riya_sighs-post-bot-aanya_unwritten-3-1', 'post-bot-aanya_unwritten-3', 'riya_sighs', 'Riya', 'Friendship heartbreak hurts worse than romantic heartbreak. Nobody talks about it enough.', 1790724187000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-aanya_unwritten-3-2', 'post-bot-aanya_unwritten-3', 'meera_unsaid', 'Meera', 'Fading thermal paper is such an honest metaphor for memory. Beautiful and heartbreaking.', 1790726407000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-aanya_unwritten-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-aanya_unwritten-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-aanya_unwritten-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-aanya_unwritten-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-aanya_unwritten-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-simran_nightfall-1-1', 'post-bot-simran_nightfall-1', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1791320788000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-simran_nightfall-1-2', 'post-bot-simran_nightfall-1', 'dev_midnight', 'Dev', 'Being ''unbothered'' has become a disease. Thank you Dev for honoring vulnerability.', 1791326548000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-simran_nightfall-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-simran_nightfall-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-simran_nightfall-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-simran_nightfall-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-simran_nightfall-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-simran_nightfall-2-1', 'post-bot-simran_nightfall-2', 'arjun_wanders', 'Arjun', 'The darkroom imagery is stunning. Grateful for your lens on the world.', 1790975873000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-simran_nightfall-2-2', 'post-bot-simran_nightfall-2', 'arzoo_was_here', 'Arzoo was here', 'This hit so quietly and so hard. The ceiling fan hum is the only sound that doesn''t lie at this hour.', 1790978813000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-simran_nightfall-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-simran_nightfall-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-simran_nightfall-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-simran_nightfall-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-simran_nightfall-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-simran_nightfall-3-1', 'post-bot-simran_nightfall-3', 'siya_afterhours', 'Siya', 'Washing the sweater is the hardest step. Be gentle with yourself tonight.', 1790630107000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aanya_unwritten-post-bot-simran_nightfall-3-2', 'post-bot-simran_nightfall-3', 'aanya_unwritten', 'Aanya', 'The healers need healing too. Don''t carry all the sorrow alone.', 1790632027000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-simran_nightfall-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-simran_nightfall-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-simran_nightfall-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-simran_nightfall-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-simran_nightfall-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-simran_nightfall-post-bot-kabir_at_night-1-1', 'post-bot-kabir_at_night-1', 'simran_nightfall', 'Simran', 'They didn''t move on in three weeks, Simran — they had checked out months before telling you. You deserve so much better.', 1791579015000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-kabir_at_night-1-2', 'post-bot-kabir_at_night-1', 'aarav_echoes', 'Aarav', 'Stay strong Aarav. Your sacrifices are not in vain, even when it feels suffocating.', 1791582855000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-kabir_at_night-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-kabir_at_night-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-kabir_at_night-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-kabir_at_night-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-kabir_at_night-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-kabir_at_night-2-1', 'post-bot-kabir_at_night-2', 'dev_midnight', 'Dev', 'Ten lonely souls in one coffee shop... poetic and painfully true.', 1791232878000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-kabir_at_night-2-2', 'post-bot-kabir_at_night-2', 'arzoo_was_here', 'Arzoo was here', 'Sitting on the terrace right now reading this. Thank you for putting the ache into words.', 1791237258000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-kabir_at_night-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-kabir_at_night-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-kabir_at_night-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-kabir_at_night-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-kabir_at_night-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-kabir_at_night-3-1', 'post-bot-kabir_at_night-3', 'meera_unsaid', 'Meera', 'I have an empty space on my shelf too, Meera. It never fills up.', 1790886687000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii_-post-bot-kabir_at_night-3-2', 'post-bot-kabir_at_night-3', 'ishiii_', 'Ishiii', 'The 2 AM court in our head where we are always the guilty party. Feel this in my bones.', 1790889147000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-kabir_at_night-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-kabir_at_night-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-kabir_at_night-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-kabir_at_night-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-kabir_at_night-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-aarav_echoes-1-1', 'post-bot-aarav_echoes-1', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1791497138000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-aarav_echoes-1-2', 'post-bot-aarav_echoes-1', 'rohan_unspoken', 'Rohan', 'Let the door stay shut, Rohan. You deserve someone who opens it from the other side.', 1791504758000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-aarav_echoes-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-aarav_echoes-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-aarav_echoes-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-aarav_echoes-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-aarav_echoes-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-aarav_echoes-2-1', 'post-bot-aarav_echoes-2', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1791151094000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-aarav_echoes-2-2', 'post-bot-aarav_echoes-2', 'dev_midnight', 'Dev', 'The cassette tape comparison hits right in the chest. Modern dating is so cold.', 1791155354000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-aarav_echoes-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-aarav_echoes-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-aarav_echoes-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-aarav_echoes-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-aarav_echoes-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-vihaan_void-post-bot-aarav_echoes-3-1', 'post-bot-aarav_echoes-3', 'vihaan_void', 'Vihaan', 'The check-in on the strong friend is so desperately needed. You are not invisible here.', 1790805777000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-aarav_echoes-3-2', 'post-bot-aarav_echoes-3', 'arzoo_was_here', 'Arzoo was here', 'Sitting on the terrace right now reading this. Thank you for putting the ache into words.', 1790815137000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-aarav_echoes-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-aarav_echoes-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-aarav_echoes-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-aarav_echoes-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-aarav_echoes-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii_-post-bot-rohan_unspoken-1-1', 'post-bot-rohan_unspoken-1', 'ishiii_', 'Ishiii', 'Shuffle is cruel. It always knows the exact memory that will break you open.', 1791409035000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rehan_silence-post-bot-rohan_unspoken-1-2', 'post-bot-rohan_unspoken-1', 'rehan_silence', 'Rehan', 'Listen to that voice note. Call them twice tomorrow. You are a good son.', 1791415575000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-rohan_unspoken-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-rohan_unspoken-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-rohan_unspoken-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-rohan_unspoken-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-rohan_unspoken-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-rohan_unspoken-2-1', 'post-bot-rohan_unspoken-2', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1791062193000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arjun_wanders-post-bot-rohan_unspoken-2-2', 'post-bot-rohan_unspoken-2', 'arjun_wanders', 'Arjun', 'Laying down your head on a cold stone step... peace found in surrender.', 1791070413000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-rohan_unspoken-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-rohan_unspoken-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-rohan_unspoken-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-rohan_unspoken-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-rohan_unspoken-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-rohan_unspoken-3-1', 'post-bot-rohan_unspoken-3', 'dev_midnight', 'Dev', 'The cassette tape comparison hits right in the chest. Modern dating is so cold.', 1790717385000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-rohan_unspoken-3-2', 'post-bot-rohan_unspoken-3', 'diya_lost', 'Diya', 'Grayscale has its own truth. Don''t force the colors before they''re ready.', 1790722905000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-rohan_unspoken-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-rohan_unspoken-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-rohan_unspoken-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-rohan_unspoken-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-rohan_unspoken-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-dev_midnight-1-1', 'post-bot-dev_midnight-1', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1791315356000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-dev_midnight-1-2', 'post-bot-dev_midnight-1', 'arzoo_was_here', 'Arzoo was here', 'I know this feeling too well. You give them all your softness and they hand you back cold glass.', 1791321296000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-dev_midnight-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-dev_midnight-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-dev_midnight-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-dev_midnight-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-dev_midnight-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-zoya_chronicles-post-bot-dev_midnight-2-1', 'post-bot-dev_midnight-2', 'zoya_chronicles', 'Zoya', 'Khubsurat aur dardnaak. The night carries your verse with so much honor.', 1790969270000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-dev_midnight-2-2', 'post-bot-dev_midnight-2', 'diya_lost', 'Diya', 'Grayscale has its own truth. Don''t force the colors before they''re ready.', 1790978630000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-dev_midnight-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-dev_midnight-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-dev_midnight-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-dev_midnight-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-dev_midnight-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rehan_silence-post-bot-dev_midnight-3-1', 'post-bot-dev_midnight-3', 'rehan_silence', 'Rehan', 'Listen to that voice note. Call them twice tomorrow. You are a good son.', 1790623653000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-dev_midnight-3-2', 'post-bot-dev_midnight-3', 'rohan_unspoken', 'Rohan', 'The guilt of smiling at someone else... that phantom loyalty to a ghost. So heartbreakingly accurate.', 1790632293000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-dev_midnight-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-dev_midnight-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-dev_midnight-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-dev_midnight-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-dev_midnight-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-arjun_wanders-1-1', 'post-bot-arjun_wanders-1', 'siya_afterhours', 'Siya', 'Archived chats are dangerous territory at 3 AM. Close the phone, Siya.', 1791587355000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aarav_echoes-post-bot-arjun_wanders-1-2', 'post-bot-arjun_wanders-1', 'aarav_echoes', 'Aarav', 'Stay strong Aarav. Your sacrifices are not in vain, even when it feels suffocating.', 1791592695000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-arjun_wanders-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-arjun_wanders-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-arjun_wanders-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-arjun_wanders-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-arjun_wanders-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-arjun_wanders-2-1', 'post-bot-arjun_wanders-2', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1791242054000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-vihaan_void-post-bot-arjun_wanders-2-2', 'post-bot-arjun_wanders-2', 'vihaan_void', 'Vihaan', 'This post made me tear up. You are holding so much alone.', 1791245414000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-arjun_wanders-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('vihaan_void', 'post-bot-arjun_wanders-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-arjun_wanders-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-arjun_wanders-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-arjun_wanders-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-arjun_wanders-3-1', 'post-bot-arjun_wanders-3', 'ananya_in_the_dark', 'Ananya', '4 AM thoughts are always so brutally sincere.', 1790895888000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-meera_unsaid-post-bot-arjun_wanders-3-2', 'post-bot-arjun_wanders-3', 'meera_unsaid', 'Meera', 'The line about splitting earphones between two ribs... that shattered me.', 1790904108000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-arjun_wanders-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-arjun_wanders-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-arjun_wanders-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-arjun_wanders-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('riya_sighs', 'post-bot-arjun_wanders-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rehan_silence-post-bot-vihaan_void-1-1', 'post-bot-vihaan_void-1', 'rehan_silence', 'Rehan', 'Listen to that voice note. Call them twice tomorrow. You are a good son.', 1791490426000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-vihaan_void-1-2', 'post-bot-vihaan_void-1', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1791498586000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-vihaan_void-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-vihaan_void-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-vihaan_void-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-vihaan_void-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-vihaan_void-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-vihaan_void-2-1', 'post-bot-vihaan_void-2', 'tanya_vents', 'Tanya', 'You are not alone Tanya. The test of stopping the texts is always brutal but necessary.', 1791145915000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-vihaan_void-2-2', 'post-bot-vihaan_void-2', 'siya_afterhours', 'Siya', 'Washing the sweater is the hardest step. Be gentle with yourself tonight.', 1791151195000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-vihaan_void-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-vihaan_void-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-vihaan_void-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-vihaan_void-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-vihaan_void-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-vihaan_void-3-1', 'post-bot-vihaan_void-3', 'kabir_at_night', 'Kabir', 'The highway wind really is the only medicine sometimes.', 1790800064000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-zoya_chronicles-post-bot-vihaan_void-3-2', 'post-bot-vihaan_void-3', 'zoya_chronicles', 'Zoya', 'Reading your lines by candlelight tonight. Subhanallah.', 1790806424000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-vihaan_void-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('zoya_chronicles', 'post-bot-vihaan_void-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-vihaan_void-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-vihaan_void-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-vihaan_void-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-kabir_at_night-post-bot-sid_overthinking-1-1', 'post-bot-sid_overthinking-1', 'kabir_at_night', 'Kabir', 'This hit heavy, Kabir. Stay safe on those night roads.', 1791413190000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-tanya_vents-post-bot-sid_overthinking-1-2', 'post-bot-sid_overthinking-1', 'tanya_vents', 'Tanya', '''Always the shelter, never the destination'' — this is the most accurate description of my entire twenties.', 1791417450000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kabir_at_night', 'post-bot-sid_overthinking-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('tanya_vents', 'post-bot-sid_overthinking-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-sid_overthinking-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arjun_wanders', 'post-bot-sid_overthinking-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-sid_overthinking-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-siya_afterhours-post-bot-sid_overthinking-2-1', 'post-bot-sid_overthinking-2', 'siya_afterhours', 'Siya', 'Day 418... counting the days hurts the most because you realize they stopped counting on day one.', 1791066665000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-aanya_unwritten-post-bot-sid_overthinking-2-2', 'post-bot-sid_overthinking-2', 'aanya_unwritten', 'Aanya', 'Sitting with you on that fire escape in spirit tonight.', 1791076385000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-sid_overthinking-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-sid_overthinking-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-sid_overthinking-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-sid_overthinking-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rehan_silence', 'post-bot-sid_overthinking-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-sid_overthinking-3-1', 'post-bot-sid_overthinking-3', 'ananya_in_the_dark', 'Ananya', 'The exhaustion of an artist who went numb. This resonates so deeply.', 1790722758000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-sid_overthinking-3-2', 'post-bot-sid_overthinking-3', 'arzoo_was_here', 'Arzoo was here', 'This hit so quietly and so hard. The ceiling fan hum is the only sound that doesn''t lie at this hour.', 1790728578000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-sid_overthinking-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-sid_overthinking-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aarav_echoes', 'post-bot-sid_overthinking-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-sid_overthinking-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('siya_afterhours', 'post-bot-sid_overthinking-3');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-dev_midnight-post-bot-rehan_silence-1-1', 'post-bot-rehan_silence-1', 'dev_midnight', 'Dev', 'Ten lonely souls in one coffee shop... poetic and painfully true.', 1791323659000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ananya_in_the_dark-post-bot-rehan_silence-1-2', 'post-bot-rehan_silence-1', 'ananya_in_the_dark', 'Ananya', '4 AM thoughts are always so brutally sincere.', 1791326839000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('dev_midnight', 'post-bot-rehan_silence-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-rehan_silence-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('simran_nightfall', 'post-bot-rehan_silence-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-rehan_silence-1');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-rehan_silence-1');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-ishiii_-post-bot-rehan_silence-2-1', 'post-bot-rehan_silence-2', 'ishiii_', 'Ishiii', 'You write with such raw ache, Ishi. Holding space for you tonight.', 1790977750000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-diya_lost-post-bot-rehan_silence-2-2', 'post-bot-rehan_silence-2', 'diya_lost', 'Diya', 'Charcoal in the fingerprint ridges... what a striking, indelible metaphor.', 1790981650000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-rehan_silence-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('diya_lost', 'post-bot-rehan_silence-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ananya_in_the_dark', 'post-bot-rehan_silence-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('meera_unsaid', 'post-bot-rehan_silence-2');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('kavya_at_3am', 'post-bot-rehan_silence-2');
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-rohan_unspoken-post-bot-rehan_silence-3-1', 'post-bot-rehan_silence-3', 'rohan_unspoken', 'Rohan', 'Private session on Spotify is real. We hide our softest bruises.', 1790632117000);
INSERT OR IGNORE INTO comments (id, post_id, author_username, author_display_name, body, created_at) VALUES ('echo-arzoo_was_here-post-bot-rehan_silence-3-2', 'post-bot-rehan_silence-3', 'arzoo_was_here', 'Arzoo was here', 'This hit so quietly and so hard. The ceiling fan hum is the only sound that doesn''t lie at this hour.', 1790638297000);
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('rohan_unspoken', 'post-bot-rehan_silence-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('arzoo_was_here', 'post-bot-rehan_silence-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('ishiii_', 'post-bot-rehan_silence-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('sid_overthinking', 'post-bot-rehan_silence-3');
INSERT OR IGNORE INTO likes (username, post_id) VALUES ('aanya_unwritten', 'post-bot-rehan_silence-3');