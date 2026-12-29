// ==========================================================================
// Virtual Museum Tour Data
// Image-based interactive museum tour using ONLY verified, locally stored
// real photographs of actual museums, interiors, galleries, and artifacts.
// Explicitly does NOT claim to be 360-degree imagery or AI reconstructions.
// ==========================================================================

export const VIRTUAL_MUSEUMS = [
  {
    id: 'taxila-tour',
    name: 'Taxila Museum',
    location: 'Taxila, Punjab',
    period: 'Collections: c. 600 BCE – 6th century CE',
    coverFile: 'taxila-museum-1.jpg',
    summary:
      'Step inside authentic gallery photographs of Taxila Museum’s Gandharan Buddhist sculptures, votive stupas, and surrounding monastic ruins.',
    items: [
      {
        id: 'tx-1',
        title: 'Taxila Museum Entrance (1928)',
        period: 'Inaugurated 1928',
        section: 'Museum Architecture',
        file: 'taxila-museum-1.jpg',
        source: 'Local verified heritage archive',
        description:
          'The ashlar limestone museum built under Sir John Marshall to preserve discoveries from ancient Taxila’s urban mounds and monasteries.',
        significance:
          'Anchors a UNESCO World Heritage valley recording exchanges between Persian, Greek, Mauryan, Kushan, and Buddhist traditions.',
      },
      {
        id: 'tx-2',
        title: 'Meditating Buddha (Gandhara Art)',
        period: 'c. 4th century CE (Gandhara Period)',
        section: 'Buddhist Sculpture Gallery',
        file: 'taxila-buddha.jpg',
        source: 'Local verified heritage archive',
        description:
          'Refined Gandharan sculpture portraying the Buddha in deep meditation with naturalistic drapery inspired by Hellenistic artistry.',
        significance:
          'Exemplifies the artistic fusion of classical Mediterranean modeling and South Asian Buddhist iconography.',
      },
      {
        id: 'tx-3',
        title: 'Votive Stupa Inside Taxila Museum',
        period: 'Gandhara Period',
        section: 'Central Sculpture Hall',
        file: 'taxila-stupa-hall.jpg',
        source: 'Local verified heritage archive',
        description:
          'Tall carved votive stupa crowned with stacked stone umbrellas (chattravali) exhibited at the heart of Taxila Museum.',
        significance:
          'Illustrates early South Asian stupa architecture preserved indoors for academic study and visitor access.',
      },
      {
        id: 'tx-4',
        title: 'Stone Reliefs & Sculpture Display Cases',
        period: 'Gandhara Period',
        section: 'Gallery Exhibition',
        file: 'taxila-display.jpg',
        source: 'Local verified heritage archive',
        description:
          'Historic timber-and-glass cabinets preserving seated Buddha figures and carved stone fragments unearthed in the Taxila valley.',
        significance:
          'Documents historic attire, stone craftsmanship, and devotional patronage in ancient Gandhara.',
      },
      {
        id: 'tx-5',
        title: 'Dharmarajika Stupa Ruins',
        period: 'Founded c. 3rd century BCE',
        section: 'Taxila Valley Context',
        file: 'taxila-dharmarajika.jpg',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
        description:
          'Aerial view of the monumental circular stupa in the Taxila valley historically associated with Mauryan Emperor Ashoka.',
        significance:
          'Many reliquaries and stone reliefs displayed in Taxila Museum originate from monastic centers like Dharmarajika.',
      },
      {
        id: 'tx-6',
        title: 'Mohra Moradu Buddhist Monastery',
        period: 'c. 2nd–5th century CE',
        section: 'Taxila Valley Context',
        file: 'taxila-mohra-moradu.jpg',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
        description:
          'Secluded hilltop monastic courtyard nestled in the green hills of ancient Taxila, once home to residential scholar cells.',
        significance:
          'Highlights ancient Taxila’s role as a thriving residential center of scholarship and monastic life.',
      },
    ],
  },
  {
    id: 'lahore-indus-tour',
    name: 'Gandhara Gallery & Indus Valley',
    location: 'Lahore & Mohenjo-Daro Heritage',
    period: 'Indus Valley to Gandhara Era',
    coverFile: 'lahore-museum-gallery.jpg',
    summary:
      'Inspect real photographs of Lahore Museum’s Gandhara Gallery, a carved schist miracle relief, and the excavated ruins of Mohenjo-Daro.',
    items: [
      {
        id: 'lm-1',
        title: 'Lahore Museum Gandhara Gallery',
        period: 'Gandhara Collection',
        section: 'Exhibition Gallery',
        file: 'lahore-museum-gallery.jpg',
        source: 'Local verified heritage archive',
        description:
          'Authentic interior gallery view inside Lahore Museum featuring the reconstructed Sikri Stupa centerpiece alongside carved schist reliefs.',
        significance:
          'Illustrates museum curation, skylighting, and chronological storytelling for Gandharan heritage.',
      },
      {
        id: 'lm-2',
        title: 'Gandhara Relief: Teaching Buddha on Lotus',
        period: 'c. 2nd–4th century CE (Gandhara)',
        section: 'Masterpiece Relief',
        file: 'gandhara-miracle-relief.jpg',
        source: 'Local verified heritage archive',
        description:
          'Finely carved dark-schist stele depicting the Miracle of Shravasti, with the teaching Buddha enthroned on a lotus amid attendant figures.',
        significance:
          'Celebrated example of narrative Gandharan stonework blending devotional symbolism with classical proportion.',
      },
      {
        id: 'lm-3',
        title: 'The Great Bath & Granary Precinct',
        period: 'c. 2500–1900 BCE (Indus Valley)',
        section: 'Mohenjo-Daro Excavations',
        file: 'mohenjo-great-bath.jpg',
        source: 'Harappa.com',
        description:
          'View across the elevated baked-brick Citadel ruins of Mohenjo-Daro showing the Great Bath and Granary foundations.',
        significance:
          'Demonstrates one of the earliest surviving urban planning and water-management systems in human history.',
      },
      {
        id: 'lm-4',
        title: 'Mohenjo-Daro Citadel & Stupa Mound',
        period: 'c. 2500 BCE – 2nd c. CE',
        section: 'Indus Valley Excavations',
        file: 'mohenjo-stupa.jpg',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
        description:
          'Baked-brick walls of the ancient city framed beneath the later Kushan-era Buddhist stupa mound.',
        significance:
          'Records millennia of layered habitation along the fertile lower Indus floodplain.',
      },
    ],
  },
  {
    id: 'lok-virsa-tour',
    name: 'Lok Virsa & Monumental Heritage',
    location: 'Islamabad, Lahore & Thatta',
    period: '14th Century to Contemporary Era',
    coverFile: 'lokvirsa-gate.jpg',
    summary:
      'Discover Lok Virsa Heritage Museum in Islamabad alongside carved Makli stonework, Badshahi Mosque’s frescoed archway, and Lahore Fort.',
    items: [
      {
        id: 'lv-1',
        title: 'Lok Virsa Heritage Museum Main Gate',
        period: 'Expanded 2004 (Institute est. 1974)',
        section: 'Museum Architecture',
        file: 'lokvirsa-gate.jpg',
        source: 'Local verified heritage archive',
        description:
          'Terracotta-toned ceremonial entrance gateway leading into the National Institute of Folk and Traditional Heritage in Islamabad.',
        significance:
          'Preserves living intangible heritage—crafts, costumes, instruments, and oral histories across every province.',
      },
      {
        id: 'lv-2',
        title: 'Lok Virsa Folk Heritage Mural',
        period: 'Contemporary Folk Exhibition',
        section: 'Outdoor Cultural Plaza',
        file: 'lokvirsa-mural.jpg',
        source: 'Local verified heritage archive',
        description:
          'Vibrant exterior mural celebrating Pakistan’s regional music, folk art motifs, and artisanal diversity.',
        significance:
          'Welcomes visitors to an active cultural institution connecting stone history with living communities.',
      },
      {
        id: 'lv-3',
        title: 'Badshahi Mosque Entrance Archway',
        period: '1673 CE (Mughal Era)',
        section: 'Sacred Architecture',
        file: 'badshahi-arch.jpg',
        source: 'Pexels',
        description:
          'Red sandstone gateway richly ornamented with carved floral stucco, calligraphic panels, and vaulted muqarnas frescoes.',
        significance:
          'Showcases monumentality balanced with intricate decorative craft in 17th-century Lahore.',
      },
      {
        id: 'lv-4',
        title: 'Diwan-e-Aam at Lahore Fort',
        period: '17th century CE (Mughal Era)',
        section: 'Royal Architecture',
        file: 'lahore-fort-2.jpg',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
        description:
          'The forty-pillared Hall of Public Audience where Mughal emperors addressed nobles, envoys, and petitioners.',
        significance:
          'Reflects imperial civic architecture integrated into the UNESCO-listed walled citadel of Lahore.',
      },
      {
        id: 'lv-5',
        title: 'Carved Sandstone Wall at Makli',
        period: '14th–18th century CE',
        section: 'Funerary Craftsmanship',
        file: 'makli-carving.jpg',
        source: 'Dept. of Archaeology & Museums, Pakistan (DOAM)',
        description:
          'Precision-sculpted yellow sandstone panels adorned with geometric medallions and floral tracery on Makli Hill.',
        significance:
          'Exemplifies the Sindhi and Gujarati stone-carving synthesis celebrated by UNESCO at Makli Necropolis.',
      },
    ],
  },
];
