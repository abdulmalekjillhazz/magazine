/* The Marrow: Literary Journal — Editorial Dataset (Vol. IV, Autumn 2026) */

const IMAGES = {
  hero: "assets/hero-notebook.jpg",
  letters: "assets/letters-drawer.jpg",
  press: "assets/dhaka-letterpress.jpg",
  books: "assets/clothbound-books.jpg",
  watch: "assets/watchmaker-bench.jpg",
  drafting: "assets/architect-drafting.jpg"
};

const IMAGE_CHOICES = [
  { key: "", label: "No plate (text-only)" },
  { key: IMAGES.hero, label: "Barisal Notebook & Fountain Pen" },
  { key: IMAGES.drafting, label: "Dhanmondi Architectural Drafting Table" },
  { key: IMAGES.watch, label: "Watchmaker Baize Workbench" },
  { key: IMAGES.letters, label: "Cedar Drawer & Bundled Letters" },
  { key: IMAGES.press, label: "Banglabazar Cast-Iron Platen Press" },
  { key: IMAGES.books, label: "Nilkhet Clothbound Stack & Tea" }
];

const editorsNote = {
  kicker: "From the Masthead",
  heading: "Keeping Time by Water, Lead, and Thread",
  signed: "Nadia Clement, Editor-in-Chief",
  dateline: "Dhaka & London · Autumn 2026",
  body: [
    "Every quarter we choose a single material tension to anchor our reporting and essays. For Volume IV, that tension is speed versus endurance: the concrete highway bridge that shaves five hours off a river crossing, the software render that hides where monsoon moss will grow, the quartz chip that keeps exact time without a soul listening for its beat.",
    "Across nine long-form essays, field dispatches, craft studies, and letters, our correspondents return to places where slow instruments still leave a trace—aboard the century-old paddle steamers of the Bengal delta, inside Old Dhaka's last hand-fed platen rooms, along the humid east bank of the Shitalakshya River, and beneath the cream arches of Banglabazar's oldest literary courtyard."
  ]
};

const contributors = [
  {
    name: "Nadia Clement",
    role: "Editor-in-Chief & Essayist",
    location: "London & Dhaka",
    bio: "Nadia writes on South Asian maritime infrastructure, archival conservation, and the afterlife of twentieth-century public transit. Her essays have appeared in riverine monographs and independent print anthologies between London and Dhaka."
  },
  {
    name: "Imran Hossain",
    role: "Senior Correspondent, Craft & Urbanism",
    location: "Dhaka",
    bio: "Trained in architectural history, Imran documents disappearing workshops, vernacular drafting practices, and print culture across Old Dhaka and Dhanmondi. He is currently cataloguing surviving metal-type specimens in Bangladesh."
  },
  {
    name: "Tariq Mahmud",
    role: "Contributing Writer, Material Culture",
    location: "Kolkata & Dhaka",
    bio: "Tariq reports on mechanical trades, precision repair, and small urban guilds across Bengal. When not interviewing watchmakers and instrument smiths, he restores mid-century steel fountain nibs."
  },
  {
    name: "Farah Ahmed",
    role: "Letters Editor & Critic",
    location: "Chittagong & Dhaka",
    bio: "Farah edits the journal's epistolary section and writes on domestic archives, marginalia, and second-hand book economies. She curates an annual reading circle focused on out-of-print South Asian short fiction."
  },
  {
    name: "Ananya Sen",
    role: "Field Reporter, Heritage & Textiles",
    location: "Narayanganj & Kolkata",
    bio: "Ananya covers handloom guilds, river ecology, and geographical-indication crafts along the Shitalakshya and Hooghly basins. Her field notebooks track seasonal humidity, yarn counts, and oral weaving lineages."
  },
  {
    name: "Rafiur Rahman",
    role: "Archivist & Literary Historian",
    location: "Old Dhaka",
    bio: "Rafiur researches mid-twentieth-century Bengali little magazines, coffeehouse networks, and independent publishing houses. He advises university collections on fragile newsprint preservation."
  }
];

