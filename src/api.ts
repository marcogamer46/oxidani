import {
  AnimeDetails,
  AnimeSummary,
  AudioMode,
  EpisodeItem,
  HistoryEntry,
  PlayResult,
  SearchFilters,
  UserSettings,
  VideoQuality,
} from './types';
import {generateBannerSvg, generatePosterSvg} from './utils/artwork';

const SETTINGS_KEY = 'oxidani_settings_v1';
const HISTORY_KEY = 'oxidani_history_v1';
const WATCHED_KEY = 'oxidani_watched_v1';

const FEATURED_ART: Record<string, {cover?: string; banner?: string}> = {
  'iron-horizon': {
    banner: '/src/assets/images/hero_mecha_dusk_1796603111444.jpg',
    cover: '/src/assets/images/poster_orbital_drifter_1796603112548.jpg',
  },
  'monorail-nocturne': {
    banner: '/src/assets/images/hero_cyber_rain_1796603111342.jpg',
  },
  'maple-blade-chronicles': {
    cover: '/src/assets/images/poster_samurai_autumn_1796603112305.jpg',
  },
  'astrolabe-archive': {
    cover: '/src/assets/images/poster_alchemist_study_1796603112577.jpg',
  },
  'solaris-salvage-corps': {
    cover: '/src/assets/images/poster_orbital_drifter_1796603112548.jpg',
    banner: '/src/assets/images/hero_mecha_dusk_1796603111444.jpg',
  },
  'moss-lantern-tales': {
    cover: '/src/assets/images/poster_shrine_spirit_1796603113449.jpg',
    banner: '/src/assets/images/hero_cyber_rain_1796603111342.jpg',
  },
};

