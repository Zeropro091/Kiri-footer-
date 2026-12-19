export type ArchipelagoRegion = 'all' | 'west' | 'central' | 'east';

export interface CommunityChapter {
  id: string;
  city: string;
  island: string;
  region: Exclude<ArchipelagoRegion, 'all'>;
  natureMotif: string;
  cityFocus: string;
  gatheringSchedule: string;
  coordinates: string;
  members: number;
  /** Percentage position over the 16:9 illustrated map of Indonesia */
  pinX: number;
  pinY: number;
  tooltipPlacement?: 'left' | 'right' | 'top' | 'bottom';
  summary: string;
  nextGathering: string;
}

export interface DirectoryEntry {
  id: string;
  label: string;
  section: 'Community' | 'Nature & Cities' | 'Connect';
  summary: string;
  detail: string;
}

export interface MembershipRecord {
  email: string;
  chapterId: string;
  joinedAt: string;
}

export const INDONESIA_CHAPTERS: CommunityChapter[] = [
  {
    id: 'medan',
    city: 'Medan',
    island: 'North Sumatra',
    region: 'west',
    natureMotif: 'Leuser rainforest & highland coffee groves',
    cityFocus: 'Heritage shophouses & roastery mornings',
    gatheringSchedule: 'Second Saturday · 08:00 WIB',
    coordinates: '3.5952° N · 98.6722° E',
    members: 418,
    pinX: 11.4,
    pinY: 41.2,
    summary:
      'Neighbors linking old-town Kesawan reading walks with smallholder reforestation conversations outside the city.',
    nextGathering: 'Botanical sketching & kopi pagi walk',
  },
  {
    id: 'jakarta',
    city: 'Jakarta',
    island: 'West Java',
    region: 'west',
    natureMotif: 'Coastal mangroves & shaded urban parks',
    cityFocus: 'Civic design, Monas walks & public libraries',
    gatheringSchedule: 'First Saturday · 07:30 WIB',
    coordinates: '6.2088° S · 106.8456° E',
    members: 1140,
    pinX: 26.2,
    pinY: 67.2,
    tooltipPlacement: 'bottom',
    summary:
      'Our founding urban circle bringing architects, cyclists, and urban gardeners together to reclaim quiet green pockets in the capital.',
    nextGathering: 'City-to-mangrove dawn bike ride',
  },
  {
    id: 'yogyakarta',
    city: 'Yogyakarta',
    island: 'Central Java',
    region: 'central',
    natureMotif: 'Merapi volcanic slopes & village courtyards',
    cityFocus: 'Handmade print, craft collectives & tea houses',
    gatheringSchedule: 'Every third Sunday · 09:00 WIB',
    coordinates: '7.7956° S · 110.3695° E',
    members: 785,
    pinX: 34.4,
    pinY: 71.5,
    summary:
      'Artists, educators, and growers meeting between studio courtyards and misty foothill rice fields to share tools and skills.',
    nextGathering: 'Natural dye & block-print open table',
  },
  {
    id: 'balikpapan',
    city: 'Balikpapan',
    island: 'East Kalimantan',
    region: 'central',
    natureMotif: 'Dipterocarp canopy & bay mangrove boardwalks',
    cityFocus: 'Coastal neighborhoods & watershed care',
    gatheringSchedule: 'Last Saturday · 07:00 WITA',
    coordinates: '1.2379° S · 116.8529° E',
    members: 362,
    pinX: 46.8,
    pinY: 43.2,
    summary:
      'A growing Borneo circle documenting native canopy species alongside practical urban composting and neighborhood drainage projects.',
    nextGathering: 'Canopy walk & river plastic audit',
  },
  {
    id: 'bali',
    city: 'Ubud & Denpasar',
    island: 'Bali',
    region: 'central',
    natureMotif: 'Subak terraced rice fields & tidal shores',
    cityFocus: 'Community banjar spaces & slow studios',
    gatheringSchedule: 'First Sunday · 08:30 WITA',
    coordinates: '8.5069° S · 115.2625° E',
    members: 894,
    pinX: 44.3,
    pinY: 74.6,
    summary:
      'Connecting Denpasar designers with Gianyar growers around shared seed libraries, water stewardship, and long-table lunches.',
    nextGathering: 'Subak irrigation walk & seed swap',
  },
  {
    id: 'makassar',
    city: 'Makassar',
    island: 'South Sulawesi',
    region: 'central',
    natureMotif: 'Karst highlands & island reef channels',
    cityFocus: 'Harbor piers, Phinisi craft & evening forums',
    gatheringSchedule: 'Second Friday · 16:30 WITA',
    coordinates: '5.1477° S · 119.4327° E',
    members: 512,
    pinX: 54.0,
    pinY: 59.0,
    summary:
      'Port-side storytelling and weekend coastal outings celebrating maritime heritage and sustainable island travel across Sulawesi.',
    nextGathering: 'Sunset harbor talk & maritime archive',
  },
  {
    id: 'ambon',
    city: 'Ambon',
    island: 'Maluku',
    region: 'east',
    natureMotif: 'Spice hills, clove groves & Banda Sea coves',
    cityFocus: 'Acoustic circles & harborfront markets',
    gatheringSchedule: 'Third Saturday · 15:30 WIT',
    coordinates: '3.6954° S · 128.1814° E',
    members: 329,
    pinX: 73.6,
    pinY: 54.2,
    summary:
      'Musicians, fishers, and writers gathering by the bay to map heirloom nutmeg gardens and keep coastal oral histories alive.',
    nextGathering: 'Market spice tasting & bay cleanup',
  },
  {
    id: 'jayapura',
    city: 'Jayapura',
    island: 'Papua',
    region: 'east',
    natureMotif: 'Cyclops cloud forest & emerald lagoon reefs',
    cityFocus: 'Youth libraries & hillside community halls',
    gatheringSchedule: 'Last Sunday · 08:00 WIT',
    coordinates: '2.5916° S · 140.6690° E',
    members: 380,
    pinX: 90.6,
    pinY: 54.8,
    tooltipPlacement: 'left',
    summary:
      'Our easternmost circle pairing ridge-line birdwatching and reef literacy with weekend reading tables for students and elders.',
    nextGathering: 'Ridge dawn listen & zine workshop',
  },
];