const masthead = {
  mission: "The Marrow is an independent quarterly print and digital journal published simultaneously from Dhaka and London. We commission slow, source-grounded essays, field reportage, craft profiles, and correspondence about architecture, print history, labor, and memory across South Asia and its diaspora.",
  issn: "ISSN 2994-8120",
  founded: "Winter 2025",
  frequency: "Quarterly (Spring, Summer, Autumn, Winter)",
  typography: "Set in Newsreader and Plus Jakarta Sans",
  board: [
    { role: "Editor-in-Chief", name: "Nadia Clement" },
    { role: "Managing Editor (Dhaka)", name: "Imran Hossain" },
    { role: "Letters & Books Editor", name: "Farah Ahmed" },
    { role: "Research & Fact-Checking", name: "Rafiur Rahman" },
    { role: "Field Desk & Textiles", name: "Ananya Sen" },
    { role: "Material Culture Desk", name: "Tariq Mahmud" }
  ],
  standards: [
    "Every historical date, institutional name, and geographical reference is independently verified against primary archives, public records, or direct on-site interviews before publication.",
    "Quotations from field dispatches are recorded in person and checked for contextual accuracy; translated Bengali idioms retain original nuance where helpful.",
    "Corrections are appended transparently beneath the affected essay with the date and nature of the revision. We do not silently rewrite published facts."
  ],
  submissions: [
    { label: "Essays", detail: "1,200–3,500 words on architecture, transit, books, or cultural memory." },
    { label: "Reportage", detail: "1,500–4,000 words of on-the-ground reporting with verifiable field notes and sources." },
    { label: "Craft", detail: "1,000–2,500 words profiling tools, workshops, repair guilds, or making traditions." },
    { label: "Letters", detail: "800–1,800 words in epistolary form, grounded in place, correspondence, or archive." }
  ],
  contactEmail: "editorial@themarrowjournal.org"
};

const volumes = [
  {
    id: "vol-4",
    numeral: "IV",
    title: "River Time and Brass",
    season: "Autumn 2026",
    cloth: "cloth-crimson",
    cover: IMAGES.hero,
    note: "Three flagship studies on Bengal's surviving paddle steamers, monsoon modernist drafting rooms, and Kolkata's generational watchmakers.",
    articleIds: [1, 2, 3]
  },
  {
    id: "vol-3",
    numeral: "III",
    title: "Lead Type and Cedar",
    season: "Summer 2026",
    cloth: "cloth-oxford",
    cover: IMAGES.press,
    note: "On-location reportage from Banglabazar's cast-iron presses and Rupganj's pit looms, paired with unsent family correspondence from Chittagong.",
    articleIds: [4, 5, 7]
  },
  {
    id: "vol-2",
    numeral: "II",
    title: "Borrowed Margins",
    season: "Spring 2026",
    cloth: "cloth-slate",
    cover: IMAGES.books,
    note: "Essays tracing the intellectual geography of Dhaka's readers—from Nilkhet's indigo-named lanes to the courtyard tables of Beauty Boarding.",
    articleIds: [6, 8]
  },
  {
    id: "vol-1",
    numeral: "I",
    title: "Saltwater and Ink",
    season: "Winter 2025",
    cloth: "cloth-forest",
    cover: IMAGES.letters,
    note: "Our inaugural letter exchange between London and Dhaka on humid reading rooms, rag paper durability, and why slow quarterly print endures.",
    articleIds: [9]
  }
];

