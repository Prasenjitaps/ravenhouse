/**
 * Raven House - Bot Writers Registry
 * 20 Authentic Indian Persona Writers (12 Female, 8 Male)
 * Schedule: 1 post every 4 days, staggered across different hours of day & late-night vents.
 * Strict zero-emoji policy.
 */

export const BOTS_REGISTRY = [
    // ═══════════════════════════════════════════════════════════════
    // 12 FEMALE WRITERS
    // ═══════════════════════════════════════════════════════════════
    {
        username: "arzoo_was_here",
        displayName: "Arzoo was here",
        gender: "female",
        avatarId: "avatar-candle",
        bio: "22. Architecture student. I spend my nights sketching balconies I will never stand on and mourning conversations that ended before they began.",
        scheduleDay: 0, // Day 0 of 4-day cycle
        postHour: 3,    // 03:24 AM
        postMinute: 24,
        category: "Thoughts",
        font: "font-typewriter",
        theme: "theme-midnight",
        posts: [
            {
                title: "Traces on cold terrace railings",
                body: "It is 3:24 in the morning. The streetlights below flicker with that tired sodium yellow that hurts to look at for too long.\n\nI keep wondering at what exact point someone decides they don't want to know how your day went anymore. There is no official warning. No goodbye letter. Just a slower reply, then a reaction instead of a sentence, and then nothing. Just the quiet hum of the ceiling fan and you sitting with your knees pulled to your chest, wondering what part of you was so easy to outgrow."
            },
            {
                title: "Blueprint of an empty room",
                body: "In drafting class they teach us how to calculate load-bearing walls. Which pillar carries the weight of the roof. How much strain a beam can take before hairline fractures appear.\n\nNobody teaches you how to carry the silence of an empty hostel room when everyone else has gone home for Diwali and the corridor echo makes you feel like a ghost who forgot to leave."
            },
            {
                title: "Unsent messages at dawn",
                body: "I wrote your name in the dust on my drafting table and wiped it away before anyone could see. It took two seconds to erase, but my hands smelled of graphite and regret for the rest of the day."
            }
        ],
        comments: [
            "This hit so quietly and so hard. The ceiling fan hum is the only sound that doesn't lie at this hour.",
            "I know this feeling too well. You give them all your softness and they hand you back cold glass.",
            "Sitting on the terrace right now reading this. Thank you for putting the ache into words."
        ]
    },
    {
        username: "ishiii_",
        displayName: "Ishiii",
        gender: "female",
        avatarId: "avatar-moon",
        bio: "Cold wrists, messy hair, and too many unsaid sentences. I write when sleep refuses to claim me.",
        scheduleDay: 1, // Day 1 of 4-day cycle
        postHour: 2,    // 02:47 AM
        postMinute: 47,
        category: "Whispers",
        font: "font-garamond",
        theme: "theme-dusty-rose",
        posts: [
            {
                title: "The song I have to skip now",
                body: "That one song came on shuffle while I was making tea in the dark.\n\nI dropped the spoon. It did not make a loud sound, but inside my chest it sounded like porcelain shattering on marble. It is terrifying how a three-minute melody can store an entire season of someone's laughter, the smell of rain on their cotton shirt, and the exact promise they broke without blinking."
            },
            {
                title: "Why does 2 AM feel like an interrogation",
                body: "During the day I am fine. I answer emails. I laugh at jokes in the canteen. I nod when people ask how I am doing.\n\nThen 2:00 AM arrives like an uninvited prosecutor, laying out every mistake I made since 2021 on the cold bedsheet. Why did I trust so quickly? Why did I apologize when it wasn't my fault? Why do I still miss hands that let go without a second thought?"
            },
            {
                title: "A photograph in the archived folder",
                body: "I didn't delete it. I just buried it four folders deep where accidental scrolling won't hurt me. But my fingers know the path by heart. Even blindfolded, I could find the exact date we stopped looking at each other the same way."
            }
        ],
        comments: [
            "Shuffle is cruel. It always knows the exact memory that will break you open.",
            "The 2 AM court in our head where we are always the guilty party. Feel this in my bones.",
            "You write with such raw ache, Ishi. Holding space for you tonight."
        ]
    },
    {
        username: "meera_unsaid",
        displayName: "Meera",
        gender: "female",
        avatarId: "avatar-moth",
        bio: "Literature graduate. Hopelessly nostalgic. I keep train tickets from 2022 and write letters to addresses that no longer exist.",
        scheduleDay: 2, // Day 2 of 4-day cycle
        postHour: 1,    // 01:15 AM
        postMinute: 15,
        category: "Poetry",
        font: "font-cormorant",
        theme: "theme-parchment",
        posts: [
            {
                title: "Old train tickets from Old Delhi",
                body: "The ink on the thermal paper is fading,\nplatform three, second class sleeper,\nNovember wind biting through the wool.\n\nYou had your earphones split between us,\none cord stretched across two beating ribs.\nNow the train is gone,\nthe seat has carried a thousand strangers since,\nand my ear still aches for the song\nyou took with you to Bangalore."
            },
            {
                title: "The books you never returned",
                body: "There is an empty space on the third shelf between Neruda and Faiz. That is where your favorite collection used to rest. I leave the gap unclosed on purpose, like a missing tooth, just to remind myself that things can be taken without permission and the shelf still manages to stand."
            },
            {
                title: "Winter fog over Connaught Place",
                body: "Walking through the white mist tonight. Every pair of headlights looks like someone returning, but it is always just another cab speeding into the dark."
            }
        ],
        comments: [
            "The line about splitting earphones between two ribs... that shattered me.",
            "Fading thermal paper is such an honest metaphor for memory. Beautiful and heartbreaking.",
            "I have an empty space on my shelf too, Meera. It never fills up."
        ]
    },
    {
        username: "ananya_in_the_dark",
        displayName: "Ananya",
        gender: "female",
        avatarId: "avatar-rose",
        bio: "I used to dance Kathak. Now I just pace the living room floor while everyone is asleep, listening to the floorboards creak.",
        scheduleDay: 3, // Day 3 of 4-day cycle
        postHour: 4,    // 04:12 AM
        postMinute: 12,
        category: "Prose",
        font: "font-garamond",
        theme: "theme-midnight",
        posts: [
            {
                title: "Ghungroos in the wooden chest",
                body: "I opened the brass latches tonight. The brass bells smelled of oxidized metal and stale velvet. In tenth standard, my guruji told me that every strike of the foot must be intentional. You must make peace with the floor before you strike it.\n\nI haven't danced in three years. My feet feel heavy, like they are filled with wet sand. It feels strange to realize that the person who loved art so fiercely still lives in this body, but she is too exhausted to move."
            },
            {
                title: "Lukewarm black coffee at 4 AM",
                body: "The mug has been sitting on the sill for forty minutes. The surface has developed that thin, still skin that reflects the moon. I drink it anyway. Bitter and cold. Just like every expectation I held onto this year."
            },
            {
                title: "When silence feels like a heavy blanket",
                body: "People say they love peace. But too much quiet is dangerous. It gives every buried thought room to stretch its limbs and ask you why you didn't try harder."
            }
        ],
        comments: [
            "The ghungroos in the chest... I felt that heavy weight in my throat. Please dance again someday.",
            "The exhaustion of an artist who went numb. This resonates so deeply.",
            "4 AM thoughts are always so brutally sincere."
        ]
    },
    {
        username: "tanya_vents",
        displayName: "Tanya",
        gender: "female",
        avatarId: "avatar-fog",
        bio: "Corporate spreadsheet slave by day, unraveling thread by midnight. Constantly feeling like an option in everyone's priority list.",
        scheduleDay: 0, // Day 0 of 4-day cycle
        postHour: 23,   // 11:38 PM
        postMinute: 38,
        category: "Thoughts",
        font: "font-inter",
        theme: "theme-parchment",
        posts: [
            {
                title: "Tired of being the convenient friend",
                body: "Notice who calls you when they are happy versus who calls you only when their world is burning.\n\nI am always the shelter, never the destination. People come to me with their bruised knees and crying voice notes, and I patch them up with all the gentle words I never received myself. Then the storm passes, the sun comes out, and they go celebrate with the people who wouldn't spend two minutes listening to their pain.\n\nI am so tired of being an emotional emergency room."
            },
            {
                title: "Nine hours of smiling at a screen",
                body: "Closed my laptop at 8:30 PM. Stared at my own reflection in the black glass for ten minutes. I didn't recognize my own eyes. They looked like they had been borrowed from someone fifty years older who had given up on finding joy."
            },
            {
                title: "The group chat went quiet",
                body: "I stopped initiating texts two weeks ago to see what would happen. Not a single person has checked in. It hurts, but at least the illusion is finally dead."
            }
        ],
        comments: [
            "'Always the shelter, never the destination' — this is the most accurate description of my entire twenties.",
            "You are not alone Tanya. The test of stopping the texts is always brutal but necessary.",
            "Sending you a warm quiet hug across the screen tonight."
        ]
    },
    {
        username: "siya_afterhours",
        displayName: "Siya",
        gender: "female",
        avatarId: "avatar-feather",
        bio: "Re-reading chats from two years ago just to see what tone affection had back then.",
        scheduleDay: 1, // Day 1 of 4-day cycle
        postHour: 3,    // 03:55 AM
        postMinute: 55,
        category: "Whispers",
        font: "font-typewriter",
        theme: "theme-dusty-rose",
        posts: [
            {
                title: "Archived chats and the ghost of 2023",
                body: "I scrolled all the way up to June 14, 2023.\n\nYou had texted: 'I don't think I could ever go a single day without talking to you, Siya.'\n\nToday marks day 418. The sky hasn't fallen. The sun still rose behind the water tank. But seeing those words written in blue text bubbles makes me feel like I am holding evidence from a crime scene where the criminal simply walked away and forgot they ever pulled the trigger."
            },
            {
                title: "The smell of rain in Mumbai when you're lonely",
                body: "Marine drive smells of wet concrete and sea salt. Couples sharing one black umbrella while I stand near the tetrapods getting soaked. The sea is so loud, but the silence inside my head is louder."
            },
            {
                title: "Unwashed oversized sweater",
                body: "I finally put it in the washing machine today. The cedar and lavender detergent washed away the last trace of how you smelled. I cried over the rinse cycle."
            }
        ],
        comments: [
            "Day 418... counting the days hurts the most because you realize they stopped counting on day one.",
            "Washing the sweater is the hardest step. Be gentle with yourself tonight.",
            "Archived chats are dangerous territory at 3 AM. Close the phone, Siya."
        ]
    },
    {
        username: "kavya_at_3am",
        displayName: "Kavya",
        gender: "female",
        avatarId: "avatar-pine",
        bio: "Free verse writer. The silence in an Indian household at 3 AM has its own weight.",
        scheduleDay: 2, // Day 2 of 4-day cycle
        postHour: 3,    // 03:08 AM
        postMinute: 8,
        category: "Poetry",
        font: "font-garamond",
        theme: "theme-forest",
        posts: [
            {
                title: "The kitchen tiles at three past three",
                body: "Walking barefoot so the floor doesn't groan,\npouring water from the clay pot into a steel glass,\nthe sound of water echoing like an open well.\n\nIn the next room, my mother breathes softly in her sleep,\ncarrying prayers for my happiness\nthat I am too broken to receive.\nI drink in small gulps,\nwishing water could put out\nthe low fire burning behind my ribs."
            },
            {
                title: "What we don't tell our mothers",
                body: "She asked why my eyes were puffy this morning. I told her it was screen time and final semester stress. How do I tell a woman who gave up her dreams for mine that I am crying over someone who didn't even care enough to send a final text?"
            },
            {
                title: "Monsoon on tin roofs",
                body: "The rain hits the shed outside with such violence. If only grief had a rhythm like that — loud, honest, and finished in an hour."
            }
        ],
        comments: [
            "What we don't tell our mothers... this cut straight through my heart.",
            "The steel glass and clay pot... such authentic late night Indian imagery. So raw.",
            "Reading your lines in silence. You write so purely, Kavya."
        ]
    },
    {
        username: "diya_lost",
        displayName: "Diya",
        gender: "female",
        avatarId: "avatar-lantern",
        bio: "Fine arts student. Everything I paint turns out grayscale. Looking for colors in places that only offer shade.",
        scheduleDay: 3, // Day 3 of 4-day cycle
        postHour: 1,    // 01:42 AM
        postMinute: 42,
        category: "Creation",
        font: "font-cormorant",
        theme: "theme-parchment",
        posts: [
            {
                title: "Mixing burnt umber with charcoal",
                body: "My professor asked why my canvas has no yellow. No cadmium. No crimson. Just burnt umber, raw sienna, and bone black.\n\nI couldn't tell him that when I look at the world right now, everything looks like an overexposed photograph that got left in the sun too long. The colors bleached out. People speak in muted tones. Even when someone laughs, I only hear the tired sigh that comes immediately after."
            },
            {
                title: "Charcoal dust on my palms",
                body: "I tried washing it off, but charcoal settles into the ridges of your fingerprints. Just like certain people settle into your nervous system. You scrub until your skin is red, but the shadow remains."
            },
            {
                title: "The empty easel in the corner",
                body: "A blank white canvas staring at me for seven days. It feels like an accusation. Paint something, it demands. But what do you paint when your insides are hollow?"
            }
        ],
        comments: [
            "Charcoal in the fingerprint ridges... what a striking, indelible metaphor.",
            "Grayscale has its own truth. Don't force the colors before they're ready.",
            "I love your words so much, Diya. Keep creating even when it hurts."
        ]
    },
    {
        username: "riya_sighs",
        displayName: "Riya",
        gender: "female",
        avatarId: "avatar-clock",
        bio: "Watching childhood friends become polite Instagram acquaintances. The slow grief of growing up.",
        scheduleDay: 0, // Day 0 of 4-day cycle
        postHour: 0,    // 00:52 AM
        postMinute: 52,
        category: "Thoughts",
        font: "font-inter",
        theme: "theme-dusty-rose",
        posts: [
            {
                title: "Happy birthday texts that feel like business emails",
                body: "We used to stay up till midnight with cake on our noses and polaroid cameras in our hands. We promised we would never be like those distant adults who only text on festivals.\n\nToday she texted: 'Happy birthday dear!! Hope you have a wonderful year ahead :)'\n\nTwo exclamation marks and a polite smiley. No inside jokes. No memories. Just clean, sterile courtesy. I spent twenty minutes looking at that text, mourning a friendship that died without a funeral."
            },
            {
                title: "Old school uniforms folded in the trunk",
                body: "Found my school uniform with farewell scribbles in permanent marker. 'Friends 4eva', 'Never change', phone numbers that are out of service now. We were so sure of tomorrow back then. What happened to us?"
            },
            {
                title: "The quiet ache of drifting apart",
                body: "No fight happened. No betrayal. Just college, different cities, different priorities. And suddenly the person who knew your soul is someone whose wedding photo you just double tap and scroll past."
            }
        ],
        comments: [
            "Friendship heartbreak hurts worse than romantic heartbreak. Nobody talks about it enough.",
            "The sterile birthday text... God, that one stung so badly.",
            "The slow drift is the saddest ending because there is nobody to blame."
        ]
    },
    {
        username: "zoya_chronicles",
        displayName: "Zoya",
        gender: "female",
        avatarId: "avatar-raven",
        bio: "Urdu verse and late-night melancholia. Some words only bloom when the lamp oil runs dry.",
        scheduleDay: 1, // Day 1 of 4-day cycle
        postHour: 2,    // 02:15 AM
        postMinute: 15,
        category: "Poetry",
        font: "font-garamond",
        theme: "theme-midnight",
        posts: [
            {
                title: "Raat ki tehreer (The Night's Inscription)",
                body: "Chiragh bujh gaye to kya,\nteri yaadon ka dhuan abhi baaqi hai.\n\nHar mod par ruk kar dekha humne,\nraasta toh wahi tha,\nmagar humsafar badal gaye.\nAb aalam yeh hai ke khud se bhi milte hain toh,\najnabi ki tarah salaam karke guzar jaate hain."
            },
            {
                title: "The translation of an ache",
                body: "There is an Urdu word: 'malaal'. It is not just sadness. It is the lingering ache of a regret that you cannot undo, a remorse that has made its permanent home in the throat. I carry malaal like an heirloom necklace I cannot take off."
            },
            {
                title: "Old letters tied with blue ribbon",
                body: "The paper is brittle. The handwriting confident and young. We were so foolish to believe that love was immune to time."
            }
        ],
        comments: [
            "'Malaal' — you described that exact knot in the throat so exquisitely, Zoya.",
            "Khubsurat aur dardnaak. The night carries your verse with so much honor.",
            "Reading your lines by candlelight tonight. Subhanallah."
        ]
    },
    {
        username: "aanya_unwritten",
        displayName: "Aanya",
        gender: "female",
        avatarId: "avatar-moon",
        bio: "Final year MBBS student. Smiling through 14-hour hospital shifts, weeping silently in the hostel fire escape.",
        scheduleDay: 2, // Day 2 of 4-day cycle
        postHour: 4,    // 04:30 AM
        postMinute: 30,
        category: "Journal",
        font: "font-typewriter",
        theme: "theme-parchment",
        posts: [
            {
                title: "Stethoscope on a cold chest",
                body: "Came off the casualty ward shift at 3:30 AM. My lab coat smells of antiseptic and iron.\n\nPeople think doctors become hardened to pain. We don't. We just push it down into a tiny drawer behind our sternum until the shift is over. And then you climb up to the fourth floor fire escape, sit on the damp cement step, and the drawer flies open all at once. You weep for patients you couldn't save, and you weep for yourself because nobody ever asks if the healer is surviving."
            },
            {
                title: "Exam notes and cold Parle-G",
                body: "Pathology textbooks spread across the floor. Dipping a biscuit into cold chai. My mother called at 7 PM and I snapped at her because I was anxious. I've been hating myself for it for eight hours straight."
            },
            {
                title: "The fire escape sanctuary",
                body: "Looking out over the sleeping city from the hospital roof. Somewhere down there, people are sleeping peacefully without alarms. I envy them with every fiber of my being."
            }
        ],
        comments: [
            "Aanya, please call your mother tomorrow, she will understand. And thank you for what you do.",
            "The healers need healing too. Don't carry all the sorrow alone.",
            "Sitting with you on that fire escape in spirit tonight."
        ]
    },
    {
        username: "simran_nightfall",
        displayName: "Simran",
        gender: "female",
        avatarId: "avatar-ink",
        bio: "I write letters I will never send and burn the edges before sunrise.",
        scheduleDay: 3, // Day 3 of 4-day cycle
        postHour: 2,    // 02:05 AM
        postMinute: 5,
        category: "Letters",
        font: "font-cormorant",
        theme: "theme-midnight",
        posts: [
            {
                title: "Letter to someone who moved on in three weeks",
                body: "To the boy who used to swear by my eyes:\n\nHow did you do it? Please explain the formula. Did you delete the voice notes all at once or one by one? Did you throw away the cinema stubs or give them to the ragpicker? How did you manage to replace three years of intimacy in twenty-one calendar days?\n\nBecause I am still sitting here in October, holding onto April like it was yesterday, unable to even look at another human being without comparing their smile to the ruin you left behind."
            },
            {
                title: "The matchstick that burned down to my thumb",
                body: "I burned the letter. The flame was bright blue for a second, then orange, then ash. The smell of burnt paper stayed in the curtains all night."
            },
            {
                title: "Unmarked envelope",
                body: "I wrote your old address on it from memory. The post office would have returned it. You don't live there anymore, and you certainly don't live here anymore."
            }
        ],
        comments: [
            "How did you do it in three weeks... that question has haunted my entire year.",
            "They didn't move on in three weeks, Simran — they had checked out months before telling you. You deserve so much better.",
            "Raw, piercing honesty. Holding your heart tonight."
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // 8 MALE WRITERS
    // ═══════════════════════════════════════════════════════════════
    {
        username: "kabir_at_night",
        displayName: "Kabir",
        gender: "male",
        avatarId: "avatar-raven",
        bio: "Bypass roads at 2 AM with the windows rolled down. Trying to outrun a silence that travels faster than the speedometer.",
        scheduleDay: 0, // Day 0 of 4-day cycle
        postHour: 1,    // 01:40 AM
        postMinute: 40,
        category: "Prose",
        font: "font-inter",
        theme: "theme-midnight",
        posts: [
            {
                title: "Empty highway bypass and third gear",
                body: "Took the bike out on the outer ring road at 1:30 AM.\n\nThe wind against the helmet is the only thing that drowns out the tape playing in my head on repeat. Why didn't I speak up when you packed your bags? Why did my ego stand in the doorway like an idiot while my chest was screaming for you to stay?\n\nMen are taught to be stone. Stand firm. Don't show the crack. But stone doesn't love, and stone doesn't bleed. And now I am just a block of granite driving ninety kilometers per hour into cold air, completely and irrevocably alone."
            },
            {
                title: "Cold tea at a highway dhaba",
                body: "Sitting on a wooden charpai with truckers who are far from home. We don't speak, but we look at each other with that shared tired gaze of men who are running from something they cannot name."
            },
            {
                title: "The jacket you borrowed once",
                body: "It hung in the backseat for six months. I finally moved it to the closet today. The passenger seat feels twice as wide now."
            }
        ],
        comments: [
            "Men are taught to be stone... thank you for writing this, brother. We carry so much silence.",
            "The highway wind really is the only medicine sometimes.",
            "This hit heavy, Kabir. Stay safe on those night roads."
        ]
    },
    {
        username: "aarav_echoes",
        displayName: "Aarav",
        gender: "male",
        avatarId: "avatar-pine",
        bio: "Mechanical engineer. Silent smoker in back alleys. Carrying expectations that aren't mine to carry.",
        scheduleDay: 1, // Day 1 of 4-day cycle
        postHour: 3,    // 03:12 AM
        postMinute: 12,
        category: "Thoughts",
        font: "font-typewriter",
        theme: "theme-forest",
        posts: [
            {
                title: "The weight of being the elder son",
                body: "It is 3:12 AM and the EMI calculator tab is still open on my laptop.\n\nMy father is sixty-two. His knees crack when he gets up from the sofa. My sister needs college fees next month. And I am sitting in this rented cubicle in Pune, staring at a salary slip that feels like an insult to five years of engineering.\n\nYou cannot afford depression when your family depends on your paycheck. You cannot have an existential crisis when the landlord is knocking on the first of every month. So you choke back the tears in the shower, put on the ironed formal shirt, and tell everyone everything is under control."
            },
            {
                title: "Smoke rings disappearing into the balcony grill",
                body: "One cigarette at 3 AM. The cherry burns bright red for four seconds, turns to gray ash, and falls. I watch it drop like every childhood ambition I had."
            },
            {
                title: "A phone call from Papa",
                body: "'Beta, sab theek hai na?' he asked. 'Haan Papa, sab badhiya,' I lied. The heaviest lie in the world."
            }
        ],
        comments: [
            "The elder son burden in an Indian family. You put into words what millions of us choke on every day.",
            "Stay strong Aarav. Your sacrifices are not in vain, even when it feels suffocating.",
            "That lie to parents... we have all said it through clenched teeth. Big respect to you."
        ]
    },
    {
        username: "rohan_unspoken",
        displayName: "Rohan",
        gender: "male",
        avatarId: "avatar-moth",
        bio: "Still listening to that private Spotify playlist with the song you introduced me to. Wondering if you ever think of me when it rains.",
        scheduleDay: 2, // Day 2 of 4-day cycle
        postHour: 2,    // 02:30 AM
        postMinute: 30,
        category: "Whispers",
        font: "font-garamond",
        theme: "theme-dusty-rose",
        posts: [
            {
                title: "Private session on Spotify at 2 AM",
                body: "I turn on private listening mode so my friends don't see that I am playing Prateek Kuhad and acoustic Hindi ballads on loop at two-thirty in the morning.\n\nIt feels pathetic to admit that after seven months, your voice is still the benchmark against which I measure every kindness. Someone smiled at me in the library today, and my immediate subconscious reaction was guilt — as if smiling back would be a betrayal to a relationship that has been dead for half a year."
            },
            {
                title: "Her favorite bookstore in Churchgate",
                body: "I walked past it yesterday and couldn't step inside. The thought of browsing the poetry section without her hand brushing against mine made my knees feel like water."
            },
            {
                title: "A draft that started with 'I hope you're okay'",
                body: "Deleted it. Re-typed it. Deleted it again. Some doors need to stay shut, even if your hands bleed from knocking."
            }
        ],
        comments: [
            "The guilt of smiling at someone else... that phantom loyalty to a ghost. So heartbreakingly accurate.",
            "Private session on Spotify is real. We hide our softest bruises.",
            "Let the door stay shut, Rohan. You deserve someone who opens it from the other side."
        ]
    },
    {
        username: "dev_midnight",
        displayName: "Dev",
        gender: "male",
        avatarId: "avatar-candle",
        bio: "Watching the ceiling fan turn in the dark. Modern love feels like a waiting room where everyone is looking at their phones.",
        scheduleDay: 3, // Day 3 of 4-day cycle
        postHour: 0,    // 00:35 AM
        postMinute: 35,
        category: "Thoughts",
        font: "font-inter",
        theme: "theme-midnight",
        posts: [
            {
                title: "Disposable intimacy in 2026",
                body: "Everyone is so quick to detach now. So proud of being 'unbothered'.\n\nIt has become a badge of honor to care less than the other person. To leave texts unread for seven hours to show power. To swipe away a human soul with a flick of a thumb because their music taste had one flaw.\n\nI miss the old way. I miss when someone gave you a cassette tape and that meant they spent three hours curating it for your ears. I miss when people stayed and fought for things instead of retreating into emotional avoidance and calling it 'protecting their peace'."
            },
            {
                title: "The ceiling fan blades counting seconds",
                body: "One, two, three, four. Round and round. The shadows dance across the cupboard. Another night where sleep won't negotiate."
            },
            {
                title: "Coffee shop regulars who don't know each other",
                body: "We sit at adjacent tables every Saturday with our headphones on. Ten lonely souls in a room of fifty square meters, all wishing for connection, all terrified of speaking."
            }
        ],
        comments: [
            "Being 'unbothered' has become a disease. Thank you Dev for honoring vulnerability.",
            "The cassette tape comparison hits right in the chest. Modern dating is so cold.",
            "Ten lonely souls in one coffee shop... poetic and painfully true."
        ]
    },
    {
        username: "arjun_wanders",
        displayName: "Arjun",
        gender: "male",
        avatarId: "avatar-fog",
        bio: "Street photographer. I capture shadows in old alleys because shadows never pretend to be something they aren't.",
        scheduleDay: 0, // Day 0 of 4-day cycle
        postHour: 4,    // 04:05 AM
        postMinute: 5,
        category: "Creation",
        font: "font-garamond",
        theme: "theme-parchment",
        posts: [
            {
                title: "Developing film at 4 AM in the red light",
                body: "The darkroom smells of acetic acid and fixative. In the safe red light, the silver halide crystals settle into paper.\n\nAn old photograph of an alleyway in Varanasi emerged tonight. A lonely stray dog sleeping under a handloom shop shutter. It looked more at peace with its abandonment than I have ever been with mine. Maybe acceptance is that simple: you find a cold stone step that doesn't belong to anyone, and you lay down your head until morning."
            },
            {
                title: "The shutter sound in an empty courtyard",
                body: "Click. The mirror flips. The light is trapped. A single second of 2024 preserved forever, while the world moved on and erased everything else."
            },
            {
                title: "Old cameras from father's cupboard",
                body: "An old Yashica with manual focus. You have to wait, measure the light, turn the ring with your thumb. Nothing in modern life lets you be that patient anymore."
            }
        ],
        comments: [
            "Acceptance in Varanasi... this was cinema in words, Arjun.",
            "The darkroom imagery is stunning. Grateful for your lens on the world.",
            "Laying down your head on a cold stone step... peace found in surrender."
        ]
    },
    {
        username: "vihaan_void",
        displayName: "Vihaan",
        gender: "male",
        avatarId: "avatar-clock",
        bio: "Emotional burnout. Carrying everything quietly because people get uncomfortable when men talk about being broken.",
        scheduleDay: 1, // Day 1 of 4-day cycle
        postHour: 1,    // 01:25 AM
        postMinute: 25,
        category: "Prose",
        font: "font-typewriter",
        theme: "theme-midnight",
        posts: [
            {
                title: "Nobody checks on the person who always checks on others",
                body: "I spent three hours today consoling my roommate about his breakup. Listened to my sister vent about her in-laws. Helped my coworker debug a broken script before deadline.\n\nThen the clock hit 1:00 AM. The notifications went dead. The green dots turned gray one by one. And I sat on the edge of the mattress with my head in my hands, waiting for a single message asking: 'Hey, are you holding up okay?'\n\nThe silence was deafening. If you never show your cracks, people assume you are made of steel."
            },
            {
                title: "The mirror after a late-night shower",
                body: "Wiped the steam off with my forearm. Looked at the dark circles under my eyes. I look like a stranger who is tired of occupying my skin."
            },
            {
                title: "Walking alone at 1 AM to the corner stall",
                body: "Buying a bottle of water just to have a three-word human interaction: 'Kitna hua bhaiya?' That was my social connection for the evening."
            }
        ],
        comments: [
            "Are you holding up okay, Vihaan? Checking in on you right now. You matter.",
            "The check-in on the strong friend is so desperately needed. You are not invisible here.",
            "This post made me tear up. You are holding so much alone."
        ]
    },
    {
        username: "sid_overthinking",
        displayName: "Siddharth",
        gender: "male",
        avatarId: "avatar-lantern",
        bio: "Law student drowning in landmark judgments. Midnight panic attacks and the terror of reaching thirty with an empty chest.",
        scheduleDay: 2, // Day 2 of 4-day cycle
        postHour: 3,    // 03:45 AM
        postMinute: 45,
        category: "Thoughts",
        font: "font-inter",
        theme: "theme-parchment",
        posts: [
            {
                title: "Panic attack in the bathroom at 3:45 AM",
                body: "It starts with a tight band around the ribs. Breathing through the nose feels like inhaling glass shards.\n\nI sit on the cold tiled floor with my back pressed against the bathtub, counting backwards from one hundred in Marathi. Ninety-nine. Ninety-eight. Ninety-seven.\n\nI am twenty-four years old. On paper, I am doing fine — top percentile, moot court trophies, internships lined up. But inside, I feel like a paper boat sailing in a monsoon drain, praying that the next wave doesn't flip me upside down."
            },
            {
                title: "Case files stacked up like gravestones",
                body: "Contracts, torts, constitutional precedents. Hundreds of pages of people fighting over broken promises and stolen property. The law is just a formal archive of human betrayal."
            },
            {
                title: "Cold water on burning eyelids",
                body: "Splashed my face three times. The reflection didn't look any calmer, but at least the panic slowed down its pulse."
            }
        ],
        comments: [
            "Sit on that floor, Siddharth. Take slow deep breaths. You survived this one too.",
            "'The law is just a formal archive of human betrayal' — brilliant and haunting.",
            "We are all paper boats in monsoon drains. You are not sailing alone."
        ]
    },
    {
        username: "rehan_silence",
        displayName: "Rehan",
        gender: "male",
        avatarId: "avatar-ink",
        bio: "Distance from home, cold hostel rooms, and the heavy realization that my parents are getting older without me.",
        scheduleDay: 3, // Day 3 of 4-day cycle
        postHour: 2,    // 02:40 AM
        postMinute: 40,
        category: "Journal",
        font: "font-cormorant",
        theme: "theme-forest",
        posts: [
            {
                title: "Noticing gray hair on Ammi's temples over video call",
                body: "The WhatsApp video call had a bad connection, but the screen froze on her face for four seconds.\n\nI noticed how deeply the lines around her eyes have carved themselves. Her dupatta had slipped slightly, revealing the gray at her temples. When did that happen? In my memory, she is still thirty-five, calling me inside before dusk, smelling of cardamom and roasted cumin.\n\nHere I am in a city a thousand miles away, eating cold takeaway dal from plastic containers, pursuing an ambition that is costing me the remaining years of my parents' lives. Some days the price tag of success feels like robbery."
            },
            {
                title: "Cold hostel steel cup",
                body: "Tapping the spoon against the rim. The sound echoes in the empty dorm. Another night far from the home that raised me."
            },
            {
                title: "The voice note from Abba",
                body: "'Khana kha liya beta? Zyada der mat jagna.' A ten-second clip I listen to four times every night before sleeping."
            }
        ],
        comments: [
            "The price tag of success costing our parents' remaining years... this broke my entire heart, Rehan.",
            "Listen to that voice note. Call them twice tomorrow. You are a good son.",
            "Distance is the heaviest tax on ambition. Sending you strength tonight."
        ]
    }
];