export const DIRECTORY_LINKS: DirectoryEntry[] = [
  {
    id: 'local-circles',
    label: 'Local Circles',
    section: 'Community',
    summary: 'Eight city-and-nature circles meeting every month.',
    detail:
      'Each Ruang Nusantara circle is volunteer-led and free to attend. Gatherings rotate between neighborhood city spaces and nearby parks, bays, or foothills.',
  },
  {
    id: 'gathering-calendar',
    label: 'Gathering Calendar',
    section: 'Community',
    summary: 'Morning walks, open tables, and stewardship days.',
    detail:
      'Most circles meet on the first or second weekend of the month. Subscribe to the dispatch above to receive your chosen city calendar before each gathering.',
  },
  {
    id: 'member-stories',
    label: 'Member Stories',
    section: 'Community',
    summary: 'Dispatches written by members across the islands.',
    detail:
      'Quarterly essays pair architectural photography from dense Indonesian cities with field notes from local river, garden, and reef caretakers.',
  },
  {
    id: 'guidelines',
    label: 'Community Guidelines',
    section: 'Community',
    summary: 'Shared etiquette for kind, grounded gatherings.',
    detail:
      'Bring your own tumbler, leave parks and studios cleaner than we found them, credit local craftspeople, and keep conversations welcoming to newcomers.',
  },
  {
    id: 'urban-gardens',
    label: 'Urban Gardens',
    section: 'Nature & Cities',
    summary: 'Shared seed banks and courtyard beds in dense districts.',
    detail:
      'From Jakarta rooftops to Yogyakarta kampung alleys, our circles maintain neighborhood planters stocked with native herbs, shade trees, and compost bins.',
  },
  {
    id: 'coastal-care',
    label: 'Coastal Cleanups',
    section: 'Nature & Cities',
    summary: 'Quarterly mangrove plantings and harbor audits.',
    detail:
      'Coastal hubs in Jakarta, Balikpapan, Bali, Makassar, Ambon, and Jayapura partner with local fisher groups to track debris and restore shoreline vegetation.',
  },
  {
    id: 'architecture-walks',
    label: 'Architecture Walks',
    section: 'Nature & Cities',
    summary: 'Quiet morning strolls through civic and vernaculuar streets.',
    detail:
      'We study tropical shade, rainwater courtyards, shophouse breeze blocks, and public transit links that help cities breathe alongside surrounding landscapes.',
  },
  {
    id: 'field-journal',
    label: 'Field Journal',
    section: 'Nature & Cities',
    summary: 'Printed seasonal notes on flora, transit, and craft.',
    detail:
      'Printed twice a year on warm uncoated paper using soy-based sage and forest inks, distributed freely at member meetups and independent bookshops.',
  },
  {
    id: 'start-chapter',
    label: 'Start a Chapter',
    section: 'Connect',
    summary: 'Bring a Ruang Nusantara circle to your town.',
    detail:
      'Three curious neighbors are enough to begin. We share a simple gathering checklist, seed-fund contacts for coffee and tools, and welcome new islands warmly.',
  },
  {
    id: 'host-gathering',
    label: 'Host a Gathering',
    section: 'Connect',
    summary: 'Open your courtyard, bookshop, or garden shed.',
    detail:
      'Cafés, libraries, and neighborhood halls regularly host our Sunday sketching sessions, film evenings, and repair tables at no ticket cost.',
  },
  {
    id: 'partners',
    label: 'Partnerships',
    section: 'Connect',
    summary: 'Collaborate with regional nonprofits and studios.',
    detail:
      'We work alongside independent botanists, public libraries, and small urban studios rather than corporate sponsorships to stay rooted in community needs.',
  },
  {
    id: 'contact',
    label: 'Contact Us',
    section: 'Connect',
    summary: 'Write to the archipelago stewardship desk.',
    detail:
      'Reach us anytime at hello@ruangnusantara.org or drop by the monthly Jakarta open table at Taman Suropati on the first Saturday of each month.',
  },
];

export const REGION_OPTIONS: { id: ArchipelagoRegion; label: string }[] = [
  { id: 'all', label: 'All regions' },
  { id: 'west', label: 'West' },
  { id: 'central', label: 'Central' },
  { id: 'east', label: 'East' },
];

export function filterChaptersByRegion(
  chapters: CommunityChapter[],
  region: ArchipelagoRegion
): CommunityChapter[] {
  if (region === 'all') {
    return chapters;
  }
  return chapters.filter((chapter) => chapter.region === region);
}

export function getTotalMembers(chapters: CommunityChapter[]): number {
  return chapters.reduce((sum, chapter) => sum + chapter.members, 0);
}

export function formatMemberCount(count: number): string {
  return count.toLocaleString('en-US');
}

export function validateCommunityEmail(rawEmail: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = rawEmail.trim().toLowerCase();
  if (!normalized) {
    return {
      valid: false,
      normalized,
      error: 'Please enter your email address to join the dispatch.',
    };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter a valid email address (for example, name@example.com).',
    };
  }
  return { valid: true, normalized };
}

export function findChapterById(
  chapters: CommunityChapter[],
  id: string
): CommunityChapter | undefined {
  return chapters.find((chapter) => chapter.id === id);
}
