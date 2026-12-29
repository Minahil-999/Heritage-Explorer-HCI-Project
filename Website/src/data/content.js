// ==========================================================================
// Shared Categories, Historical Facts & HCI Principles
// ==========================================================================

export const CATEGORIES = [
  { id: 'all', name: 'All Sites', iconName: 'Compass' },
  { id: 'Museums', name: 'Museums', iconName: 'Building2' },
  { id: 'Forts', name: 'Forts', iconName: 'Shield' },
  { id: 'Historical Monuments', name: 'Historical Monuments', iconName: 'Landmark' },
  { id: 'Archaeological Sites', name: 'Archaeological Sites', iconName: 'Sparkles' },
  { id: 'Religious Heritage', name: 'Religious Heritage', iconName: 'Sun' },
  { id: 'Cultural Heritage', name: 'Cultural Heritage', iconName: 'Palette' },
];

export const HISTORICAL_FACTS = [
  {
    number: '4,500+',
    title: 'Years of Urban Planning',
    text: 'Mohenjo-Daro’s grid streets and covered brick drains showcase advanced Bronze Age civic engineering from c. 2500 BCE.',
  },
  {
    number: '6',
    title: 'UNESCO Heritage Sites',
    text: 'Discover Lahore Fort, Shalimar Gardens, Mohenjo-Daro, Taxila’s archaeological valley, Rohtas Fort, and Makli Necropolis.',
  },
  {
    number: '410',
    title: 'Historic Fountains',
    text: 'Shalimar Gardens utilizes gravity-fed Mughal water engineering across three descending terraces.',
  },
  {
    number: '4 km+',
    title: 'Fortified Ramparts',
    text: 'Rohtas Fort’s massive stone walls and 68 semi-circular bastions were never conquered by military siege.',
  },
];

export const HCI_PRINCIPLES = [
  {
    title: 'Consistency',
    description:
      'Exact heritage palette, serif/sans typography hierarchy, card grids, icon style, and top navigation remain unified across all 12+ routes.',
  },
  {
    title: 'Visibility of System Status',
    description:
      'Live favorites counter badge, toast alerts, quiz progress bar, password strength meter, and active route highlighting keep users informed.',
  },
  {
    title: 'User Control & Freedom',
    description:
      'Users can edit or delete visit plans, remove favorites, dismiss lightboxes with Escape, navigate backward easily, and log out safely.',
  },
  {
    title: 'Error Prevention',
    description:
      'Inline form validation prevents incomplete submissions, and accessible confirmation dialogs guard destructive actions like deletes and resets.',
  },
  {
    title: 'Recognition Rather Than Recall',
    description:
      'Clear Lucide icons, authentic thumbnails, visible navigation labels, category chips, and synced map listings reduce memory load.',
  },
  {
    title: 'Accessibility & Contrast',
    description:
      'Semantic HTML landmarks, skip-to-content link, keyboard focus rings, ARIA labels, descriptive alt text, and optional large-text reading mode.',
  },
];
