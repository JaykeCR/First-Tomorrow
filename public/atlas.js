// The atlas of Halde: globe, maps, seven chapters, history, relations, languages. Loaded the first time the World section opens.
window.ATLAS=(()=>{
const GEO={"caps": [[55, 18, 24], [72, 8, 17], [40, 30, 16], [64, 34, 15], [-45, -18, 22], [-62, -34, 14], [-30, -4, 14], [92, -34, 17], [97, -21, 11], [82, -44, 12], [125, 22, 26], [103, 12, 14], [150, 36, 16], [111, 38, 15], [-92, -4, 16], [-104, -18, 14], [-97, 15, 12], [-89, -27, 9], [0, 90, 18], [95, 75, 9], [0, -90, 16], [-60, -74, 10], [-150, 28, 20]], "countries": [["crown", "The Crownlands", "N", 78, 13, 1], ["vitrine", "Vitrine", "N", 68, -4, 1], ["high", "Highmeridian", "N", 56, 20, 1.15], ["candle", "The Candle Coast", "N", 70, 34, 1], ["see", "The Undersong See", "R", 101, 12, 1], ["hushwalk", "The Hushwalk", "R", 106, 37, 1], ["stillmere", "Stillmere", "R", 122, 12, 1.1], ["longrest", "The Long Rest", "R", 141, 31, 1.2], ["lock", "Lockland", "T", 90, 3, 0.7], ["sluices", "The Sluices", "T", -91, 21, 0.75], ["saltern", "Saltern", "T", 86, -53, 0.7], ["hallow", "Low Hallow", "O", 92, -33, 1], ["windfall", "The Windfall", "O", 103, -27, 0.8], ["keeping", "The Keeping", "O", 80, -42, 0.9], ["roost", "High Roost", "K", 60, 84, 1.2], ["downing", "The Downing Fields", "K", -90, -82, 1.3], ["head", "Head Office", "B", -89, -3, 1], ["securities", "The Securities", "B", -107, -18, 1.1], ["escrow", "Escrow", "B", -101, 9, 0.9], ["dusk", "Low Dusk", "X", 92, -17, 0.75], ["lampwick", "Lampwick Shore", "X", 92, 70, 0.8], ["barley", "The Barley Miles", "X", -88, -28, 0.8]], "maps": {"N": [70, 14, 25], "R": [116, 23, 27], "T": [90, 3, 13], "O": [91, -34, 19], "K": [80, 80, 19], "B": [-97, -3, 25], "X": [93, -17, 9]}}

// The lore of Halde. Each people: countries, places, story, language, messages, food, customs, a tale.
const P={
 "N": {
  "id": "noon",
  "name": "The Noon Court",
  "who": "Auric peoples of Auremont",
  "bg": "#4e0f1f",
  "ac": "#ffc04a",
  "line": "A proud people of the sunlit side, who live in cities of glass and have never seen night.",
  "facts": [
   [
    "Population",
    "About 2.1 million"
   ],
   [
    "Capital",
    "Aurelie"
   ],
   [
    "Government",
    "Military monarchy, led by the Marshal"
   ],
   [
    "Language",
    "Aurelin"
   ]
  ],
  "lands": [
   [
    "The Crownlands",
    "The bright shore of Auremont and the city of Aurelie. Everything is roofed in glass, including the fields. Wheat grows in rows a mile long, watered from the Ribbon by canal."
   ],
   [
    "Vitrine",
    "The sand duchy. Its dunes are the best glass sand on Halde, and its dukes have been rich since the first window. They consider the Crownlands their customers."
   ],
   [
    "Highmeridian",
    "Forts and furnace towns out toward the hot heart of the continent. The Court’s soldiers train here, since everywhere else feels mild afterwards."
   ],
   [
    "The Candle Coast",
    "It is named for its lighthouses. It is the part of the Court nearest the dusk, and the rest of the Court looks down on it for that. Children here have seen a long shadow and been told not to mention it."
   ]
  ],
  "cities": [
   [
    "Aurelie",
    80,
    13,
    "The largest city on the bright side. The richest streets face the sun and have no curtains.",
    "r"
   ],
   [
    "The Heliostat",
    73,
    17,
    "Nine hundred mirrors on a hill. They throw the sun straight down onto the capital.",
    "l"
   ],
   [
    "Glasshythe",
    69,
    -1,
    "Vitrine’s port. Wheeled ships sail from here across the dried-out seabed.",
    "l"
   ],
   [
    "Sevenkiln",
    63,
    6,
    "Where the kiln colossi, the Court’s walking furnaces, are built. The noise never stops.",
    "l"
   ],
   [
    "Noonwatch",
    57,
    21,
    "A fortress with no roof. Guards are changed every bell, because of the heat.",
    "r"
   ],
   [
    "Candlemouth",
    74,
    34,
    "A town of lamp makers and smugglers. The Court’s only astronomer lives here, and is forbidden to publish his work.",
    "r"
   ]
  ],
  "story": [
   "When the world stopped, the people nearest the light had two choices. They could walk into the dusk with everyone else and share it, or they could make the light bearable. A glassmaker called Zenith had tinted panes ready within the week. Nobody asked how she had known to make them.",
   "The Court will tell you that the sun stands directly over Aurelie. It does not. The city is only seven hundred miles in from the Line, where the sun sits low in the sky and never climbs. The noon that Aurelie lives under is made by the Heliostat, nine hundred mirrors on a hill that catch the light and drop it straight down. Every engineer who tends it swears an oath of silence. Most citizens have never thought to ask why the city’s sun is square.",
   "From that one secret comes the rest of the Court: the ranks measured in brightness, the contempt for shade, the windows with no defeats in them. A people who believe they were chosen by the sun must keep proving it. They have fought in thirty-one of the Long Dusk’s fifty-two wars, and started twenty-six of them.",
   "This spring the mirrors stopped lining up. The world had moved beneath them by the width of a finger. The engineers have been straightening them by hand ever since, in secret and at every bell. They will not be able to keep it up for long."
  ],
  "time": [
   [
    "Year 0",
    "Zenith the Elder leads forty thousand people sunward behind sheets of smoked glass."
   ],
   [
    "Year 12",
    "The Heliostat is lit. Aurelie has its noon, and its first law: no lamp may be sold inside the walls."
   ],
   [
    "Year 206",
    "The Battle of Low Hallow. The Court calls it a victory. Its window is the first to be taken out."
   ],
   [
    "Year 640",
    "The Shade Riots. Servants’ quarters are given windows, after a week in which nothing in the city is cooked."
   ],
   [
    "Year 900",
    "The Heliostat slips. Lady Zenith is sent to find out who is moving the world."
   ]
  ],
  "tongue": {
   "name": "Aurelin",
   "sound": "Open and ringing, with wide vowels and long L sounds. It was shaped by people calling to each other across bright courtyards.",
   "how": "Every greeting carries a rank, measured in light. You add <b>-e</b> to someone in shade, <b>-ai</b> to an equal and <b>-aur</b> to a superior. Using the wrong one has started duels. There is no future tense, because in a city without evenings nothing was ever going to be different.",
   "script": "Written in panes: each letter is a small window with some of its glass filled in. Books are read by holding them up to the light.",
   "words": [
    [
     "Solvai",
     "SOL-vye",
     "Hello, to an equal. Literally “sun on you.”"
    ],
    [
     "Claraë",
     "kla-RAH-eh",
     "Thank you. “You have made it clearer.”"
    ],
    [
     "Nael",
     "nile",
     "Dark. Also “nothing,” “no one” and “I would rather not.”"
    ],
    [
     "Aur vandë",
     "owr VAN-deh",
     "The light is moving. No one had ever needed to say it."
    ],
    [
     "Cassa virai",
     "KAH-sa vee-RYE",
     "Come home. “Turn to your house.”"
    ]
   ],
   "saying": [
    "Nael na mirë.",
    "“The dark does not see you.” Said to comfort children. It is not very comforting."
   ]
  },
  "talk": [
   "Mirror towers",
   "Towers stand every nine miles and flash messages down the coast in a code of long and short. It is quick, beautiful and visible to everybody, so the Court has also become very good at lying in public. A shuttered tower means bad news. All of them shuttered together has happened once."
  ],
  "food": [
   [
    "Hearthstone flatbread",
    "Dough slapped on a south wall and peeled off when it is done. Every household has a favorite wall."
   ],
   [
    "Saffron glass",
    "Sugar and saffron boiled clear and poured thin. You hold it up to the light before you eat it, and it is rude not to."
   ],
   [
    "Sun-cured quail",
    "Hung in a window for nine days with salt and orange peel."
   ],
   [
    "White tea, no steam",
    "Served cold. Hot drinks are for people who feel a chill, and nobody here admits to that."
   ]
  ],
  "table": "Guests of honor are seated in the brightest place. Squinting is a compliment to the host. Asking to move is an insult to the sun.",
  "life": [
   [
    "Belief",
    "The sun chose them. Priests are called Lenses, and a good sermon should leave you slightly warm."
   ],
   [
    "Growing up",
    "At twelve a child stands in the Clear Court for one full bell without a hat. Afterwards they get their crest and their first real opinion."
   ],
   [
    "Dress",
    "White, gold and red, always polished. Fashionable people wear small mirrors facing outward."
   ],
   [
    "Marriage",
    "Each family brings half a pane. The two are leaded together and hung over the bed."
   ],
   [
    "Death",
    "Ash is melted into glass. An old house has walls full of grandparents, all of them letting the light in."
   ],
   [
    "Festival",
    "<b>The Long Noon.</b> Nobody sleeps for three days, to prove that they do not need to. The third day is mostly crying."
   ],
   [
    "Worst insult",
    "“You cast well.” It means you are standing in someone’s light."
   ],
   [
    "Game",
    "<b>Glare.</b> Two players, one mirror. The first to blink buys lunch."
   ]
  ],
  "tale": [
   "The Lamp Seller",
   "A man once came to Aurelie to sell lamps. He walked the city for a week and did not sell one. “What is it for?” people asked him. “For when it gets dark,” he said, and they laughed until they had to sit down. On his last day a small girl gave him a copper for the smallest lamp he had. “Do you know something the others don’t?” he asked her. “No,” she said. “But you walked all this way.” Grown-ups tell this story as a joke. Children always ask what happened to the lamp."
  ],
  "others": "They buy grain from the Linefolk, water from the Tidewrights and time from the Bank. They fear the Choir, whom they have never tried to understand, and are rude about the Kiteborn, whom they envy."
 },
 "R": {
  "id": "rime",
  "name": "The Rime Choir",
  "who": "Murrin singers of Vastrime",
  "bg": "#101f56",
  "ac": "#a9dcff",
  "line": "Singers of the frozen dark side. Their unbroken song has helped to hold the world still for nine hundred years.",
  "facts": [
   [
    "Population",
    "About 90,000"
   ],
   [
    "Capital",
    "Undersong, a cathedral city inside a glacier"
   ],
   [
    "Government",
    "Decisions by full agreement, guided by the lead singer"
   ],
   [
    "Language",
    "Murrin"
   ]
  ],
  "lands": [
   [
    "The Undersong See",
    "The nightward shore and the great glacier over it. The cathedral is cut upward into the ice from beneath, so that visitors arrive through the floor."
   ],
   [
    "The Hushwalk",
    "This is border country, where the sentries are raised. Villages here have no bells, no dogs and no doors that creak."
   ],
   [
    "Stillmere",
    "A lake frozen so clear that a whole city can be seen at the bottom, with its lamps still lit. People fish through the ice above it and do not look down for long."
   ],
   [
    "The Long Rest",
    "The interior. No one lives here except pilgrims, snow bears and the listeners, who sit in huts with great horns and wait for the world to turn over."
   ]
  ],
  "cities": [
   [
    "Undersong",
    100,
    11,
    "Four hundred and one voices sing here in shifts. The walls are black ice, each plate holding a picture made of sound.",
    "r"
   ],
   [
    "Cradle",
    106,
    16,
    "The school where young singers are trained. Children start at seven.",
    "r"
   ],
   [
    "Hushgate",
    101,
    33,
    "The first town on the border road. The gate stands open, but hidden guards count everyone who passes.",
    "r"
   ],
   [
    "Lantern Deep",
    124,
    13,
    "The drowned city under Stillmere. Nobody knows who keeps the lamps.",
    "b"
   ],
   [
    "Morrow Hut",
    118,
    31,
    "A clock is carved in the ice here. Its hands moved this spring.",
    "r"
   ],
   [
    "The Listening Post",
    137,
    35,
    "A remote hut where volunteers listen through giant horns for any sound of the world moving.",
    "l"
   ]
  ],
  "story": [
   "The people who became the Choir were on the wrong side when the world stopped. A woman called Oma, whom they remember as the First Breath, told them that she had found work for anyone who could carry a tune, and that there would be shelter, soup and no questions. Eleven hundred people took the job. By the time it occurred to anyone to ask what the job was, they had been doing it for three generations.",
   "So they made an answer. Something sleeps below, they said, and the song keeps it asleep. Out of that came a faith, a law and a way of being gentle. If one loud noise might end the world, you learn to close doors softly. You learn to settle quarrels early. The Choir has not fought a war of its own choosing in nine hundred years.",
   "Most Murrin people never sing in the chord. They are lamp-keepers, bear-herders, soup cooks, ice cutters and boot menders, and they keep four hundred people warm, fed and rested. They will tell you, without any pride at all, that they are the reason there is still a world. They are right.",
   "What they were never told is that the thing below was awake all along, and humming with them. The first person to notice was nine years old."
  ],
  "time": [
   [
    "Year 0",
    "The first chord is sung by eleven hundred frightened people in an ice cave."
   ],
   [
    "Year 88",
    "The last person who remembers being hired dies. Her diary is sung, not read, and one verse is marked “unclear.”"
   ],
   [
    "Year 377",
    "The Cough. Winter fever takes half the singers. For nineteen days the chord is held by sixty-one people. They are the only Murrin with statues."
   ],
   [
    "Year 870",
    "Vesper takes the lowest note at nineteen, and the seat that goes with it."
   ],
   [
    "Year 900",
    "Wen counts the beat and finds it speeding up. Nobody listens, so she leaves."
   ]
  ],
  "tongue": {
   "name": "Murrin",
   "sound": "Hummed more than spoken. It is mostly M, N, H and long vowels, so that it can be said without opening your mouth to the cold.",
   "how": "Pitch does the grammar. A low note states, a middle note asks, and a rising note warns. A whole sentence must fit in one breath, and leaving a gap at the end is an invitation to answer. A person who leaves no gap is assumed to be lonely.",
   "script": "Written as a single unbroken line that rises and falls. Lifting the pen means the writer has died, so letters are signed by letting the line run off the page.",
   "words": [
    [
     "Ome hura",
     "OH-meh HOO-ra",
     "Hello. “I hear a voice.”"
    ],
    [
     "Ome ohn",
     "OH-meh OHN",
     "Thank you. “Your voice is kept.”"
    ],
    [
     "Nuh",
     "nuh, falling",
     "Hush. It can also mean “I love you,” depending on who is asleep."
    ],
    [
     "Luum ahna",
     "LOOM AH-na",
     "The light is moving. It used to mean that someone was carrying a lantern past."
    ],
    [
     "Ohn mu",
     "OHN moo",
     "Come home. “Be kept.”"
    ]
   ],
   "saying": [
    "Hura ome, hura nuh.",
    "“Hear the voice, and hear the hush.” What someone leaves out is also an answer."
   ]
  },
  "talk": [
   "Sound through ice",
   "Sound crosses solid ice at more than two miles a second. Listeners lie down with one ear to the ground, and a hum in Undersong is heard at the far Listening Post about twenty minutes later. Nothing on Halde is faster. It carries tunes better than facts, so a birth is a rising third, and everyone sings it on."
  ],
  "food": [
   [
    "Throat soup",
    "Barley, bone broth, honey and black pepper. Every household’s recipe is medicine and every other household’s is wrong."
   ],
   [
    "Lamp-smoked char",
    "Lake fish, smoked over the kitchen lantern so that no flame is wasted."
   ],
   [
    "Bear butter",
    "From herded snow bears. It is eaten on everything and also used on boots."
   ],
   [
    "Snow candles",
    "Frozen cream with cloudberries, on a stick. A child’s wages for a week of high notes."
   ]
  ],
  "table": "Meals are silent until the bowls are empty. Then the youngest person speaks first, and nobody may interrupt.",
  "life": [
   [
    "Belief",
    "They believe that their song keeps the world asleep. Singing it is a duty more than a form of worship, and any task done with care counts as a prayer."
   ],
   [
    "Growing up",
    "At seven a child is given one note. If it does not suit them they may hand it back, and there is no shame in it, though everyone will be kind about it for years."
   ],
   [
    "Dress",
    "Layers of undyed wool and gray fur. A colored thread at the cuff shows which note you know."
   ],
   [
    "Marriage",
    "The couple breathe out together over cold glass, and the frost is kept."
   ],
   [
    "Death",
    "The dead are laid under clear ice near the path, so people can go on nodding to them."
   ],
   [
    "Festival",
    "<b>Handover.</b> Each singer thanks the one who held the note before them, back and back, until someone says a name nobody else knows."
   ],
   [
    "Worst insult",
    "“You have finished.” It means that a person has nothing left to give to the song."
   ],
   [
    "Game",
    "<b>Ninth Lantern.</b> One child hides in the dark and hums. The rest must find them before they run out of breath."
   ]
  ],
  "tale": [
   "The Man Who Dropped a Bowl",
   "A cook in Undersong once dropped a bowl in the middle of the great chord. It rang on the ice like a bell. He stood there with his hands over his face and waited for the world to end. It did not. After a while he noticed that the singers had shifted, very slightly, so that the note of the bowl belonged. They held it like that for a year, until he could laugh about it. The bowl is still in the kitchen. It is the good one, for guests."
  ],
  "others": "They trade ice and lullabies for lamp oil and barley. They have never been paid, by anyone, for anything. They find the Court very loud."
 },
 "T": {
  "id": "tide",
  "name": "The Tidewrights",
  "who": "Gantish crews of the Ribbon",
  "bg": "#0f3a44",
  "ac": "#f0ac62",
  "line": "Engineers who run the great pumps that keep the last sea flowing around the world.",
  "facts": [
   [
    "Population",
    "About 640,000"
   ],
   [
    "Capital",
    "Gantry, a floating city"
   ],
   [
    "Government",
    "Republic. The leader changes every forty days"
   ],
   [
    "Language",
    "Gantish"
   ]
  ],
  "lands": [
   [
    "Lockland",
    "The working heart of the Ribbon, with the first twelve pumps, both shipyards and Gantry itself. Nearly everyone here works on the pumps or the ships."
   ],
   [
    "The Sluices",
    "The pump stations on the far side of the world from Gantry. The crews are proud of their independence."
   ],
   [
    "Saltern",
    "Southern pans where sea is boiled down to salt. It pays for everything else, and nobody who lives there can taste much."
   ],
   [
    "The Ribbon itself",
    "By law, the sea counts as a country of its own. Its border is the waterline, and its customs office is on a raft."
   ]
  ],
  "cities": [
   [
    "Gantry",
    88.6,
    3.4,
    "The capital, built from eleven hundred barges bolted together. Whole streets can be unfastened and moved.",
    "l"
   ],
   [
    "Pump Nine",
    90,
    -1.2,
    "Ondine Marl’s station. It had never stopped before this spring.",
    "l"
   ],
   [
    "Steelhythe",
    84.6,
    1,
    "The shipyard on the bright shore, where Brinehulls and diving bells are made.",
    "l"
   ],
   [
    "Fairwater",
    89.7,
    8,
    "The school for canal and lock keepers. In the final exam, students must control a real flood.",
    "l"
   ],
   [
    "Coldstore",
    95.2,
    5,
    "A town of ice cutters on the dark shore. The Choir dislikes having its ice taken, but allows it.",
    "r"
   ],
   [
    "Pump Zero",
    97.5,
    0.6,
    "The hidden master pump that controls all the others. It appears on no official drawing.",
    "r"
   ]
  ],
  "story": [
   "The First Engineer needed hands. In the week the oceans left their beds he stood on a dock that no longer had any water at it and offered a wage, a dry bunk and a reason. The people who took it were sailors with no sea, shipwrights with no ships and one circus. They built the first pump from a wreck.",
   "He told them that the pumps kept the last water moving so that it would not freeze or boil. This was true, and it was also the smallest part of the truth. He left in Year 60 to look into “a noise under the ice,” and he left behind sixty-one pumps, a rule book and a note reading <i>back soon</i>.",
   "The Tidewrights turned the rule book into a civilization. They have no nobles, because nobles do not have shifts. They have no army, but they do have a great deal of heavy equipment. Their one sacred law is that water is never cut off from anyone, for any reason, including war. It has been tested by all six peoples and it has held each time.",
   "It has also left them lonely. Everyone needs them and everyone owes them, and nobody feels free to tease a guest who could turn off the water. Tidewrights know a lot of jokes about this. They tell them only to each other."
  ],
  "time": [
   [
    "Year 0",
    "The First Engineer hires nine hundred people with no ships. By winter there is a sea again, one mile wide."
   ],
   [
    "Year 60",
    "He goes under the ice and does not come back. The rota is invented, to cover for him."
   ],
   [
    "Year 312",
    "The Dry Week. A Court general seizes three pumps and cannot restart them. The Tidewrights fix them, send a bill, and never raise it again."
   ],
   [
    "Year 588",
    "Gantry floats free of the land for good, after an argument about ground rent."
   ],
   [
    "Year 900",
    "Ondine Marl does a sum on the back of an invoice."
   ]
  ],
  "tongue": {
   "name": "Gantish",
   "sound": "Short, clipped and full of hard stops, so that it can be shouted over an engine.",
   "how": "Words bolt together. A small part joins a larger part, and the longest word in common use has nine sections and means “the person whose turn it is to have known better.” Verbs have a tolerance: you mark how sure you are, from <b>-klar</b> (measured) to <b>-ish</b> (guessed). Liars tend to be caught by their endings.",
   "script": "Written like a drawing, with letters made of lines, ticks and circles on a grid. Bad handwriting is a safety offense.",
   "words": [
    [
     "Vatstan?",
     "VAHT-stahn",
     "Hello. “How does the water stand?”"
    ],
    [
     "Tolklar",
     "TOL-klar",
     "Thank you, yes, and well done. “Measured and true.”"
    ],
    [
     "Klepdik",
     "KLEP-dik",
     "Be quiet. “Close your valve.”"
    ],
    [
     "Lumt lop",
     "loomt LOP",
     "The light is moving. “Light runs,” as a tap might."
    ],
    [
     "Kom dek",
     "kom DEK",
     "Come home. “Come on deck.”"
    ]
   ],
   "saying": [
    "Twa maat, an snee.",
    "“Two measures, one cut.” Used about timber, marriage and war."
   ]
  },
  "talk": [
   "Pipe-tap",
   "The mains run all the way round the world, and a hammer blow travels along them faster than any horse. Each station listens, checks the message and taps it on. A greeting can circle Halde in under a day. It is a party line, so by the time you have told your sister, you have told everybody."
  ],
  "food": [
   [
    "Shift stew",
    "One pot that has been on the stove at Pump Four since Year 71. Each crew adds something and takes a bowl."
   ],
   [
    "Rivet buns",
    "Hard little rolls with a pickled onion baked in the middle. They keep for a year. They have been used as rivets."
   ],
   [
    "Kelp and brown butter",
    "Kelp is the Ribbon’s only vegetable, and its cooks have six hundred ways of apologizing for it."
   ],
   [
    "Engine tea",
    "Black, sweet and strong enough to clean brass, which is the other thing it is for."
   ]
  ],
  "table": "You eat standing up if anyone else is still working. Whoever washes the pot chooses the next meal.",
  "life": [
   [
    "Belief",
    "They have no gods and no temples. They believe that anything can be understood if you study it carefully."
   ],
   [
    "Growing up",
    "Apprentices draw all sixty-one pumps from memory at fifteen. The test is marked by someone who hopes you will pass."
   ],
   [
    "Dress",
    "Oilskin, leather and copper buttons. Everyone carries a pencil and a spare pencil."
   ],
   [
    "Marriage",
    "Two people sign one drawing of something they mean to build. Divorce is filed as a revision."
   ],
   [
    "Death",
    "The crew draws them, with measurements, and files the sheet beside their pump. To be “correctly missed” is the best anyone can hope for."
   ],
   [
    "Festival",
    "<b>Slack Water.</b> For one bell a year the pumps idle, the Ribbon goes flat, and everybody rows out to look at the reflection."
   ],
   [
    "Worst insult",
    "“It was fine when I left it.” It calls someone the kind of person who hides their mistakes."
   ],
   [
    "Game",
    "<b>Load.</b> Players stack spoons on a cup. When it falls, the loser must explain why."
   ]
  ],
  "tale": [
   "The Spare Valve",
   "For three hundred years there was one spare valve for all sixty-one pumps, and a runner carried it wherever it was needed. One runner, Tilly Voss, wore out eleven pairs of boots with it in a single winter. When she retired they gave her a medal, and then opened the box to clean the valve. There was no valve. There had never been one. Every time, by the time the runner arrived, the crew had been so sure that help was on its way that they had managed it themselves. The box is still carried. Nobody is supposed to know."
  ],
  "others": "They sell water to all and take sides with none. The Kiteborn blame them for the wind, the Orchard drinks from their canals, and the Bank holds most of their mortgages."
 },
 "O": {
  "id": "orchard",
  "name": "The Hollow Orchard",
  "who": "The dead and the keepers of Hallowmark",
  "bg": "#163c28",
  "ac": "#f9a9c1",
  "line": "A walking forest grown from the graves of eleven thousand soldiers, and the villagers who care for it.",
  "facts": [
   [
    "Population",
    "30,000 living villagers and 11,000 awakened dead"
   ],
   [
    "Capital",
    "Low Hallow, a forest that slowly moves"
   ],
   [
    "Government",
    "Kingdom, led by the Grafted King"
   ],
   [
    "Language",
    "Hollish"
   ]
  ],
  "lands": [
   [
    "Low Hallow",
    "The Orchard proper. It was a battlefield, then a cemetery, then a wood, and now it is a citizen. It walks about nine feet a day and always goes around the houses."
   ],
   [
    "The Windfall",
    "The Orchard’s old path, on the dark side, where it has been and moved on. Stray trees stay behind here for company. The best cider comes from the Windfall."
   ],
   [
    "The Keeping",
    "Villages of the living, on the bright side. Keepers prune, sweep, read letters aloud to the graves and settle arguments between trees about shade."
   ]
  ],
  "cities": [
   [
    "The First Row",
    91.6,
    -34.5,
    "The oldest graves. One of them had no name until this year.",
    "r"
   ],
   [
    "Pell’s Gate",
    88.6,
    -30.5,
    "Where visitors ask permission to enter. There is no wall beside it, so stopping here is a matter of respect.",
    "l"
   ],
   [
    "The Walled Garden",
    98,
    -29,
    "Home of the Gardener, who planted the Orchard. The cable from the machine that stopped the world ends here.",
    "r"
   ],
   [
    "Lock Six",
    90,
    -22.5,
    "A Tidewright canal lock that the Orchard’s roots have grown through. The two peoples now share it.",
    "l"
   ],
   [
    "Saltscar",
    89,
    -38.5,
    "White ground where nothing grew after Captain Roan’s salt. There are three daisies now.",
    "r"
   ],
   [
    "Keepersholt",
    81,
    -41,
    "The keepers’ town. Its library holds the birthday and life story of every soldier in the Orchard.",
    "l"
   ]
  ],
  "story": [
   "In Year 206 four armies met in a field at Hallow to fight over a bridge. By the end there was nobody left who could say who had won. The local people buried eleven thousand strangers, and an old woman who lived nearby gave them apple trees to plant, one for each. She had a great many of them ready. She had already planted the first one herself, two hundred years before.",
   "For a century the trees were only trees. Then the keepers began to notice small things. A branch would lean out to shade a widow. A medal lost in the grass would be found hanging at eye level. In Year 306 one of them said, in a voice like a door, “It is Edmund’s birthday.” They checked. It was.",
   "The Grafted King is not a ruler over the dead. He is what they decided, when they decided anything together. Some of him were enemies. They still argue, and on windy days you can hear it. But they agree about two things. Nobody should be forgotten, and nobody should be sent.",
   "Sixteen years ago raiders came to Low Hallow for its timber, and on that day the Orchard got to its feet for the first time. Forty people died that day. The trees buried them too, gently, in the ninth row. It has not stopped walking since. The keepers think it is looking for something."
  ],
  "time": [
   [
    "Year 6",
    "A woman plants one tree on one small grave, and tells nobody."
   ],
   [
    "Year 206",
    "The Battle of Low Hallow. Eleven thousand dead, and an apple tree for every one."
   ],
   [
    "Year 306",
    "The Orchard speaks. Its first word is a name."
   ],
   [
    "Year 884",
    "The Orchard stands up and walks, and a young Kiteborn called Tam Crane does not come home."
   ],
   [
    "Year 900",
    "The oldest grave begins to hum."
   ]
  ],
  "tongue": {
   "name": "Hollish",
   "sound": "Soft and leafy, full of W and double L sounds. The trees’ own version, Rootspeech, is felt through the soles of your feet.",
   "how": "Verbs have seasons in place of tenses. A thing is in <b>bud</b> (about to be), in <b>leaf</b> (going on), in <b>fruit</b> (done, and worth it) or in <b>fall</b> (over). The dead are always spoken of in leaf. A keeper who uses fall about a person will be corrected by a tree.",
   "script": "Letters are twigs, with leaves to the left or right of a stem. A sentence grows from the ground up, and a name is never cut across two lines.",
   "words": [
    [
     "Nwen a nwen",
     "noo-EN ah noo-EN",
     "Hello. “A name for a name.” You say yours, and then you listen."
    ],
    [
     "Abelin tha",
     "ah-BELL-in THA",
     "Thank you. “An apple to you.”"
    ],
    [
     "Hadwyn",
     "HAD-win",
     "Goodbye, to the living. “Be well planted.”"
    ],
    [
     "Lewyn budda",
     "LEH-win BUTH-a",
     "The light is moving. Literally, the light is in bud."
    ],
    [
     "Hollen tha",
     "HOLL-en THA",
     "Come home. “The orchard is yours.”"
    ]
   ],
   "saying": [
    "Nwen cwm, nwen byw.",
    "“A name spoken is a name alive.”"
   ]
  },
  "talk": [
   "Roots",
   "The Orchard passes news from root to root at the pace of sap, so it hears everything and hears it late. It once sent a warning about a flood that arrived nine years after the flood. It is still read out each spring, because somebody took the trouble."
  ],
  "food": [
   [
    "Birthday cake, daily",
    "With eleven thousand birthdays there are about thirty every day. The keepers bake one cake and read out all the names."
   ],
   [
    "Hallow cider",
    "Dry, golden and a little sad. Two glasses, and you will remember someone."
   ],
   [
    "Windfall pie",
    "Made only from fruit that has already dropped. Picking is considered pushy."
   ],
   [
    "Acorn porridge with honey",
    "The bees decide how much honey there is. You may ask them."
   ]
  ],
  "table": "A place is always set for someone who is not there. If a stranger turns up, it was for them.",
  "life": [
   [
    "Belief",
    "That the dead are not gone but busy. Grief is thought of as a kind of correspondence."
   ],
   [
    "Growing up",
    "Each child is given one tree to look after, and learns that soldier’s whole life by heart: jokes, debts, handwriting."
   ],
   [
    "Dress",
    "Brown and green homespun with real flowers. Buttons are inherited, and people will ask you whose they were."
   ],
   [
    "Marriage",
    "Two saplings are tied together loosely. If they have grown into each other in three years, it was a good idea."
   ],
   [
    "Death",
    "You choose your tree while you are alive. Pear is thought modest. Nobody has ever got away with choosing oak."
   ],
   [
    "Festival",
    "<b>The Fourteenth of Spring.</b> Every tree flowers at once, for the boy in the first grave."
   ],
   [
    "Worst insult",
    "“Who was that, again?” Forgetting a person’s name is the worst thing that you can do here."
   ],
   [
    "Game",
    "<b>Whose Button.</b> Pull one from the bag and tell the owner’s story. The trees rustle if you make it up."
   ]
  ],
  "tale": [
   "The Deserter’s Tree",
   "One man at Low Hallow had run away. They found him a mile off, with his boots in his hand. The keepers did not know whether to plant him with the others. They argued about it until the last bell, and then went to bed. In the morning there was a gap in the fourth row that had not been there before, just wide enough. He is an apricot. He flowers a week before everyone else, and leans toward the road. Nobody has ever tried to straighten him."
  ],
  "others": "They welcome anybody who comes to visit a grave, from any army. They do not lend, sell or fight for land. The Bank has never been able to work out what they want."
 },
 "K": {
  "id": "kite",
  "name": "The Kiteborn",
  "who": "Skarrel crews of the Standing Storm",
  "bg": "#1d2b63",
  "ac": "#ff7a63",
  "line": "Sky sailors who live aboard airships and kites, inside a storm that has blown for nine hundred years.",
  "facts": [
   [
    "Population",
    "About 210,000, living aboard airships"
   ],
   [
    "Capital",
    "None. Their main gathering place is High Roost"
   ],
   [
    "Government",
    "Each ship elects its own captain"
   ],
   [
    "Language",
    "Skarrel"
   ]
  ],
  "lands": [
   [
    "The Standing Storm",
    "The real home of the Kiteborn, a ring of storm winds above the whole of the Line, some eleven miles deep. Its regions have names, such as the Shouts, where the wind is violent, and the Long Easy, where it is steady. They drift from place to place."
   ],
   [
    "High Roost",
    "The northern cap of Norrow, where the wind is weak enough for ships to stop. They moor to tall masts, and there is a market all year round."
   ],
   [
    "The Downing Fields",
    "The southern cap, at the bottom of the world. Old kites and old captains go there to come down. No one flies over it without dipping a flag."
   ]
  ],
  "cities": [
   [
    "High Roost",
    89,
    81,
    "The main port of the Kiteborn, with four hundred mooring masts.",
    "r"
   ],
   [
    "The Moorings",
    66,
    78,
    "The largest shipyard, where damaged ships are repaired.",
    "l"
   ],
   [
    "Windlass",
    50,
    86,
    "A winch the size of a church, for bringing down ships in trouble.",
    "l"
   ],
   [
    "Bluff Corner",
    125,
    82,
    "A rough gambling town, known for its card games and trained hawks.",
    "r"
   ],
   [
    "The Old Light",
    90.5,
    70.5,
    "The first lighthouse on Halde. The contract that stopped the world was signed here.",
    "l"
   ]
  ],
  "story": [
   "When the world stopped, the hot air and the cold air met over the Line and began to fight. Everyone on the ground ran for cover. One young man, who had reasons of his own for wanting to leave the ground, tied himself to a barn door and let go of the rope.",
   "Others followed him: runaways, widows, sailors without a sea, children who had nobody left to call them in. He taught them how to read the gusts and cut a sail. They called him Contrary, because he only ever went up. He told them that the storm would never end. He was very sure of it, and nobody asked how he knew.",
   "The Kiteborn own what they can carry. They have no jails, since the worst punishment is to be put ashore, and no borders, since nobody can find the edges. They have carried mail, medicine and smuggled oranges over every war in the Long Dusk. They fight like a flock of starlings and make up just as fast.",
   "But there is something they do not talk about. Every Kiteborn child asks once what is wrong with landing, and every parent changes the subject. They have turned it into a joke, a taboo and a rude word. It is easier than saying that the first of them was running away, and never told anyone from what."
  ],
  "time": [
   [
    "Year 0",
    "Contrary goes up on a barn door."
   ],
   [
    "Year 31",
    "The first child is born aloft. She is named Second Wind, and everyone since claims to be related to her."
   ],
   [
    "Year 455",
    "The Quiet Hour. The storm drops for one bell and a hundred ships fall. It is why every kite now carries a knife and a spare."
   ],
   [
    "Year 884",
    "The timber raid on Low Hallow. The only battle the Kiteborn are ashamed of."
   ],
   [
    "Year 900",
    "The wind stops. Then it comes back from the west."
   ]
  ],
  "tongue": {
   "name": "Skarrel",
   "sound": "Half spoken and half whistled, with rolled Rs and hard Ks that carry in a gale. The vowels are the first thing the wind takes, so the consonants do the work.",
   "how": "Every sentence says where the wind is. You begin with <b>ro-</b> if you are upwind of the listener and <b>vel-</b> if you are downwind. It tells them whether they need to shout back. The eleven words for turning are all verbs, and the twelfth, <b>kesh</b>, “stay,” is only ever said to dogs.",
   "script": "Written in flags. Each letter is a small pennant, and a long word is a string of washing. Poems are flown, not printed.",
   "words": [
    [
     "Rohai!",
     "ro-HIGH",
     "Hello. “Upwind of you!”"
    ],
    [
     "Fella-vin",
     "FELL-a vin",
     "Thank you. “A soft wind to you.”"
    ],
    [
     "Tarro",
     "TAR-ro",
     "To turn back for someone. The best of the eleven."
    ],
    [
     "Lissa tarro",
     "LISS-a TAR-ro",
     "The light is moving. “The light is turning back for us.”"
    ],
    [
     "Velli tarro",
     "VELL-ee TAR-ro",
     "Come home. “Turn the ship.”"
    ]
   ],
   "saying": [
    "Na kesh, na kell.",
    "“Never stay, never fall.” The older captains stop after the first half."
   ]
  },
  "talk": [
   "Hawks and flags",
   "Ships within sight talk by flag, which is fast and full of slang. Farther away they send a hawk with a ribbon on its leg. Red ribbon means come, blue means wait, and a white ribbon with nothing on it means that someone has died, and that you should sit down before you ask."
  ],
  "food": [
   [
    "Line fish",
    "Not actually fish. These are strips of gull or goat, dried on the rigging until they fly like flags."
   ],
   [
    "Cloud dumplings",
    "Light dumplings steamed over the ship’s boiler."
   ],
   [
    "Smuggler’s orange",
    "Peeled in one ribbon and shared by the segment. No one ever says where it came from."
   ],
   [
    "Storm coffee",
    "Boiled with cinnamon and drunk through a straw, because the ship never stops rocking."
   ]
  ],
  "table": "Nothing is put down. Plates are passed around in a circle until they are empty, and the last person holding one tells a story.",
  "life": [
   [
    "Belief",
    "They treat the wind as a living thing with moods, and greet it at the start of each day. Few follow any other religion."
   ],
   [
    "Growing up",
    "At ten you jump, on a line, with your whole family holding the other end. Later you find out that they were all more frightened than you."
   ],
   [
    "Dress",
    "Bright patches, short coats and a red scarf. Every patch comes from someone."
   ],
   [
    "Marriage",
    "Two people share one line. If either wants to go, they untie it in front of everyone and shake hands."
   ],
   [
    "Death",
    "A square of your coat goes into the ship’s sail, and it is flown until the wind has worn it away."
   ],
   [
    "Festival",
    "<b>All Down.</b> New this year. On a calm day every ship lands, and the children are unimpressed by grass."
   ],
   [
    "Worst insult",
    "“Kesh,” their word for “stay.” It calls someone a coward who belongs on the ground."
   ],
   [
    "Game",
    "<b>Muster.</b> Cards, bluffing and shouting. You may swap a hand for the one your neighbor is holding, if you can get it off them."
   ]
  ],
  "tale": [
   "The Girl Who Asked the Wind",
   "A girl once asked the wind where it was going. “Away,” it said. “From what?” she asked. The wind had never been asked before. It thought about it for so long that it stopped, and all the kites began to fall. “Never mind!” she shouted. “It doesn’t matter! Keep going!” So it did. People tell this to teach children not to ask rude questions. Sable Wren heard it at six years old and thought that the girl had given up too soon."
  ],
  "others": "They carry goods for anyone, and gossip along with them. They are banned from the Court’s capital, loved by the Linefolk, and in a long dispute with the Bank over tolls and smuggling."
 },
 "B": {
  "id": "bank",
  "name": "The Ossuary Bank",
  "who": "Officers, customers and collateral of Ossel",
  "bg": "#271445",
  "ac": "#e6bf57",
  "line": "A bank run by the dead. It lends money to every nation and takes bones as security.",
  "facts": [
   [
    "Population",
    "4,000 undead officers and 380,000 living residents"
   ],
   [
    "Capital",
    "Bank Street"
   ],
   [
    "Government",
    "Run by the Bank’s senior partners"
   ],
   [
    "Language",
    "Ossan"
   ]
  ],
  "lands": [
   [
    "Head Office",
    "One door, four thousand counters and no windows, with a country around it. The living here are cooks, tailors, candle makers and clerks’ grandchildren."
   ],
   [
    "Escrow",
    "A small, peaceful country. Two families have disputed who owns it since Year 214, and the Bank governs it until the matter is settled."
   ],
   [
    "The Securities",
    "The bone fields. They are tidy, quiet and labeled. Everything given as collateral in nine centuries is here, in order, and is dusted weekly."
   ]
  ],
  "cities": [
   [
    "Bank Street",
    -90,
    -3.5,
    "The capital, built around Head Office. Customers wait here in the longest line in the world.",
    "r"
   ],
   [
    "Holding",
    -99,
    9,
    "Capital of Escrow. The mayor is still officially temporary, six hundred years after the first one was appointed.",
    "l"
   ],
   [
    "Ossington",
    -106,
    -16,
    "The town beside the bone fields. It is famous for its violins, which are made partly of bone.",
    "l"
   ],
   [
    "Perpetuity",
    -97,
    -4,
    "A quiet resort where the Bank’s undead officers spend their days off.",
    "l"
   ],
   [
    "Small Change",
    -88.6,
    -12,
    "A market town where the Bank’s money is printed.",
    "r"
   ]
  ],
  "story": [
   "The Founder had a contract form printed before the world stopped, which ought to have been a clue. In Year 3, while everyone else was digging wells, he was lending them the shovels. People had nothing to offer as security, so he took the one thing that every family had and nobody was using.",
   "The arrangement turned out to have a side effect. If a debt is still open, its owner cannot quite leave. In Year 41 a clerk died at his desk with a column half added, and in the morning he was found to have finished it. The Founder gave him a raise. Ever since, the way to be hired by the Bank has been to die with your desk in order.",
   "It would be easy to call it wicked. Yet in fifty-two wars the Bank has never broken a promise or let anyone else break one, and there were whole centuries when that was the only reason a farmer dared to plant. Its officers are courteous, patient and fair to the penny. They have foreclosed on widows, and they have sat up with those same widows and gone through the figures again, in case there had been a mistake.",
   "Madam Reliquary joined in Year 600, after a short illness and a long career. She has never minded being dead. What she minds is that the first page in the first ledger has been cut out with a very sharp knife, and that nobody else seems to have noticed."
  ],
  "time": [
   [
    "Year 3",
    "The first loan: forty shovels, against one grandfather."
   ],
   [
    "Year 41",
    "Clerk Ambrose Tull dies at his desk and comes in the next day."
   ],
   [
    "Year 214",
    "The Escrow Dispute begins. It is expected to conclude shortly."
   ],
   [
    "Year 600",
    "Reliquary is made junior partner. She asks to see the first ledger and is told that it is being rebound."
   ],
   [
    "Year 900",
    "The oldest loan comes due, and the glass case in the lobby is empty."
   ]
  ],
  "tongue": {
   "name": "Ossan",
   "sound": "Dry and exact, with a great many Ts and Ks. It is easy to speak without lips.",
   "how": "Every verb shows who owes whom. “I give” and “I lend” are the same word with different endings, and a gift needs its own clause to prove it. There is no polite way to say “roughly.” Officers count under their breath as the living might hum.",
   "script": "Tallies, in bone-white ink on black paper. Every letter is also a number, so each name adds up to something. It is bad manners to tell people what.",
   "words": [
    [
     "Numerat",
     "noo-meh-RAT",
     "Hello. “You have been counted.”"
    ],
    [
     "Acceptat",
     "ak-SEP-tat",
     "Thank you. “Received, with nothing owing.”"
    ],
    [
     "Quit et claris",
     "KWIT et KLA-ris",
     "Goodbye. “Paid and clear.” Said at funerals, warmly."
    ],
    [
     "Lukt debit",
     "LOOKT DEH-bit",
     "The light is moving. “The light has come due.”"
    ],
    [
     "Retorn ad oss",
     "reh-TORN ad OSS",
     "Come home. “Return to your bones.”"
    ]
   ],
   "saying": [
    "Omn debit, nul perdit.",
    "“Everything is owed and nothing is lost.” It can be a threat or a comfort. It depends on the teller."
   ]
  },
  "talk": [
   "Post",
   "A black envelope, delivered by hand. It is not quick. It simply arrives at the moment it falls due, wherever you are, even if you have moved, changed your name or not yet been born. No Bank letter has ever been lost. Many people have tried."
  ],
  "food": [
   [
    "Queue soup",
    "Marrowbone, pepper and leek, sold by the cup to people waiting in line on Bank Street."
   ],
   [
    "Ledger biscuits",
    "Thin, square and ruled in lines. You are served exactly as many as you were promised."
   ],
   [
    "Black pudding with plums",
    "For the signing of any contract longer than a page."
   ],
   [
    "An empty plate, well laid",
    "The dead do not eat, but officers still sit down at a laid table with their guests. It is polite to ask whether they enjoyed the meal."
   ]
  ],
  "table": "The bill is brought first. Once it is settled, you may stay as long as you like, and people have.",
  "life": [
   [
    "Belief",
    "In the balance. Heaven is a page where both columns agree."
   ],
   [
    "Growing up",
    "Children open an account at five, with a milk tooth. It earns interest. The tooth is returned at their wedding, slightly larger."
   ],
   [
    "Dress",
    "Black, purple and good gloves. The dead dress better than the living because they have had longer to find a tailor."
   ],
   [
    "Marriage",
    "A contract, naturally. There is a blank clause at the end that the couple fill in on their tenth anniversary."
   ],
   [
    "Death",
    "People who die while a debt is still open can choose to go on working for the Bank. Those who have settled everything may rest."
   ],
   [
    "Festival",
    "<b>The Audit.</b> Once a year everyone admits to one small thing they never paid back, and pays it. There is dancing."
   ],
   [
    "Worst insult",
    "“Approximately.” It means that a person’s word cannot be relied on."
   ],
   [
    "Game",
    "<b>Odd Bone.</b> A dice game played with carved bones. The Bank always has the better odds, and always says so first."
   ]
  ],
  "tale": [
   "The Man Who Owed Nothing",
   "A shepherd came to Head Office and asked to see his account. The clerk looked for three weeks. There was no loan, no pledge, not a penny. “You owe us nothing,” she said, “and we owe you nothing.” It had never happened before. Officers came down from the upper floors to look at him. “How did you do it?” they asked. “I gave things to people,” he said, “and they gave things to me, and none of us wrote it down.” They thanked him and showed him out. Then they closed the Bank for an hour, which had also never happened, and nobody has ever said what was discussed."
  ],
  "others": "They lend to everybody and are invited nowhere. They have a soft spot for the Tidewrights, who pay on time, and are quietly afraid of the Orchard, where the dead are not in anybody’s books."
 },
 "X": {
  "id": "linefolk",
  "name": "The Linefolk",
  "who": "Everybody else",
  "bg": "#3a2230",
  "ac": "#eed3a1",
  "line": "Farmers, traders and townspeople who belong to none of the six great powers, and who feed all of them.",
  "facts": [
   [
    "Population",
    "About 3.4 million"
   ],
   [
    "Capital",
    "None. Low Dusk is the largest town"
   ],
   [
    "Government",
    "Town meetings, open to everyone"
   ],
   [
    "Language",
    "Duskish"
   ]
  ],
  "lands": [
   [
    "Low Dusk",
    "Market country between the Orchard and the Ribbon. It has been conquered nineteen times, and its people have learned to surrender quickly and carry on with their work."
   ],
   [
    "The Barley Miles",
    "Half the bread on Halde comes from this strip on the far side. Fields run in long thin rows so that each has the same share of sun."
   ],
   [
    "Lampwick Shore",
    "A cold northern corner that makes lamp wicks, rope and lighthouse keepers. It is known for patience and terrible weather."
   ]
  ],
  "cities": [
   [
    "Low Dusk",
    91.4,
    -16.2,
    "The largest Linefolk town. It owns the flags of all six powers and flies whichever one suits the army in town.",
    "r"
   ],
   [
    "Tarn’s Light",
    90.6,
    -12.3,
    "Issa Tarn’s lighthouse, where she first noticed that the world was moving.",
    "r"
   ],
   [
    "Closed Bridge",
    89.6,
    -14.6,
    "A bridge that Gorrick Bale has kept shut for thirty-one years, so that no army can cross it.",
    "l"
   ],
   [
    "Halfday Market",
    95.2,
    -18.6,
    "All seven peoples trade here in peace. Visitors must leave their weapons at the gate, watched by a guard dog.",
    "r"
   ],
   [
    "Longshadow",
    89,
    -19.6,
    "A farming village where people have now seen their shadows move.",
    "l"
   ]
  ],
  "story": [
   "Not everyone who walked into the dusk in Year 0 joined a flag. Most people just wanted to stop walking. They found a bit of ground that was neither too hot nor too cold, and they started digging, and they have been interrupted ever since.",
   "The Linefolk have no king, no army and no founding legend, and if asked they will say that they are not really a people. But there are more of them than of the other six put together. They grow the grain, spin the wool, keep the roads and marry whoever comes along them. In any Linefolk family there is an uncle who was a Kiteborn, or a grandmother who still will not sit in the shade.",
   "They have outlived nineteen conquests by being useful, vague and very slow to find the keys. When an army arrives, there is a meeting. When it leaves, there is another meeting, and somebody brings cake. They know better than anyone that all six peoples are the same people with different weather.",
   "It was one of them who noticed. Issa Tarn had no theory and no enemies, and she was in the habit of writing things down. She sent six letters because it seemed only fair. She has said since that she might have waited a week, but she does not think it would have helped."
  ],
  "time": [
   [
    "Year 1",
    "The first barley harvest. There is a dispute over the fence. It is still going on."
   ],
   [
    "Year 206",
    "Four armies fight at Hallow over a bridge. The Linefolk bury them."
   ],
   [
    "Year 511",
    "The Bread Peace. The Barley Miles stop selling flour to anybody until everybody stops fighting. It takes nine days."
   ],
   [
    "Year 869",
    "Gorrick Bale closes his bridge, for repairs, and then on principle."
   ],
   [
    "Year 899",
    "Issa Tarn measures her shadow."
   ]
  ],
  "tongue": {
   "name": "Duskish",
   "sound": "Unhurried and a bit flat, with something of everyone in it.",
   "how": "A market tongue, made from the leavings of six others. It has almost no grammar, and that is what it is for. You put the words in order of importance, and point. There are nine words for “maybe,” and they are ranked.",
   "script": "Plain strokes that can be cut into a gatepost with a knife. Everyone on Halde can read a little of it, and pretends that they cannot.",
   "words": [
    [
     "Solum",
     "SOL-um",
     "Hello. Aurelin <i>sol</i> and Murrin <i>luum</i>: “sun and lantern to you,” whichever you prefer."
    ],
    [
     "Klar",
     "klar",
     "Thank you, from Gantish <i>tolklar</i>."
    ],
    [
     "Keshy",
     "KESH-ee",
     "Cosy, settled. Kiteborn visitors go red when they hear it."
    ],
    [
     "Lum lop",
     "lum LOP",
     "The light is moving. Half Murrin, half Gantish, and by summer everyone was saying it."
    ],
    [
     "Kom dekky",
     "kom DEK-ee",
     "Come home. Shouted from doorways, mostly at supper."
    ]
   ],
   "saying": [
    "Flag up, flag down, barley.",
    "Armies come and go. There is still work to do."
   ]
  },
  "talk": [
   "Word of mouth",
   "There is no system. You tell the carter, the carter tells the ferryman, and the ferryman’s cousin was going that way in any case. It is slow, it adds details, and it is the only network on Halde that has worked through every war."
  ],
  "food": [
   [
    "Six-flag pie",
    "A pie with one ingredient from each of the six great peoples: orange peel, smoked char, kelp, apple, dried goat and marrow. It is the favorite dish of the Linefolk."
   ],
   [
    "Dusk barley loaf",
    "Dark on one side and pale on the other, from always being baked facing the sun."
   ],
   [
    "Onions, any way at all",
    "Wars are won by whoever still has them."
   ],
   [
    "Meeting cake",
    "Plain, solid and very large. The size of the cake is a fair guide to the length of the meeting."
   ]
  ],
  "table": "If you were passing, you are staying. Bring your own spoon.",
  "life": [
   [
    "Belief",
    "A little of everything. A Linefolk mantelpiece may hold a pane, a candle, a rivet, an acorn, a ribbon and a tooth, to be on the safe side."
   ],
   [
    "Growing up",
    "At fourteen you are sent up the Line for a year with a loaf and an address. The address is usually wrong. That is the point of it."
   ],
   [
    "Dress",
    "Whatever is warm. The dark-side sleeve is lined and the bright-side one is not."
   ],
   [
    "Marriage",
    "Weddings are held in the road, so that anyone passing by can join in."
   ],
   [
    "Death",
    "People are buried along the edge of their own land, to mark where it ends."
   ],
   [
    "Festival",
    "<b>Swap Day.</b> Everyone does a neighbor’s job, badly, and is thanked for it."
   ],
   [
    "Worst insult",
    "“I expect you had your reasons.” It is a polite way to call someone a fool."
   ],
   [
    "Game",
    "<b>Conquest.</b> Six children fight over a plank while a seventh quietly eats the lunch."
   ]
  ],
  "tale": [
   "The Six Generals",
   "Six generals once met at Low Dusk to decide who owned it. They argued for so long that they grew hungry, and a woman brought out a pie. Each of them said that it tasted of home. “That will be the char,” said one. “It’s the orange,” said another. They nearly came to blows about it. The woman collected the plates. “You’re all quite right,” she said. “Same time tomorrow?” It was the first recorded use of that word in six hundred years, and nobody present liked to ask her what it meant."
  ],
  "others": "They trade with every nation and join none of them. When two peoples quarrel, a Linefolk town is usually where they meet to settle it."
 }
};
const LANDS=[
 [
  "Auremont",
  "N",
  "The bright continent. Its shore is a wall of glass cities and its middle is the Anvil, a plain so hot that the sand has run and set. Compasses melt."
 ],
 [
  "Vastrime",
  "R",
  "The dark continent, under two miles of ice. There were forests here once. In a few places you can see them, still green, a long way down."
 ],
 [
  "Hallowmark",
  "O",
  "The small green continent that the Line runs straight through. It has the best soil on Halde and has therefore had the most battles."
 ],
 [
  "Ossel",
  "B",
  "A long, narrow continent, half in shade. Its hills are full of old quarries, which the Bank now uses as vaults."
 ],
 [
  "Norrow",
  "K",
  "The northern cap. The Line crosses it, so the sunlit side, the dusk and the dark side all lie close together here."
 ],
 [
  "Suthering",
  "K",
  "The southern cap, and the least visited place with a name. Fallen kites, white birds and silence."
 ],
 [
  "Kessary",
  "N",
  "The burnt continent, sunward and empty. Eleven kingdoms were here on the day before the Stillness. The Court claims it all and has never stayed a week."
 ],
 [
  "The Unlit",
  "R",
  "On the dark side, half a world from anybody. No expedition has come back with a map. One came back with a song."
 ]
];

// Government, eras, values, traditions, figures, money, arms; then relations, shared history and diplomacy.
const D={
 "N": {
  "gov": [
   "A military monarchy that calls itself a court",
   "Power in Aurelie is measured by how much light you are allowed to stand in. At the center is the First Pane, the hereditary seat of the house of Zenith. In public it is said to be empty. In truth Zenith the Elder has held it for nine hundred years, and the five or six people who know this are paid never to mention it. The Marshal commands the armies and speaks for the throne. Laws are debated by the Sixty Windows, the heads of the sixty oldest families, who meet in a hall with no shade in it. Debates are short."
  ],
  "off": [
   [
    "The First Pane",
    "Head of the house of Zenith. Signs every law and has not been seen in living memory."
   ],
   [
    "The Marshal",
    "Lady Zenith. Commands the army and answers only to her grandmother."
   ],
   [
    "The Sixty Windows",
    "Noble families who vote on taxes and wars. Votes are cast by opening or closing a shutter."
   ],
   [
    "The Lenses",
    "Priests who certify that a law is pleasing to the sun. They have refused twice."
   ],
   [
    "The Glaziers",
    "The guild that tends the Heliostat. That work is secret. Officially, they only clean windows."
   ]
  ],
  "law": [
   "No lamp may be sold or lit inside the walls of a city.",
   "No one may be sentenced in shadow. A trial stops if a cloud covers the sun, which has happened only four times.",
   "A defeat may not be depicted, described or sung."
  ],
  "split": "The Candle Coast has wanted its own seat in the hall for two centuries, and the servants who work in the shaded lower city have wanted a good deal more than that. Since the mirrors began to slip, the Glaziers have split as well. Half of them want to tell the public. The other half have started packing.",
  "era": [
   [
    "0–12",
    "The March Sunward",
    "Forty thousand people followed Zenith the Elder toward the light, away from the crowds and hunger of the dusk. They slept in trenches under smoked glass. One in five died on the road. The survivors decided that the sun had tested them, and the idea has never left."
   ],
   [
    "12–206",
    "The Raising of Aurelie",
    "With the Heliostat lit and canals cut from the Ribbon, the Court grew rich on glass, grain and salt. This is the age that every later Marshal promises to bring back. It was also when the first shaded quarters were built, for the people who did the washing."
   ],
   [
    "206–511",
    "The Proud Centuries",
    "The Court lost nine thousand soldiers at Low Hallow and declared a victory. It then fought nineteen more wars to prove it. Its armies reached the ice twice and came home blind both times. The Bread Peace ended the age in nine days."
   ],
   [
    "511–719",
    "Cracks in the Glass",
    "Bread shortages, the Shade Riots and the long, pointless Mirror War against the Choir emptied the treasury. The Bank refilled it. The Court has been in debt ever since and does not discuss it."
   ],
   [
    "719–900",
    "The Bright Quiet",
    "A cautious, polished age of parades and small border wars. Lady Zenith grew up in it, won every battle she was given, and slowly began to wonder what the battles were for."
   ]
  ],
  "val": [
   [
    "Clarity",
    "Say it to their face, in daylight. A secret kept is a small theft, which is why the Court’s own secrets weigh so heavily."
   ],
   [
    "Endurance",
    "Comfort is suspicious. People boast about how little they slept and how long they stood."
   ],
   [
    "Excellence",
    "Do it perfectly or do not be seen doing it. Children practice in private and perform in public."
   ],
   [
    "Loyalty to house",
    "Your crest comes before your happiness. Most of the Court’s great plays are about this, and most of them end badly."
   ]
  ],
  "trad": [
   [
    "The Hanging of the Pane",
    "After a victory, a new window is raised in the Hall of Panes while the whole city watches. Each family gives a scrap of colored glass. When a battle is lost, the order for the window is quietly canceled and the frame stays empty."
   ],
   [
    "First Glass",
    "A newborn is held up to a window at the moment of naming. The color that falls on its face is said to be its temperament. Midwives choose the window with care."
   ],
   [
    "The Mirror Truce",
    "Two enemies who cannot settle a quarrel sit on either side of a mirror for one bell, each looking only at themselves. It works more often than the courts do."
   ],
   [
    "The Unveiling",
    "On a wedding day the couple walk from the shaded quarter to the bright one. Everyone they pass opens a shutter for them."
   ]
  ],
  "chr": [
   [
    "n6",
    "Lady Zenith",
    "Marshal of the Noon Court",
    "Granddaughter of the house, and the best field commander on Halde. She is proud, thorough and quick to anger. She is afraid of the dark and has told no one. Her gift is that when the facts change, she does too, and in the Court that is close to treason."
   ],
   [
    "",
    "Zenith the Elder",
    "The First Pane, signer of the Compact",
    "A glassmaker who once spent a winter so dark that it took her husband and both her brothers. She signed for a day that would never end. She has had it for nine hundred years, in one room, and has forgotten what she wanted it for."
   ],
   [
    "n32",
    "Corvane, Flagbreaker",
    "Duelist",
    "Carried a white flag to the Choir with orders to betray it, and has never forgiven himself. He now travels with the flag folded in his coat. He returns it, in pieces, to anyone he owes an apology."
   ],
   [
    "n2",
    "Aurel",
    "Kiln-knight",
    "Nineteen, sincere and badly in debt for his horse. He is what the Court’s stories are meant to produce, and he is starting to notice how the stories end."
   ],
   [
    "",
    "Ilvane Sorrow-of-Glass",
    "Master of the Glaziers",
    "Keeps nine hundred mirrors in line by hand. She worked out that the world was moving a week before Issa Tarn did, and said nothing. She has not slept well since."
   ],
   [
    "",
    "Tobiah Wick",
    "Astronomer of Candlemouth",
    "The only man in the Court who has studied the stars, from a cellar, using other people’s books. When night finally comes he intends to be standing in the street with a chart, telling everyone their names."
   ]
  ],
  "eco": "The Court sells glass, lenses, saffron and sun-dried goods, and buys nearly all of its water. Its coin is the <b>ray</b>, a gold disc with a hole that you can see the sun through. Wealth sits with the sixty families. Most ordinary people are glassworkers, canal hands or soldiers, and a soldier’s pay is often a year late.",
  "arm": "About 60,000 under arms, with the finest cavalry in the world. Doctrine is simple: strike first, burn what hides and be home for the parade. It has no plan for retreat, winter or darkness, because it has never been permitted to write one."
 },
 "R": {
  "gov": [
   "A consensus, held together by one long note",
   "The Choir has no votes and no vetoes. When something must be decided, those it concerns gather in the Rest Hall and hum. Anyone who disagrees hums a different note. They go on, adjusting, until the sound settles into a chord that everybody can hold. A simple matter takes one bell. The question of whether to move Hushgate took eleven years. The singer of the lowest note, called the Ground, does not give orders. She only decides when the chord has truly settled."
  ],
  "off": [
   [
    "The Ground",
    "Mother Vesper. Sings the lowest note and judges when an agreement is real."
   ],
   [
    "The Rests",
    "Retired singers. They advise, teach and tell the Ground when she is tired."
   ],
   [
    "The Lamp Houses",
    "Family halls that feed, clothe and warm the singers. Most daily life is run from here."
   ],
   [
    "The Hushwalkers",
    "Scouts and border guards. They report in person, because anyone can overhear a message sent through the ice."
   ],
   [
    "The Advocate",
    "Thessaly. Keeps the old verses and argues with outsiders, which nobody else enjoys."
   ]
  ],
  "law": [
   "The chord comes first. Any quarrel, court or wedding may be paused for it.",
   "No one sings against their will, and a note may be handed back at any age.",
   "Whoever is found on the ice is to be brought inside, before anyone asks who they are."
  ],
  "split": "The young have begun to ask what the song is for, and some of the old are angrier about the question than about the answer. The Lamp Houses resent how rarely they are thanked. And since Wen came home, the Choir has had to face the fact that a child told it the truth for months and was sent to bed.",
  "era": [
   [
    "0–88",
    "The Hired Voices",
    "Eleven hundred refugees took work as singers, with shelter and soup as wages. They sang in shifts in a cave and complained about the food. Their letters are funny and homesick. Not one mentions anything holy."
   ],
   [
    "88–377",
    "The Forgetting",
    "As the hired generation died, the job became a duty and the duty became a faith. The cave became a cathedral. Someone wrote the first verse about a sleeper in the deep, and it was a very good verse."
   ],
   [
    "377–402",
    "The Cough and the Mending",
    "A fever killed half of the singers. Sixty-one people held the chord for nineteen days. Kiteborn flew in lemons, and Linefolk sent blankets. Afterward the Choir made its third law, about bringing strangers inside."
   ],
   [
    "702–719",
    "The Mirror War",
    "The Court tried to melt its way to Undersong. The Choir never attacked. It let them walk in, put out their lanterns, and led the snow-blind survivors home by the hand. Some of them stayed."
   ],
   [
    "719–900",
    "The Long Lullaby",
    "Two centuries of peace, bear-herding and exquisite music. The chord drifted faster by an amount too small to argue about, until a nine-year-old argued."
   ]
  ],
  "val": [
   [
    "Care",
    "The highest praise is that a person is careful. Noise, haste and waste are all forms of the same rudeness."
   ],
   [
    "Patience",
    "A thing worth doing can be done for nine hundred years. Nobody is admired for finishing first."
   ],
   [
    "Listening",
    "To hear someone fully is a gift, and to interrupt is close to theft. Judges are chosen for their ears."
   ],
   [
    "Belonging",
    "Nobody carries a note alone. Every singer has two others who know their part and will step in without being asked."
   ]
  ],
  "trad": [
   [
    "Giving the Note",
    "At seven, a child stands in the dark and is sung to by the whole school, one pitch at a time, until they join in by themselves. That note is theirs for life, whether they ever sing it in the chord or not."
   ],
   [
    "The Lantern Walk",
    "Once a year every household walks onto the ice with one lamp and stands in silence until the cold becomes unbearable. Then somebody laughs, and they all run home for soup."
   ],
   [
    "Frost Letters",
    "People breathe on a window and write to someone who has died. By morning it has faded, which is taken as having been read."
   ],
   [
    "The Open Seat",
    "One place in the great choir has always been left empty. No one could say why. It turned out to be exactly the right size for a glacier, musically speaking."
   ]
  ],
  "chr": [
   [
    "r6",
    "Mother Vesper",
    "The Ground of the Rime Choir",
    "Took the lowest note at nineteen and held it for thirty years. She is dry, kind and more tired than she looks. She left the ice to find one missing child, and came back having learned that her whole faith was a job description. She has decided that it can be both."
   ],
   [
    "r31",
    "Wen",
    "The Missing Alto",
    "Nine years old, with the best ear in Vastrime and no patience for being told that she is imagining things. She calls the Glacier “him” and is teaching him jokes. He is slow to get them."
   ],
   [
    "r4",
    "Choirmaster Holm",
    "Teacher and conductor",
    "Walked out alone to meet an army with his hands open. He lost the use of two fingers in the fight that followed and now conducts with a wooden spoon. He considers Lady Zenith a promising student."
   ],
   [
    "r3",
    "Sorrel",
    "Hushwalker",
    "Last of a family that has guarded one door for thirty generations. With the door open, she has no idea what to do with herself. She has taken up baking and is dangerous at it."
   ],
   [
    "r29",
    "Cantor Lisbet",
    "Soloist and swordswoman",
    "Fierce, devout and convinced that Sable Wren was a demon until the second cup of tea. She wears a square of red sailcloth under her robe. It is the only red thing in Undersong."
   ],
   [
    "r5",
    "The Glacier",
    "The sixth signer",
    "Older than people, and very lonely. It agreed to hold the world still in exchange for company, and then nobody told the company that it was there. It is gentle, enormous and learning to take turns."
   ]
  ],
  "eco": "The Choir uses no coin among its own people. Work is recorded in <b>breaths</b>, the time that you gave, and settled with breaths in return. Abroad it sells ice, char, wool, bear butter and medicines for the throat, usually for less than they are worth.",
  "arm": "About 4,000 Hushwalkers and herders, and no standing army. They fight by making the enemy stop: lights go out, sounds vanish, and feet freeze where they stand. Prisoners are given soup. The Choir has never invaded anyone and would not know what to do with the place."
 },
 "T": {
  "gov": [
   "A workers’ republic, run on a rota",
   "No Tidewright rules for longer than forty days. Each of the sixty-one stations elects a shift chief, and the sixty-one take turns in the Duty Chair at Gantry. The Duty Chief has full authority and a very uncomfortable seat. All decisions must follow the Rule Book, which began as eleven pages by the First Engineer and now fills a barge. Any citizen may challenge a rule if they can show the arithmetic."
  ],
  "off": [
   [
    "The Duty Chief",
    "Leads for forty days, then goes back to a pump. No one may serve twice in ten years."
   ],
   [
    "The Sixty-One",
    "Elected shift chiefs. They meet by pipe-tap, so everyone hears every speech."
   ],
   [
    "The Bench",
    "Nine senior engineers who check every decision, and can send it back to be done again."
   ],
   [
    "The Water Clerks",
    "Diplomats. They carry the bills and never raise their voices."
   ],
   [
    "The Rule Book",
    "The written law. It has its own chair in the council room, to show that it outranks everyone there."
   ]
  ],
  "law": [
   "Water is never withheld from anyone, for any reason, including war or debt.",
   "Whoever finds the fault reports the fault, and may not be punished for it.",
   "No one works a third shift in a row. This law has saved more lives than the pumps."
  ],
  "split": "Ondine Marl’s sum has divided the Ribbon. One side says that the pumps were built on a lie and must be taken apart. The other says that the pumps still water three million people, whatever they were built for. Both sides have excellent charts. There is also a rent dispute with the Bank, which owns the mortgage on most of the docks.",
  "era": [
   [
    "0–60",
    "The Founding Shift",
    "Nine hundred out-of-work sailors, shipwrights and circus hands built the first pumps under the First Engineer. He slept four hours a week and knew every name. When he disappeared under the ice, they kept his mug."
   ],
   [
    "60–312",
    "The Age of the Rota",
    "With no leader, the crews shared the job. They wrote down everything. Schools, clinics and canteens were invented because the Rule Book said that somebody ought to. Stations were completed all the way around the world."
   ],
   [
    "312",
    "The Dry Week",
    "A Court general seized three pumps and could not restart them. Forty towns went thirsty. The crews repaired the pumps for the people who had captured them, and then gave every nation the same terms: we will never cut you off, and you will never touch a valve."
   ],
   [
    "588–700",
    "Gantry Afloat",
    "A quarrel over ground rent ended with the capital being unbolted from the shore and towed into the middle of the sea. It was meant to be temporary. Trade boomed, and Gantry became the one city where all six other peoples could meet without anyone being the host."
   ],
   [
    "700–900",
    "The Quiet Current",
    "A long age of steady improvement and mild bureaucracy. For the last two years the pumps have been working harder each month. It was logged, stamped “see me” and placed in a pile."
   ]
  ],
  "val": [
   [
    "Honesty about error",
    "Mistakes are reported aloud and without shame. Hiding one is the only thing that will end a career."
   ],
   [
    "Usefulness",
    "People are proud of what still works after they have gone home. Statues are rare, but plenty of valves are named after somebody."
   ],
   [
    "Fair shares",
    "Same bunk, same stew, same hours. The Duty Chief stands in line for lunch."
   ],
   [
    "Neutrality",
    "Water has no side. It is a point of honor, and sometimes a lonely one."
   ]
  ],
  "trad": [
   [
    "The Drawing From Memory",
    "At fifteen, apprentices draw all sixty-one stations without notes. Since this spring there has been an argument about whether to add a sixty-second."
   ],
   [
    "Naming the Fault",
    "Each week begins with everyone admitting one thing that they got wrong. The best fault wins a bun."
   ],
   [
    "Wet Christening",
    "Babies are named at the waterline, ships and children alike, and both are checked for leaks."
   ],
   [
    "Last Shift",
    "A retiring engineer works one final watch alone, with the whole crew hidden behind the boiler, pretending not to be there. The engineer pretends not to know."
   ]
  ],
  "chr": [
   [
    "t6",
    "Ondine Marl",
    "Shift chief of Pump Nine",
    "Blunt, tidy and allergic to flattery. She proved that the sea is a flywheel by checking one sum four times and hoping to be wrong. She did not smash the machine that was moving the world. She fitted a governor to it, which is the most Tidewright thing that anyone has ever done."
   ],
   [
    "t31",
    "The First Engineer",
    "Founder, and signer of the Compact",
    "He stopped the world to see if it could be done. He has replaced every part of himself since, most of it twice, and only lately noticed what he had left out. He is not cruel. He simply never worked out the number of people."
   ],
   [
    "t3",
    "Aldous Pike",
    "Foreman of the northern stations",
    "Large, courteous and worried. He cut the Choir’s ice because his pumps were overheating and apologized to every block. He is now courting a cook from one of the Lamp Houses, and is learning to whisper."
   ],
   [
    "t4",
    "Gant",
    "Harpooner",
    "Shoots down kites, then mends them, then makes the tea. He has never disliked anyone he has aimed at. Kiteborn children wave at his tower."
   ],
   [
    "",
    "Ilse Roan",
    "Dredge captain",
    "She salted the Orchard’s ground to save the water of nine towns, and hated every shovelful. She sends a barge of good soil to Saltscar each month and has asked that no one mention it."
   ],
   [
    "",
    "Tilly Voss",
    "Valve runner, retired",
    "The runner from the old story, or perhaps the ninth woman to use the name. She knows what is in the box."
   ]
  ],
  "eco": "The Tidewrights sell water, salt, ferry passage, machinery and repairs. Water has one price for every nation, posted on the door at Gantry, and it has not risen since 588. The coin is the <b>washer</b>, a steel ring worn on a cord. The books balance most years, once the mortgage has been paid.",
  "arm": "No army, but some 20,000 lock wardens, divers and harpooners, and a great deal of heavy equipment. They defend what is behind them and never advance. They fight in armored diving suits, which most weapons cannot pierce."
 },
 "O": {
  "gov": [
   "A kingdom that asks its dead first",
   "The Grafted King is less a ruler than a meeting. When a question comes to Low Hallow, a keeper reads it aloud among the trees, and everyone waits. Trees that favor it lean toward the reader, and trees that oppose it lean away. The King feels all of it at once and says what they have decided. Daily matters are left to the living, who hold a moot in Keepersholt every tenth day. The living may overrule the dead on anything that concerns food, children or drains."
  ],
  "off": [
   [
    "The Grafted King",
    "The shared voice of eleven thousand soldiers. He speaks last, and slowly."
   ],
   [
    "The Keepers’ Moot",
    "Thirty village elders. They run schools, bridges, cider and drains."
   ],
   [
    "The Rememberers",
    "Keepers who hold the lives of the dead by heart. Each looks after about forty."
   ],
   [
    "The Wardens",
    "Forest guards. They include people, hounds and living plants."
   ],
   [
    "The Petitioner’s Stone",
    "Anyone, of any nation, may stand on it and be heard. No one has ever been refused."
   ]
  ],
  "law": [
   "No name is to be forgotten, struck out or sold.",
   "Nobody may be sent to war. They may only choose to go, and their family is asked as well.",
   "Take what has fallen. Ask for the rest."
  ],
  "split": "Some of the dead still hate each other. The fourth and seventh rows were on opposite sides at Hallow and have never agreed on a single question. Among the living, the young ask why their lives should be arranged around strangers. And there is a quiet fear that if the world starts to turn, the seasons will change and the trees may go back to sleep.",
  "era": [
   [
    "6–206",
    "One Tree",
    "For two hundred years there was a single apple tree in a field near a bridge, and an old woman who visited it. Travelers thought that she was someone’s grandmother. In a way, she was."
   ],
   [
    "206–306",
    "The Planting",
    "Four armies destroyed each other over the bridge. The people of nearby farms buried them all, without sorting them by flag, and planted what the old woman gave them. Families came from every nation to look for sons. Many of them stayed, and became the first keepers."
   ],
   [
    "306–511",
    "The Speaking",
    "Once the Orchard had spoken, everybody wanted something from it. The Bank wanted its debtors. The Court wanted its heroes. The Orchard gave each of them the same answer, a list of birthdays. In 511 it sheltered nine thousand people during the Bread Peace and fed them on apples."
   ],
   [
    "511–884",
    "The Rooted Peace",
    "Nearly four centuries without a war on Orchard land. It became the place where enemies met to bury people together. The custom of the open grave, in which any two nations may share a funeral, began here."
   ],
   [
    "884–900",
    "The Walking",
    "Raiders came for timber, and the Orchard rose. It has walked nine feet a day ever since, toward something that it could not name. This year it arrived."
   ]
  ],
  "val": [
   [
    "Remembrance",
    "To be remembered accurately is the only kind of afterlife that anyone here will promise you. Flattering the dead is discouraged. They complain."
   ],
   [
    "Welcome",
    "Grief has no nation. A visitor to a grave is fed, whatever their army did."
   ],
   [
    "Consent",
    "Ask the tree, ask the family, ask the bees. Being asked matters as much as the answer."
   ],
   [
    "Slow justice",
    "A wrong is mended, not avenged. Whoever breaks a branch tends the tree until it has healed."
   ]
  ],
  "trad": [
   [
    "The Reading",
    "At every tenth bell, somebody somewhere in Low Hallow is reading a letter aloud to a grave. If there are no new letters, they read an old one again."
   ],
   [
    "Button Day",
    "Children choose a button from the lost box, learn its owner’s story and wear it for a year. On the last day they return it and tell the tree what they saw."
   ],
   [
    "The Shared Grave",
    "Two enemies may bury their dead together here, side by side, under trees planted so that the roots will meet."
   ],
   [
    "Leaf Fall",
    "When someone dies, their friends each write down one thing that annoyed them about the person. These are read out as well. It is the part that makes people cry."
   ]
  ],
  "chr": [
   [
    "o6",
    "The Grafted King",
    "Voice of the Orchard",
    "Eleven thousand soldiers who grew together and decided to be kind. He is huge, courteous and sometimes loses the thread while his members argue. He knew every birthday but one. Now he knows that one as well."
   ],
   [
    "o31",
    "The Gardener",
    "Signer of the Compact",
    "Her son was nine when a flood took him. She helped to stop the world so that no water would ever move his grave. She planted an orchard to hide the machine that did it, and never expected the orchard to love her. Her name is Maren. She has started answering to it again."
   ],
   [
    "o3",
    "Pell",
    "Keeper of the gate",
    "He once asked an army to walk around some children’s graves, and it did. He is seventy, stubborn and an appalling singer. The trees like it anyway."
   ],
   [
    "o2",
    "The Hound Matriarch",
    "Warden",
    "She was a dog named Biscuit, two hundred years ago or more. She is now the size of a horse and made mostly of thorns. If you call her by the right name she will still roll over."
   ],
   [
    "",
    "Tam Crane",
    "Ninth row, a pear",
    "Kiteborn. He came with the timber raiders in 884, saw what they were cutting, and stood in front of it. He whistled. The tree does too, when the wind comes from the west."
   ],
   [
    "",
    "Edmund Hale",
    "First row, a russet apple",
    "The first of the dead to be named aloud. A baker, who had been a soldier for eleven days. He is consulted on all matters of cake."
   ]
  ],
  "eco": "The Orchard sells cider, honey, fruit, seedlings and advice, and it will not sell timber at any price. It has no coin of its own. Keepers trade in <b>favors</b>, which are remembered, exactly, by eleven thousand witnesses. The Bank’s economists have studied this and found it upsetting.",
  "arm": "There is no army until there is a threat, and then there is a forest. Some 3,000 wardens are supported by hounds, roots and the trees themselves. It fights only on its own ground and starts slowly. Enemies who fall there are buried with full honors, and in time they become part of the Orchard too."
 },
 "K": {
  "gov": [
   "Two hundred small democracies, all of them moving",
   "Every ship is its own nation. The crew chooses a captain by standing behind them, and removes one by turning around. There is no king of the Kiteborn and no capital. Twice a year, wind permitting, the ships tie up together at High Roost for the Gather, a week of trade, weddings, lawsuits and dancing. Anything agreed at the Gather is knotted into a long rope. If a ship does not like a decision it may cut its knot and leave, but it must do so in front of everyone."
  ],
  "off": [
   [
    "The captain",
    "Leads one ship for as long as the crew will stand behind them."
   ],
   [
    "The Gather",
    "All ships together. It decides on feuds, routes and shared dangers."
   ],
   [
    "The Ropekeeper",
    "Keeps the knotted record of every agreement. The rope is now four miles long."
   ],
   [
    "The Weather Eyes",
    "Navigators who read the storm and are obeyed, even by captains, in a gale."
   ],
   [
    "The ground agents",
    "Kiteborn who live ashore and find cargo for the ships."
   ]
  ],
  "law": [
   "No one is left behind. A ship that abandons a falling kite loses its flag.",
   "What you can carry is yours. What you cannot carry belongs to whoever needs it.",
   "Every quarrel ends at the third knot: a talk, a contest, and then you drop it."
  ],
  "split": "The west wind has divided the ships. The Aloft say that the storm can be saved and that landing is a kind of dying. The Downers want houses, gardens and a floor that stays still. Families have split over it. Underneath the quarrel is a harder one, about the first captain and what he signed on behalf of everybody.",
  "era": [
   [
    "0–31",
    "The Barn Door Years",
    "Contrary and a few dozen runaways learned to live in the air by trial and error. There are no graves from this time, only patches. The birth of Second Wind, the first child of the sky, turned a gang into a people."
   ],
   [
    "31–206",
    "The Free Trade",
    "The Kiteborn carried what no road could. They grew wealthy, careless and widely loved. Four hundred of them joined the fight at Low Hallow on a dare. Eleven came home."
   ],
   [
    "206–455",
    "The Wide Flying",
    "A golden age of long routes, huge ships and songs with too many verses. They mapped the whole ring of the Line from above, drew the first globe, and flew lemons to the Choir in the year of the Cough."
   ],
   [
    "455–884",
    "After the Quiet Hour",
    "In 455 the storm dropped for a single bell, and a hundred ships fell. Since then every child has learned to jump, every kite has carried a knife, and nobody quite trusts the wind. The people grew quicker, warier and funnier."
   ],
   [
    "884–900",
    "The Turning",
    "The timber raid on Low Hallow, for quick money and for the Court’s siege engines, shamed them deeply. The law of the third knot dates from the next Gather. Then, this spring, the wind stopped."
   ]
  ],
  "val": [
   [
    "Freedom",
    "You may always leave. Because of that, staying is the most serious promise that a Kiteborn can make, and they have no word for it."
   ],
   [
    "Nerve",
    "Fear is normal and is discussed openly. What counts is whether you jump."
   ],
   [
    "Generosity",
    "Things are heavy. Giving them away is practical as well as kind."
   ],
   [
    "Laughter",
    "A crew that can still joke can still fly. Funerals have hecklers."
   ]
  ],
  "trad": [
   [
    "First Fall",
    "At ten you jump, on a line held by your whole family. When you have been hauled back in, you are given a knife, a scarf and a vote."
   ],
   [
    "The Sail of Names",
    "Each ship flies a square of cloth from every person it has lost. When a square finally tears free, the crew cheers."
   ],
   [
    "The Turning Song",
    "Eleven verses, one for each word for turning around. The twelfth verse has always been hummed. This year someone sang it."
   ],
   [
    "Debt Races",
    "If two ships cannot settle what is owed, they race for it. The loser pays, and the winner has to spend it on a party for both."
   ]
  ],
  "chr": [
   [
    "k6",
    "Sable Wren",
    "Captain of the Second Thought",
    "Born in a gale, good at cards and impossible to intimidate. When the wind died, everyone else asked when it would come back. She asked why. She cut the line of the oldest legend in the sky and then dived after him."
   ],
   [
    "k31",
    "Old Contrary",
    "The first Kiteborn, signer of the Compact",
    "He lost the person he loved in a small house by a road, and swore never to stand on that ground again. Nine hundred years later he did. He lives near a pear orchard now and complains about the stairs."
   ],
   [
    "k3",
    "Ysolde Crane",
    "Stormkite lancer",
    "She spent sixteen years planning to kill the Orchard for eating her brother. It showed her his tree. She visits every ten days, lands badly on purpose so that he would laugh, and flies scout for the King."
   ],
   [
    "k4",
    "Captain Ferro",
    "Signaler",
    "A careful man among reckless people. He shut down Pump Nine with a flagpole in order to find out why kites were falling, and was right. He and Ondine Marl write to each other about wind. The letters are getting longer."
   ],
   [
    "k20",
    "Jory",
    "Kite thief",
    "Fifteen, wanted in four towns and incapable of leaving anyone behind. He did not kidnap the Choir’s best alto. She asked for a ride, and he has never been able to say no."
   ],
   [
    "",
    "Sallow Wick",
    "Smuggler and moneylender",
    "Runs goods over the Bank’s toll road by night. She has a ledger, a parrot and strict principles. She lends only to people whom the Bank has turned away."
   ]
  ],
  "eco": "The Kiteborn live on freight, mail, passengers, news and a certain amount of smuggling. They have no mint. They pay in whatever they are carrying, and a <b>feather</b>, a promise written on a quill, is accepted almost everywhere. The Bank does not recognize feathers, and a feather has never defaulted.",
  "arm": "About 9,000 fighting flyers, and no general. Ships join a battle if their crews agree with it. They arrive from above, hit once and are gone before the shields go up. They are hopeless at sieges and dreadful at guard duty, and no fortress on Halde has a roof strong enough for them."
 },
 "B": {
  "gov": [
   "A partnership, with a country attached",
   "The Bank is governed by its Articles, a contract of ninety-one pages that also serves as the law of Ossel. The Partners set policy, the Board carries it out, and the Auditors check both of them and are feared by everyone. The dead hold office for as long as their accounts balance. The living may not hold office, but by a treaty of 402 they elect the Customers’ Table, which must be consulted about anything to do with food, daylight or noise."
  ],
  "off": [
   [
    "The Founder",
    "Senior partner. For nine centuries he was believed to be stuffed and on display in the lobby."
   ],
   [
    "Madam Reliquary",
    "Senior partner, and in practice the head of government. She has never missed a day."
   ],
   [
    "The Silent Partner",
    "Owns half of the Bank and has not spoken since it was founded."
   ],
   [
    "The Auditors",
    "Masked, incorruptible and never announced. Quill is the most senior."
   ],
   [
    "The Customers’ Table",
    "Twelve living people, elected by the Bank’s customers, who speak for the living residents of Ossel."
   ]
  ],
  "law": [
   "A contract binds both sides equally. The Bank has fined itself more than four thousand times.",
   "No debt may be hidden from the person who owes it.",
   "A child cannot inherit a debt before the age of twenty, and must be offered tea when told."
  ],
  "split": "The Founder’s fraud has shaken the dead badly. If the first page was a lie, some of them ask, what have we been keeping faith with? The younger officers, meaning those under two hundred, want to forgive old debts and start again. The older ones believe that forgiving even one debt would destroy what the Bank stands for.",
  "era": [
   [
    "3–41",
    "Shovels and Grandfathers",
    "The Founder lent tools to starving people and took bones as security. He was fair, prompt and always there. When Clerk Ambrose Tull died at his desk and returned to work the next day, the Bank discovered that it would never need to train anyone again."
   ],
   [
    "41–214",
    "The Great Hiring",
    "Hundreds of tidy, dutiful people died in good standing and stayed on. Ossel became a country more or less by accident, because the queue needed somewhere to live."
   ],
   [
    "214–402",
    "The Paper Wars",
    "The Bank financed both sides of eleven wars and foreclosed on several of them. In 402 its living residents refused to cook, sew or light a candle until they had a voice. The dead held out for six days. The Customers’ Table has met ever since."
   ],
   [
    "402–600",
    "The Trusted Age",
    "With no army to speak of, the Bank became the judge of everyone else’s promises. Forty-one of the fifty-three great treaties are kept in its vaults."
   ],
   [
    "600–900",
    "The Reliquary Years",
    "Madam Reliquary ended the lending of money for wars of conquest, invented the grace period and asked four times to see the first ledger. This spring she stopped asking."
   ]
  ],
  "val": [
   [
    "Exactness",
    "A promise is a precise thing. Vagueness is how people get hurt."
   ],
   [
    "Good faith",
    "Read every clause aloud. If the customer has not understood it, it does not count."
   ],
   [
    "Courtesy",
    "Manners cost nothing, and they are the only thing that the Bank gives away."
   ],
   [
    "Continuity",
    "Someone will be here tomorrow, at the same counter, with your file. Through centuries of war, that has been a great comfort."
   ]
  ],
  "trad": [
   [
    "The Reading of the Terms",
    "Before signing, both sides read the contract to each other, by turns, with a biscuit at each clause. A long mortgage needs a great many biscuits."
   ],
   [
    "Tooth Accounts",
    "A child’s first lost tooth opens an account. The child is given a tiny black book and is treated from then on, very seriously, as a customer."
   ],
   [
    "The Retirement Waltz",
    "When an officer finally balances every account and chooses to rest, the staff dance once around the lobby with them. Then the lamp on their desk is put out."
   ],
   [
    "Candle Hour",
    "The Bank has no windows, so once a week the living bring candles into the lobby and sit with their dead relatives who work there. No business is discussed. Everyone finds this hard."
   ]
  ],
  "chr": [
   [
    "b6",
    "Madam Reliquary",
    "Senior partner",
    "Dead for three hundred years, immaculate for all of them. She believes in contracts because she has seen what people do without them. She beat the Founder with a single word, and has since had a window put in her office. She is not sure how she feels about the plant."
   ],
   [
    "b31",
    "The Founder",
    "Signer of the Compact",
    "He put up the money to stop the world, because a world that never changes is an excellent place to lend. He meant to let the loan fail and own everyone alive. He was exact about everything except his own greed."
   ],
   [
    "b4",
    "Auditor Quill",
    "Senior Auditor",
    "Behind the mask is a former schoolteacher who once marked a king’s arithmetic wrong. He is polite, tireless and carries a folding table. He has never taken a bribe. He has issued receipts for several."
   ],
   [
    "b23",
    "Marrowby",
    "Night teller of the cloud vault",
    "Alone in a cloud for six hundred years with drawers full of wind. When Sable Wren opened them all, he hid under the counter, and then asked if she would like to stay for a while. He is writing a novel."
   ],
   [
    "",
    "Tamsin Vey",
    "Clerk, living",
    "She was sent to dig up four thousand debtors and got as far as the fifth name. She lost the list on purpose, resigned in triplicate, and now works for the Customers’ Table. The dead call her “the troublesome one,” with some affection."
   ],
   [
    "",
    "Pallbearer Osk",
    "Officer for difficult deliveries",
    "A huge, mournful man who reads his instructions from a card. When there is nothing on the back of the card he does not know what to do. He has begun, cautiously, to write his own."
   ]
  ],
  "eco": "The Bank lends, insures, stores and arbitrates. Its notes, called <b>marks</b>, are accepted by all seven peoples, because it has never once failed to honor them. Bones are the usual security. They are kept clean, are never damaged, and nine in ten are returned.",
  "arm": "No soldiers, but about 6,000 bailiffs, coffin runners and hired companies. The Bank would rather wait. It buys the enemy’s debts, then the enemy’s supplies, and then the ground that the enemy is standing on. Killing its officers is of little use, since most of them have been through that already."
 },
 "X": {
  "gov": [
   "Whoever turned up to the meeting",
   "The Linefolk have towns, not states. Each town has a hall, a bell and a cake tin. When something needs deciding, the bell is rung, and whoever comes is the government. Decisions are written in the Minutes and stand until another meeting changes them. The larger towns send a carter each to the Long Meeting at Low Dusk every autumn. It has no power to order anybody to do anything, which is thought to be why it is so well attended."
  ],
  "off": [
   [
    "The meeting",
    "Everyone in town aged fourteen or over. Each person has one vote."
   ],
   [
    "The Minute-taker",
    "Records what was agreed. Quietly the most powerful person in any town."
   ],
   [
    "The Reeve",
    "Unlocks the hall, settles fences and speaks to whichever army has arrived."
   ],
   [
    "The Flag Cupboard",
    "Holds the flags of all six powers, so that the town can show the right one when an army arrives."
   ],
   [
    "The Long Meeting",
    "Two hundred carters, once a year. It fixes the price of barley, and with it most of the world."
   ]
  ],
  "law": [
   "Whoever is hungry eats first and explains afterward.",
   "A road belongs to the person walking on it.",
   "You may not vote on something and then go home before the work starts."
  ],
  "split": "For nine centuries the Linefolk have survived by not being a nation. Now a turning world will give everyone farmland, and the strip that they live on will be worth no more than any other. Some want to form a proper country before it is too late, with an army and a capital. Others point out that this is what the other six did.",
  "era": [
   [
    "0–40",
    "The Ones Who Stopped",
    "Most of the people who reached the dusk joined nobody. They dug wells, planted barley and shared seed. By the time the six flags had finished arranging themselves, the farms were already there."
   ],
   [
    "40–206",
    "The First Conquests",
    "Low Dusk was taken by the Court, the Kiteborn, the Court again and a hired company that had taken a wrong turn. The flag cupboard was built in Year 97. After Low Hallow, the Linefolk buried eleven thousand strangers and stopped being impressed by armies."
   ],
   [
    "206–511",
    "The Trodden Years",
    "Three centuries of being marched across. The Linefolk learned to hide grain, lose keys and speak six languages badly. Duskish dates from this time. So does the national sense of humor."
   ],
   [
    "511",
    "The Bread Peace",
    "When a siege burned the Barley Miles, every mill on the Line shut on the same day. No bread was sold to any army, rich or poor. It took nine days for six peoples to sign one treaty. It was led by a miller named Hanne Orrin, who then went home and never spoke of it again."
   ],
   [
    "511–900",
    "The Useful Centuries",
    "Still invaded, but politely, and with payment. The Linefolk became the world’s cooks, carters, midwives and go-betweens. Then Issa Tarn measured her shadow and wrote six letters."
   ]
  ],
  "val": [
   [
    "Neighborliness",
    "You help because you live next door. It has very little to do with liking them."
   ],
   [
    "Common sense",
    "A plan that needs everyone to be brave is a bad plan."
   ],
   [
    "Modesty",
    "To be called “important” is mildly embarrassing. To be called “handy” is not."
   ],
   [
    "Staying put",
    "Armies leave. The person still there afterward, sweeping up, has won."
   ]
  ],
  "trad": [
   [
    "The Second Chair",
    "Every house keeps an empty chair by the fire for whoever may come along the road. It is never the best chair, and it is always offered."
   ],
   [
    "The Year Up the Line",
    "At fourteen, young people are sent off for a year with a loaf and a wrong address. They come back with three languages, a scar and a friend from somewhere unlikely."
   ],
   [
    "Flag Day",
    "Once a year all six flags are taken out, washed and hung on one line. Nobody makes a speech. Visitors find it either insulting or very moving."
   ],
   [
    "Bread at the Fence",
    "After a quarrel, whoever was wrong leaves a loaf on the fence. After a bad quarrel there are often two."
   ]
  ],
  "chr": [
   [
    "x28",
    "Issa Tarn",
    "Keeper of Tarn’s Light",
    "Sixty-one, precise and unafraid of being disliked. She measured her own shadow for a month before she told a soul, and then told everyone at once so that nobody could say they had been left out. All six peoples have tried to recruit her. She has asked each of them to check her figures."
   ],
   [
    "x5",
    "Gorrick Bale",
    "Keeper of the Closed Bridge",
    "He shut the bridge for repairs in 869 and then noticed that no army had crossed it since. He has been repairing it ever since. He is not as slow as he lets people think."
   ],
   [
    "x4",
    "Marta Dow",
    "Siege builder",
    "She builds battering rams for whoever pays, because she has forty wages to find. One day in Low Hallow taught her what timber is. She has gone over to bridges."
   ],
   [
    "x30",
    "Barnaby Thresh",
    "Speaker at the Long Meeting",
    "He once forgot a speech and told the crowd about his daughter instead, and stopped a riot. He has been asked to speak at everything since. He still forgets the speeches."
   ],
   [
    "",
    "Hanne Orrin",
    "Miller, of Year 511",
    "She stopped every general on the Line with a padlock. She is the nearest thing that the Linefolk have to a hero, and she would have hated that."
   ],
   [
    "",
    "Odd Perrin",
    "Dog-minder at Halfday Market",
    "Looks after the dog that looks after the weapons. He speaks all seven languages perfectly, and has never mentioned it to anybody who did not ask."
   ]
  ],
  "eco": "Barley, wool, rope, onions, beer and labor. The Linefolk use everyone’s money and their own as well: the <b>loaf</b>, a clay token good for one loaf of bread in any town. It has held its value better than gold. Roads, inns and ferries make up most of the rest.",
  "arm": "No army. In an emergency the town militias might muster 30,000 people with farm tools and a strong wish to be elsewhere. Their real weapons are mud, misplaced maps and the price of bread. No occupation of Low Dusk has lasted longer than fourteen months."
 }
};
const REL=[
 [
  "N",
  "R",
  -2,
  "Old enemies",
  "They have fought over the same forty miles for nine hundred years, most bitterly in the seventeen-year Mirror War. The Court thinks that the Choir worships the dark. The Choir thinks that the Court is a kind of weather. Since Zenith sat by Holm’s bedside, letters have been going back and forth."
 ],
 [
  "N",
  "T",
  1,
  "Partners by need",
  "The Court has all the light in the world and nothing to drink. It has paid its water bill on time ever since one very bad week in 312. The itemized invoice for that week still hangs in the Marshal’s office."
 ],
 [
  "N",
  "O",
  -1,
  "Unfinished business",
  "Nine thousand of the Orchard’s dead marched under the Court’s flag. The Court calls them stolen heroes and has asked for them back eleven times. The Orchard replies each time with an invitation to visit. Zenith is the first Marshal to accept."
 ],
 [
  "N",
  "K",
  -1,
  "Rivals who show off",
  "The Kiteborn are banned from Aurelie, and every child in Aurelie can name nine of their ships. The Court shoots at them, hires them and copies their coats. Balloons over the city are illegal, and extremely popular."
 ],
 [
  "N",
  "B",
  -1,
  "Debtor and lender",
  "The Court owes more than it could repay in two hundred years. The Bank has never pressed the matter, and the Court has begun to wonder why. The answer was in the Compact: the city itself was the security."
 ],
 [
  "R",
  "T",
  1,
  "Two halves of one job",
  "They spent a century blaming each other for the ice in the canals, until somebody called it a plan. Neither knew that the pumps and the chord kept the same beat. They now have a shared timetable and are both very happy about it."
 ],
 [
  "R",
  "O",
  2,
  "Quiet friends",
  "Singers and keepers hold the longest night together every year. It is the only holiday that they share, so they do it properly. The Choir sings the names. The Orchard supplies the names, and the cake."
 ],
 [
  "R",
  "K",
  1,
  "Fond of each other, at a distance",
  "The Kiteborn flew lemons through a blizzard in 377 and have never been allowed to pay for soup since. The Choir finds them alarming. Lisbet and Sable Wren have done more for relations than any treaty."
 ],
 [
  "R",
  "B",
  -1,
  "Polite and wary",
  "They keep meeting at the same graves. The Choir has been performing the Bank’s contract for nine hundred years without wages, and has now read it. Thessaly has sent a bill. The Bank agrees that it is owed."
 ],
 [
  "T",
  "O",
  1,
  "Good neighbors with a hedge problem",
  "Orchard roots get into the locks, and Tidewright salt once got into the Orchard. Both have said sorry. There is a joint committee, made up of three engineers and a tree, and it is the most productive committee on Halde."
 ],
 [
  "T",
  "K",
  1,
  "Always arguing, always building",
  "The Tidewrights build it heavy and the Kiteborn insist that it fly. Airships, soup crates and storm anchors have all come out of these arguments. The harpoon towers were a low point."
 ],
 [
  "T",
  "B",
  -1,
  "Tenant and landlord",
  "The Bank holds the mortgage on most of the docks and admires how promptly it is paid. The Tidewrights dislike owing anything to anyone. Each privately thinks that the other is the only sensible nation on Halde."
 ],
 [
  "O",
  "K",
  -1,
  "A wound that is healing",
  "The Kiteborn carried away the raiders’ timber in 884, and forty people died. The Orchard buried the raiders with everyone else. For sixteen years no kite would fly over it. Ysolde Crane was the first to land."
 ],
 [
  "O",
  "B",
  -1,
  "A difference of principle",
  "The Bank says that the dead owe. The Orchard says that they are owed. Trade between them is calm and even warm, but every few years someone arrives with a list and a shovel, and the hounds stand up."
 ],
 [
  "K",
  "B",
  -2,
  "Sworn nuisance",
  "Goods that go by road pay the Bank a toll. Goods that go over the road at night pay Sallow Wick. The Bank calls it an unregistered transfer. The discovery that it had been quietly putting the storm away in drawers did not help."
 ],
 [
  "X",
  "N",
  -1,
  "Nineteen conquests, eleven of them theirs",
  "The Court buys more barley than anyone and is rude about the bread. The Linefolk have its flag in the cupboard, slightly more faded than the rest."
 ],
 [
  "X",
  "R",
  1,
  "Barley for lullabies",
  "The Linefolk think that the Choir is a bit much and would not hear a word against it. Half the babies in Low Dusk are sung to sleep in Murrin."
 ],
 [
  "X",
  "T",
  2,
  "The oldest friendship on Halde",
  "Farmers need water and engineers need lunch. They have never signed a treaty, because it has never occurred to either of them."
 ],
 [
  "X",
  "O",
  2,
  "Family",
  "The Linefolk dug the graves and the Linefolk became the keepers. Most families in Low Dusk have somebody in the third row."
 ],
 [
  "X",
  "K",
  2,
  "Everyone’s favorite trouble",
  "Kiteborn visits mean oranges, news and a broken fence. In the Linefolk’s opinion they need feeding."
 ],
 [
  "X",
  "B",
  -1,
  "Respect, from across the counter",
  "The Linefolk borrow as little as they can and read everything twice. The Bank considers them its best customers and wishes that there were more of them."
 ]
];
const HIST=[
 [
  "The Stillness",
  "Years 0 to 40",
  "NRTOKBX",
  [
   [
    "0",
    "The world stops",
    "Six strangers sign the Stillness Compact in the Old Light on Lampwick Shore. In a single day the First Engineer brings the world to a halt. The oceans leave their beds. Of every ten people alive that morning, one is alive a year later. They are all standing in the same strip of dusk."
   ],
   [
    "3",
    "Six flags",
    "Survivors gather around whoever seems to know what to do. The leaders are oddly well prepared. A glassmaker has tinted panes, an engineer has pumps, a banker has a printed form."
   ],
   [
    "31",
    "Born aloft",
    "The first Kiteborn child is born in the storm. Around the same time, the first children who have never seen a sunrise start asking what the word means."
   ]
  ]
 ],
 [
  "The Long Dusk",
  "Years 40 to 511",
  "NRTOKBX",
  [
   [
    "40",
    "The War of the Wells",
    "The first of fifty-two wars. The Court and two leagues of Line towns fight over nine wells, and poison six of them."
   ],
   [
    "206",
    "The Battle of Low Hallow",
    "The Court, the Kiteborn, the bailiffs of Ossel and a league of Line towns meet over a bridge. Eleven thousand die, and nobody gets to cross. The Linefolk bury them all under apple trees."
   ],
   [
    "214",
    "The Escrow Dispute",
    "Two dukes claim one small country and leave it with the Bank until they can agree. Both have been dead for over six hundred years. Neither has withdrawn his claim."
   ],
   [
    "306",
    "The Orchard speaks",
    "The dead of Low Hallow say a name. The news stops a war for eleven days."
   ],
   [
    "312",
    "The Dry Week",
    "The Court seizes three pumps and breaks them. The Water Terms follow: the Tidewrights will never cut anyone off, and nobody will ever touch a valve."
   ],
   [
    "377",
    "The Cough",
    "Fever takes half of the Choir. Enemies send lemons, blankets and coal. It is the first time that all six peoples have done anything together, and they are embarrassed by it afterward."
   ],
   [
    "455",
    "The Quiet Hour",
    "The great storm drops for a single bell and a hundred ships fall. The Choir’s record for that bell shows one wavering note. No one put the two together until this year."
   ],
   [
    "511",
    "The Bread Peace",
    "The mills close. In nine days, six peoples sign the first treaty to bind them all. It says that farms, wells and midwives are not to be attacked."
   ]
  ]
 ],
 [
  "The Uneasy Peace",
  "Years 511 to 890",
  "NRTOKBX",
  [
   [
    "588",
    "Gantry goes to sea",
    "The Tidewright capital is unbolted from the shore and becomes neutral ground, afloat."
   ],
   [
    "640",
    "The Shade Riots",
    "The servants of Aurelie down tools for a week. The richest city in the world finds that it does not know where the plates are kept."
   ],
   [
    "702",
    "The Mirror War",
    "Seventeen years, and the longest war of all. The Court tries to burn a road to Undersong. It ends when the Choir carries the last snow-blind regiment home."
   ],
   [
    "790",
    "The War of the Nineteen Balloons",
    "The Court against the Kiteborn, over who owns the air above Aurelie. Nobody won. The balloons were very pretty."
   ],
   [
    "884",
    "The Timber Raid",
    "Kiteborn raiders cut trees at Low Hallow to sell for siege engines. The Orchard stands up for the first time."
   ],
   [
    "890",
    "The Peace of Halfday Market",
    "The last war ends in a tent, over soup. It is the fifty-third treaty to follow fifty-two wars. The extra one was signed by the Choir and the Linefolk, who had never fought, and wanted to join in."
   ]
  ]
 ],
 [
  "The Turning",
  "Years 899 and 900",
  "NRTOKBX",
  [
   [
    "899",
    "A finger of shadow",
    "Issa Tarn measures her shadow for a month and writes to all six peoples."
   ],
   [
    "900, spring",
    "The term ends",
    "The Compact expires. The First Engineer throws the pumps into reverse. The wind fails, the mirrors slip, the chord speeds up, and six armies march."
   ],
   [
    "900, summer",
    "Six discoveries",
    "Zenith finds the contract. Vesper finds the voice. Ondine finds the pump. The King finds a name. Sable finds the first captain. Reliquary finds the mistake. None of them could have done it alone, and most of them do not know that yet."
   ],
   [
    "900, autumn",
    "The first morning",
    "The sun moves. The choir lets the world out slowly, the governor keeps it steady, and people come out of their houses to look at the sky."
   ]
  ]
 ]
];
const DIP={
 "how": [
  [
   "The Halfday Table",
   "Ambassadors of all seven peoples meet at Halfday Market every fortieth day to settle disputes. No weapons are allowed. The table is round, so that nobody sits at its head."
  ],
  [
   "The Water Terms",
   "Signed in 312. Pumps, locks and canals may never be attacked, and water may never be withheld. Nobody had ever broken it until this spring, when a Kiteborn captain jammed Pump Nine with a flagpole."
  ],
  [
   "The Bread Peace",
   "Signed in 511. Farms, wells and midwives are protected in war. It has been broken twice, and both times the mills shut within the day."
  ],
  [
   "The Open Grave",
   "A custom rather than a treaty. Any two nations may bury their dead together at Low Hallow, and no one may be arrested on the way to a funeral."
  ]
 ],
 "want": [
  [
   "N",
   "To stop the turning, or at least to be the ones who decide how it goes. Night is coming to a city that owns no lamps."
  ],
  [
   "R",
   "To let the world go slowly. If the chord breaks, everything moves at once."
  ],
  [
   "T",
   "To keep the pumps running safely, and to prove that they never knew what the pumps were really for."
  ],
  [
   "O",
   "To prevent another war. They have buried enough people."
  ],
  [
   "K",
   "To find out whether they are still a people if the storm ends."
  ],
  [
   "B",
   "To close the oldest account honestly, and to find out what a bank is for in a world that changes."
  ],
  [
   "X",
   "To bring in the harvest before six armies trample it. If they fail, everyone goes hungry."
  ]
 ],
 "hot": [
  [
   "Lock Six",
   "An Orchard hedge, a Tidewright gate and a Court garrison, all within shouting distance. One thrown torch started a battle here in the spring."
  ],
  [
   "The Barley Miles",
   "Whoever holds these fields controls the world’s bread. All six armies have plans to seize them."
  ],
  [
   "The Heliostat",
   "If the mirrors fail before the Court is told the truth, two million frightened people will want someone to blame."
  ],
  [
   "Escrow",
   "The Bank has kept this country at peace by never settling who owns it. With the Bank in turmoil, both sides may try to take it by force."
  ]
 ]
};
const MORE={
 "N": [
  [
   "Duchess Ombra Vael",
   "Ruler of Vitrine",
   "She owns the best sand in the world and has never set foot on it. She is buying lamps, quietly, by the shipload."
  ],
  [
   "Captain Isaura Penn",
   "Sunstruck duelist",
   "Ninety duels, ninety wins. Nobody at Court has ever asked how she is. Corvane did once, and she has been following him around ever since."
  ],
  [
   "Lens Aurifex",
   "High priest",
   "He has preached for forty years that the sun does not move. He has seen Issa Tarn’s notebook. He is writing the hardest sermon of his life."
  ],
  [
   "Bettany Coal",
   "Leader in the shaded quarter",
   "A laundress, and great-great-granddaughter of a Shade Rioter. When the lights go out she will be the only person in Aurelie who knows her way around in the dark."
  ],
  [
   "Marshal-Emeritus Dorn",
   "Lady Zenith’s old teacher",
   "He lost an eye in the snow and has never said where. He knows which frames in the Hall of Panes are empty, and why."
  ],
  [
   "Pip",
   "Mirror page",
   "Eleven years old. He carries a mirror taller than he is and sees everything that happens behind the people who are talking."
  ]
 ],
 "R": [
  [
   "Thessaly",
   "Advocate of the Choir",
   "She knows all nine hundred years of verses and has read the contract hidden inside them. She has never lost an argument, and she would like to, just once, to see what it is like."
  ],
  [
   "Old Brannoch",
   "Head of the largest Lamp House",
   "He has cooked for the singers for fifty years. He believes that the world is held up by soup, and nobody has been able to prove otherwise."
  ],
  [
   "Iselin Frey",
   "Listener at the Post",
   "Eleven years alone in a hut with three horns. She was the first to hear the Glacier laugh."
  ],
  [
   "The Lantern Keeper",
   "Somebody under Stillmere",
   "The lamps in the drowned city are trimmed and refilled. In nine centuries nobody has seen who does it. This summer they waved."
  ],
  [
   "Ruan Ashby",
   "Convert",
   "A Court soldier’s descendant, raised in Hushgate. His family stayed after the Mirror War. He has two languages and is trusted by neither border."
  ],
  [
   "Mossa",
   "Snow bear",
   "Lead bear of the Hushwalk herd. She votes in the Rest Hall. Her note is very low, and it is always worth listening to."
  ]
 ],
 "T": [
  [
   "Duty Chief Harrow Lint",
   "Thirty-one days into the Chair",
   "A quiet pump inspector who drew the shortest straw in the worst year in history. He is doing astonishingly well and counting the days."
  ],
  [
   "Runa Vek",
   "Diver",
   "She has walked farther along the sea floor than anyone living, and rings a sunken bell twice a day to bring the boats home. She will not say what she saw at the bottom of the third trench."
  ],
  [
   "Clerk Osric Damm",
   "Head of the Water Clerks",
   "The world’s most patient diplomat. He once sat in a general’s tent for nine days, politely, until the general paid."
  ],
  [
   "Bosun Ada Quell",
   "Leader of the Breakers",
   "She wants every pump taken apart, by hand, with care. Her brother runs the other side of the argument. They still share a bunk room."
  ],
  [
   "Tam Oakum",
   "Rivet apprentice",
   "Fifteen, and the first person to draw sixty-two pumps in the examination. He was failed, then passed, and then asked to explain."
  ],
  [
   "Living Dam",
   "A very large machine",
   "It was built to hold back one flood and has been kneeling in the same river for two hundred years. Children bring it hats."
  ]
 ],
 "O": [
  [
   "Moot-speaker Hestia Rowe",
   "Elder of Keepersholt",
   "She has overruled the dead nine times, always about drains. They respect her enormously."
  ],
  [
   "Fourth Row",
   "Forty men who will not let it go",
   "They lost at Hallow by one bridge and nine minutes. They vote together and rustle during other people’s turns."
  ],
  [
   "The Hive Mother",
   "Queen of the oldest hive",
   "The bees remember everything that the trees say. She has an understanding with the keepers, and its terms are reviewed each spring."
  ],
  [
   "Linnet Shaw",
   "Rememberer, aged twenty",
   "She holds forty-one lives by heart and has begun to dream other people’s dreams. She would like, for one day, to be only herself."
  ],
  [
   "The Deserter",
   "Fourth row, an apricot",
   "Nobody knows his name. He has been asked and he rustles politely. It is the only name in the Orchard still missing, and he seems to want it that way."
  ],
  [
   "Oren Tull",
   "Cider master of the Windfall",
   "He makes a cider for each of the great battles. The Low Hallow is served in silence. The War of the Nineteen Balloons is mostly bubbles."
  ]
 ],
 "K": [
  [
   "Captain Bright Agnes",
   "Leader of the Aloft",
   "Eighty-one, and has never touched the ground. She says that Old Contrary was a coward and that the sky was real anyway. She is not wrong about either."
  ],
  [
   "Milo Threadgold",
   "Leader of the Downers",
   "A shipwright with a drawing of a house in his pocket. It has a porch. He has been carrying it for thirty years."
  ],
  [
   "Ropekeeper Yun",
   "Keeper of the four-mile rope",
   "She can find any promise ever made at the Gather, by touch, in the dark. She has found one that nobody admits to tying."
  ],
  [
   "The Twins Vee and Dart",
   "Ribbon dancers",
   "They fight back to back on a single line, and are not speaking to each other. No one can tell from below."
  ],
  [
   "Grandmother",
   "A very old storm giant",
   "A village lives on her back. They vote on which way to ask her to go. She does whatever she likes and is usually right."
  ],
  [
   "Doctor Pascoe Reed",
   "Ship’s surgeon",
   "He served six years as a Court prisoner and came home with their medicine and their manners. He sets broken bones for both sides."
  ]
 ],
 "B": [
  [
   "The Silent Partner",
   "Holder of half the Bank",
   "She was at the first meeting and has said nothing since. When Madam Reliquary beat the Founder, the minutes for that evening read, for the first time, “smiled.”"
  ],
  [
   "Ambrose Tull",
   "First of the working dead",
   "He finished his column in Year 41 and has been at the same desk ever since. He has been offered retirement eleven times, and keeps finding one more thing to check."
  ],
  [
   "Advocate Lucasta Mourne",
   "The widows’ advocate",
   "She has never lost a case for a customer against her own employer. The Bank is extremely proud of her and dreads her footsteps."
  ],
  [
   "Collector Brandt",
   "Debt collector, living",
   "He met the First Engineer and has not been able to frighten anyone since. He is thinking of becoming a gardener."
  ],
  [
   "The Duke of Escrow",
   "Claimant, deceased",
   "He still attends each hearing of the dispute. So does the other duke. They have become close friends and have no intention of settling."
  ],
  [
   "Candle Moll",
   "Head lamplighter",
   "She was hired four hundred years ago to light the stairs, and nobody has told her that she can stop. She knows every door in Head Office, including the one that is not on the plans."
  ]
 ],
 "X": [
  [
   "Reeve Calla Marsh",
   "Mayor of Low Dusk, more or less",
   "She has surrendered the town six times and never lost a thing. She keeps the keys in a cake tin."
  ],
  [
   "Mother Tansy Holt",
   "Midwife",
   "She has delivered children of all seven peoples, and once a calf during an armistice. Every army on the Line has orders not to be in her way."
  ],
  [
   "Joss Farrow",
   "Leader of the Fence League",
   "Young, eloquent and tired of being conquered. He wants a Linefolk nation, with a flag of its own. The meetings are getting longer."
  ],
  [
   "The Peddler",
   "Nobody has asked his name",
   "He sells salt, rope and letters along the entire Line. He appears in records from 340, 588 and last Tuesday. People assume it is a family business."
  ],
  [
   "Bruise",
   "Border mastiff",
   "He guards the weapons at Halfday Market. He has bitten one Kiteborn, one auditor and one tree, all on the same day, and holds no grudges."
  ],
  [
   "Wilhelmina Tarn",
   "Issa’s niece",
   "Ten. She was sent to help with the lighthouse and has started a notebook of her own. Hers is about what comes after."
  ]
 ]
};

const root=document.createElement('div');root.className='atlas';root.innerHTML=`<nav id="anav" aria-label="Chapters"></nav>
<div>
<section class="view" id="v-world">
<div id="atop" class="band"><div><h1>The Atlas of Halde</h1><p class="lead">A world that stopped turning nine hundred years ago. One face burns, one face is frozen, and seven peoples live in and around the strip of dusk between them.</p>
<div class="seg" id="lay" role="group" aria-label="Globe view"><button data-m="now" aria-pressed="true">Now</button><button data-m="pol">Countries</button><button data-m="before">Before it stopped</button></div><div id="ainfo" aria-live="polite"></div></div>
<div><div id="globe" role="img" aria-label="A globe of Halde. Drag to turn it."><canvas></canvas></div><p class="tip">Drag to turn the world. Tap a name to go there.</p></div></div>
<div class="band" style="background:#2b1a33"><h2>The world, unrolled along the dusk</h2><p class="lead">On Halde there is no east or west, so mapmakers cut the globe along the Line and lay it flat. Noon is at the top and night is at the bottom. Follow the middle to the right and you will walk around the world.</p>
<div class="scroll wide" tabindex="0" role="region" aria-label="World map, scrolls sideways"><figure class="map"><div class="mp" id="strip"></div></figure></div><p class="cap">The Line and the Ribbon are drawn far wider than life, as they are on every map here. At true size the Line, only forty miles across, would be almost too thin to see. The hottest and coldest parts of the world are off the top and bottom edges: turn the globe to see them.</p></div>
<div class="band" style="background:#7a3420;--ac:#ffd88a"><h2>Eight lands</h2><div class="cols" id="lands"></div></div>
<div class="band" style="background:#17233f;--ac:#a9dcff"><h2>How the world works</h2><div class="dirs">
<div><h3>Directions</h3><p>Noonward is toward the sun and nightward is away from it. North and south run along the Line. The two halves of the ring are called the Forelight and the Afterlight. They are the old words for dawn and dusk, though nobody remembers that now.</p></div>
<div><h3>Telling time</h3><p>A day is a count of twenty-four bells, kept by the Choir’s shifts and passed on by everybody else. Seven days make a week. The sun leans a little north and then a little south, and that makes a year.</p></div>
<div><h3>The seas that left</h3><p>When the world stopped, its oceans slid away. On the bright side they boiled down to the Old Floor, a plain of salt and stranded ships. On the dark side they froze into the White Deep.</p></div>
<div><h3>What everyone trades</h3><p>Glass from the Court, ice from the Choir, water and salt from the Tidewrights, fruit from the Orchard, speed from the Kiteborn, and credit from the Bank. The Linefolk supply the bread, and so they feed everyone else on this list.</p></div></div></div>
</section>
<div id="peoples"></div>
<section class="view" id="v-history" hidden><div class="band" style="background:linear-gradient(100deg,#8c2f22,#4c1f3e 42%,#1a1a4c)"><h1>Nine hundred years</h1><p class="lead">Every people on Halde tells this story differently, and most of them leave out the parts where they behaved badly. This is the version that all seven have agreed not to argue about.</p></div><div id="hist"></div><div id="ahist"></div></section>
<section class="view" id="v-relations" hidden><div class="band" style="background:#1d1530"><h1>Between nations</h1><p class="lead">Seven peoples share one strip of land. Choose one to see whom it trusts, whom it trades with and whom it cannot forgive.</p><div class="seg" id="rb" role="group" aria-label="Choose a people"></div><div class="rg"><div><svg id="ring" viewBox="0 0 600 550" role="img" aria-label="Seven peoples in a ring, joined by lines that show how each pair gets along"></svg><div id="akey"></div></div><div id="rl" aria-live="polite"></div></div></div>
<div class="band" style="background:#0f3a44;--ac:#f0ac62"><h2>How they talk to each other</h2><div class="cols" id="dip"></div></div>
<div class="band" style="background:#163c28;--ac:#f9a9c1"><h2>What each of them wants in Year 900</h2><div class="cols" id="want"></div></div>
<div class="band" style="background:#5a1c20;--ac:#ffc766"><h2>Where the next war could start</h2><div class="cols" id="hot"></div></div></section>
<section class="view" id="v-alliances" hidden></section>
<section class="view" id="v-languages" hidden>
<div class="band" style="background:#3a2230;--ac:#eed3a1"><h1>Seven tongues</h1><p class="lead">Before the Stillness there was probably one language. Nobody can prove it, but “light” is <i>luum</i> in Murrin, <i>lumt</i> in Gantish and <i>lewyn</i> in Hollish, and scholars from three nations have stopped speaking to each other about it.</p>
<h3 style="margin-top:28px"><label for="nm">Write a name in every script</label></h3><input id="nm" maxlength="14" value="Tomorrow" autocomplete="off" spellcheck="false" style="width:min(100%,360px);min-height:50px;font-size:20px;padding:6px 14px;margin-top:10px;background:#0f0a14;border:2px solid #eed3a1"><div id="scr"></div></div>
<div class="band" style="background:#101f56;--ac:#a9dcff"><h2>The same words, seven ways</h2><div class="cmp" id="cmp"></div></div>
<div class="band" style="background:#0f3a44;--ac:#f0ac62"><h2>How long news takes to go a thousand miles</h2><div class="bars" id="bars"></div><p class="cap">Bar lengths are stepped, not to scale: at true scale the Orchard’s bar would be some 1,850 times as long as the Choir’s.</p></div>
</section>
</div>

`;

const $=(s,e=root)=>e.querySelector(s),$$=(s,e=root)=>[...e.querySelectorAll(s)],R=Math.PI/180,K=Object.keys(P);
const vec=(l,b)=>[Math.cos(b*R)*Math.cos(l*R),Math.cos(b*R)*Math.sin(l*R),Math.sin(b*R)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// ---- scripts: every letter is drawn from its number
let uid=0;const G={
N:i=>{let s='';for(let k=0;k<6;k++){const on=(i+1)>>k&1||(k==5&&i%3==0);s+=`<rect x="${2+k%2*11}" y="${2+(k>>1)*11}" width="10" height="10" fill="${on?['#ffc04a','#ff6a4a','#7fd6e0','#fff0c4'][(i+k)%4]:'none'}" stroke="currentColor" stroke-width="1.4"/>`}return[24,s]},
R:i=>{const a=4+i%5*2.6,b=(i%3-1)*5,c=i%2?-1:1;return[24,`<path d="M0 18C4 18 5 ${18-a*c} 9 ${18-a*c}S13 ${18+b+a*c} 17 ${18+b*.4+a*c*.6}S21 18 24 18" fill="none" stroke="currentColor" stroke-width="2.6"/>${i%4==3?'<circle cx="12" cy="4" r="2" fill="currentColor"/>':''}`]},
T:i=>{let s='<path d="M4 2V34" stroke="currentColor" stroke-width="2.4"/>';for(let k=0;k<4;k++)if((i+1)>>k&1)s+=`<path d="M4 ${5+k*8}H${k%2?20:14}" stroke="currentColor" stroke-width="2.4"/>`;if(i>=15)s+=`<circle cx="15" cy="${i%2?26:12}" r="4.6" fill="none" stroke="currentColor" stroke-width="2.4"/>`;return[23,s]},
O:i=>{let s='<path d="M12 35C10 24 14 14 12 2" fill="none" stroke="#c99a6a" stroke-width="2.4"/>';for(let k=0;k<5;k++)if((i+1)>>k&1){const y=30-k*6.4,d=k%2?1:-1;s+=`<ellipse cx="${12+d*5.5}" cy="${y-2}" rx="5.6" ry="2.7" transform="rotate(${-d*32} ${12+d*5.5} ${y-2})" fill="${k==4?'#f9a9c1':'#8fd06a'}"/>`}return[24,s]},
K:i=>{const id='k'+uid++,c=['#ff6a55','#ffd36a','#f7edda','#6fb4ee'],a=c[i%4],b=c[(i+1+(i>>2)%3)%4],m=i%5,sh=['M2 5H24V27H2Z','M2 5H24L16 16L24 27H2Z','M2 5L25 16L2 27Z'][i%3];return[27,`<clipPath id="${id}"><path d="${sh}"/></clipPath><path d="M2 0V35" stroke="#caa77a" stroke-width="2.4"/><g clip-path="url(#${id})"><path d="M0 0H27V36H0Z" fill="${a}"/><path fill="${b}" d="${['M0 16H27V36H0Z','M9 0H15V36H9Z','M0 12H27V20H0Z','M0 0L27 36H0Z','M6 11H14V21H6Z'][m]}"/></g>`]},
B:i=>{const n=i%5,r=i/5|0;let s='';for(let k=0;k<Math.max(n,1);k++)s+=`<path d="M${4+k*5.5} 7V${n?29:18}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;const w=Math.max(n,2)*5.5+3;for(let k=0;k<r;k++)s+=k<2?`<path d="M1 ${13+k*9}H${w}" stroke="currentColor" stroke-width="2"/>`:`<circle cx="${4+(k-2)*7}" cy="2" r="2" fill="currentColor"/>`;return[w+3,s]},
X:i=>{const q=['M4 2V34','M4 2L14 34','M14 2L4 34','M4 34V10L15 2'][i%4],r=['M4 8L16 14','M4 20H16','M4 26L16 18','M16 6V24','M4 14L16 28','','M3 31H17'][i%7];return[19,`<path d="${q}${r}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`]}};
const write=(k,t)=>`<div class="gly${k=='R'?' wv':''}" aria-hidden="true">${[...t.normalize('NFD').toLowerCase()].map(c=>c==' '?'<span style="width:16px"></span>':c>='a'&&c<='z'?(([w,s])=>`<svg viewBox="0 0 ${w} 36" style="aspect-ratio:${w}/36">${s}</svg>`)(G[k](c.charCodeAt(0)-97)):'').join('')}</div>`;
// ---- maps
const COL={N:'#ffb52e',R:'#8fd0ff',T:'#3fc4b4',O:'#8fdc62',K:'#ff5e50',B:'#b48cff',X:'#f3dfae'};
const az=(c,hw)=>{const o=vec(c[0],c[1]),E=[-Math.sin(c[0]*R),Math.cos(c[0]*R),0],N=[o[1]*E[2]-o[2]*E[1],o[2]*E[0]-o[0]*E[2],o[0]*E[1]-o[1]*E[0]];return(l,b)=>{const v=vec(l,b),r=Math.acos(Math.min(1,dot(v,o)))/R,t=Math.atan2(dot(v,E),dot(v,N));return[50+r*Math.sin(t)/hw*50,50-r*Math.cos(t)/hw*75]}};
const strip=(l,b)=>{const v=vec(l,b),u=(Math.atan2(v[2],v[1])/R+90+360)%360;return[u/3.6,(62-Math.asin(v[0])/R)/1.24]};
const at=([x,y])=>`left:${x.toFixed(2)}%;top:${y.toFixed(2)}%`,inn=([x,y],m=4)=>x>m&&x<100-m&&y>m&&y<100-m;
const seaL={N:[['The Old Floor',85,33],['The Ribbon',90,18]],R:[['The White Deep',95.5,25]],T:[['The Old Floor',87.3,8.5],['The White Deep',98.5,-3.5],['The Ribbon',90,5.6]],O:[['The Old Floor',74,-31],['The White Deep',111,-38]],K:[['The Old Floor',52,71],['The White Deep',125,69]],B:[['The Old Floor',-76,-11],['The White Deep',-117,2]],X:[['The Old Floor',87,-13.5],['The White Deep',97.5,-12.8]]};
const shift={crown:[78,8],high:[60,17],lock:[84.4,3.4],see:[106,8],hushwalk:[108,36],longrest:[132,24],stillmere:[122,18],hallow:[90,-27],windfall:[103,-33],keeping:[83,-36],roost:[60,81.5],head:[-85,-8],escrow:[-96,14],securities:[-104,-10],dusk:[95,-20.6],lampwick:[97,68],candle:[66,31]};
const regmap=k=>{const m=GEO.maps[k],f=az(m,m[2]);return `<div class="scroll reg" tabindex="0" role="region" aria-label="Map, scrolls sideways on small screens"><figure class="map"><div class="mp"><img src="img/m_${k}.jpg" width="1500" height="1000" alt="Painted map of the lands of ${P[k].name}" loading="lazy">${GEO.countries.map(c=>{const s=k!='X'&&shift[c[0]]||(k=='X'&&c[0]=='dusk'?[95,-20.6]:[c[3],c[4]]),p=f(...s);return inn(p,9)&&!(k=='N'&&c[0]=='lock')?`<b class="ct" style="${at(p)}">${c[1]}</b>`:''}).join('')}${(seaL[k]||[]).map(s=>`<b class="sea${s[0]=='The Ribbon'?' wt':''}" style="${at(f(s[1],s[2]))}">${s[0]}</b>`).join('')}${K.flatMap(j=>P[j].cities.map(c=>({c,j}))).map(({c,j})=>{const p=f(c[1],c[2]);return inn(p,2)&&(j==k||['Aurelie','Undersong','Gantry','Low Dusk','Lock Six','The First Row'].includes(c[0])&&inn(p,6))?`<b class="cy ${c[4]}" style="${at(p)}">${c[0]}</b>`:''}).join('')}</div></figure></div>`};
$('#strip').innerHTML=`<img src="img/strip.jpg" width="2400" height="827" alt="World map of Halde, centred on the Line">`+GEO.countries.map(c=>`<a class="ct" href="#${P[c[2]].id}" style="${at(strip(...({lock:[86,-3],sluices:[-87,27],saltern:[85,-57],keeping:[78,-42],windfall:[105,-26],hallow:[90,-33],dusk:[94,-14],high:[52,20],crown:[77,8],candle:[72,33],vitrine:[68,-7],lampwick:[104,64],roost:[0,79],downing:[-65,-74],escrow:[-101,9],head:[-79,-3],barley:[-83,-29],see:[102,10],hushwalk:[108,36]}[c[0]]||[c[3],c[4]])))}">${c[1]}</a>`).join('')+[['Kessary',-45,-20,1],['The Unlit',-150,31,1],['The Anvil',38,26,1]].map(s=>`<b class="${s[3]?'ct':'sea'}" style="${at(strip(s[1],s[2]))}">${s[0]}</b>`).join('')+`<b class="sea" style="left:52%;top:9%">The Old Floor</b><b class="sea" style="left:10%;top:88%">The White Deep</b>`;
$('#lands').innerHTML=LANDS.map(l=>`<div><h3>${l[0]}</h3><p>${l[2]}</p></div>`).join('');
// ---- chapters
$('#peoples').innerHTML=K.map((k,n)=>{const p=P[k],d=D[k],q=P[K[(n+1)%K.length]],r=P[K[(n+K.length-1)%K.length]],kv=a=>a.map(x=>`<p><b>${x[0]}.</b> ${x[1]}</p>`).join('');
const art=k=='X'?'x31':k.toLowerCase()+'6',pl=k=='X'?null:k.toLowerCase()+'37';
return `<section class="view" id="v-${p.id}" hidden style="--bg:${p.bg};--ac:${p.ac};--fr:url(img/${k.toLowerCase()}16.jpg);background:var(--bg)">
<div class="ph"><div class="a" style="background-image:url(img/${art}.jpg)"></div><div><h1>${p.name}</h1><p style="font-size:21px;line-height:1.35">${p.line}</p><div class="fx">${p.facts.map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div></div></div>
<div class="jump scroll" role="navigation" aria-label="In this chapter">${['Places','Story','Government','History','Values','People','Language','Daily life'].map(j=>`<button data-j="${p.id}-${j[0]+j.slice(-1)}">${j}</button>`).join('')}</div>
<div class="band dk" id="${p.id}-Ps"><h2>Countries and places</h2>${k=='K'?'<p class="lead">This map shows High Roost and the northern cap. The storm itself will not hold still to be drawn, and the Downing Fields are at the other end of the world.</p>':''}${regmap(k)}<div class="cols">${p.lands.map(l=>`<div><h3>${l[0]}</h3><p>${l[1]}</p></div>`).join('')}</div><div class="gz">${p.cities.map(c=>`<p><b>${c[0]}.</b> ${c[3]}</p>`).join('')}</div></div>
<div class="band st" id="${p.id}-Sy"><div><h2 style="margin-bottom:16px">Their story</h2>${p.story.map(s=>`<p>${s}</p>`).join('')}</div><div><h2>Key years</h2><ol class="tl">${p.time.map(t=>`<li><b>${t[0]}</b><span>${t[1]}</span></li>`).join('')}</ol></div></div>
<div class="band dk" id="${p.id}-Gt"><h2>How they are governed</h2><div class="st" style="margin-top:18px"><div><h3>${d.gov[0]}</h3><p style="margin-top:10px">${d.gov[1]}</p><h3 style="margin-top:28px">What divides them</h3><p style="margin-top:10px">${d.split}</p></div><div><ul class="of">${d.off.map(o=>`<li><b>${o[0]}</b><span>${o[1]}</span></li>`).join('')}</ul><h3 style="margin-top:26px">First laws</h3><ol class="lw">${d.law.map(l=>`<li>${l}</li>`).join('')}</ol></div></div></div>
<div class="band lt" id="${p.id}-Hy"><h2>Five ages</h2><div class="ages">${d.era.map(e=>`<div><b>${/^\d+$/.test(e[0])?'Year '+e[0]:'Years '+e[0]}</b><h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('')}</div></div>
<div class="band" id="${p.id}-Vs"><h2>What they value</h2><div class="fd">${d.val.map(f=>`<div><h3>${f[0]}</h3><p style="margin-top:5px">${f[1]}</p></div>`).join('')}</div><h2 style="margin-top:44px">Traditions</h2><div class="tr2">${d.trad.map(f=>`<div><h3>${f[0]}</h3><p style="margin-top:5px">${f[1]}</p></div>`).join('')}</div></div>
<div class="band dk" id="${p.id}-Pe"><h2>Key figures</h2><div class="who">${d.chr.map(c=>`<article>${c[0]?`<div class="pt" style="background-image:url(img/${c[0]}.jpg)"></div>`:`<div class="pt gl">${write(k,c[1].split(' ').pop())}</div>`}<h3>${c[1]}</h3><b>${c[2]}</b><p>${c[3]}</p></article>`).join('')}</div><h2 style="margin-top:46px">Others you may meet</h2><div class="gz ot">${MORE[k].map(m=>`<div><h3>${m[0]}</h3><b>${m[1]}</b><p>${m[2]}</p></div>`).join('')}</div></div>
<div class="band lt st" id="${p.id}-Le"><div><h2 style="margin-bottom:12px">${p.tongue.name}, their language</h2><p>${p.tongue.sound}</p><p>${p.tongue.how}</p><p>${p.tongue.script}</p><div style="margin-top:18px">${write(k,p.tongue.words[0][0].replace(/[^\p{L} ]/gu,''))}</div><p class="cap" style="margin-top:6px">“${p.tongue.words[0][0]},” written in ${p.tongue.name}.</p><p class="say">${p.tongue.saying[0]}</p><p style="margin-top:6px">${p.tongue.saying[1]}</p></div><ul class="wd" style="margin:0">${p.tongue.words.map(w=>`<li><div><strong>${w[0]}</strong><small>${w[1]}</small></div><span>${w[2]}</span></li>`).join('')}</ul></div>
<div class="band st"><div><h2 style="margin-bottom:12px">Money and trade</h2><p>${d.eco}</p></div><div><h2 style="margin-bottom:12px">Arms and defense</h2><p>${d.arm}</p></div></div>
<div class="band dk"><div class="st"><div><h2 style="margin-bottom:12px">Sending word: ${p.talk[0].toLowerCase()}</h2><p>${p.talk[1]}</p></div><div><h2 style="margin-bottom:12px">Getting on with others</h2><p>${p.others}</p><p><a href="#relations">See how every pair of peoples gets along</a></p></div></div></div>
<div class="band" id="${p.id}-De"><h2>At the table</h2><div class="fd">${p.food.map(f=>`<div><h4 style="color:var(--ac)">${f[0]}</h4><p>${f[1]}</p></div>`).join('')}</div><p style="margin-top:22px;max-width:66ch;font-size:18px">${p.table}</p></div>
<div class="band lt"><h2>How they live</h2><div class="gz">${kv(p.life)}</div></div>
<div class="band dk st"><div><h2>${p.tale[0]}</h2><p class="lead" style="margin:4px 0 14px">A story they tell</p><p>${p.tale[1]}</p></div>${pl?`<div class="tk" style="background-image:url(img/${pl}.jpg)"></div>`:'<div class="tk" style="background-image:url(img/x31.jpg)"></div>'}</div>
<div class="band nx" style="padding-block:18px"><a href="#${r.id}">Back: ${r.name}</a><a href="#${q.id}">Next: ${q.name}</a></div></section>`}).join('');
$('#peoples').onclick=e=>{const j=e.target.dataset.j;if(j)$('#'+j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
// ---- shared history
$('#hist').innerHTML=HIST.map((h,i)=>`<div class="band" style="background:${['#4a1f2a','#2b1a33','#17233f','#7a3420'][i]};--ac:${['#ffb58f','#ffc766','#a9dcff','#ffd88a'][i]}"><h2>${h[0]}</h2><p class="lead" style="margin-top:4px">${h[1]}</p><ol class="tl big">${h[3].map(e=>`<li><b>${/^\d+$/.test(e[0])?'Year '+e[0]:'Year '+e[0]}</b><div><h3>${e[1]}</h3><p style="margin-top:4px">${e[2]}</p></div></li>`).join('')}</ol></div>`).join('');
// ---- relations: seven peoples on a ring, a line for every pair
const ST={2:['Friends','#8fdc62'],1:['On good terms','#4fd0c4'],[-1]:['Uneasy','#ffc04a'],[-2]:['Hostile','#ff5e50']},pos=k=>{const a=(K.indexOf(k)/7*360-90)*R;return[300+205*Math.cos(a),262+205*Math.sin(a)]};let who='N';
const short=k=>P[k].name.replace('The ',''),rel=()=>{$('#ring').innerHTML=[0,1].map(f=>REL.filter(r=>(r[0]==who||r[1]==who)==!!f).map(r=>{const[a,b]=pos(r[0]),[c,d]=pos(r[1]);return`<path d="M${a} ${b}Q${(300+(a+c)/2)/2} ${(262+(b+d)/2)/2} ${c} ${d}" fill="none" stroke="${ST[r[2]][1]}" stroke-width="${f?7:2}" opacity="${f?1:.28}" ${r[2]<0?'stroke-dasharray="'+(f?'14 9':'6 6')+'"':''}/>`}).join('')).join('')+K.map(k=>{const[x,y]=pos(k),w=k==who;return`<g data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${w?37:30}" fill="${P[k].bg}" stroke="${w?'#fff':COL[k]}" stroke-width="5"/><image href="img/${k=='X'?'x28':k.toLowerCase()+'6'}.jpg" x="${x-46}" y="${y-38}" width="92" height="77" clip-path="circle(${w?33:26}px at 46px 38px)" preserveAspectRatio="xMidYMid slice"/><text x="${x}" y="${y+(w?58:51)}" text-anchor="middle" fill="#fff" font-size="18" font-weight="800" paint-order="stroke" stroke="#1d1530" stroke-width="5">${short(k)}</text></g>`}).join('');
$$('#rb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==who));
$('#rl').innerHTML=`<h2>${P[who].name}</h2>`+REL.filter(r=>r[0]==who||r[1]==who).sort((a,b)=>b[2]-a[2]).map(r=>{const o=r[0]==who?r[1]:r[0];return`<div class="rl" style="--c:${ST[r[2]][1]}"><h3 style="color:#fff">${short(o)}</h3><b>${ST[r[2]][0]}. ${r[3]}</b><p>${r[4]}</p></div>`}).join('')};
$('#rb').innerHTML=K.map(k=>`<button data-k="${k}">${short(k)}</button>`).join('');const pick=e=>{const b=e.target.closest('[data-k]');if(b){who=b.dataset.k;rel()}};$('#rb').onclick=pick;$('#ring').onclick=pick;rel();
$('#akey').innerHTML=[2,1,-1,-2].map(s=>`<span style="--c:${ST[s][1]}"><i class="${s<0?'ds':''}"></i>${ST[s][0]}</span>`).join('');
const cols=(id,a)=>$(id).innerHTML=a.map(x=>`<div><h3>${x[0]}</h3><p style="margin-top:4px">${x[1]}</p></div>`).join('');cols('#dip',DIP.how);cols('#want',DIP.want.map(w=>[P[w[0]].name,w[1]]));cols('#hot',DIP.hot);
// ---- languages view
const inp=$('#nm'),scr=()=>{$('#scr').innerHTML=K.map(k=>`<div style="--bg:${P[k].bg};--ac:${P[k].ac}"><b>${P[k].tongue.name}</b>${write(k,inp.value||'Halde')}</div>`).join('')};
try{inp.value=localStorage.getItem('ft-name')||inp.value}catch(e){}inp.oninput=()=>{scr();try{localStorage.setItem('ft-name',inp.value)}catch(e){}};scr();
$('#cmp').innerHTML=[['Hello',0],['Thank you',1],['The light is moving',3],['Come home',4]].map(([t,i])=>`<div><h3>${t}</h3><dl>${K.map(k=>`<div style="--c:${COL[k]}"><dt>${P[k].tongue.name}</dt><dd>${P[k].tongue.words[i][0]}</dd></div>`).join('')}</dl></div>`).join('');
$('#bars').innerHTML=[['R',4,'7 minutes, as sound through ice'],['T',12,'40 minutes, tapped along the pipes'],['N',18,'1 hour, by mirror signal'],['K',38,'14 hours, by messenger hawk'],['O',74,'9 days, through tree roots'],['X',84,'12 days, by word of mouth'],['B',100,'Always on the day it is due']].map(([k,w,t])=>`<div style="--c:${COL[k]}"><b>${P[k].name}</b><div><i style="width:${w}%"></i><span>${t}</span></div></div>`).join('');
// ---- routes
const V=[['world','World'],['history','History'],['relations','Relations'],...K.map(k=>[P[k].id,P[k].name.replace('The ',''),COL[k]]),['alliances','Alliances'],['languages','Languages']];
$('#anav').innerHTML=V.map(v=>`<a href="#${v[0]}" style="--c:${v[2]||'#ffc766'}">${v[1]}</a>`).join('');
let cur='world';const route=(to,quiet)=>{const id=cur=V.some(v=>v[0]==to)?to:'world';$$('.view').forEach(s=>s.hidden=s.id!='v-'+id);$$('#anav a').forEach(a=>{const on=a.hash=='#'+id;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on)$('#anav').scrollLeft=a.offsetLeft-60});if(!quiet)scrollTo(0,0);if(id=='world')size()};
// ---- globe
const box=$('#globe'),cv=$('canvas',box),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:false}),flat=gl?null:cv.getContext('2d');let lon=88,lat=6,goal=null,spin=!matchMedia('(prefers-reduced-motion:reduce)').matches,mode='now',tex={},sel=null,dirty=true,prog;
const PINS=[...K.map(k=>{const c=P[k].cities[k=='K'?0:0];return{t:c[0],k,v:vec(c[1],c[2]),l:c[1],b:c[2],h:P[k].name,d:P[k].story[0]}}),...[['Kessary',-45,-18],['The Unlit',-150,28],['The Anvil',38,22],['Suthering',-60,-80]].map(a=>({t:a[0],l:a[1],b:a[2],v:vec(a[1],a[2]),h:a[0],d:a[0]=='The Anvil'?'The place where the sun stands directly overhead. The sand has melted and set into a sheet of dark glass three hundred miles across. Pilgrims from the Court walk toward it. They turn back when their boots begin to stick.':LANDS.find(l=>l[0]==a[0])[2]}))];
const info=p=>{$('#ainfo').innerHTML=p?`<h3>${p.k?p.t+', '+p.h.replace('The ','the '):p.t}</h3><p>${p.d}</p>${p.k?`<p><a href="#${P[p.k].id}">Read about ${p.h.replace('The ','the ')}</a></p>`:''}`:mode=='before'?'<h3>Halde, before</h3><p>There were oceans, and mornings. Every people admits that its records from this time are missing, and blames one of the others. This globe was painted from a sailor’s tattoo.</p>':mode=='pol'?'<h3>Twenty-two countries</h3><p>Borders are as of the spring of Year 900. The Kiteborn do not appear on it, apart from their two landing places, because they live in the sky.</p>':'<h3>The Line</h3><p>The thin green ring where day meets night is forty miles wide and twenty-five thousand long. It is the only place where anything grows without help.</p>'};info();
PINS.forEach(p=>{p.e=document.createElement('button');p.e.className='pin';p.e.style.setProperty('--c',p.k?COL[p.k]:'#fff');p.e.innerHTML='<i></i>'+p.t;if(p.k=='N')p.e.style.flexDirection='row-reverse';p.e.onclick=()=>{sel=p;spin=false;goal=[p.l,Math.max(-70,Math.min(70,p.b))];PINS.forEach(q=>q.e.setAttribute('aria-pressed',q==p));info(p);dirty=true};box.append(p.e)});
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
if(gl){prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0,1);}'));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 p;uniform sampler2D t;uniform vec3 X,Y,Z;uniform float day,px;
void main(){vec2 q=p*1.08;float r=length(q);if(r>1.0){float g=pow(max(0.,1.-(r-1.)/.08),2.)*.55;vec3 n=normalize(X*q.x+Y*q.y);gl_FragColor=vec4(mix(vec3(.45,.65,1.),vec3(1.,.75,.4),smoothstep(-.5,.5,n.x)),g);return;}
float z=sqrt(1.-r*r);vec3 n=X*q.x+Y*q.y+Z*z;vec2 u=vec2(atan(n.y,n.x)/6.2831853+.5,.5-asin(clamp(n.z,-1.,1.))/3.14159265);vec3 c=texture2D(t,u).rgb;
c*=.5+.62*pow(z,.55);float hl=pow(max(0.,dot(vec3(q,z),normalize(vec3(-.45,.55,.7)))),14.);c+=hl*.16;c=mix(c,c*mix(vec3(.72,.8,1.12),vec3(1.1,1.02,.9),smoothstep(-.12,.12,n.x)),day);
gl_FragColor=vec4(c,smoothstep(1.,1.-px*2.5,r)*.45+.55);}`));gl.linkProgram(prog);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
const load=async m=>{if(tex[m])return;const im=new Image(),u=URL.createObjectURL(await(await fetch(`img/g_${m}.jpg`)).blob());im.src=u;await im.decode();if(flat){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.drawImage(im,0,0,1024,512);tex[m]=x.getImageData(0,0,1024,512).data;URL.revokeObjectURL(u);dirty=true;return}const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);tex[m]=t;URL.revokeObjectURL(u);dirty=true};
function size(){const w=box.clientWidth,d=Math.min(2,devicePixelRatio||1);if(w){cv.width=cv.height=flat?360:w*d;dirty=true}}
// no WebGL: the same globe, worked out pixel by pixel
const paint2=(T,X,Y,Z)=>{const n=cv.width,o=flat.createImageData(n,n),D=o.data;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=((i+.5)/n*2-1)*1.08,b=(1-(j+.5)/n*2)*1.08,r=a*a+b*b;if(r>1)continue;const z=Math.sqrt(1-r),x=X[0]*a+Y[0]*b+Z[0]*z,y=X[1]*a+Y[1]*b+Z[1]*z,w=X[2]*a+Y[2]*b+Z[2]*z,u=Math.min(1023,(Math.atan2(y,x)/6.2831853+.5)*1024|0),v=Math.min(511,(.5-Math.asin(Math.max(-1,Math.min(1,w)))/Math.PI)*512|0),k=(v*1024+u)*4,q=(j*n+i)*4,s=.5+.62*Math.pow(z,.55),e=Math.max(0,Math.min(1,(x+.12)/.24)),f=mode=='before'?0:1;D[q]=T[k]*s*(1+f*(-.28+.38*e));D[q+1]=T[k+1]*s*(1+f*(-.2+.22*e));D[q+2]=T[k+2]*s*(1+f*(.12-.22*e));D[q+3]=255*Math.min(1,(1-r)*60)}flat.putImageData(o,0,0)};
const draw=()=>{const Z=vec(lon,lat),X=[-Math.sin(lon*R),Math.cos(lon*R),0],Y=[Z[1]*X[2]-Z[2]*X[1],Z[2]*X[0]-Z[0]*X[2],Z[0]*X[1]-Z[1]*X[0]],W=box.clientWidth;
if(gl&&tex[mode]){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,tex[mode]);const U=n=>gl.getUniformLocation(prog,n);gl.uniform3fv(U('X'),X);gl.uniform3fv(U('Y'),Y);gl.uniform3fv(U('Z'),Z);gl.uniform1f(U('day'),mode=='before'?0:1);gl.uniform1f(U('px'),2/cv.width);gl.drawArrays(gl.TRIANGLES,0,3)}
if(flat&&tex[mode])paint2(tex[mode],X,Y,Z);
for(const p of PINS){const z=dot(p.v,Z),on=z>.22&&mode!='before';p.e.style.visibility=on?'visible':'hidden';if(on)p.e.style.transform=`translate(${W/2+dot(p.v,X)/1.08*W/2-(p.k=='N'?p.e.offsetWidth-7:7)}px,${W/2-dot(p.v,Y)/1.08*W/2-14}px)`}};
let last=0,ph=0;box.addEventListener('pointerenter',()=>spin=false);const tick=t=>{const dt=Math.min(50,t-last);last=t;if(cur=='world'){if(goal){const d=((goal[0]-lon+540)%360)-180,e=goal[1]-lat;lon+=d*.1;lat+=e*.1;dirty=true;if(Math.abs(d)+Math.abs(e)<.1)goal=null}else if(spin){ph+=dt;lon=88+34*Math.sin(ph/9000);dirty=true}if(dirty){dirty=false;draw()}}if(live)raf=requestAnimationFrame(tick)};
let drag=null;box.addEventListener('pointerdown',e=>{if(e.target.closest('.pin'))return;drag=[e.clientX,e.clientY];spin=false;goal=null;box.setPointerCapture(e.pointerId)});box.addEventListener('pointermove',e=>{if(!drag)return;const s=115/box.clientWidth;lon-=(e.clientX-drag[0])*s;lat=Math.max(-85,Math.min(85,lat+(e.clientY-drag[1])*s));drag=[e.clientX,e.clientY];dirty=true});for(const x of['pointerup','pointercancel'])box.addEventListener(x,()=>drag=null);
$('#lay').onclick=async e=>{const m=e.target.dataset.m;if(!m)return;$$('#lay button').forEach(b=>b.setAttribute('aria-pressed',b==e.target));mode=m;sel=null;PINS.forEach(q=>q.e.setAttribute('aria-pressed',false));info();await load(m).catch(console.error);dirty=true};
const ro=new ResizeObserver(size);ro.observe(box);root.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(l){e.preventDefault();route(l.hash.slice(1))}});route('world',1);load('now').then(()=>{load('pol');load('before')}).catch(e=>{box.style.background='url(img/g_now.jpg) 72% 50%/200% 100%';box.style.borderRadius='50%'});

let live=false,raf=0;
// `extra` fills the parts that belong to the game: alliances, and what the player has earned
return{open(el,to,extra={}){el.replaceChildren(root);if(extra.alliances)$('#v-alliances').innerHTML=extra.alliances;$('#ahist').innerHTML=extra.history||'';if(!live){live=true;last=performance.now();raf=requestAnimationFrame(tick)}route(to||cur,!to);size()},close(){live=false;cancelAnimationFrame(raf)}}
})();