function sleep(minMs = 310, maxMs = 640): Promise<void> {
  const delay = Math.floor(minMs + Math.random() * (maxMs - minMs));
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function buildAnime(
  raw: Omit<AnimeDetails, 'coverUrl' | 'bannerUrl'> & {code: string}
): AnimeDetails {
  const featured = FEATURED_ART[raw.id];
  return {
    ...raw,
    coverUrl: featured?.cover ?? generatePosterSvg(raw.id, raw.code),
    bannerUrl: featured?.banner ?? generateBannerSvg(raw.id),
  };
}

const CATALOG: AnimeDetails[] = [
  buildAnime({
    id: 'iron-horizon',
    code: 'OX-01',
    title: 'Iron Horizon: Twilight Frame',
    romajiTitle: 'Tetsu no Chiheisen',
    genres: ['Mecha', 'Drama', 'Sci-Fi'],
    score: 9.1,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 24,
    episodesAired: 11,
    studio: 'Studio Kagerou',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Post-War', 'Real Robot', 'Atmospheric'],
    synopsis:
      'Ten years after the Orbital Accord collapsed, salvage pilot Renji Kuroda pilots a rusted Type-07 frame across flooded wards of Neo-Kobe, uncovering encrypted telemetry from a sister unit that vanished during the final ceasefire.',
  }),
  buildAnime({
    id: 'monorail-nocturne',
    code: 'OX-02',
    title: 'Monorail Nocturne 1998',
    romajiTitle: 'Yoru no Monoreeru',
    genres: ['Mystery', 'Psychological', 'Sci-Fi'],
    score: 8.9,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 9,
    studio: 'Madhouse Lab',
    durationMinutes: 23,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Cyberpunk', 'Noir', 'Detective'],
    synopsis:
      'Every midnight, an unscheduled elevated train glides above the canal district, carrying passengers whose memories were overwritten by municipal firmware. Transit investigator Nao Tachibana boards car four to trace a ghost signal.',
  }),
  buildAnime({
    id: 'maple-blade-chronicles',
    code: 'OX-03',
    title: 'Maple Blade Chronicles',
    romajiTitle: 'Momiji no Katana',
    genres: ['Action', 'Adventure', 'Drama'],
    score: 8.8,
    year: 2025,
    season: 'Fall',
    status: 'FINISHED',
    episodesTotal: 26,
    episodesAired: 26,
    studio: 'Manglobe Works',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Samurai', 'Road Trip', 'Swordplay'],
    synopsis:
      'Along the cedar highways of late autumn Edo, a disgraced ferryman and a blind shamisen player escort a forged lacquer box across seven provinces while pursued by temple auditors.',
  }),
  buildAnime({
    id: 'astrolabe-archive',
    code: 'OX-04',
    title: 'The Astrolabe Archive',
    romajiTitle: 'Tenmonkan no Shoko',
    genres: ['Fantasy', 'Mystery', 'Slice of Life'],
    score: 8.7,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 13,
    episodesAired: 8,
    studio: 'Kyoto Atelier',
    durationMinutes: 24,
    format: 'TV',
    source: 'Light Novel',
    hasDub: false,
    tags: ['Alchemy', 'Libraries', 'Slow Burn'],
    synopsis:
      'In a subterranean library powered by brass waterwheels, junior archivist Linnea catalogs forbidden star charts that subtly alter the weather outside whenever a page is misfiled.',
  }),
  buildAnime({
    id: 'solaris-salvage-corps',
    code: 'OX-05',
    title: 'Solaris Salvage Corps',
    romajiTitle: 'Kido Kaishu-tai',
    genres: ['Sci-Fi', 'Drama', 'Slice of Life'],
    score: 9.0,
    year: 2024,
    season: 'Spring',
    status: 'FINISHED',
    episodesTotal: 26,
    episodesAired: 26,
    studio: 'Sunrise Unit 8',
    durationMinutes: 25,
    format: 'TV',
    source: 'Manga',
    hasDub: true,
    tags: ['Hard Sci-Fi', 'Orbital', 'Workplace'],
    synopsis:
      'Working minimum-wage shifts at 400 kilometers altitude, the crew of Debris Tug Seven haul derelict satellites out of commercial lanes before solar storms turn bolts into shrapnel.',
  }),
  buildAnime({
    id: 'moss-lantern-tales',
    code: 'OX-06',
    title: 'Moss & Paper Lanterns',
    romajiTitle: 'Koke to Chochin',
    genres: ['Supernatural', 'Slice of Life', 'Mystery'],
    score: 8.9,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 10,
    studio: 'Artland North',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Folklore', 'Episodic', 'Mountain'],
    synopsis:
      'When autumn fog settles over the cedar passes of Nagano, wandering apothecary Saku tends to villagers haunted by forgotten mountain vows and lantern spirits.',
  }),
  buildAnime({
    id: 'amber-protocol',
    code: 'OX-07',
    title: 'Amber Protocol',
    romajiTitle: 'Kohaku Purotokoru',
    genres: ['Sci-Fi', 'Action', 'Psychological'],
    score: 8.5,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 24,
    episodesAired: 10,
    studio: 'Production I.G.9',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Netrunner', 'Espionage', 'Tactical'],
    synopsis:
      'After an analog blackout isolates Hokkaido, a pair of kernel auditors race through copper-wire exchanges to stop a dormant routing worm from wiping civic ledgers.',
  }),
  buildAnime({
    id: 'cinder-foundry',
    code: 'OX-08',
    title: 'Cinder Foundry Zero',
    romajiTitle: 'Hai no Seitetsujo',
    genres: ['Action', 'Mecha', 'Drama'],
    score: 8.4,
    year: 2026,
    season: 'Summer',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'Trigger Forge',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Industrial', 'Mecha', 'Rebellion'],
    synopsis:
      'Apprentice welders inside an orbital smelter retrofit cargo loaders into armored rigs when their syndicate cancels return shuttles to Earth.',
  }),
  buildAnime({
    id: 'vermilion-telegraph',
    code: 'OX-09',
    title: 'The Vermilion Telegraph',
    romajiTitle: 'Shu no Denshin',
    genres: ['Drama', 'Mystery', 'Slice of Life'],
    score: 8.6,
    year: 2025,
    season: 'Spring',
    status: 'FINISHED',
    episodesTotal: 13,
    episodesAired: 13,
    studio: 'P.A. Works East',
    durationMinutes: 24,
    format: 'TV',
    source: 'Light Novel',
    hasDub: true,
    tags: ['Historical', 'Letters', 'Railways'],
    synopsis:
      'In a seaside telegraph office during the 1920s, two operators decode unsent Morse drafts left behind by departing merchant crews.',
  }),
  buildAnime({
    id: 'kurogane-courier',
    code: 'OX-10',
    title: 'Kurogane Courier Service',
    romajiTitle: 'Kurogane Bin',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    score: 8.3,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 7,
    studio: 'Bones Studio B',
    durationMinutes: 23,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Dieselpunk', 'Airship', 'Delivery'],
    synopsis:
      'Flying an armored twin-propeller courier plane over storm-locked archipelagos, Mika delivers physical magnetic tapes that governments refuse to transmit by radio.',
  }),
  buildAnime({
    id: 'silent-cartographer',
    code: 'OX-11',
    title: 'Silent Cartographer',
    romajiTitle: 'Shizuka na Chizushi',
    genres: ['Adventure', 'Fantasy', 'Drama'],
    score: 8.8,
    year: 2025,
    season: 'Winter',
    status: 'FINISHED',
    episodesTotal: 24,
    episodesAired: 24,
    studio: 'Wit Atelier',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: true,
    tags: ['Exploration', 'Worldbuilding', 'Atmospheric'],
    synopsis:
      'Armed only with surveying transits and charcoal paper, a guild expedition maps a shifting continental shelf that rises from the sea once every century.',
  }),
  buildAnime({
    id: 'rain-over-akihabara',
    code: 'OX-12',
    title: 'Rain Over Old Akihabara',
    romajiTitle: 'Kyu-Akiba no Ame',
    genres: ['Slice of Life', 'Drama', 'Mystery'],
    score: 8.2,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 9,
    studio: 'Doga Kobo',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: false,
    tags: ['Retro Tech', 'Audio', 'Neighborhood'],
    synopsis:
      'A college dropout running a two-tatami vacuum-tube repair stall beneath the train tracks begins receiving unmarked cassette tapes recorded in 1989.',
  }),
  buildAnime({
    id: 'vesper-squadron',
    code: 'OX-13',
    title: 'Vesper Squadron: Red Dust',
    romajiTitle: 'Yoi no Chutai',
    genres: ['Action', 'Mecha', 'Sci-Fi'],
    score: 8.5,
    year: 2024,
    season: 'Fall',
    status: 'FINISHED',
    episodesTotal: 25,
    episodesAired: 25,
    studio: 'Orange CG',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Mars', 'Military', 'Squadron'],
    synopsis:
      'Stationed along the Tharsis canyon wall, a reconnaissance lance defends water-ice convoys using thermal-masked bipedal scouts.',
  }),
  buildAnime({
    id: 'paper-crane-clinic',
    code: 'OX-14',
    title: 'Paper Crane Night Clinic',
    romajiTitle: 'Orizuru Yakan Shinryojo',
    genres: ['Supernatural', 'Drama', 'Slice of Life'],
    score: 8.4,
    year: 2025,
    season: 'Summer',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'Brain Base',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Folklore', 'Medicine', 'Nocturnal'],
    synopsis:
      'Open only between midnight and 4:00 AM, a back-alley clinic treats insomnia, memory bleed, and spectral ailments for the city’s night-shift workers.',
  }),
  buildAnime({
    id: 'glass-kiln-apprentice',
    code: 'OX-15',
    title: 'Glass Kiln Apprentice',
    romajiTitle: 'Garasu Gama no Deshi',
    genres: ['Slice of Life', 'Drama'],
    score: 8.1,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 6,
    studio: 'CloverWorks',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Craft', 'Coastal', 'Coming of Age'],
    synopsis:
      'After relocating to a windswept Seto Inland Sea island, Haruka learns blown-glass optics from a taciturn craftsman supplying coastal lighthouses.',
  }),
  buildAnime({
    id: 'terminal-echoes',
    code: 'OX-16',
    title: 'Terminal Echoes',
    romajiTitle: 'Taaninaru Zankyo',
    genres: ['Psychological', 'Sci-Fi', 'Mystery'],
    score: 8.9,
    year: 2023,
    season: 'Fall',
    status: 'FINISHED',
    episodesTotal: 13,
    episodesAired: 13,
    studio: 'Triangle Staff',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['90s Vibe', 'UNIX', 'Existential'],
    synopsis:
      'An introvert high-schooler assembling a custom BSD workstation discovers an undocumented daemon running across neighborhood powerlines.',
  }),
  buildAnime({
    id: 'cedar-valley-rail',
    code: 'OX-17',
    title: 'Cedar Valley Local Line',
    romajiTitle: 'Sugi-dani Tetsudo',
    genres: ['Slice of Life', 'Adventure'],
    score: 8.0,
    year: 2026,
    season: 'Spring',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'Silver Link',
    durationMinutes: 23,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Rural', 'Trains', 'Iyashikei'],
    synopsis:
      'Following a single-car diesel railcar along fourteen mountain stations, each episode chronicles a different commuter during the final year before automation.',
  }),
  buildAnime({
    id: 'ash-and-halberd',
    code: 'OX-18',
    title: 'Ash & Halberd',
    romajiTitle: 'Hai to Senpu',
    genres: ['Action', 'Fantasy', 'Drama'],
    score: 8.6,
    year: 2025,
    season: 'Fall',
    status: 'FINISHED',
    episodesTotal: 24,
    episodesAired: 24,
    studio: 'MAPPA North',
    durationMinutes: 24,
    format: 'TV',
    source: 'Light Novel',
    hasDub: true,
    tags: ['Dark Fantasy', 'Mercenaries', 'Siege'],
    synopsis:
      'Hired to hold an iron toll-bridge through a three-month winter siege, a depleted pike company uncovers why neither empire wants the pass opened.',
  }),
  buildAnime({
    id: 'lagrange-seven',
    code: 'OX-19',
    title: 'Lagrange Seven Drift',
    romajiTitle: 'Raguranju Nana',
    genres: ['Sci-Fi', 'Mecha', 'Adventure'],
    score: 8.4,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 24,
    episodesAired: 11,
    studio: 'Khara Annex',
    durationMinutes: 25,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Space Colony', 'Pilots', 'Politics'],
    synopsis:
      'When an agrarian cylinder at Lagrange Point 7 declares tariff independence, rookie tug pilots become unwilling escorts for diplomatic icebreakers.',
  }),
  buildAnime({
    id: 'saffron-alchemist',
    code: 'OX-20',
    title: 'The Saffron Alchemist',
    romajiTitle: 'Safuran no Renkinjutsushi',
    genres: ['Fantasy', 'Adventure', 'Slice of Life'],
    score: 8.3,
    year: 2025,
    season: 'Winter',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'A-1 Pictures',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: true,
    tags: ['Botanical', 'Travel', 'Cooking'],
    synopsis:
      'A wandering spice-apothecary trades fever tinctures and preserved citrus across mountain caravan posts while searching for a lost botanical ledger.',
  }),
  buildAnime({
    id: 'cobalt-deep',
    code: 'OX-21',
    title: 'Cobalt Deep: Trench 09',
    romajiTitle: 'Shinkai Kyugo',
    genres: ['Mystery', 'Sci-Fi', 'Psychological'],
    score: 8.7,
    year: 2024,
    season: 'Summer',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'Satelight',
    durationMinutes: 24,
    format: 'ONA',
    source: 'Original',
    hasDub: true,
    tags: ['Submarine', 'Claustrophobic', 'Sonar'],
    synopsis:
      'At 6,000 meters below the Kuril Trench, a three-person bathyscaphe crew intercepts rhythmic sonar echoes matching an expedition lost in 1974.',
  }),
  buildAnime({
    id: 'tangerine-radio',
    code: 'OX-22',
    title: 'Tangerine Pirate Radio',
    romajiTitle: 'Mikan FM',
    genres: ['Slice of Life', 'Drama'],
    score: 8.2,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 8,
    studio: 'Science SARU',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: false,
    tags: ['Music', 'Youth', 'Broadcast'],
    synopsis:
      'From a rusted orchard shed overlooking Ehime bay, four students run a low-wattage midnight FM station playing indie vinyl and reading anonymous town confessions.',
  }),
  buildAnime({
    id: 'obsidian-go-club',
    code: 'OX-23',
    title: 'Obsidian Go Club',
    romajiTitle: 'Kokuyo Igo-bu',
    genres: ['Drama', 'Slice of Life', 'Psychological'],
    score: 8.5,
    year: 2025,
    season: 'Spring',
    status: 'FINISHED',
    episodesTotal: 24,
    episodesAired: 24,
    studio: 'Pierrot Plus',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Board Game', 'Strategy', 'Rivalry'],
    synopsis:
      'A high-school Go prodigy forced to play blindfolded exhibition matches in underground parlors joins a failing school club to relearn patience.',
  }),
  buildAnime({
    id: 'thunderhead-express',
    code: 'OX-24',
    title: 'Thunderhead Express',
    romajiTitle: 'Nyudogumo Tokkyu',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    score: 8.1,
    year: 2023,
    season: 'Summer',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'Kinema Citrus',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Weather', 'Aircraft', 'Action'],
    synopsis:
      'Cloud-seeding pilots fly reinforced biplanes into monsoon supercells to divert hailstorms away from floating rice terraces.',
  }),
  buildAnime({
    id: 'rust-halo-movie',
    code: 'OX-25',
    title: 'Rust Halo: The Last Relay',
    romajiTitle: 'Sabi no Korin',
    genres: ['Sci-Fi', 'Drama', 'Mecha'],
    score: 9.2,
    year: 2025,
    season: 'Fall',
    status: 'FINISHED',
    episodesTotal: 1,
    episodesAired: 1,
    studio: 'Production I.G.9',
    durationMinutes: 118,
    format: 'MOVIE',
    source: 'Original',
    hasDub: true,
    tags: ['Feature Film', 'Mecha', 'Masterpiece'],
    synopsis:
      'A feature-length chronicle of the final relay crew stationed aboard an orbital mirror array as they burn remaining thruster fuel to save a darkened hemisphere.',
  }),
  buildAnime({
    id: 'brass-pendulum',
    code: 'OX-26',
    title: 'The Brass Pendulum',
    romajiTitle: 'Shinchu no Furiko',
    genres: ['Mystery', 'Supernatural', 'Drama'],
    score: 8.4,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 9,
    studio: 'Shaft Works',
    durationMinutes: 24,
    format: 'TV',
    source: 'Light Novel',
    hasDub: false,
    tags: ['Clockwork', 'Detective', 'Occult'],
    synopsis:
      'Whenever an antique pendulum clock stops at 3:14 in old Kyoto townhouses, horologist Jinpei is summoned to wind back whatever memory got trapped inside the escapement.',
  }),
  buildAnime({
    id: 'bamboo-fog-duelist',
    code: 'OX-27',
    title: 'Bamboo Fog Duelist',
    romajiTitle: 'Takekiri no Kenshi',
    genres: ['Action', 'Drama'],
    score: 8.7,
    year: 2022,
    season: 'Autumn' as 'Fall',
    status: 'FINISHED',
    episodesTotal: 13,
    episodesAired: 13,
    studio: 'Ufotable Forge',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: true,
    tags: ['Kenjutsu', 'Historical', 'Minimalist'],
    synopsis:
      'Set across twelve winter mornings in a remote mountain dojo, an aging swordmaster faces twelve former disciples seeking closure.',
  }),
  buildAnime({
    id: 'copper-wire-summer',
    code: 'OX-28',
    title: 'Copper Wire Summer',
    romajiTitle: 'Dosen no Natsu',
    genres: ['Slice of Life', 'Sci-Fi', 'Adventure'],
    score: 8.0,
    year: 2024,
    season: 'Summer',
    status: 'FINISHED',
    episodesTotal: 12,
    episodesAired: 12,
    studio: 'CoMix Wave',
    durationMinutes: 23,
    format: 'TV',
    source: 'Original',
    hasDub: false,
    tags: ['Ham Radio', 'Summer', 'Nostalgia'],
    synopsis:
      'Three middle-school ham radio enthusiasts string an antenna across an abandoned dam and make contact with a weather buoy drifting in the North Pacific.',
  }),
  buildAnime({
    id: 'crimson-dockyard',
    code: 'OX-29',
    title: 'Crimson Dockyard',
    romajiTitle: 'Akane Zosenjo',
    genres: ['Action', 'Drama', 'Mecha'],
    score: 8.3,
    year: 2026,
    season: 'Winter',
    status: 'FINISHED',
    episodesTotal: 24,
    episodesAired: 24,
    studio: 'Sunrise Unit 8',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: true,
    tags: ['Naval', 'Labor', 'Heavy Iron'],
    synopsis:
      'Drydock riggers in port city Kure unionize to salvage an amphibious carrier before corporate liquidators scuttle the harbor.',
  }),
  buildAnime({
    id: 'north-star-conservatory',
    code: 'OX-30',
    title: 'North Star Conservatory',
    romajiTitle: 'Hokuto Ongakuin',
    genres: ['Drama', 'Slice of Life'],
    score: 8.5,
    year: 2025,
    season: 'Winter',
    status: 'FINISHED',
    episodesTotal: 13,
    episodesAired: 13,
    studio: 'Kyoto Atelier',
    durationMinutes: 24,
    format: 'TV',
    source: 'Original',
    hasDub: false,
    tags: ['Jazz', 'Cello', 'Winter'],
    synopsis:
      'Inside a snowbound Sapporo conservatory, a classical cellist and a smoky-bar upright bassist trade scores ahead of the midwinter recital.',
  }),
  buildAnime({
    id: 'pale-eclipse-knight',
    code: 'OX-31',
    title: 'Pale Eclipse Knight',
    romajiTitle: 'Usushoku no Kishi',
    genres: ['Fantasy', 'Action', 'Mystery'],
    score: 8.6,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 24,
    episodesAired: 10,
    studio: 'Wit Atelier',
    durationMinutes: 24,
    format: 'TV',
    source: 'Light Novel',
    hasDub: true,
    tags: ['Knights', 'Astral', 'Intrigue'],
    synopsis:
      'During a seven-year solar eclipse, border knight Aldous escorts a mute astronomer through flooded citadel ruins to relight the southern beacon.',
  }),
  buildAnime({
    id: 'amber-tea-automaton',
    code: 'OX-32',
    title: 'The Amber Tea Automaton',
    romajiTitle: 'Kohakucha no Karakuri',
    genres: ['Slice of Life', 'Fantasy', 'Supernatural'],
    score: 8.4,
    year: 2026,
    season: 'Fall',
    status: 'AIRING',
    episodesTotal: 12,
    episodesAired: 8,
    studio: 'J.C. Staff',
    durationMinutes: 24,
    format: 'TV',
    source: 'Manga',
    hasDub: false,
    tags: ['Tea House', 'Clockwork', 'Gentle'],
    synopsis:
      'Inherited alongside a Kyoto machiya teahouse, a century-old brass automaton brews oolong only for guests who arrive carrying unspoken regrets.',
  }),
];

const DEFAULT_SETTINGS: UserSettings = {
  defaultQuality: '1080p',
  defaultMode: 'sub',
  mpvPath: '/usr/bin/mpv',
  extraMpvFlags: '--hwdec=auto --osd-bar=no --sub-font="JetBrains Mono"',
  autoMarkWatched: true,
};

const DEFAULT_HISTORY: HistoryEntry[] = [
  {
    animeId: 'iron-horizon',
    title: 'Iron Horizon: Twilight Frame',
    romajiTitle: 'Tetsu no Chiheisen',
    coverUrl: CATALOG[0].coverUrl,
    genres: CATALOG[0].genres,
    score: CATALOG[0].score,
    episode: 7,
    episodesTotal: 24,
    progressPercent: 64,
    watchedAt: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    mode: 'sub',
    quality: '1080p',
  },
  {
    animeId: 'monorail-nocturne',
    title: 'Monorail Nocturne 1998',
    romajiTitle: 'Yoru no Monoreeru',
    coverUrl: CATALOG[1].coverUrl,
    genres: CATALOG[1].genres,
    score: CATALOG[1].score,
    episode: 5,
    episodesTotal: 12,
    progressPercent: 82,
    watchedAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    mode: 'sub',
    quality: '1080p',
  },
  {
    animeId: 'maple-blade-chronicles',
    title: 'Maple Blade Chronicles',
    romajiTitle: 'Momiji no Katana',
    coverUrl: CATALOG[2].coverUrl,
    genres: CATALOG[2].genres,
    score: CATALOG[2].score,
    episode: 14,
    episodesTotal: 26,
    progressPercent: 40,
    watchedAt: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
    mode: 'dub',
    quality: '720p',
  },
  {
    animeId: 'astrolabe-archive',
    title: 'The Astrolabe Archive',
    romajiTitle: 'Tenmonkan no Shoko',
    coverUrl: CATALOG[3].coverUrl,
    genres: CATALOG[3].genres,
    score: CATALOG[3].score,
    episode: 3,
    episodesTotal: 13,
    progressPercent: 25,
    watchedAt: new Date(Date.now() - 52 * 3600 * 1000).toISOString(),
    mode: 'sub',
    quality: '1080p',
  },
  {
    animeId: 'solaris-salvage-corps',
    title: 'Solaris Salvage Corps',
    romajiTitle: 'Kido Kaishu-tai',
    coverUrl: CATALOG[4].coverUrl,
    genres: CATALOG[4].genres,
    score: CATALOG[4].score,
    episode: 21,
    episodesTotal: 26,
    progressPercent: 90,
    watchedAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
    mode: 'sub',
    quality: '1080p',
  },
];

const DEFAULT_WATCHED: Record<string, number[]> = {
  'iron-horizon': [1, 2, 3, 4, 5, 6],
  'monorail-nocturne': [1, 2, 3, 4],
  'maple-blade-chronicles': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  'astrolabe-archive': [1, 2],
  'solaris-salvage-corps': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

function withHistoryProgress(list: AnimeDetails[]): AnimeSummary[] {
  const history = readStorage<HistoryEntry[]>(HISTORY_KEY, DEFAULT_HISTORY);
  const byId = new Map(history.map((h) => [h.animeId, h]));
  return list.map((item) => {
    const h = byId.get(item.id);
    if (!h) return item;
    return {
      ...item,
      progressEpisode: h.episode,
      progressPercent: h.progressPercent,
    };
  });
}

const EPISODE_TITLES = [
  'Static Over Frequency',
  'Rust on the Bulkhead',
  'The Midnight Timetable',
  'Amber Calibration',
  'Cedar Rain Signal',
  'Dead Reckoning',
  'Copper & Ash',
  'Crossing the Breakwater',
  'Substation Four',
  'Ghost Telemetry',
  'Autumnal Meridian',
  'Last Light at Pier 9',
  'Paper Lantern Vow',
  'Cold Start Sequence',
  'Echoes Beneath the Pier',
  'Orbit Decay',
  'Uncharted Contour',
  'Night Shift Ledger',
  'Broken Escapement',
  'Return Vector',
  'Quiet Ignition',
  'Saffron Horizon',
  'Terminal Buffer',
  'Clear Skies Ahead',
  'Final Dispatch',
  'Epilogue in Brass',
];

export async function getTrending(): Promise<AnimeSummary[]> {
  await sleep(340, 580);
  const ids = [
    'iron-horizon',
    'monorail-nocturne',
    'solaris-salvage-corps',
    'maple-blade-chronicles',
    'moss-lantern-tales',
    'rust-halo-movie',
    'terminal-echoes',
    'silent-cartographer',
    'pale-eclipse-knight',
    'amber-protocol',
  ];
  const map = new Map(CATALOG.map((a) => [a.id, a]));
  return withHistoryProgress(ids.map((id) => map.get(id)!).filter(Boolean));
}

export async function getAiring(): Promise<AnimeSummary[]> {
  await sleep(360, 620);
  return withHistoryProgress(CATALOG.filter((a) => a.status === 'AIRING'));
}

export async function getNewThisSeason(): Promise<AnimeSummary[]> {
  await sleep(380, 640);
  return withHistoryProgress(CATALOG.filter((a) => a.year === 2026 && a.season === 'Fall'));
}

export async function getRandomNew(excludeId?: string): Promise<AnimeDetails> {
  await sleep(280, 460);
  const pool = CATALOG.filter((a) => a.year >= 2025 && a.id !== excludeId);
  const prioritized = pool.filter((a) => Boolean(FEATURED_ART[a.id]?.banner));
  const candidates = prioritized.length > 0 && !excludeId ? prioritized : pool;
  const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? CATALOG[0];
  return pick;
}

export async function searchAnime(
  query: string,
  filters: SearchFilters = {}
): Promise<AnimeSummary[]> {
  await sleep(300, 520);
  const q = query.trim().toLowerCase();
  const filtered = CATALOG.filter((item) => {
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.romajiTitle.toLowerCase().includes(q) ||
      item.studio.toLowerCase().includes(q) ||
      item.genres.some((g) => g.toLowerCase().includes(q)) ||
      item.tags.some((t) => t.toLowerCase().includes(q));

    const matchesGenre =
      !filters.genre || filters.genre === 'all' || item.genres.includes(filters.genre);

    const matchesYear =
      !filters.year || filters.year === 'all' || item.year === filters.year;

    const matchesStatus =
      !filters.status || filters.status === 'all' || item.status === filters.status;

    return matchesQuery && matchesGenre && matchesYear && matchesStatus;
  });

  return withHistoryProgress(filtered);
}

export async function getDetails(id: string): Promise<AnimeDetails> {
  await sleep(320, 520);
  const found = CATALOG.find((a) => a.id === id);
  if (!found) {
    throw new Error(`Entry "${id}" not found in local catalog.`);
  }
  return found;
}

export async function getEpisodes(id: string): Promise<EpisodeItem[]> {
  await sleep(340, 580);
  const anime = CATALOG.find((a) => a.id === id);
  if (!anime) {
    throw new Error(`Episodes unavailable: "${id}" does not exist.`);
  }
  const watchedMap = readStorage<Record<string, number[]>>(WATCHED_KEY, DEFAULT_WATCHED);
  const watchedSet = new Set(watchedMap[id] ?? []);
  const count = anime.episodesAired || anime.episodesTotal;
  const baseDate = new Date(anime.year, 9, 3);

  return Array.from({length: count}, (_, index) => {
    const epNum = index + 1;
    const aired = new Date(baseDate.getTime() + index * 7 * 86400 * 1000);
    return {
      number: epNum,
      title:
        anime.format === 'MOVIE'
          ? anime.title
          : EPISODE_TITLES[index % EPISODE_TITLES.length],
      durationMinutes: anime.durationMinutes,
      airedDate: aired.toISOString().slice(0, 10),
      watched: watchedSet.has(epNum),
    };
  });
}

export async function toggleEpisodeWatched(
  id: string,
  episode: number
): Promise<EpisodeItem[]> {
  await sleep(160, 260);
  const watchedMap = readStorage<Record<string, number[]>>(WATCHED_KEY, DEFAULT_WATCHED);
  const current = new Set(watchedMap[id] ?? []);
  if (current.has(episode)) {
    current.delete(episode);
  } else {
    current.add(episode);
  }
  watchedMap[id] = Array.from(current).sort((a, b) => a - b);
  writeStorage(WATCHED_KEY, watchedMap);
  return getEpisodes(id);
}

export async function play(
  id: string,
  episode: number,
  quality: VideoQuality,
  mode: AudioMode
): Promise<PlayResult> {
  await sleep(340, 620);
  const anime = CATALOG.find((a) => a.id === id);
  if (!anime) {
    throw new Error(`Cannot start playback: unknown anime "${id}".`);
  }
  const settings = readStorage<UserSettings>(SETTINGS_KEY, DEFAULT_SETTINGS);
  const resolvedMode: AudioMode = mode === 'dub' && !anime.hasDub ? 'sub' : mode;
  const epTitle =
    anime.format === 'MOVIE'
      ? anime.title
      : EPISODE_TITLES[(episode - 1) % EPISODE_TITLES.length];

  // Record in watch history
  const history = readStorage<HistoryEntry[]>(HISTORY_KEY, DEFAULT_HISTORY);
  const nextEntry: HistoryEntry = {
    animeId: anime.id,
    title: anime.title,
    romajiTitle: anime.romajiTitle,
    coverUrl: anime.coverUrl,
    genres: anime.genres,
    score: anime.score,
    episode,
    episodesTotal: anime.episodesTotal,
    progressPercent: Math.min(95, Math.max(12, Math.round((episode / anime.episodesTotal) * 100))),
    watchedAt: new Date().toISOString(),
    mode: resolvedMode,
    quality,
  };
  const updatedHistory = [nextEntry, ...history.filter((h) => h.animeId !== id)].slice(0, 24);
  writeStorage(HISTORY_KEY, updatedHistory);

  if (settings.autoMarkWatched) {
    const watchedMap = readStorage<Record<string, number[]>>(WATCHED_KEY, DEFAULT_WATCHED);
    const set = new Set(watchedMap[id] ?? []);
    set.add(episode);
    watchedMap[id] = Array.from(set).sort((a, b) => a - b);
    writeStorage(WATCHED_KEY, watchedMap);
  }

  const streamUrl = `oxidani://stream/${anime.id}/ep-${String(episode).padStart(2, '0')}?q=${quality}&lang=${resolvedMode}`;
  const mpvCommand = `${settings.mpvPath} ${settings.extraMpvFlags} --title="${anime.title} — Ep ${String(episode).padStart(2, '0')} [${quality}/${resolvedMode}]" "${streamUrl}"`.trim();

  return {
    animeId: anime.id,
    animeTitle: anime.title,
    episode,
    episodeTitle: epTitle,
    quality,
    mode: resolvedMode,
    mpvCommand,
    streamUrl,
    durationMinutes: anime.durationMinutes,
    startedAt: new Date().toISOString(),
  };
}

export async function getHistory(): Promise<HistoryEntry[]> {
  await sleep(320, 560);
  return readStorage<HistoryEntry[]>(HISTORY_KEY, DEFAULT_HISTORY);
}

export async function getSettings(): Promise<UserSettings> {
  await sleep(280, 450);
  return readStorage<UserSettings>(SETTINGS_KEY, DEFAULT_SETTINGS);
}

export async function saveSettings(s: UserSettings): Promise<UserSettings> {
  await sleep(320, 520);
  if (!s.mpvPath.trim()) {
    throw new Error('mpv path cannot be empty.');
  }
  writeStorage(SETTINGS_KEY, s);
  return s;
}

export async function clearCache(): Promise<void> {
  await sleep(340, 540);
  try {
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(WATCHED_KEY);
    localStorage.removeItem(SETTINGS_KEY);
  } catch {
    // Ignore storage errors
  }
}

export const AVAILABLE_GENRES = [
  'Action',
  'Adventure',
  'Drama',
  'Fantasy',
  'Mecha',
  'Mystery',
  'Psychological',
  'Sci-Fi',
  'Slice of Life',
  'Supernatural',
];

export const AVAILABLE_YEARS = [2026, 2025, 2024, 2023, 2022];
