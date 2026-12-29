// ==========================================================================
// Curated Historical Stories & Timeline Dataset
// Uses authentic, locally stored photographs of real Pakistani heritage.
// ==========================================================================

export const STORY_CATEGORIES = [
  'All',
  'Ancient Civilizations',
  'Mughal Architecture',
  'Famous Monuments',
  'Archaeological Discoveries',
  'Cultural Traditions',
];

export const STORIES = [
  {
    id: 'indus-urban-genius',
    featured: true,
    category: 'Ancient Civilizations',
    title: 'Inside the Brick Cities of the Indus Valley',
    subtitle: 'How Mohenjo-Daro engineered covered drains, standardized bricks, and public water systems 4,500 years ago.',
    readTime: '6 min read',
    era: 'c. 2500–1900 BCE',
    imageFile: 'mohenjo-great-bath.jpg',
    imageAlt: 'Archaeological brickwork of the Great Bath at Mohenjo-Daro',
    paragraphs: [
      'Long before Rome built its aqueducts, citizens along the Indus floodplain organized dense urban neighborhoods on remarkably straight north–south and east–west grids. Houses opened onto shaded lanes, while baked bricks followed uniform proportions across hundreds of settlements.',
      'At the heart of Mohenjo-Daro’s elevated Citadel sits the Great Bath—a sunken rectangular pool sealed with precisely fitted brick and natural bitumen. Archaeologists believe it supported civic or ritual bathing, illustrating an extraordinary culture of public cleanliness.',
      'Equally compelling is what excavations have not uncovered: no obvious monumental palace dominates the skyline. Together with standardized stone weights and carved steatite seals, scholars continue to debate how trade guilds and civic councils governed one of the ancient world’s largest civilizations.',
    ],
    relatedSiteId: 'mohenjo-daro',
  },
  {
    id: 'mughal-symmetry-lahore',
    featured: false,
    category: 'Mughal Architecture',
    title: 'Sandstone & Marble: The Royal Axis of Lahore',
    subtitle: 'Understanding the architectural conversation between Lahore Fort’s Alamgiri Gate and the Badshahi Mosque.',
    readTime: '5 min read',
    era: '1566–1673 CE',
    imageFile: 'badshahi-hero.jpg',
    imageAlt: 'Front façade of the Badshahi Mosque in Lahore, Pakistan',
    paragraphs: [
      'Standing in Hazuri Bagh today places visitors squarely between two chapters of Mughal statecraft. To the east rises the fortified sandstone citadel of Lahore Fort; to the west stretches the luminous courtyard of Badshahi Mosque.',
      'Emperor Aurangzeb aligned the mosque’s monumental entrance directly opposite the fluted bastions of Alamgiri Gate, pairing military authority with spiritual grandeur. Red sandstone forms the structural body, while carved white marble highlights domes, borders, and floral arches.',
      'Late afternoon light transforms the entire axis—softening the masonry into warm terracotta tones that reflect why Lahore’s Walled City remains an irreplaceable living museum of imperial urban design.',
    ],
    relatedSiteId: 'badshahi-mosque',
  },
  {
    id: 'gandhara-crossroads',
    featured: false,
    category: 'Archaeological Discoveries',
    title: 'Where Greece Met Gandhara: The Art of Ancient Taxila',
    subtitle: 'How sculptors in ancient Taxila blended Hellenistic drapery with South Asian Buddhist devotion.',
    readTime: '5 min read',
    era: 'c. 3rd c. BCE–5th c. CE',
    imageFile: 'taxila-buddha.jpg',
    imageAlt: 'Gandharan meditating Buddha sculpture displayed at Taxila Museum',
    paragraphs: [
      'Positioned along trans-regional trade routes linking South Asia, Central Asia, and the Mediterranean, ancient Taxila welcomed Persian administrators, Greek artisans, Mauryan scholars, and Kushan patrons over nearly a millennium.',
      'Artifacts excavated from sites like Dharmarajika Stupa and Jaulian Monastery—now preserved inside Taxila Museum and Lahore Museum—reveal a remarkable artistic synthesis. Sculptors rendered serene Buddhist iconography with lifelike pleated folds and expressive anatomy echoing classical Mediterranean craft.',
      'Rare Aramaic inscriptions and finely struck silver coins confirm that Taxila was never isolated; it thrived as a multilingual center of commerce, medicine, philosophy, and monastic learning.',
    ],
    relatedSiteId: 'taxila-museum',
  },
  {
    id: 'water-paradise-shalimar',
    featured: false,
    category: 'Mughal Architecture',
    title: 'Gravity, Sound & Shadow at Shalimar Gardens',
    subtitle: 'The Mughal hydraulic engineering that powered 410 fountains across three descending terraces.',
    readTime: '4 min read',
    era: '1641–1642 CE',
    imageFile: 'shalimar-gardens-1.jpg',
    imageAlt: 'Terraced reflecting pools at Shalimar Gardens, Lahore',
    paragraphs: [
      'Classical Persian charbagh gardens were imagined as earthly reflections of paradise, balancing cool water, fragrant shade, and geometric order. Commissioned by Emperor Shah Jahan, Shalimar Gardens brought that ideal to life across three terraces descending roughly four to five meters each.',
      'Engineers drew water by canal to supply terracotta piping beneath the marble pools, generating enough hydrostatic pressure to lift jets across 410 historical fountains without pumps.',
      'Behind the carved marble cascade known as Sawan Bhadon, artisans placed recessed niches (chini khanas) meant to hold oil lamps behind falling water—creating flickering reflections accompanied by the soothing echo of monsoon rain.',
    ],
    relatedSiteId: 'shalimar-gardens',
  },
  {
    id: 'makli-stone-lace',
    featured: false,
    category: 'Famous Monuments',
    title: 'Cities of Carved Stone on Makli Hill',
    subtitle: 'Tracing four dynasties of Sindhi craftsmanship across one of the world’s largest historic necropolises.',
    readTime: '5 min read',
    era: '14th–18th century CE',
    imageFile: 'makli-sandstone.jpg',
    imageAlt: 'Carved sandstone mausoleum at Makli Necropolis near Thatta, Sindh',
    paragraphs: [
      'Rising along a limestone ridge overlooking Thatta, Makli Necropolis stretches across roughly ten square kilometers. Across four consecutive dynasties—Samma, Arghun, Tarkhan, and Mughal—rulers, poets, and saints commissioned tombs echoing the evolving cultures of lower Sindh.',
      'Early monuments display honey-colored sandstone covered in geometric lacework and floral bands reminiscent of Gujarati and Sindhi woodcarving. Later structures incorporate deep cobalt and turquoise glazed bricks reflecting Persian tile traditions.',
      'Walking across Makli feels like reading an open-air encyclopedia of South Asian stonework shaped by river trade and centuries of cross-cultural exchange.',
    ],
    relatedSiteId: 'makli-necropolis',
  },
  {
    id: 'living-crafts-lok-virsa',
    featured: false,
    category: 'Cultural Traditions',
    title: 'Preserving Living Crafts at Lok Virsa',
    subtitle: 'Why intangible heritage—woodcarving, embroidery, music, and oral folklore—matters alongside stone monuments.',
    readTime: '4 min read',
    era: '1974–Present',
    imageFile: 'lokvirsa-mural.jpg',
    imageAlt: 'Colorful folk heritage mural outside Lok Virsa Museum, Islamabad',
    paragraphs: [
      'Heritage does not live solely behind glass cases or ancient fortress ramparts; it endures in the hands of weavers, potters, luthiers, carvers, and storytellers. Founded in 1974, Lok Virsa preserves these living traditions from every region of Pakistan.',
      'Inside its Shakarparian galleries, richly carved wooden balconies sit beside Ajrak textiles, Balochi mirror embroidery, Kalash cultural displays, and vibrant truck-art panels.',
      'Documenting these practices safeguards memory for future generations and honors the everyday artistry that binds diverse communities together.',
    ],
    relatedSiteId: 'lok-virsa-museum',
  },
];