const seedArticles = [
  {
    id: 1,
    title: "The Silence After the Monsoon Ferry",
    cat: "Essays",
    author: "Nadia Clement",
    date: "2026-12-02",
    volumeId: "vol-4",
    featured: true,
    img: IMAGES.hero,
    imgCaption: "Plate 01 — Travel notebooks kept along the Dhaka–Barisal river crossing",
    photoCredit: "The Marrow Archive",
    excerpt: "When a six-lane bridge replaces an overnight river steamer, a whole grammar of waiting, fog, and delta conversation disappears with the tide.",
    body: [
      "At seven in the evening the cabin steward used to latch the louvered shutters along the upper deck of the PS Ostrich, and the engine hum settled into the floorboards like a slow pulse. Built in 1929 for the shallow, silt-heavy channels of Bengal, the Ostrich belonged to the celebrated fleet of paddlewheel boats once nicknamed the Rocket Steamers—vessels engineered when mail and passengers traveled fastest over water rather than rail.",
      "Passengers who boarded at Sadarghat did not check their watches once the gangplank lifted. Between Dhaka, Chandpur, and Barisal, distance belonged to river fog, drifting mats of water hyacinth, and the kerosene lanterns of country fishing skiffs passing off the bow. Even after the fleet shifted from the colonial-era Rivers Steam Navigation Company to Pakistan River Steamers in 1958, and then to the Bangladesh Inland Water Transport Corporation (BIWTC) after independence in 1972, the rhythm of the upper deck remained stubbornly unhurried.",
      "## A Century of Steel and Diesel",
      "The four surviving BIWTC paddle steamers—PS Mahsud (1926), PS Ostrich (1929), PS Lepcha (1938), and PS Turn (1950)—carried an engineering compromise visible in their side wheelhouses. Coal boilers gave way to diesel engines during major overhauls; Ostrich itself underwent diesel conversion at Narayanganj in 1996. What stayed intact was the wide, shallow-draft hull and the hypnotic slap of steel paddles turning black delta water into white lace.",
      "“A highway measures a journey in minutes saved; a river measures it in the conversations you had time to finish before morning tea.”",
      "For generations traveling south toward Barisal or Morrelganj, the overnight steamer was neither romantic novelty nor museum piece. It was simply the room that moved between two cities while you slept. Students stretched chadors beside second-class hatches; families shared thermoses of spiced tea; traders tallied timber and rice prices under bare bulkhead bulbs.",
      "## After the Span Opened",
      "When the Padma Bridge opened to public traffic on June 26, 2022, it compressed a trip that once demanded an entire night on the water into roughly three and a half to five hours by road. The achievement of the crossing is undeniable: ambulances reach Dhaka hospitals in time, perishable harvests arrive firm, and coastal towns are no longer stranded by dense January fog.",
      "Yet crossing the span last autumn, I was struck by how abruptly the delta vanished beneath concrete parapets. At ninety kilometers an hour you register the Padma as a gray band framed in steel railing—dry, effortless, and strangely weightless. The traditional overnight launch and steamer route still runs for eight to ten hours from Sadarghat, though commercial pressures have left historic paddle steamers increasingly reliant on heritage restoration plans rather than daily commuter demand.",
      "Progress rarely asks what happens to our sense of scale when a landscape becomes transparent. In trading nine hours of tide for four hours of asphalt, we gained speed, predictability, and vital connection. What slipped quietly overboard was the rare civic space where strangers spent a whole night drifting at the mercy of a living river."
    ],
    sources: [
      "Bangladesh Inland Water Transport Corporation (BIWTC) fleet history: construction years for PS Mahsud (1926), PS Ostrich (1929), PS Lepcha (1938), and PS Turn (1950).",
      "Narayanganj shipyard conversion records and public reporting on PS Ostrich's 1996 diesel refit and post-1972 BIWTC stewardship.",
      "Padma Bridge inauguration and public opening dates (June 25–26, 2022); comparative Dhaka–Barisal transit durations."
    ]
  },
  {
    id: 2,
    title: "Why Architects Still Carry Graph Paper",
    cat: "Craft",
    author: "Imran Hossain",
    date: "2026-11-20",
    volumeId: "vol-4",
    featured: false,
    img: IMAGES.drafting,
    imgCaption: "Plate 02 — Butter paper elevations weighted with river stones, Dhanmondi",
    photoCredit: "Imran Hossain / The Marrow",
    excerpt: "Inside Dhaka design studios anchored by the legacy of monsoon modernism, pencil elevations still catch glare, rain, and humidity long before software renders do.",
    body: [
      "Walk into a veteran architect's studio in Dhanmondi at nine in the morning and the largest table holds no glowing monitor. Instead it carries rolls of translucent butter paper, battered brass scales, and two smooth river stones keeping curled corners flat against the breeze from a high louver.",
      "This quiet loyalty to graphite has deep regional roots. Long before parametric modeling arrived in Dhaka, Muzharul Islam (1923–2012) redefined what modern architecture could look like in a tropical delta. Trained at the University of Oregon and Yale—and famously instrumental in bringing Louis Kahn, Richard Neutra, and Stanley Tigerman to Bangladesh—Islam rejected both colonial mimicry and sealed glass boxes imported uncritically from temperate cities.",
      "## Architecture Shaped by Rain",
      "Glass curtain walls behave miserably under four months of driving monsoon rain and blistering pre-monsoon heat. Islam's answer, often termed monsoon modernism, turned climate into structure itself: sweeping concrete parasol roofs hovered above brick volumes to cast permanent shade, while deep recessed verandas invited continuous cross-ventilation through living spaces.",
      "“Software renders make every concrete wall look perpetually dry and sunlit. A soft 2B pencil forced to shade a monsoon overhang tells you immediately where moss will gather.”",
      "At Muzharul Islam's own residence in Dhanmondi, a continuous brick chassis unfolds beneath a floating concrete canopy, organizing split-levels into a calm microclimate. Brick was never treated as cosmetic cladding; left exposed, it darkened honestly with humidity, registering every passing rainy season as patina rather than defect.",
      "## The Honesty of Friction",
      "On a computer screen, a designer can orbit a crisp white facade endlessly, erasing downspouts and forgetting the glare bouncing off wet asphalt at three in the afternoon. On graph paper, every line has physical resistance. Shading a north-facing stairwell takes patience—and that pause creates space to question whether a window belongs there at all.",
      "Younger practices in Dhaka still run full digital workflows for structural engineering and municipal submissions, of course. Yet almost every office keeps a drafting roll beside its workstations for early spatial arguments. Clients rarely remember the tenth revision of a CAD floor plan, yet they notice within seconds whether a room breathes when the afternoon rain hits the veranda."
    ],
    sources: [
      "Muzharul Islam Archive (Dhanmondi, Dhaka): biographical chronology (1923–2012), Yale/Oregon training, and Dhanmondi residence documentation.",
      "Comparative studies of South Asian regional modernism, exposed-brick weathering, and floating parasol roof systems in Dhaka."
    ]
  },
  {
    id: 3,
    title: "The Sound of a Restored Watch",
    cat: "Craft",
    author: "Tariq Mahmud",
    date: "2026-11-14",
    volumeId: "vol-4",
    featured: false,
    img: IMAGES.watch,
    imgCaption: "Plate 03 — Green baize workbench and brass loupe near Lal Bazar, Kolkata",
    photoCredit: "Tariq Mahmud / The Marrow",
    excerpt: "What a generational karigar on Radha Bazar Street taught me about vintage HMT calibres, oiling pivots, and listening for a clean escapement beat.",
    body: [
      "Just off Lal Bazar and the historic commercial geometry of BBD Bagh—once Dalhousie Square—Radha Bazar Street compresses a century of eastern India's timekeeping trade into a single humming corridor. During the British Raj, elite showrooms such as Anglo-Swiss Watch Co. catered to civil servants and merchants seeking marine chronometers and pocket watches. Behind that formal facade, a denser secondary ecosystem of repairers, parts wholesalers, and strap makers took root along the narrow lanes.",
      "Climb one step above the bus exhaust into a booth no wider than a school desk, and you meet the karigars who keep that ecosystem alive. Sitting behind green baize cloth under a warm tungsten lamp, fourth-generation watchmakers work without digital timing machines, relying on a weighted brass loupe and forty years of muscle memory.",
      "## Listening Before Opening",
      "The master repairers here rarely begin by prying open a caseback. They lift an old hand-wound movement straight to one ear and listen for a limp in the escapement—the faintest uneven interval between tick and tock that betrays a bent hairspring, dried whale-grade or synthetic oil, or a worn balance staff pivot.",
      "“A dead battery asks you to throw the whole circuit away. A tired brass gear only asks you to remember where it stopped carrying weight.”",
      "What gives Radha Bazar its magnetic pull for collectors today is its unmatched reservoir of obsolete parts. Inside labeled tin cigarette boxes and scratched plastic drawers sit stems, crowns, jewel bearings, acrylic crystals, and spare balance wheels pulled from vintage Swiss dress watches, Soviet-era Raketas and Poljots, classic Seiko automatics, and beloved Indian mechanical HMT models such as the Janata and Pilot.",
      "## The Ethics of Repair",
      "In an era when smartwatches age into bricked rectangles inside three years, watching a karigar gently true a hairspring under daylight feels quietly radical. Each adjustment is microscopic yet reversible; nothing is discarded merely because it fell out of warranty.",
      "Repairing an object built to outlive its first owner quietly rearranges your relationship to time itself. When an old HMT Janata finally settles back into a steady, ringing beat across the green baize, you realize the watch is not merely counting seconds—it is keeping faith across generations of hands."
    ],
    sources: [
      "Historical accounts of Kolkata's Dalhousie Square / BBD Bagh watch trade and Radha Bazar Street wholesale/repair corridor.",
      "Interviews with mechanical watch collectors and archival documentation on vintage HMT (Janata, Pilot), Swiss, Japanese, and Soviet calibres serviced in Eastern India."
    ]
  },
  {
    id: 4,
    title: "Postcards From a House We Sold",
    cat: "Letters",
    author: "Farah Ahmed",
    date: "2026-11-02",
    volumeId: "vol-3",
    featured: false,
    img: IMAGES.letters,
    imgCaption: "Plate 04 — Unsent correspondence tied with kitchen twine, cedar study drawer",
    photoCredit: "Farah Ahmed / The Marrow",
    location: "Chittagong, November 2026",
    salutation: "My dear Rina,",
    signoff: "With all my love, across two cities,",
    postscript: "P.S. I also saved the rusted brass key to the rainwater cistern—even though the new owners poured concrete over its hatch last Tuesday.",
    excerpt: "Three unsent notes discovered inside a cedar drawer, tracing how two siblings remember the floor plan of the same childhood verandah differently.",
    body: [
      "While clearing the downstairs study before the registration papers were signed and the keys changed hands, I pulled out the lowest cedar drawer—the one that always swelled shut between June and September—and found the bundle of cream envelopes you tied with kitchen twine in 2019 and never posted.",
      "I sat on an upturned packing crate beside the shuttered window and read all three in order. What surprised me was not the tenderness in them, which I always knew belonged to you, but the subtle disagreements between your memory of the house and mine.",
      "## The Problem With the Jackfruit Tree",
      "In the first note, written during the cyclone week of November 2019, you described the old jackfruit tree leaning over the north boundary wall, dropping leaves into the neighbor's tin gutter. Yet I would have sworn before any magistrate that the tree stood flush beside the southern water tank, far from the lane. Even the steps leading up to the mezzanine felt narrower in your handwriting than in my sleep.",
      "“Memory edits a childhood home far more fiercely than any contractor; we demolish the awkward hallways and double the sunlight on the stairs.”",
      "In the second envelope, tucked between two faded library receipts, you copied down Abba's habit of winding the wall clock every Sunday after lunch, standing on the cane stool that wobbled on its front-left leg. That detail brought the entire hallway back with startling sharpness—the smell of camphor from the linen trunk, the salt air rising from the Karnaphuli river after heavy rain, the exact metallic click before the chime dropped.",
      "The third envelope held only a rough pencil diagram of our mother's spice shelf and four lines reminding yourself never to lose the tin where we kept spare fuses and postage stamps. Reading it beside bare plastered walls stripped of calendars and nails, I understood why you never mailed them. A letter written from inside a house still standing expects no reply; it only tries to anchor the plaster against time.",
      "I am keeping your kitchen twine intact until we sit together again in Dhaka next month. Bring your own floor plan on a napkin if you like. Some rooms only survive because two people agree to keep arguing lovingly over their exact measurements."
    ],
    sources: [
      "Editorial note: Composed as an archival epistolary piece from Chittagong, Autumn 2026; names and domestic inventory anonymized at contributor's request."
    ]
  },
  {
    id: 5,
    title: "Field Notes: The Last Iron Press in Banglabazar",
    cat: "Reportage",
    author: "Imran Hossain",
    date: "2026-10-24",
    volumeId: "vol-3",
    featured: false,
    img: IMAGES.press,
    imgCaption: "Plate 05 — Cast-iron inking rollers and divided wooden type case, Old Dhaka",
    photoCredit: "Imran Hossain / The Marrow",
    location: "Banglabazar, Old Dhaka",
    coordinates: "23.7099° N, 90.4125° E",
    pressNote: "Recorded across two mornings beside a hand-fed cast-iron platen press and mixed Bengali-English lead cases.",
    excerpt: "Inside a narrow Old Dhaka lane near the Buriganga where veteran compositors still lock lead type into iron chases by hand.",
    body: [
      "Before you spot the faded wooden signboard tucked off the main bazaar lane, you register the workshop by smell: linseed ink, warm machine grease, and tall stacks of uncut cotton board curing beside the stairwell. Banglabazar sits just minutes from the Buriganga River and Sadarghat port, a strategic geography that helped turn these winding lanes into Bangladesh's historic heart of books, paper merchants, and binderies.",
      "Dhaka's printing lineage stretches back more than a century and a half. Following early regional ventures such as Rangapur Bartabaha (1847), the Dhaka Press launched the city's first English newspaper, The Dacca News, in 1856. Vernacular newspapers like Dhaka Prakash soon followed, fueled by movable Bangla type originally pioneered decades earlier by Charles Wilkins and expanded by local punchcutters.",
      "## Leaflets That Moved History",
      "Inside the remaining letterpress room I visited, the veteran foreman traces his trade to fathers and uncles who set lead sorts for much more than wedding cards and shop ledgers. Across Old Dhaka—through Banglabazar, Patuatuli, Lalbagh, and Wari—hand-fed iron presses formed the hidden machinery of political awakening.",
      "“Offset ink lies flat on top of a sheet, polite and forgettable. Lead type presses a shallow valley your thumb can still read in the dark.”",
      "During the 1952 Bengali Language Movement (Ekushey February), protest leaflets, posters, and urgent pamphlets demanding the recognition of Bangla were composed late into the night inside cramped press rooms and carried out still smelling of wet ink. Nearly two decades later, during the 1971 Liberation War, underground bulletins and patriotic broadsides relied on the same rugged cast-iron technology—often at grave personal risk to the compositors.",
      "## Watching the Chase Lock",
      "On the morning I stood beside the divided wooden cases, two pressmen worked in near-silent choreography. Individual lead letters—English serif capitals alongside intricate Bangla conjuncts—were pinched delicately between thumb and forefinger into a brass composing stick, justified line by line with hair-thin spacing strips, and wedged tight inside an iron chase using wooden quoins.",
      "By eleven o'clock the high louvered window drops a stripe of golden daylight straight across the rollers, turning dark oil along the bull gear into hammered pewter. Outside, Banglabazar roars with trucks hauling offset textbooks and laminated covers destined for campuses nationwide. Almost every neighboring shop traded iron for high-speed digital plates years ago.",
      "Here, a single sheet of heavyweight rag cotton still meets the inked form with a low, deliberate thump. When the foreman lifts the finished chapbook cover toward the window, the blind bite of the letters catches the slanted light—tactile proof of a publishing quarter built word by lead word."
    ],
    sources: [
      "Banglapedia and historical press surveys: Rangapur Bartabaha (1847), The Dacca News / Dhaka Press (1856), and Dhaka Prakash.",
      "On-site field observation and interviews in Banglabazar, Old Dhaka; historical records of 1952 Language Movement and 1971 Liberation War print networks."
    ]
  },
  {
    id: 6,
    title: "A Library of Borrowed Margins",
    cat: "Essays",
    author: "Farah Ahmed",
    date: "2026-10-11",
    volumeId: "vol-2",
    featured: false,
    img: IMAGES.books,
    imgCaption: "Plate 06 — Clothbound second-hand editions rescued from Nilkhet stacks",
    photoCredit: "The Marrow Archive",
    excerpt: "Why Nilkhet's indigo-named alleys and battered hardcovers with pencil notes in the margins feel more alive than pristine first editions.",
    body: [
      "Long before students climbed over sagging tables of engineering manuals and dog-eared Penguin paperbacks, Nilkhet was blue with crops. Its name derives from the Bengali words nil (indigo) and khet (field), an agricultural memory embedded inside one of South Asia's most storied second-hand book markets.",
      "Sandwiched strategically between Dhaka University, BUET, Dhaka Medical College, Dhaka College, and Eden College, the market grew organically after Partition and independence from a cluster of pavement vendors into a dense labyrinth of bookstalls, photocopy booths, and thread-sewing binderies. Textbooks flow in circular tides here: bought in January for a semester, traded back after finals, and handed to an incoming student for a fraction of list price.",
      "## The Ethics of Imperfect Copies",
      "Collectors in climate-controlled auction rooms prize unread spines and uncreased dust jackets. In the back aisles of Nilkhet, the books worth carrying home are precisely the opposite—clothbound hardcovers whose sewn signatures fall open to page 114 without prompting, softening naturally toward the passage that mattered most to a stranger.",
      "“Reading a clean book is a private audience with the author; reading a marked second-hand copy turns a solitary evening into a three-way argument across decades.”",
      "Inside a worn 1974 collection of Bengali short stories purchased beside a tea kettle, a previous owner drew two decisive graphite brackets beside a paragraph on exile and wrote only: Check this again in ten years. Another volume—a faded Oxford edition of modernist essays—carried bus tickets from two different decades tucked neatly between chapters on memory and translation.",
      "## What Stays Outside the Algorithm",
      "Digital recommendation engines learn your habits too smoothly, serving variations of what you already endorse. Nilkhet offers productive chaos instead. You enter hunting for an out-of-print sociology reader and emerge carrying a damp anthology of Urdu couplets, an old maritime map, and a novel recommended purely by the dusty weight of its cloth boards.",
      "Even as test-prep guides and glossy printouts reshape sections of the market, the core pleasure of the back stalls remains unchanged. Every penciled question mark, underlined aphorism, and faded nameplate on a flyleaf reminds us that books do not truly belong to whoever pays last; they belong briefly to whoever reads closely enough to answer back."
    ],
    sources: [
      "Etymology and urban history of Nilkhet Book Market (Dhaka): colonial indigo fields (nil + khet) and post-1947/1971 campus ecosystem.",
      "Historical surveys of second-hand textbook circulation and bookbinding networks bordering Dhaka University and BUET."
    ]
  },
  {
    id: 7,
    title: "Thread Count of a Monsoon River: Inside the Rupganj Pit Looms",
    cat: "Reportage",
    author: "Ananya Sen",
    date: "2026-10-16",
    volumeId: "vol-3",
    featured: false,
    location: "South Rupshi, Rupganj, Narayanganj",
    coordinates: "23.7534° N, 90.5171° E",
    pressNote: "Reported along the east bank of the Shitalakshya River across two weaving households working 80-count and 100-count cotton yarn.",
    excerpt: "Along the humid east bank of the Shitalakshya River, master weavers still count floral Jamdani motifs directly on wooden pit looms without a single stencil.",
    body: [
      "Before sunrise in South Rupshi, the narrow earth lane beside the Shitalakshya River wakes to the steady clack of wooden heddles and bamboo reeds. Villages across Rupganj—including Noapara, Tarabo, Demra, and Rupshi—anchor the living heart of Dhakai Jamdani, the storied descendant of Bengal's ancient muslin.",
      "The word itself carries centuries of trade: derived from Persian jam (flower) and dani (vase), Jamdani reached its royal zenith during the seventeenth and eighteenth centuries under Mughal patronage, prized across South Asian courts for geometric and botanical forms suspended inside nearly weightless cotton. Colonial imports of cheap machine-woven British cloth devastated Bengal's handlooms in the nineteenth century, yet riverside weaving families quietly carried the grammar forward inside household pits.",
      "## Why the River Matters",
      "Ask any master weaver (ustad) why the craft refuses to migrate easily into dry, air-conditioned city rooms, and he gestures straight toward the Shitalakshya. Fine cotton yarn demands balanced ambient humidity to keep high-count threads pliable without snapping under loom tension. The river basin's moisture has always acted as the unseen apprentice beside every shuttle.",
      "“Nothing here is printed afterward or stitched on top. If you want a jasmine bud to float on air, you count its warp threads while the cloth is still being born.”",
      "Unlike embroidery or block printing, Jamdani motifs are woven directly into the fabric using discontinuous supplementary weft threads. Sitting shoulder-to-shoulder at a wooden pit loom sunk into the earthen floor, a master weaver and an apprentice feed slender bamboo sticks carrying indigo, ivory, or soft metallic yarn over and under exact clusters of warp threads—calling out rhythmically to keep classic motifs such as jui phool (jasmine), panna hazar (thousand emeralds), or kalka perfectly aligned.",
      "## Heritage Measured in Months",
      "A modest sari can take three weeks of disciplined daylight work; an heirloom weave executed in ultra-fine count can absorb six months to over a year before it leaves the wooden beam. No printed pattern sits pinned above the loom. The geometry lives entirely inside spoken memory and practiced fingers.",
      "In 2013, UNESCO formally inscribed the Traditional Art of Jamdani Weaving on its Representative List of the Intangible Cultural Heritage of Humanity. Three years later, in 2016, the Jamdani sari became the very first product from Bangladesh granted Geographical Indication (GI) status—a legal boundary affirming that authentic Jamdani belongs to its geography as much as its motifs.",
      "Back outside by the river landing, cargo barges push low silhouettes through pale mist. Recognition on international registries matters, the weavers tell me, yet survival ultimately depends on something simpler and harder: whether buyers still value cloth whose pace cannot be rushed, and whether the next generation sees honor in the pit loom's music."
    ],
    sources: [
      "UNESCO Intangible Cultural Heritage dossier (2013): 'Traditional art of Jamdani weaving' (Representative List).",
      "Bangladesh Geographical Indication (GI) Registry (2016): Jamdani Sari as Bangladesh's first registered GI product.",
      "Field reporting in South Rupshi and Noapara (Rupganj, Narayanganj) along the Shitalakshya River basin."
    ]
  },
  {
    id: 8,
    title: "Tea, Proof Sheets, and the Courtyard at Sree Chandra Das Lane",
    cat: "Essays",
    author: "Rafiur Rahman",
    date: "2026-09-28",
    volumeId: "vol-2",
    featured: false,
    excerpt: "How a converted boarding house in Banglabazar became the living archive of modern Bengali poetry, fearless addas, and an unforgettable 1971 wound.",
    body: [
      "Step off the roar of Banglabazar onto Sree Chandra Das Lane and the city drops two octaves inside a single doorway. Before you opens a weathered yellow-ochre courtyard lined with narrow timber verandas—the unmistakable silhouette of Beauty Boarding, widely remembered as the cradle of modern Bangladeshi literature and journalistic adda.",
      "The building's ink-stained lineage predates its fame as an eatery. Originally the house of local landlord Sudhir Chandra Das, before the 1947 Partition it housed the office and printing press of the nationalist weekly Shonar Bangla, edited by Sunil Kumar Mukhopadhyay—the very paper that published one of Shamsur Rahman's earliest poems. When the newspaper relocated to Kolkata after Partition, two brothers, Prahlad Chandra Saha and Nalini Mohan Saha, leased the premises and opened a boarding house and kitchen in 1949, naming it after Nalini Mohan's eldest daughter, Beauty.",
      "## Dhaka's Open-Air Salon",
      "Because Banglabazar already concentrated Old Dhaka's publishers, paper wholesalers, and letterpress rooms within walking distance, poets and editors gravitated naturally to the boarding's long wooden benches. Often compared to Kolkata's College Street Coffee House, Beauty Boarding worked differently: here, you could bring damp proof sheets straight off a neighboring press, argue over a stanza through three cups of strong tea, and eat modest Bengali lunch beside the very people setting your next chapbook.",
      "“A great literary courtyard never needs velvet chairs. It only needs cheap tea, honest disagreement, and publishers who sit close enough to hear a poem read aloud.”",
      "Between the 1950s and 1970s, the guest register of memory reads like a syllabus of modern Bengali letters: poets Shamsur Rahman, Shahid Qadri, Al Mahmud, Syed Shamsul Huq, Rafiq Azad, Abul Hasan, Mahadev Saha, and Asad Chowdhury; novelists and thinkers Akhteruzzaman Elias and Ahmed Sofa; journalists and public intellectuals Abdul Gaffar Chowdhury, Santosh Gupta, Foyez Ahmed, and Belal Chowdhury; painters including Debdas Chakrabartee and Aminul Islam.",
      "## The Silence of March 28, 1971",
      "Cultural sanctuary offered no shield against violence. On March 28, 1971, during the earliest brutal days of the Bangladesh Liberation War, the Pakistan Army and local collaborators attacked Beauty Boarding, murdering seventeen people—among them co-founder Prahlad Chandra Saha. The courtyard stood hushed through the war until the family returned in 1972 to reopen the scarred rooms and keep the table standing.",
      "Today, much of Dhaka's commercial book trade has spread outward toward Nilkhet and Katabon, and newer cafes offer climate control and fast Wi-Fi. Yet sitting inside Sree Chandra Das Lane as slanted morning light crosses the plaster arches, you understand why preservation cannot mean sealing a place behind velvet rope. Beauty Boarding stays alive precisely because tea still arrives hot on bare wood—where history sits silently at the next table, listening."
    ],
    sources: [
      "Historical accounts of Beauty Boarding (Sree Chandra Das Lane, Banglabazar): pre-1947 Shonar Bangla press, 1949 founding by Prahlad Chandra Saha and Nalini Mohan Saha.",
      "Literary chronicles of Dhaka adda networks and commemorations of the March 28, 1971 attack and 1972 reopening."
    ]
  },
  {
    id: 9,
    title: "To the Editor, Regarding the Rain on the Reading Room Floor",
    cat: "Letters",
    author: "Nadia Clement",
    date: "2026-09-05",
    volumeId: "vol-1",
    featured: false,
    location: "Bloomsbury, London · Winter 2025",
    salutation: "Dear Imran and Friends in Dhaka,",
    signoff: "Always in print and patience,",
    postscript: "P.S. The cloth samples for Volume I's midnight binding arrived this morning; the gold stamping holds crisp even along the coarse spine grain.",
    excerpt: "An inaugural letter from London to Dhaka reflecting on public reading rooms, cotton-rag paper survival, and why we chose quarterly print in a restless decade.",
    body: [
      "It has been sleeting sideways past the reading room windows in Bloomsbury since nine this morning, and the quiet inside feels uncannily close to a June afternoon in Dhaka—only colder, and missing the metallic thrum of rain striking corrugated tin. Whenever the desk lamp flickers against heavy gray glass, my thoughts drift back to the tables we cleared last winter to plan this journal.",
      "Friends on both continents asked whether starting a quarterly literary journal dedicated to long essays, field reportage, and slow craft made sense in an era dominated by sixty-second feeds and automated summaries. Their skepticism was fair. Printing on sewn acid-free stock costs more each year, shipping bundles between London and Dhaka tests every ounce of patience, and no algorithm rewards an essay that takes eleven quiet minutes to read.",
      "## Why Paper Still Wins One Argument",
      "Yet spend an afternoon comparing a nineteen-thirties rag-paper pamphlet with a digital link from five years ago and the durability argument turns upside down. Websites quietly vanish when servers expire; platforms edit layouts overnight; feeds flatten a careful investigation into the same visual weight as an outrage headline. A clothbound volume set on a wooden shelf makes a stubborn, physical promise: these words earned a permanent spine.",
      "“We do not publish slowly out of nostalgia. We publish slowly because accuracy, grace, and empathy refuse to hurry on command.”",
      "Across these first four volumes, our compact editorial rule has remained simple: report on foot whenever possible, verify every date and institutional lineage twice, leave photographs unfiltered and honestly captioned, and give each form—Essay, Craft, Reportage, Letter—the distinct visual room its voice requires.",
      "Thank you to every reader, archivist, librarian, weaver, watchmaker, compositor, and fellow writer who opened a workshop door or answered a skeptical question during our inaugural year. As Volume IV goes to press this autumn, keep sending us the overlooked histories from your own lane—the ferry landing nobody photographs anymore, the drawer of letters nobody dared throw out, the tool whose hum still tells the hour."
    ],
    sources: [
      "Inaugural editorial letter published in Volume I (Winter 2025) and archived here for Volume IV readers."
    ]
  }
];
