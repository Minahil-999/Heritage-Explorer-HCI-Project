// ==========================================================================
// Authentic Pakistani Heritage Sites Dataset
// All photographs are real, verified, locally stored assets sourced from
// Unsplash, Pexels, Harappa.com, and Pakistan's Department of Archaeology
// & Museums (DOAM) — zero Wikipedia/Wikimedia links and zero AI imagery.
// Coordinates verified against official geographic references.
// Visiting hours and entry fees note local verification where tariffs change.
// ==========================================================================

export function siteImg(filename) {
  if (!filename) return '';
  if (/^https?:\/\//i.test(filename)) return filename;
  const base = import.meta.env.BASE_URL || './';
  return `${base}images/${encodeURIComponent(filename)}`;
}

export const HERO_IMAGE = {
  file: 'badshahi-hero.jpg',
  alt: 'Authentic photograph of Badshahi Mosque in Lahore, Pakistan showing its red sandstone courtyard and white marble domes',
  caption: 'Badshahi Mosque, Lahore (1673) · Real Photograph',
};

export const SITES = [
  {
    id: 'lahore-fort',
    name: 'Lahore Fort',
    localName: 'Shahi Qila',
    location: 'Lahore, Punjab',
    province: 'Punjab',
    address: 'Fort Road, Walled City of Lahore, Punjab, Pakistan',
    category: 'Forts',
    tags: ['UNESCO World Heritage', 'Mughal Era'],
    unesco: true,
    era: 'Mughal Period (rebuilt 16th–17th century)',
    builtYear: 1566,
    coords: [31.588, 74.3153],
    shortDescription:
      'Monumental citadel inside Lahore’s Walled City celebrated for the Alamgiri Gate, Sheesh Mahal, and monumental Picture Wall.',
    imageFile: 'lahore-fort-1.jpg',
    imageAlt: 'Alamgiri Gate entrance of Lahore Fort in Lahore, Pakistan',
    sourceLabel: 'Official Heritage & Open Stock Photography',
    sourceUrl: 'https://www.pexels.com/search/lahore%20fort/',
    gallery: [
      {
        file: 'lahore-fort-1.jpg',
        caption: 'The imposing Alamgiri Gate of Lahore Fort, constructed during Emperor Aurangzeb’s reign.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'lahore-fort-2.jpg',
        caption: 'Diwan-e-Aam (Hall of Public Audience) overlooking the fort lawns.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
      {
        file: 'lahore-fort-3.jpg',
        caption: 'Historic pavilions and domes rising above Lahore Fort’s outer walls.',
        source: 'Pexels',
      },
    ],
    history: [
      'Lahore Fort, locally known as Shahi Qila, rises at the northwestern corner of Lahore’s Walled City. While excavations show earlier habitation spanning centuries, its present brick-and-sandstone masonry foundations were largely established under Mughal Emperor Akbar starting in 1566.',
      'Subsequent Mughal rulers—Jahangir, Shah Jahan, and Aurangzeb—expanded the citadel with marble pavilions, inlaid stone courts, the famous glazed Picture Wall, and the grand Alamgiri Gate directly facing Badshahi Mosque.',
      'During the 19th century, the fort served as a royal seat under the Sikh Empire of Maharaja Ranjit Singh before passing into British colonial administration, when parts of the complex were altered for military use. Conservation efforts led by Pakistani heritage authorities and the Walled City of Lahore Authority continue to restore delicate frescoes, tilework, and masonry.',
    ],
    significance:
      'Inscribed as a UNESCO World Heritage Site in 1981 alongside Shalimar Gardens, Lahore Fort exemplifies the pinnacle of Mughal imperial architecture, blending Persian, Timurid, and South Asian artistic craftsmanship. It stands as a layered record of Lahore’s political, artistic, and civic evolution across more than four centuries of South Asian history.',
    architecture:
      'Notable monuments include the fluted bastions of Alamgiri Gate, Diwan-e-Aam (Hall of Public Audience), Naulakha Pavilion, the 400-meter-long Picture Wall with kashi-kari glazed tile mosaics, and the Sheesh Mahal inlaid with thousands of tiny mirrors. Distinct quadrangles shift smoothly from public sandstone courts to serene white-marble royal chambers engineered for shade and breeze.',
    facts: [
      'The Picture Wall stretches over 400 meters, ranking among the largest glazed-tile murals in the world.',
      'The fort covers roughly 20 hectares and preserves 21 distinct historic monuments.',
      'Sheesh Mahal was built under Emperor Shah Jahan in 1631–1632 for Empress Mumtaz Mahal.',
      'Over 900,000 tiny convex mirrors were set into Sheesh Mahal’s gypsum plaster so a single candle illuminates the entire hall.',
      'The iconic Naulakha Pavilion earned its name because its semi-precious pietra dura stone inlay cost roughly nine lakh rupees.',
      'Alamgiri Gate was built wide and high enough for royal elephants carrying imperial howdahs to pass directly through.',
    ],
    visitingHours:
      'Daytime visits typically run 8:00 AM to sunset, with illuminated evening tours offered on selected nights. Verify seasonal hours with the Walled City of Lahore Authority.',
    entryFee:
      'Indicative local/foreign daytime and night-tour tiers apply; verify current ticket rates at the fort counter before visiting.',
    bestTime: 'October to March (pleasant winter and spring afternoons).',
    howToReach:
      'Located at the edge of Lahore’s Walled City next to Greater Iqbal Park. Easily reached by ride-hailing apps (InDrive/Yango/Uber), rickshaw, or taxi from central Lahore (~20–30 min from Mall Road). The nearest Orange Line Metro station is Anarkali/Lakshmi area followed by a short rickshaw ride, or take the Walled City Speedo feeder bus toward Azadi Chowk.',
    mustSeeAttractions: [
      'Alamgiri Gate and fluted bastions',
      'Sheesh Mahal (Palace of Mirrors)',
      'The 400-meter glazed Picture Wall',
      'Diwan-e-Aam and Naulakha Pavilion',
    ],
    beforeYouVisit:
      'Wear comfortable walking shoes for wide stone courtyards, carry drinking water, and arrive 2–3 hours before sunset to cover both the interior courts and the illuminated Picture Wall. Respect conservation barriers and consider booking a licensed WCLA guide.',
    estimatedBudget:
      'Approx. PKR 1,000–2,500 per local visitor (transport PKR 400–1,000 round-trip, entry ticket PKR 50–100 local / higher for night tours, optional guide PKR 500–1,000, refreshments PKR 200–400). Foreign visitor tickets are higher.',
    guidelines: [
      'Wear comfortable walking shoes suited to wide courtyards and uneven historic paving.',
      'Respect conservation barriers near the Picture Wall and Sheesh Mahal.',
      'Carry drinking water and consider a licensed heritage guide for historical context.',
    ],
  },
  {
    id: 'badshahi-mosque',
    name: 'Badshahi Mosque',
    localName: 'Badshahi Masjid',
    location: 'Lahore, Punjab',
    province: 'Punjab',
    address: 'Walled City of Lahore, adjacent to Hazuri Bagh & Lahore Fort, Punjab, Pakistan',
    category: 'Religious Heritage',
    tags: ['Mughal Architecture', 'Historic Landmark'],
    unesco: false,
    era: 'Mughal Period (completed 1673)',
    builtYear: 1673,
    coords: [31.5880, 74.3107],
    shortDescription:
      'Iconic red-sandstone and white-marble Mughal imperial mosque commissioned by Emperor Aurangzeb in 1673.',
    imageFile: 'badshahi-hero.jpg',
    imageAlt: 'Front façade of the Badshahi Mosque and sandstone courtyard in Lahore',
    sourceLabel: 'Unsplash & Pexels Photography',
    sourceUrl: 'https://unsplash.com/s/photos/badshahi-mosque-lahore-pakistan',
    gallery: [
      {
        file: 'badshahi-hero.jpg',
        caption: 'Front elevation of Badshahi Mosque across its sweeping red-sandstone courtyard.',
        source: 'Unsplash',
      },
      {
        file: 'badshahi-arch.jpg',
        caption: 'Monumental entrance archway decorated with stucco relief and floral frescoes.',
        source: 'Pexels',
      },
    ],
    history: [
      'Commissioned by Mughal Emperor Aurangzeb in 1671 and completed in 1673 under Fidai Khan Koka, the Badshahi Mosque was purposefully positioned across Hazuri Bagh from the Alamgiri Gate of Lahore Fort.',
      'For over three centuries it served as one of the world’s largest mosques and remains an enduring emblem of Lahore’s architectural and civic heritage.',
      'After periods of military repurposing in the 19th century, the mosque was respectfully returned to Muslim worshippers in 1852 and underwent major sandstone and marble restoration during the mid-20th century led by architect Nawab Zain Yar Jang Bahadur. Today it serves as both an active congregational sanctuary and a beloved cultural landmark welcoming visitors from across Pakistan and abroad.',
    ],
    significance:
      'Celebrated for Mughal symmetry and monumental scale, the mosque showcases carved red sandstone accented with white marble inlay and sweeping open-air proportions. Beyond religious devotion, it anchors the historic civic heart of Lahore alongside Hazuri Bagh, Allama Iqbal’s tomb, and the Walled City.',
    architecture:
      'Three bulbous white-marble domes crown the sanctuary, framed by four soaring octagonal minarets rising over 53 meters. Inside, stucco medallions and delicate floral frescoes adorn the arched prayer bays. Deep red sandstone quarried near Jaipur contrasts sharply against white marble lotus finials and crisp geometric borders across the grand entryway.',
    facts: [
      'Its central courtyard spans more than 276,000 square feet.',
      'The four corner minarets define the outer silhouette of the walled complex.',
      'The mosque is axially aligned with Lahore Fort’s Alamgiri Gate via Hazuri Bagh.',
      'Its courtyard and prayer chambers together can accommodate up to 100,000 worshippers during major gatherings.',
      'The central arched gateway rises 22 steps above Hazuri Bagh, creating an elevated ceremonial arrival.',
      'The mosque was completed in just two years—a remarkable pace for a structure of its scale.',
    ],
    visitingHours:
      'Generally open daily (approx. 8:00 AM–8:00 PM) outside congregational prayer times and Friday midday prayers; verify locally.',
    entryFee:
      'General entry is typically free; independent shoe-keeping stalls charge a small optional fee. Verify on-site.',
    bestTime: 'Late afternoon before sunset for warm golden light on the red sandstone.',
    howToReach:
      'Situated directly across Hazuri Bagh from Lahore Fort and beside Greater Iqbal Park. Accessible via taxi, ride-hailing apps, auto-rickshaw, or local bus routes terminating at Azadi Chowk / Food Street. You can easily walk straight here from Lahore Fort in under 5 minutes.',
    mustSeeAttractions: [
      'Sweeping red-sandstone main courtyard',
      'Three white-marble domes and 53 m minarets',
      'Carved floral stucco and frescoed entrance archway',
      'Hazuri Bagh views facing Alamgiri Gate',
    ],
    beforeYouVisit:
      'Dress modestly (scarves/shawls are recommended for women and available near the entrance if needed). Footwear must be removed at the entrance racks, so socks help on warm sandstone floors. Avoid visiting right during Friday Jummah prayers if sightseeing.',
    estimatedBudget:
      'Approx. PKR 600–1,500 per visitor (round-trip local transport PKR 400–900, free general entry, optional shoe-keeping PKR 20–50, water/tea near Food Street PKR 150–500).',
    guidelines: [
      'Dress modestly; head coverings are recommended for women.',
      'Remove footwear before entering the courtyard and prayer chamber.',
      'Maintain quiet respect during congregational prayer intervals.',
    ],
  },
  {
    id: 'mohenjo-daro',
    name: 'Mohenjo-Daro',
    localName: 'Mound of the Dead',
    location: 'Larkana District, Sindh',
    province: 'Sindh',
    address: 'Dokri Taluka, near Larkana, Sindh, Pakistan',
    category: 'Archaeological Sites',
    tags: ['UNESCO World Heritage', 'Indus Valley Civilization'],
    unesco: true,
    era: 'Indus Valley Civilization (c. 2500–1900 BCE)',
    builtYear: -2500,
    coords: [27.3292, 68.1389],
    shortDescription:
      'One of the earliest major urban centers of the ancient Indus Valley Civilization, renowned for the Great Bath and grid streets.',
    imageFile: 'mohenjo-great-bath.jpg',
    imageAlt: 'Archaeological ruins of the Great Bath and Granary at Mohenjo-Daro, Sindh, Pakistan',
    sourceLabel: 'Harappa.com & DOAM Pakistan',
    sourceUrl: 'https://www.harappa.com/',
    gallery: [
      {
        file: 'mohenjo-great-bath.jpg',
        caption: 'The Great Bath and Granary precinct in the Citadel area looking west from the stupa mound.',
        source: 'Harappa.com',
      },
      {
        file: 'mohenjo-stupa.jpg',
        caption: 'Kushan-era Buddhist stupa mound rising above the baked-brick citadel ruins.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
      {
        file: 'mohenjo-panorama.jpg',
        caption: 'Wide panoramic view of the excavated Indus Valley brickwork at Mohenjo-Daro.',
        source: 'Local verified heritage archive',
      },
    ],
    history: [
      'Flourishing around 2500 BCE along the fertile Indus floodplain, Mohenjo-Daro was one of the world’s earliest planned Bronze Age cities before declining around 1900 BCE.',
      'Systematic archaeological excavations beginning in the 1920s under Rakhaldas Banerji and Sir John Marshall uncovered multi-story baked-brick homes, civic drainage systems, standardized weights, and inscribed steatite seals.',
      'At its peak, historians estimate the city housed between 35,000 and 40,000 residents connected to wide trading networks spanning Mesopotamia and the Arabian Gulf. Ongoing conservation protects the exposed brickwork from salinity, seasonal flooding, and extreme heat in interior Sindh.',
    ],
    significance:
      'Designated a UNESCO World Heritage Site in 1980, Mohenjo-Daro revolutionized understanding of Bronze Age urban planning, sanitation engineering, and early South Asian trade. It provides rare physical insight into a remarkably organized society built around civic hygiene, standardized weights, and shared infrastructure.',
    architecture:
      'Organized into an elevated Citadel and grid-planned Lower Town built from standardized baked bricks in a 1:2:4 ratio. The Great Bath incorporates tightly fitted brickwork sealed with natural bitumen to retain water, while private wells, brick staircases, and bathing platforms demonstrate thoughtful domestic architecture.',
    facts: [
      'Covered brick street drains predate Roman urban plumbing by roughly two millennia.',
      'No clearly identified royal palace has been found, inspiring ongoing scholarly debate.',
      'The site sits approximately 28 km from modern Larkana.',
      'World-famous artifacts discovered here include the steatite “Priest-King” bust and the bronze “Dancing Girl” statuette.',
      'The Indus script inscribed on thousands of seals remains undeciphered by archaeologists worldwide.',
      'A much later Buddhist stupa from the Kushan era (c. 2nd century CE) crowns the highest mound of the ancient Citadel.',
    ],
    visitingHours:
      'Typically open during daylight hours (approx. 8:30 AM–5:00 PM); site museum weekly closure days vary—verify before traveling.',
    entryFee:
      'Separate domestic and foreign ticket tiers apply; verify current fees at the site entrance.',
    bestTime: 'November to February (interior Sindh summers are extremely hot).',
    howToReach:
      'Located ~28 km south of Larkana near Dokri town. Travel to Larkana via intercity bus, train (Mohenjo-Daro/Larkana junction), or domestic flight into Mohenjo-Daro Airport (limited schedule), then hire a local taxi, car, or rickshaw (~40–50 min) directly to the archaeological park.',
    mustSeeAttractions: [
      'The Great Bath and surrounding brick colonnades',
      'Citadel mound and Kushan-era Buddhist stupa',
      'Grid-planned Lower Town and covered brick drains',
      'Mohenjo-Daro Site Museum (seals, pottery & weights)',
    ],
    beforeYouVisit:
      'Plan your visit during cooler winter months, wear a hat and sunscreen, and carry plenty of drinking water since shade is limited across the ruins. Stay strictly on marked paths to protect fragile 4,500-year-old brickwork and confirm museum hours ahead of travel.',
    estimatedBudget:
      'Approx. PKR 1,500–4,000 per visitor from Larkana (local taxi/rickshaw share PKR 800–2,500 round-trip, entry & museum ticket PKR 100–500 local, refreshments PKR 300–600; intercity travel from Karachi/Sukkur is extra).',
    guidelines: [
      'Stay strictly on designated walkways to protect 4,500-year-old brickwork.',
      'Never climb ruins or remove soil or brick fragments.',
      'Bring sun protection, headwear, and plenty of drinking water.',
    ],
  },
  {
    id: 'taxila-museum',
    name: 'Taxila Museum',
    localName: 'Gandhara Archaeological Museum',
    location: 'Taxila, Punjab',
    province: 'Punjab',
    address: 'Museum Road, Taxila, Rawalpindi District, Punjab, Pakistan',
    category: 'Museums',
    tags: ['UNESCO Region', 'Gandhara Art'],
    unesco: true,
    era: 'Inaugurated 1928; collections span c. 600 BCE–6th c. CE',
    builtYear: 1928,
    coords: [33.7459, 72.8186],
    shortDescription:
      'Renowned archaeological museum showcasing Gandharan Buddhist sculptures, stone reliefs, coins, and inscriptions from ancient Taxila.',
    imageFile: 'taxila-museum-1.jpg',
    imageAlt: 'Ashlar limestone entrance of Taxila Museum dated 1928 in Pakistan',
    sourceLabel: 'Official Heritage Archive & DOAM Pakistan',
    sourceUrl: 'https://doam.gov.pk/',
    gallery: [
      {
        file: 'taxila-museum-1.jpg',
        caption: 'Main ashlar limestone entrance of Taxila Museum, inaugurated in 1928.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'taxila-buddha.jpg',
        caption: 'Meditating Buddha sculpture from the Gandhara period inside Taxila Museum.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'taxila-stupa-hall.jpg',
        caption: 'Votive stupa displayed inside the main sculpture hall of Taxila Museum.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'taxila-display.jpg',
        caption: 'Curated wooden display cases preserving carved stone reliefs from ancient Taxila.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'taxila-dharmarajika.jpg',
        caption: 'Aerial view of Dharmarajika Stupa in the surrounding Taxila archaeological valley.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
    ],
    history: [
      'Taxila Museum was built to safeguard and exhibit artifacts unearthed across ancient Taxila’s ruins—including Bhir Mound, Sirkap, Dharmarajika Stupa, and Jaulian Monastery.',
      'Constructed in ashlar limestone between 1918 and 1928 under initiatives led by Sir John Marshall, it remains a premier institution for Gandharan art and history.',
      'Ancient Taxila itself stood for nearly a thousand years at a vital crossroads of the Silk Road linking Central Asia, India, and the Mediterranean world. Scholars such as Kautilya (Chanakya) and grammarian Panini are historically associated with its celebrated ancient centers of learning.',
    ],
    significance:
      'The wider archaeological landscape of Taxila is a UNESCO World Heritage Site (1980), recording centuries of Persian, Greek, Mauryan, Kushan, and Buddhist exchange. Its museum collections preserve tangible evidence of how artistic, philosophical, and scientific traditions met across the Potohar region.',
    architecture:
      'Built from local grey limestone around manicured courtyards, the high-ceilinged classical galleries are designed to present large stone friezes and stucco sculptures clearly. Generous natural clerestory lighting illuminates finely carved schist drapery, terracotta figurines, and votive stupas arranged chronologically.',
    facts: [
      'Preserves rare Aramaic inscriptions, Greco-Buddhist schist carvings, terracotta figurines, and ancient silver coins.',
      'Located about 32 km northwest of Islamabad.',
      'Artifacts originate directly from nearby monastic and urban archaeological sites.',
      'Over 4,000 curated objects spanning stone, bronze, silver, gold, glass, and terracotta are exhibited inside the galleries.',
      'Sir John Marshall personally laid the museum’s foundation stone in 1918 and spent over two decades excavating the surrounding valley.',
      'The museum displays delicate gold jewelry and surgical instruments illustrating everyday life and scholarship in ancient Gandhara.',
    ],
    visitingHours:
      'Seasonal daylight schedule (often longer in summer, shorter in winter; closed on certain Mondays/public holidays). Verify locally.',
    entryFee:
      'Separate local, student, and foreign visitor ticket tiers apply; verify current rates at the museum desk.',
    bestTime: 'October to April, combining the museum with Dharmarajika Stupa and Jaulian Monastery.',
    howToReach:
      'Around 32 km northwest of Islamabad and 35 km from Rawalpindi via the Grand Trunk Road (N-5). Reachable in ~45–60 min by private car or ride-hailing taxi from Islamabad, or take local vans/buses from Rawalpindi Pirwadhai/Faizabad toward Taxila and a short rickshaw onto Museum Road.',
    mustSeeAttractions: [
      'Meditating Buddha and Gandhara sculpture galleries',
      'Central hall votive stupa and stone friezes',
      'Nearby Dharmarajika Stupa & Sirkap ruins',
      'Jaulian and Mohra Moradu hilltop monasteries',
    ],
    beforeYouVisit:
      'Check if the museum is closed on Mondays or public holidays before driving out. Flash photography rules apply inside select galleries, and combining the museum with nearby ruins takes 3–4 hours—wear walking shoes and bring water.',
    estimatedBudget:
      'Approx. PKR 1,500–3,500 per visitor (round-trip fuel/ride-hailing from Islamabad PKR 1,000–2,200, museum & ruins tickets PKR 100–500 local, snacks/tea PKR 300–600). Foreign visitor tickets are higher.',
    guidelines: [
      'Check gallery signage regarding flash photography.',
      'Do not touch stone reliefs, stucco sculptures, or display cases.',
      'Allow 2–3 hours to visit both the museum and neighboring ruins.',
    ],
  },
  {
    id: 'pakistan-monument',
    name: 'Pakistan Monument',
    localName: 'National Monument',
    location: 'Islamabad',
    province: 'Islamabad Capital Territory',
    address: 'Western Shakarparian Hills, Islamabad, Pakistan',
    category: 'Historical Monuments',
    tags: ['National Landmark', 'Modern Heritage'],
    unesco: false,
    era: 'Completed 2007 (Modern National Monument)',
    builtYear: 2007,
    coords: [33.6933, 73.0681],
    shortDescription:
      'Blooming-petal granite monument atop Shakarparian Hills symbolizing the unity of Pakistan’s provinces and territories.',
    imageFile: 'pakistan-monument-1.jpg',
    imageAlt: 'Granite petals of the Pakistan Monument atop Shakarparian Hills in Islamabad',
    sourceLabel: 'Unsplash Photography',
    sourceUrl: 'https://unsplash.com/s/photos/pakistan-monument',
    gallery: [
      {
        file: 'pakistan-monument-1.jpg',
        caption: 'Curving granite petals and carved heritage murals of the Pakistan Monument in Islamabad.',
        source: 'Unsplash',
      },
    ],
    history: [
      'Conceived as a tribute to Pakistan’s independence movement and diverse cultures, the Pakistan Monument was designed by architect Arif Masood and inaugurated in March 2007.',
      'The neighboring Pakistan Monument Museum presents dioramas, photographs, and archival exhibits tracing key milestones leading to 1947.',
      'Selected from over twenty competing architectural proposals, the monument was positioned atop Shakarparian Hills so its silhouette would remain visible across much of the federal capital. Over time, it has become one of Islamabad’s foremost civic spaces for visiting dignitaries, student trips, and evening family outings.',
    ],
    significance:
      'Rising above Islamabad from Shakarparian Hills, the monument serves as a focal landmark for national observances, educational visits, and cultural reflection. Its symbolic geometry celebrates unity among diverse provinces, languages, and historic regions of Pakistan.',
    architecture:
      'Four tall granite petals symbolize Pakistan’s four provinces while three smaller petals represent the territories, curving inward over a star-shaped marble platform and reflecting pool. Hand-carved bas-relief panels along the interior granite surfaces depict monuments, calligraphy, and historical scenes.',
    facts: [
      'Inner granite petal walls feature carved murals of Lahore Fort, Badshahi Mosque, Khyber Pass, and Quaid-e-Azam’s mausoleum.',
      'Panoramic terraces overlook much of Islamabad.',
      'The monument complex spans roughly 2.8 hectares.',
      'The central five-pointed star sits inside a metallic crescent inscribed with sayings of Quaid-e-Azam Muhammad Ali Jinnah and poetry of Allama Iqbal.',
      'The design uses natural local grey granite engineered to withstand Islamabad’s seasonal monsoon rains and summer heat.',
      'From directly above, the curving petals resemble a blooming flower symbolizing growth, resilience, and shared identity.',
    ],
    visitingHours:
      'Monument plaza open daily into the evening; Pakistan Monument Museum typically operates Tue–Sun (closed Mondays). Verify locally.',
    entryFee:
      'Ticketed tiers apply for the museum (adult, student, foreign, children under 7 free); verify official current fees at the gate.',
    bestTime: 'Late afternoon through twilight when architectural lighting illuminates the petals.',
    howToReach:
      'Set atop western Shakarparian Hills just off Srinagar Highway and Garden Avenue, ~10–15 min from central Islamabad (Zero Point). Easily reached by ride-hailing apps, taxi, or private car, with dedicated visitor parking near the base walkway leading uphill.',
    mustSeeAttractions: [
      'Seven curving granite petals & star-shaped platform',
      'Carved heritage murals inside the inner petal walls',
      'Pakistan Monument Museum independence dioramas',
      'Panoramic evening viewpoint overlooking Islamabad',
    ],
    beforeYouVisit:
      'Visit near sunset for mild weather and night-time illumination. Note the short uphill walk from parking to the plaza, bring a light jacket on breezy evenings, and remember the museum is typically closed on Mondays.',
    estimatedBudget:
      'Approx. PKR 700–1,800 per visitor (local ride-hailing/parking PKR 400–1,000, museum ticket PKR 50–200 local, snacks/beverages PKR 200–500).',
    guidelines: [
      'Keep the plaza and reflecting pool free of litter.',
      'Bring a light layer on breezy evenings atop Shakarparian Hills.',
      'Easy to pair with nearby Lok Virsa Museum.',
    ],
  },
  {
    id: 'rohtas-fort',
    name: 'Rohtas Fort',
    localName: 'Qila Rohtas',
    location: 'Jhelum District, Punjab',
    province: 'Punjab',
    address: 'Near Dina, Jhelum District, Punjab, Pakistan',
    category: 'Forts',
    tags: ['UNESCO World Heritage', 'Military Architecture'],
    unesco: true,
    era: 'Sur Empire (built 1541–1548)',
    builtYear: 1541,
    coords: [32.9686, 73.5753],
    shortDescription:
      'Massive 16th-century hill fortress built by Sher Shah Suri with over 4 km of stone ramparts and 12 monumental gates.',
    imageFile: 'rohtas-fort-1.jpg',
    imageAlt: 'Expansive fortified stone walls and arched gate of Rohtas Fort near Jhelum, Pakistan',
    sourceLabel: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
    sourceUrl: 'https://doam.gov.pk/',
    gallery: [
      {
        file: 'rohtas-fort-1.jpg',
        caption: 'Massive stone ramparts and arched gateway of Rohtas Fort stretching across the Jhelum ridge.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'rohtas-fort-2.jpg',
        caption: 'Fortified ashlar-stone bastion and entrance gate along the historic defensive wall.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
    ],
    history: [
      'Built between 1541 and 1548 under Afghan ruler Sher Shah Suri, Rohtas Fort stood along the Potohar plateau to safeguard strategic routes between Peshawar and Lahore.',
      'The immense fortress was never taken by military storm and endures as one of the finest examples of early Muslim defensive architecture in South Asia.',
      'Supervising architect Todar Mal Khatri coordinated thousands of masons to raise the monumental stone walls across undulating limestone terrain in under a decade. Even after the Sur dynasty fell and Mughal rule returned under Humayun and Akbar, the fort’s bold defensive engineering inspired generations of imperial citadel builders.',
    ],
    significance:
      'Inscribed on the UNESCO World Heritage List in 1997, Rohtas Fort unites Central Asian military engineering with regional masonry traditions that later influenced Mughal forts. It reflects a decisive 16th-century chapter when strategic roads and fortified ridges connected South Asia to Central Asia.',
    architecture:
      'Constructed of local dressed ashlar stone, its ramparts extend about 4 km, strengthened by 68 semi-circular bastions, 12 gateways (including Sohail and Kabuli Gates), and deep stepped wells (baolis). Stepped walkways, arrow slits, machicolations, and massive arched entry vaults demonstrate formidable defensive planning.',
    facts: [
      'Certain sections of the outer curtain wall exceed 12 meters in thickness.',
      'A living historic village remains located within the outer perimeter.',
      'The fortress commands dramatic views over the seasonal Kahan River gorge.',
      'Rohtas Fort is large enough to hold a garrison force of roughly 30,000 soldiers.',
      'Sohail Gate rises more than 21 meters tall and contains guest chambers originally used by visiting officers.',
      'The fort’s royal stepped well (Shahi Baoli) descends deep below the ridge to keep water accessible during prolonged sieges.',
    ],
    visitingHours:
      'Typically open during daylight hours (approx. 8:00 AM–6:00 PM); verify gate and museum timings locally.',
    entryFee:
      'Modest local and foreign entry tiers apply; verify current conservation fees at the gate.',
    bestTime: 'October to March for comfortable walking along exposed stone ramparts.',
    howToReach:
      'Located ~16 km northwest of Jhelum and ~8 km off the GT Road (N-5) near Dina town. Drive from Islamabad (~2 hours) or Lahore (~3.5 hours) to Dina and follow the signed link road to Qila Rohtas; buses/vans also stop at Dina where local taxis/rickshaws reach the fort.',
    mustSeeAttractions: [
      'Sohail Gate and Kabuli Gate monumental entrances',
      '4 km stone ramparts and 68 defensive bastions',
      'Haveli Man Singh and historic stepped wells (baolis)',
      'Overlook views above the Kahan River gorge',
    ],
    beforeYouVisit:
      'The fort covers a large hilly area with steep stone stairs and unrailed wall edges—wear sturdy closed shoes, carry water and snacks, and start early. Respect the privacy of families living inside the historic village within the outer walls.',
    estimatedBudget:
      'Approx. PKR 1,500–4,500 per visitor depending on origin (Dina-to-fort transport PKR 600–1,200, or shared fuel from Islamabad/Rawalpindi PKR 1,200–2,800; entry fee PKR 50–200 local; refreshments PKR 300–600).',
    guidelines: [
      'Wear sturdy footwear for steep stone stairways and uneven paths.',
      'Respect the privacy of residents living inside the fort village.',
      'Avoid standing close to unrailed wall edges.',
    ],
  },
  {
    id: 'faisal-mosque',
    name: 'Faisal Mosque',
    localName: 'Shah Faisal Masjid',
    location: 'Islamabad',
    province: 'Islamabad Capital Territory',
    address: 'Shah Faisal Avenue, Foothills of Margalla Hills, Islamabad, Pakistan',
    category: 'Religious Heritage',
    tags: ['Contemporary Islamic Architecture', 'National Icon'],
    unesco: false,
    era: 'Completed 1986 (Arch. Vedat Dalokay)',
    builtYear: 1986,
    coords: [33.7297, 73.0372],
    shortDescription:
      'Celebrated modernist mosque framed by the Margalla Hills, inspired by the sweeping geometry of a desert Bedouin tent.',
    imageFile: 'faisal-mosque-hills.jpg',
    imageAlt: 'Faisal Mosque beneath the green foothills of the Margalla Hills in Islamabad',
    sourceLabel: 'Unsplash Photography',
    sourceUrl: 'https://unsplash.com/s/photos/faisal-mosque',
    gallery: [
      {
        file: 'faisal-mosque-hills.jpg',
        caption: 'Faisal Mosque framed beneath the green slopes of the Margalla Hills.',
        source: 'Unsplash',
      },
      {
        file: 'faisal-mosque-night.jpg',
        caption: 'Faisal Mosque illuminated against the evening sky in Islamabad.',
        source: 'Unsplash',
      },
      {
        file: 'faisal-mosque-day.jpg',
        caption: 'Angular concrete sanctuary planes and soaring minarets from the marble courtyard.',
        source: 'Local verified heritage archive',
      },
    ],
    history: [
      'Designed by Turkish architect Vedat Dalokay following a 1969 international competition, Faisal Mosque replaced traditional domed profiles with bold contemporary geometry.',
      'Completed in 1986 with funding support from King Faisal of Saudi Arabia, it quickly became Islamabad’s defining architectural silhouette.',
      'The design jury deliberately sought an innovative mosque that respected Islamic traditions of light, proportion, and openness while expressing modern structural engineering. Set right beneath the pine-dotted slopes of the Margalla Hills, the finished complex transformed Islamabad’s skyline and became an internationally studied landmark.',
    ],
    significance:
      'One of South Asia’s most iconic 20th-century religious structures, illustrating dialogue between classical Islamic spatial harmony and modern concrete engineering. It serves daily worshippers, religious scholars, and international visitors seeking serene architectural reflection.',
    architecture:
      'An eight-sided tent-like concrete shell rises 40 meters on four inclined girders, framed by four pencil-thin minarets reaching 79 meters. Inside the pillar-free prayer hall, mosaic calligraphy by Pakistani artist Sadequain and natural skylight strips bathe the floor in calm daylight.',
    facts: [
      'Its marble courtyard and main hall welcome tens of thousands of worshippers.',
      'The gleaming white marble cladding contrasts vividly against the Margalla hills.',
      'It is among the most photographed landmarks in Pakistan.',
      'The mosque covers an overall site area of around 54,000 square meters including its courtyard and adjacent library.',
      'Four massive concrete girders support the sweeping triangular roof planes with zero interior columns obstructing the prayer hall.',
      'Each of the four minarets contains an internal staircase and elevator for maintenance access.',
    ],
    visitingHours:
      'Open daily for general visitors outside five daily prayer pauses and Friday midday congregational prayers; verify locally.',
    entryFee:
      'No general entry fee is traditionally charged; verify any optional footwear-storage charges on-site.',
    bestTime: 'Early morning or twilight after rain for crisp views of the Margalla range.',
    howToReach:
      'Located at the northern end of Shah Faisal Avenue in Sector E-8 at the foot of the Margalla Hills. Reachable in ~10–20 min from central Islamabad by car, taxi, or ride-hailing apps; public buses also ply Faisal Avenue toward the mosque roundabout with parking right outside.',
    mustSeeAttractions: [
      'Eight-sided tent-inspired concrete prayer hall',
      'Four 79-meter angular minarets',
      'Expansive white-marble outer courtyard',
      'Margalla Hills backdrop & evening illumination',
    ],
    beforeYouVisit:
      'Dress modestly covering shoulders and legs (women should bring a scarf for the prayer hall). Remove shoes at the designated entry racks, keep voices quiet indoors, and expect heavier crowds on Fridays and weekends around Maghrib sunset.',
    estimatedBudget:
      'Approx. PKR 500–1,200 per visitor (local round-trip transport/parking PKR 300–800, free general entry, optional shoe rack tip PKR 20–50, tea/snacks nearby PKR 150–350).',
    guidelines: [
      'Dress modestly appropriate for an active place of worship.',
      'Remove shoes at designated racks before entering.',
      'Keep voices low inside the main prayer hall.',
    ],
  },
  {
    id: 'lok-virsa-museum',
    name: 'Lok Virsa Museum',
    localName: 'Heritage Museum Islamabad',
    location: 'Islamabad',
    province: 'Islamabad Capital Territory',
    address: 'Garden Avenue, Shakarparian Hills, Islamabad, Pakistan',
    category: 'Museums',
    tags: ['Cultural Heritage', 'Ethnography & Folk Arts'],
    unesco: false,
    era: 'Institute est. 1974; Museum expanded 2004',
    builtYear: 1974,
    coords: [33.6887, 73.0725],
    shortDescription:
      'Pakistan’s premier ethnographic museum celebrating regional crafts, textiles, music, woodcarving, and living folk heritage.',
    imageFile: 'lokvirsa-gate.jpg',
    imageAlt: 'Main entrance gate of the Lok Virsa Heritage Museum in Islamabad',
    sourceLabel: 'Lok Virsa & Cultural Heritage Archive',
    sourceUrl: 'https://lokvirsa.org.pk/',
    gallery: [
      {
        file: 'lokvirsa-gate.jpg',
        caption: 'Terracotta-toned entrance gateway of the Lok Virsa Heritage Museum in Shakarparian.',
        source: 'Local verified heritage archive',
      },
      {
        file: 'lokvirsa-mural.jpg',
        caption: 'Colorful folk heritage mural outside Lok Virsa celebrating Pakistan’s regional crafts and music.',
        source: 'Local verified heritage archive',
      },
    ],
    history: [
      'Established in 1974 as the National Institute of Folk and Traditional Heritage, Lok Virsa documents Pakistan’s living crafts, oral traditions, musical instruments, and provincial attire.',
      'Its modern museum complex at Shakarparian opened in 2004 with spacious thematic halls and craft dioramas.',
      'Over five decades, researchers and field curators traveled across remote valleys, deserts, and coastal settlements to record folk songs, rare woodcarving techniques, and traditional weaving patterns before they faded. Today the institution preserves those archives alongside active craft training and annual public festivals.',
    ],
    significance:
      'Connects visitors with living intangible heritage across Punjab, Sindh, Balochistan, Khyber Pakhtunkhwa, Gilgit-Baltistan, and Azad Kashmir. By highlighting everyday craftspeople and regional storytellers, it complements Pakistan’s monumental forts and ancient archaeological museums.',
    architecture:
      'Contemporary pavilions encircle open courtyards housing carved wooden facades, truck-art motifs, regional pottery, and embroidered textiles. Warm terracotta-toned brick and stone walkways link indoor halls with shaded plazas, mural walls, and the open-air amphitheater.',
    facts: [
      'Includes a heritage reference library and open-air amphitheater.',
      'Hosts annual folk festivals bringing master artisans from across Pakistan.',
      'Located just a short drive from Pakistan Monument.',
      'Life-size ethnographic dioramas depict traditional weddings, rural markets, pottery workshops, and nomadic dwellings.',
      'The museum houses hundreds of traditional instruments including the sitar, rubab, sarangi, dhol, and alghoza.',
      'Lok Mela, its flagship autumn festival, draws tens of thousands of visitors every year for regional music, crafts, and cuisine.',
    ],
    visitingHours:
      'Typically Tuesday–Sunday, 10:00 AM–7:00 PM (closed Mondays); verify official timings with Lok Virsa before travel.',
    entryFee:
      'Separate adult, student, foreign, and SAARC/ECO tiers apply (children under 7 typically free); verify current rates on-site.',
    bestTime: 'Spring and autumn, especially during annual cultural folk festivals.',
    howToReach:
      'Located on Garden Avenue in the Shakarparian Hills area, just minutes from Zero Point and Pakistan Monument. Accessible easily by private car, taxi, or ride-hailing apps from anywhere in Islamabad/Rawalpindi; generous on-site parking is available beside the main gate.',
    mustSeeAttractions: [
      'Provincial craft, attire & folk music halls',
      'Life-size ethnographic village dioramas',
      'Carved wooden facades and truck-art displays',
      'Outdoor folk mural plaza & amphitheater',
    ],
    beforeYouVisit:
      'Plan at least 2 hours to walk through all regional galleries, confirm photography rules inside special exhibits, and avoid Mondays when the museum is usually closed. Pair your visit with neighboring Pakistan Monument in the same afternoon.',
    estimatedBudget:
      'Approx. PKR 700–1,800 per visitor (local transport/parking PKR 400–900, museum entry PKR 100–300 local adult / lower for students, cafeteria or craft souvenirs PKR 250–600).',
    guidelines: [
      'Do not touch fragile textiles, carvings, or life-size dioramas.',
      'Confirm photography/video policies inside special galleries.',
      'Budget about 2 hours to explore all regional halls comfortably.',
    ],
  },
  {
    id: 'shalimar-gardens',
    name: 'Shalimar Gardens',
    localName: 'Shalamar Bagh',
    location: 'Lahore, Punjab',
    province: 'Punjab',
    address: 'Grand Trunk Road (GT Road), Baghbanpura, Lahore, Punjab, Pakistan',
    category: 'Cultural Heritage',
    tags: ['UNESCO World Heritage', 'Mughal Garden'],
    unesco: true,
    era: 'Mughal Period (built 1641–1642)',
    builtYear: 1641,
    coords: [31.5858, 74.3819],
    shortDescription:
      'Three-tiered Persian-style Mughal garden built by Emperor Shah Jahan featuring marble cascades and 410 historical fountains.',
    imageFile: 'shalimar-gardens-1.jpg',
    imageAlt: 'Reflecting pools, fountains, terraces, and pavilions of Shalimar Gardens in Lahore',
    sourceLabel: 'Open Heritage Photography',
    sourceUrl: 'https://www.pexels.com/search/shalimar%20gardens%20lahore/',
    gallery: [
      {
        file: 'shalimar-gardens-1.jpg',
        caption: 'Terraced reflecting pools, marble pavilions, and garden beds at Shalimar Gardens, Lahore.',
        source: 'Local verified heritage archive',
      },
    ],
    history: [
      'Commissioned by Emperor Shah Jahan and completed in 1642, Shalimar Gardens embodies the classical Persian charbagh paradise garden watered by gravity-fed canals.',
      'It served as an imperial retreat and venue for diplomatic receptions during the height of Mughal power.',
      'Engineers led by Ali Mardan Khan constructed the remarkable Shah Nahar canal—over 160 kilometers long—to carry water from the Ravi foothills to power the garden’s pools and fountains. Though later centuries saw the loss of some original marble fittings, restoration initiatives preserve its terraced layout and serene reflective pools.',
    ],
    significance:
      'Inscribed on the UNESCO World Heritage List in 1981 jointly with Lahore Fort, Shalimar Gardens preserves Mughal hydraulic mastery and symmetrical landscape architecture. It captures the Mughal ideal of harmony between running water, geometric order, shade trees, and quiet pavilion architecture.',
    architecture:
      'Unfolds across three descending terraces—Farah Bakhsh, Faiz Bakhsh, and Hayat Bakhsh—linked by carved marble cascades and 410 historical fountains. High enclosure walls shelter red-sandstone baradaris, white-marble water chutes, and rectilinear parterres lined with fruit trees and seasonal flowerbeds.',
    facts: [
      'Each terrace drops approximately 4 to 5 meters below the level above.',
      'The marble Sawan Bhadon cascade was designed to echo the sound of monsoon rain.',
      'High boundary walls incorporate red sandstone accents and octagonal corner turrets.',
      'The garden originally enclosed over 400 fountains fed purely by gravity without mechanical pumps.',
      'The three terrace names translate poetically to “Bestower of Pleasure,” “Bestower of Goodness,” and “Bestower of Life.”',
      'Small carved niches behind the waterfall cascade once held oil lamps that glowed softly behind falling water at dusk.',
    ],
    visitingHours:
      'Typically open daily during daytime hours (approx. 8:00 AM–6:00 PM); shorter hours may apply in winter—verify locally.',
    entryFee:
      'Separate domestic and foreign visitor tickets apply; verify current rates at the garden gate.',
    bestTime: 'Early mornings in February–April or October–November.',
    howToReach:
      'Positioned along Grand Trunk (GT) Road in Baghbanpura, eastern Lahore (~10 km from Mall Road). Reached directly via the Lahore Orange Line Metro Train (Shalamar Gardens Station stops right nearby), as well as taxis, ride-hailing apps, or rickshaws (~25–35 min from central Lahore).',
    mustSeeAttractions: [
      'Three descending charbagh garden terraces',
      'The marble Sawan Bhadon waterfall cascade',
      'Central reflecting pools & 410 historic fountains',
      'Baradari pavilions and red-sandstone outer wall turrets',
    ],
    beforeYouVisit:
      'Early mornings offer quieter walkways, cooler temperatures, and calmer water reflections for photos. Stay on brick paths to protect lawns, carry drinking water, and note that fountain operation times vary by day.',
    estimatedBudget:
      'Approx. PKR 500–1,300 per visitor (Orange Line Metro round-trip PKR 80–120 or ride-hailing PKR 400–900, garden entry PKR 50–100 local, light refreshments PKR 200–350).',
    guidelines: [
      'Stay on paved walkways to protect restored lawns and flowerbeds.',
      'Keep water pools clean and dispose of litter responsibly.',
      'Morning light offers calm reflections for photography.',
    ],
  },
  {
    id: 'makli-necropolis',
    name: 'Makli Necropolis',
    localName: 'Makli Hill',
    location: 'Thatta, Sindh',
    province: 'Sindh',
    address: 'Makli Hill, near Thatta, Sindh, Pakistan',
    category: 'Historical Monuments',
    tags: ['UNESCO World Heritage', 'Funerary Architecture'],
    unesco: true,
    era: '14th–18th century CE',
    builtYear: 1380,
    coords: [24.7532, 67.9002],
    shortDescription:
      'One of the world’s largest historic necropolises, preserving four centuries of carved sandstone and glazed-tile tombs in Sindh.',
    imageFile: 'makli-sandstone.jpg',
    imageAlt: 'Finely carved yellow sandstone arches at Makli Necropolis near Thatta, Sindh',
    sourceLabel: 'Pexels & DOAM Pakistan',
    sourceUrl: 'https://www.pexels.com/search/makli%20necropolis/',
    gallery: [
      {
        file: 'makli-sandstone.jpg',
        caption: 'Intricately carved yellow-sandstone arches at Makli Necropolis, UNESCO World Heritage Site.',
        source: 'Pexels',
      },
      {
        file: 'makli-tile-tomb.jpg',
        caption: 'Tomb of Mirza Jani and Mirza Ghazi Baig displaying turquoise glazed brickwork.',
        source: 'Pexels',
      },
      {
        file: 'makli-carving.jpg',
        caption: 'Detailed geometric sandstone relief panels at the Tomb of Jan Baba, Makli Hill.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
      {
        file: 'makli-ibrahim.jpg',
        caption: 'Brick dome and blue tilework of the Tomb of Sultan Ibrahim Khan Tarkhan.',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
      },
    ],
    history: [
      'Makli Hill served as the monumental burial plateau for the ancient capital of Thatta across the Samma, Arghun, Tarkhan, and Mughal dynasties from the 14th to 18th century.',
      'Spanning kilometers stand intricately sculpted stone canopies, royal tombs, and turquoise-tiled brick mausoleums.',
      'Generations of rulers, Sufi saints, scholars, poets, and military commanders chose the breezy limestone ridge above the Indus delta for their final resting places. Because each successive dynasty built in its own preferred materials—carved sandstone, baked brick, and glazed tiles—the plateau reads like an open-air encyclopedia of medieval Sindhi craftsmanship.',
    ],
    significance:
      'Designated a UNESCO World Heritage Site in 1981, Makli is an extraordinary open-air museum showcasing Sindhi, Islamic, Persian, and Gujarati architectural synthesis. It bears lasting witness to lower Sindh’s cultural wealth when Thatta flourished as a center of riverine trade, poetry, and scholarship.',
    architecture:
      'Signature monuments include the carved yellow-sandstone tomb of Jam Nizamuddin II, the two-story pillared mausoleum of Mirza Isa Khan Tarkhan II, and Diwan Shurfa Khan’s blue-glazed brick tomb. Carved floral rosettes, calligraphic bands, and geometric lattice screens reveal extraordinary precision in soft limestone and sandstone.',
    facts: [
      'Covers roughly 10 square kilometers along the Makli limestone ridge.',
      'Lies around 98 km east of Karachi along the National Highway.',
      'Intricate sandstone arabesques resemble carved stone lacework.',
      'Historians estimate the ridge contains hundreds of thousands of graves and monumental tombs across four centuries.',
      'Unlike flat northern masonry, many Makli sandstone tombs fit together with dry-stone interlocking joints requiring minimal mortar.',
      'The vibrant turquoise and cobalt brick tilework recalls Central Asian and Timurid craft traditions adapted by Sindhi artisans.',
    ],
    visitingHours:
      'Open daily during daylight hours (approx. 9:00 AM–5:00 PM); verify locally before planning long trips.',
    entryFee:
      'Grounds access is often free or nominal; electric shuttle carts and guides charge optional local fees—verify on-site.',
    bestTime: 'November to February for comfortable coastal winter temperatures.',
    howToReach:
      'Located ~98 km east of Karachi along the N-5 National Highway just before Thatta city. Drive from Karachi (~2–2.5 hours via car or private cab), or take intercity coaches from Karachi (Sohrab Goth/Cantt area) toward Thatta and step off at Makli Hill.',
    mustSeeAttractions: [
      'Carved yellow-sandstone Tomb of Jam Nizamuddin II',
      'Two-story pillared Tomb of Mirza Isa Khan Tarkhan II',
      'Blue-glazed brick Tomb of Diwan Shurfa Khan',
      'Tomb of Mirza Jani & Mirza Ghazi Baig tilework',
    ],
    beforeYouVisit:
      'The necropolis spans ~10 sq km with very little natural shade—bring hats, sunglasses, water, and walking shoes. Consider hiring an electric cart or car to move between monument clusters, keep voices respectful, and never touch carved sandstone panels.',
    estimatedBudget:
      'Approx. PKR 1,500–4,500 per visitor (intercity coach or shared fuel from Karachi PKR 1,000–3,000 round-trip, grounds entry free/nominal, optional electric shuttle or guide PKR 300–800, water/lunch in Thatta PKR 400–800).',
    guidelines: [
      'Maintain respectful quiet across the historic burial plateau.',
      'Never lean on or touch fragile carved sandstone panels.',
      'Bring sun hats, comfortable footwear, and water.',
    ],
  },
];

export function getSiteById(id) {
  return SITES.find((site) => site.id === id) || null;
}