export const HISTORICAL_TIMELINE = [
  {
    era: 'c. 2500 BCE',
    title: 'Rise of Mohenjo-Daro',
    text: 'Mature Indus Valley Civilization develops planned brick cities, covered drains, seals, and the Great Bath in Sindh.',
  },
  {
    era: 'c. 6th c. BCE – 5th c. CE',
    title: 'Ancient Taxila & Gandhara',
    text: 'Taxila flourishes as a crossroads of scholarship and Greco-Buddhist sculpture across Mauryan and Kushan periods.',
  },
  {
    era: '14th – 18th Century',
    title: 'Makli Necropolis Dynasties',
    text: 'Samma, Arghun, Tarkhan, and Mughal builders leave behind hundreds of carved stone and glazed-tile tombs in Thatta.',
  },
  {
    era: '1541 – 1548 CE',
    title: 'Fortification of Rohtas',
    text: 'Sher Shah Suri erects over 4 km of massive stone ramparts along the Potohar plateau.',
  },
  {
    era: '1566 – 1673 CE',
    title: 'Mughal Golden Era in Lahore',
    text: 'Lahore Fort is rebuilt in masonry, Shalimar Gardens opens (1642), and Badshahi Mosque is completed (1673).',
  },
  {
    era: '1928 – 2007 CE',
    title: 'Modern Preservation & Landmarks',
    text: 'Taxila Museum opens (1928), Lok Virsa preserves living folk arts (1974), Faisal Mosque (1986) and Pakistan Monument (2007) define Islamabad.',
  },
];
