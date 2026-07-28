import { OptionFilePatch, NBCClub, PatchRequest, CommunityPost, Tournament, InstallationGuideStep } from '../types';

export const MOCK_PATCHES: OptionFilePatch[] = [
  {
    id: 'patch-01',
    title: 'NBC Premier League 2025/2026 Complete Option File V3.5',
    category: 'option_file',
    version: 'v3.5 Final (Latest)',
    releaseDate: 'July 2026',
    fileSize: '185 MB',
    platform: ['PS4', 'PS5', 'PC'],
    gameVersion: ['PES 2021', 'Football Life', 'eFootball 2025'],
    downloadUrl: '#download-nbc-v35',
    downloadCount: 14850,
    rating: 4.9,
    author: 'eFootball NBC Mod Team',
    description: 'The ultimate Tanzanian football experience for PlayStation and PC! Features all 16 NBC Premier League clubs with 100% updated 2025/2026 rosters, high-res HD kits, real player faces, authentic manager photos, and tactical setups for Simba SC, Yanga SC, Azam FC, and more.',
    features: [
      'Full 16 NBC Premier League Teams with official logos and sponsors',
      '100% Updated 2025/2026 Mid-Season Transfers (Aziz Ki, Chama, Fei Toto, Pacome)',
      'High Resolution (2048x2048) Home, Away, Third & GK Kits',
      'Realistic Tanzanian Player Attributes based on C.A.F and NBC League stats',
      'Benjamin Mkapa Stadium & Chamazi Complex stadium assignments',
      'Custom NBC League trophy, official ball, and competition emblem'
    ],
    compatibilityNote: '100% Compatible with PS4, PS5 (USB Import) and PC (eFootball / PES 2021 Master League). No jailbreak required.',
    md5Checksum: 'e8f19203a981c203f71c',
    previewImage: '/src/assets/images/efootball_nbc_banner_1785238638460.jpg',
    includedClubs: ['Simba SC', 'Yanga SC (Young Africans)', 'Azam FC', 'Singida Black Stars', 'Coastal Union', 'KMC FC', 'Kagera Sugar', 'Geita Gold', 'Tabora United', 'Namungo FC', 'Dodoma Jiji', 'Mashujaa FC', 'Tanzania Prisons', 'JKT Tanzania', 'Ihefu FC', 'Pamba Jiji'],
    isFeatured: true,
    changelog: [
      'Updated latest 2025/26 NBC League transfers & squad numbers',
      'Added new 2025/26 Simba SC red/gold third kit',
      'Added Yanga SC centenary edition jersey',
      'Improved player overall ratings for Fei Toto (82) and Aziz Ki (83)',
      'Fixed PS5 USB import image duplication issue'
    ]
  },
  {
    id: 'patch-02',
    title: 'Tanzanian Stadiums Pack: Mkapa & Chamazi 4K Mod',
    category: 'stadium',
    version: 'v2.0',
    releaseDate: 'June 2026',
    fileSize: '420 MB',
    platform: ['PC'],
    gameVersion: ['PES 2021', 'Football Life'],
    downloadUrl: '#download-stadiums-4k',
    downloadCount: 8920,
    rating: 4.8,
    author: 'Dar Modding Lab',
    description: 'Brings the electric atmosphere of Dar es Salaam football to life! Includes 3D modeled Benjamin Mkapa National Stadium and Chamazi Complex with custom Tanzanian fan banners, floodlights, dynamic chants, and pitch turf FX.',
    features: [
      'High Polygon 3D Benjamin Mkapa Stadium model with iconic arch',
      'Chamazi Complex Stadium with authentic Azam FC dugouts and adboards',
      'Dynamic crowd atmosphere with red/white Simba & green/yellow Yanga flags',
      'Authentic NBC League pitch turf textures and lighting presets',
      'Custom Stadium Announcer voice lines'
    ],
    compatibilityNote: 'Requires PC Sider 7.1+ or Football Life 2024/2025.',
    md5Checksum: 'a71bc98231e7845f89a1',
    previewImage: '/src/assets/images/mkapa_stadium_mod_1785238651734.jpg',
    includedClubs: ['Simba SC', 'Yanga SC', 'Azam FC', 'Taifa Stars (Tanzania NT)'],
    isFeatured: true,
    changelog: [
      'Added day/night time floodlight enhancements',
      'Improved stadium pitch shadow accuracy for afternoon matches',
      'Updated NBC League adboards along touchlines'
    ]
  },
  {
    id: 'patch-03',
    title: 'Swahili Commentary & Stadium Announcer Sound Patch',
    category: 'audio_commentary',
    version: 'v1.8',
    releaseDate: 'July 2026',
    fileSize: '310 MB',
    platform: ['PS4', 'PS5', 'PC'],
    gameVersion: ['PES 2021', 'eFootball 2025', 'Football Life'],
    downloadUrl: '#download-swahili-audio',
    downloadCount: 12400,
    rating: 4.9,
    author: 'SautiYaMpira TZ',
    description: 'Immerse yourself in authentic Tanzanian football commentary! Custom audio patch featuring popular Swahili match calls, player name callouts ("Fei Toto anapiga mashuti!", "Aziz Ki tishio!"), goal screams, and Dar Derby stadium chants.',
    features: [
      '250+ Swahili audio callouts for Tanzanian league stars',
      'Famous Kariakoo Derby rivalry stadium chants (Simba vs Yanga)',
      'Authentic PA Announcer goal announcements in Swahili',
      'High-quality audio mixing balanced with crowd noise'
    ],
    compatibilityNote: 'Compatible with all platforms. Includes audio track replacements and chant file assignments.',
    md5Checksum: 'c991823ab1823e41019d',
    previewImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    includedClubs: ['Simba SC', 'Yanga SC', 'Azam FC', 'Singida Black Stars'],
    isFeatured: true,
    changelog: [
      'Added 45 new Swahili commentary lines for 2025/26 season',
      'Added specific team chants for Azam FC Wanalambalamba'
    ]
  },
  {
    id: 'patch-04',
    title: '50+ NBC League Ultra HD Facepack V2',
    category: 'face_pack',
    version: 'v2.1',
    releaseDate: 'May 2026',
    fileSize: '240 MB',
    platform: ['PC', 'PS4', 'PS5'],
    gameVersion: ['PES 2021', 'Football Life'],
    downloadUrl: '#download-facepack-v2',
    downloadCount: 7650,
    rating: 4.7,
    author: 'FaceModderTZ',
    description: 'Realistic 3D face scans and custom hair models for top Tanzanian Premier League stars including Stephane Aziz Ki, Feisal Salum, Clatous Chama, Clement Mzize, Pacome Zouzoua, Mohamed Hussein, Aishi Manula, and Kibu Denis.',
    features: [
      'Custom 3D head models for 52 NBC Premier League players',
      'Realistic skin textures, tattoos, and hair models',
      'In-game mini-face thumbnails for team management screens',
      'Accurate facial expressions during celebrations'
    ],
    compatibilityNote: 'Includes both CPK version for PC and build data for PS4/PS5 option file visuals.',
    md5Checksum: 'd882103e91823a881901',
    previewImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    includedClubs: ['Simba SC', 'Yanga SC', 'Azam FC', 'Singida Black Stars'],
    changelog: [
      'Added new face scan for Clement Mzize with new hairstyle',
      'Updated Stephane Aziz Ki beard & facial hair detail'
    ]
  },
  {
    id: 'patch-05',
    title: '2025/2026 HD Kit Pack (Simba, Yanga, Azam, Singida)',
    category: 'kit_pack',
    version: 'v4.0',
    releaseDate: 'July 2026',
    fileSize: '65 MB',
    platform: ['PS4', 'PS5', 'PC', 'Mobile'],
    gameVersion: ['PES 2021', 'eFootball 2024', 'eFootball 2025'],
    downloadUrl: '#download-kits-2025',
    downloadCount: 19200,
    rating: 4.9,
    author: 'KitLab Dar',
    description: 'Standalone PNG Kit Pack containing exact 2025/2026 season jerseys for Tanzanian clubs with high-definition sponsor logos (NBC, M-Bet, SportPesa, Azam, NMB, CRDB Bank) and sleeve badges.',
    features: [
      '2048x2048 PNG textures for crisp rendering on 4K TVs',
      'Includes Home, Away, 3rd, and 2 GK Kits per club',
      'Official NBC Premier League sleeve badges included',
      'Compatible with eFootball Mobile custom kit importers'
    ],
    compatibilityNote: 'Universal PNG images. Simply copy to WEPES folder on USB drive or use in mobile kits app.',
    md5Checksum: 'f11293881029e8712391',
    previewImage: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80',
    includedClubs: ['All 16 NBC Premier League Teams'],
    changelog: [
      'Added new 2025/26 NBC League sleeve badge design',
      'Fixed collar design on Yanga SC green home jersey'
    ]
  },
  {
    id: 'patch-06',
    title: 'NBC Premier League Broadcast Scoreboard & TV Graphics',
    category: 'scoreboard',
    version: 'v1.5',
    releaseDate: 'June 2026',
    fileSize: '85 MB',
    platform: ['PC'],
    gameVersion: ['PES 2021', 'Football Life'],
    downloadUrl: '#download-tv-graphics',
    downloadCount: 5410,
    rating: 4.8,
    author: 'TZZ Sports Graphics',
    description: 'Recreates the official Azam Sports HD television overlay for NBC Premier League matches, complete with team lineups, match stats graphics, replay transition animations, and league logo overlays.',
    features: [
      'Official Azam Sports 1/2 HD TV Scoreboard overlay',
      'Custom match introduction wipes and replay animations',
      'Authentic NBC League lower-third player substitution banners',
      'Kariakoo Derby special match intro graphics'
    ],
    compatibilityNote: 'Requires Sider Scoreboard Server on PC.',
    md5Checksum: 'b9182e019231f81928a3',
    previewImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    includedClubs: ['All NBC Premier League Teams'],
    changelog: [
      'Updated score font to match 2025/26 Azam Sports broadcast',
      'Added extra time clock indicator'
    ]
  }
];

export const MOCK_CLUBS: NBCClub[] = [
  {
    id: 'simba-sc',
    name: 'Simba Sports Club',
    shortName: 'Simba SC',
    nickname: 'Wekundu wa Msimbazi (The Msimbazi Reds)',
    city: 'Dar es Salaam',
    stadium: 'Benjamin Mkapa National Stadium',
    stadiumCapacity: '60,000',
    badgeBg: 'bg-red-600',
    badgeTextColor: 'text-white',
    accentColor: '#dc2626',
    ovrRating: 81,
    attackRating: 83,
    midfieldRating: 80,
    defenseRating: 79,
    manager: 'Fadlu Davids',
    rivalClub: 'Yanga SC (Young Africans)',
    history: 'Founded in 1936, Simba SC is one of Tanzania’s most successful football clubs with multiple NBC Premier League titles and famous runs in the CAF Champions League quarter-finals.',
    starPlayers: [
      { name: 'Clatous Chama', position: 'AMF', overall: 82, number: 17, nationality: 'Zambia', pace: 78, shooting: 82, passing: 86, dribbling: 87, defending: 45, physical: 71, specialSkill: 'Through Passing & Knuckle Shot' },
      { name: 'Denis Kibu', position: 'RWF', overall: 79, number: 38, nationality: 'Tanzania', pace: 88, shooting: 77, passing: 72, dribbling: 81, defending: 55, physical: 82, specialSkill: 'Acrobatic Finishing' },
      { name: 'Mohamed Hussein (Zimbwe Jr)', position: 'LB', overall: 80, number: 15, nationality: 'Tanzania', pace: 83, shooting: 68, passing: 79, dribbling: 78, defending: 78, physical: 76, specialSkill: 'Pinpoint Crossing' },
      { name: 'Che Malone', position: 'CB', overall: 80, number: 20, nationality: 'Cameroon', pace: 74, shooting: 52, passing: 68, dribbling: 66, defending: 83, physical: 86, specialSkill: 'Interception & Man Marking' },
      { name: 'Aishi Manula', position: 'GK', overall: 79, number: 28, nationality: 'Tanzania', pace: 60, shooting: 20, passing: 65, dribbling: 40, defending: 81, physical: 78, specialSkill: 'Penalty Saver' }
    ],
    kits: [
      { type: 'Home', name: 'Simba 2025/26 Home Red', colors: ['#dc2626', '#ffffff'], sponsor: 'M-Bet', description: 'Classic fiery red jersey with subtle lion motif textures.' },
      { type: 'Away', name: 'Simba 2025/26 Away White', colors: ['#ffffff', '#dc2626'], sponsor: 'M-Bet', description: 'Crisp white jersey with red shoulder trim and gold accents.' },
      { type: 'Third', name: 'Simba 2025/26 Special Black & Gold', colors: ['#000000', '#eab308'], sponsor: 'M-Bet', description: 'Sleek black jersey with metallic gold sponsor print.' },
      { type: 'GK', name: 'Goalkeeper Neon Green', colors: ['#22c55e', '#000000'], sponsor: 'M-Bet', description: 'Vibrant green goalkeeper outfit.' }
    ]
  },
  {
    id: 'yanga-sc',
    name: 'Young Africans SC (Yanga)',
    shortName: 'Yanga SC',
    nickname: 'Wananchi (The Citizens)',
    city: 'Dar es Salaam',
    stadium: 'Benjamin Mkapa National Stadium',
    stadiumCapacity: '60,000',
    badgeBg: 'bg-emerald-600',
    badgeTextColor: 'text-yellow-300',
    accentColor: '#16a34a',
    ovrRating: 82,
    attackRating: 84,
    midfieldRating: 83,
    defenseRating: 80,
    manager: 'Miguel Gamondi',
    rivalClub: 'Simba SC',
    history: 'Founded in 1935, Yanga SC is Tanzania’s oldest and most decorated football club, winning consecutive NBC Premier League titles and reaching the CAF Confederation Cup final.',
    starPlayers: [
      { name: 'Stephane Aziz Ki', position: 'AMF', overall: 83, number: 10, nationality: 'Burkina Faso', pace: 82, shooting: 87, passing: 85, dribbling: 86, defending: 48, physical: 75, specialSkill: 'Long Range Drive & Free Kick Specialist' },
      { name: 'Pacome Zouzoua', position: 'CMF', overall: 81, number: 8, nationality: 'Ivory Coast', pace: 80, shooting: 79, passing: 84, dribbling: 85, defending: 62, physical: 74, specialSkill: 'One-touch Pass & Vision' },
      { name: 'Clement Mzize', position: 'CF', overall: 79, number: 23, nationality: 'Tanzania', pace: 86, shooting: 80, passing: 70, dribbling: 78, defending: 42, physical: 81, specialSkill: 'First-time Shot' },
      { name: 'Dickson Job', position: 'CB', overall: 79, number: 5, nationality: 'Tanzania', pace: 77, shooting: 48, passing: 72, dribbling: 70, defending: 81, physical: 80, specialSkill: 'Acquisition & Sliding Tackle' },
      { name: 'Ibrahim Bacca', position: 'CB', overall: 80, number: 6, nationality: 'Tanzania', pace: 75, shooting: 50, passing: 70, dribbling: 68, defending: 82, physical: 85, specialSkill: 'Aerial Dominance' }
    ],
    kits: [
      { type: 'Home', name: 'Yanga 2025/26 Home Green & Yellow', colors: ['#16a34a', '#eab308'], sponsor: 'SportPesa', description: 'Iconic emerald green with yellow diamond chest patterns.' },
      { type: 'Away', name: 'Yanga 2025/26 Away Yellow', colors: ['#eab308', '#16a34a'], sponsor: 'SportPesa', description: 'Vibrant yellow jersey with green sleeves.' },
      { type: 'Third', name: 'Yanga 2025/26 Centenary Black', colors: ['#18181b', '#eab308'], sponsor: 'SportPesa', description: 'Black jersey celebrating club heritage.' },
      { type: 'GK', name: 'Goalkeeper Sky Blue', colors: ['#0284c7', '#ffffff'], sponsor: 'SportPesa', description: 'Cyan blue goalkeeper jersey.' }
    ]
  },
  {
    id: 'azam-fc',
    name: 'Azam Football Club',
    shortName: 'Azam FC',
    nickname: 'Wanalambalamba (The Ice Cream Makers)',
    city: 'Chamazi, Dar es Salaam',
    stadium: 'Azam Complex Chamazi',
    stadiumCapacity: '10,000',
    badgeBg: 'bg-blue-600',
    badgeTextColor: 'text-white',
    accentColor: '#2563eb',
    ovrRating: 80,
    attackRating: 81,
    midfieldRating: 82,
    defenseRating: 78,
    manager: 'Youssouph Dabo',
    rivalClub: 'Simba SC & Yanga SC',
    history: 'Established in 2007 by Bakhresa Group, Azam FC revolutionised Tanzanian football infrastructure with state-of-the-art academy facilities and modern tactical football.',
    starPlayers: [
      { name: 'Feisal Salum (Fei Toto)', position: 'AMF', overall: 82, number: 6, nationality: 'Tanzania', pace: 81, shooting: 85, passing: 84, dribbling: 85, defending: 58, physical: 76, specialSkill: 'Outside Curler & Worldie Long Shot' },
      { name: 'Gibril Sillah', position: 'RWF', overall: 78, number: 11, nationality: 'Gambia', pace: 89, shooting: 76, passing: 73, dribbling: 82, defending: 40, physical: 72, specialSkill: 'Speed Merchant' },
      { name: 'Pascal Msindo', position: 'LB', overall: 77, number: 21, nationality: 'Tanzania', pace: 82, shooting: 62, passing: 75, dribbling: 76, defending: 75, physical: 73, specialSkill: 'Crosser' },
      { name: 'Lusajo Mwaikenda', position: 'CB', overall: 78, number: 4, nationality: 'Tanzania', pace: 72, shooting: 45, passing: 68, dribbling: 64, defending: 80, physical: 83, specialSkill: 'Heading & Block' }
    ],
    kits: [
      { type: 'Home', name: 'Azam 2025/26 Home Blue & White', colors: ['#2563eb', '#ffffff'], sponsor: 'Azam', description: 'Royal blue jersey with crisp white diagonal stripe.' },
      { type: 'Away', name: 'Azam 2025/26 Away Pure White', colors: ['#ffffff', '#2563eb'], sponsor: 'Azam', description: 'Clean white shirt with blue collar detail.' },
      { type: 'Third', name: 'Azam Navy Alternate', colors: ['#0f172a', '#38bdf8'], sponsor: 'Azam', description: 'Deep navy blue with electric sky blue lines.' },
      { type: 'GK', name: 'Goalkeeper Yellow', colors: ['#eab308', '#000000'], sponsor: 'Azam', description: 'Bright yellow goalkeeper jersey.' }
    ]
  },
  {
    id: 'singida-bs',
    name: 'Singida Black Stars FC',
    shortName: 'Singida BS',
    nickname: 'Wana Singida',
    city: 'Singida',
    stadium: 'Liti Stadium',
    stadiumCapacity: '10,000',
    badgeBg: 'bg-zinc-800',
    badgeTextColor: 'text-amber-400',
    accentColor: '#f59e0b',
    ovrRating: 77,
    attackRating: 78,
    midfieldRating: 76,
    defenseRating: 76,
    manager: 'Patrick Aussems',
    rivalClub: 'Dodoma Jiji',
    history: 'A rapidly rising power in Tanzanian football, Singida Black Stars have made heavy investments in international talent to challenge the Dar es Salaam giants.',
    starPlayers: [
      { name: 'Marouf Tchakei', position: 'AMF', overall: 78, number: 10, nationality: 'Togo', pace: 75, shooting: 80, passing: 81, dribbling: 79, defending: 50, physical: 74, specialSkill: 'Free Kick Maestro' },
      { name: 'Elvis Rupia', position: 'CF', overall: 77, number: 9, nationality: 'Kenya', pace: 78, shooting: 81, passing: 65, dribbling: 73, defending: 38, physical: 80, specialSkill: 'Clinical Striker' }
    ],
    kits: [
      { type: 'Home', name: 'Singida Black & Yellow', colors: ['#18181b', '#f59e0b'], sponsor: 'CRDB Bank', description: 'Bold black with yellow star shoulder pattern.' },
      { type: 'Away', name: 'Singida Yellow Home', colors: ['#f59e0b', '#18181b'], sponsor: 'CRDB Bank', description: 'Bright yellow away jersey.' }
    ]
  }
];

export const INSTALLATION_STEPS: Record<string, InstallationGuideStep[]> = {
  PS4_PS5: [
    {
      stepNumber: 1,
      title: 'Prepare Your USB Drive',
      description: 'Format a USB flash drive to FAT32 or exFAT on your PC/Mac. Create a top-level folder named exactly "WEPES" (all uppercase).',
      tip: 'Do not place files outside the WEPES folder! eFootball/PES on PlayStation only scans /WEPES/'
    },
    {
      stepNumber: 2,
      title: 'Download & Extract Option File',
      description: 'Download the NBC Premier League Option File ZIP archive from our app. Extract all `.TED` files and kit PNG images directly into your USB drive’s WEPES folder.',
      tip: 'Check that file structure looks like: USB Drive -> WEPES -> [All .TED & .PNG files]'
    },
    {
      stepNumber: 3,
      title: 'Plug USB into PS4 / PS5 Console',
      description: 'Plug the USB drive into your console USB port. Launch PES 2021 / eFootball. Go to Top Menu -> Settings -> Edit -> Import/Export.',
      tip: 'Make sure your PlayStation console software is updated to the latest system software.'
    },
    {
      stepNumber: 4,
      title: 'Import Teams (.TED files)',
      description: 'Select "Import Team" -> Select your USB drive. Press Square button to "Select All Files". Click "Go to Detailed Settings".',
      warning: 'Check BOTH boxes: "Apply player and squad data" and "Overwrite image files of the same name".'
    },
    {
      stepNumber: 5,
      title: 'Save & Enjoy Ligi Kuu Bara!',
      description: 'Wait approximately 2-3 minutes while the console processes all 16 Tanzanian clubs and player face data. Save your Edit Data when prompted. Enjoy playing with Simba, Yanga, and Azam in Exhibition, Tournament, or Master League!',
      tip: 'Remember to disable Live Update in Exhibition matches by pressing R3 if updated squads appear overwritten.'
    }
  ],
  PC: [
    {
      stepNumber: 1,
      title: 'Locate Your Game Save Folder',
      description: 'Go to `C:\\Users\\YourUsername\\Documents\\KONAMI\\eFootball PES 2021\\YOUR_STEAM_ID\\save`.',
      tip: 'If using Football Life 2024/2025, the save path is `Documents\\KONAMI\\eFootball Football Life 2025\\save`.'
    },
    {
      stepNumber: 2,
      title: 'Backup Existing Save Files',
      description: 'Create a backup folder on your desktop and copy your existing `EDIT00000000` file inside, just in case you wish to restore original game data.',
    },
    {
      stepNumber: 3,
      title: 'Paste New EDIT File & Sider Modules',
      description: 'Copy the `EDIT00000000` file from our downloaded PC package into your `save` folder. If using Stadiums or Scoreboards, copy the sider folders into your `livecpk` directory.',
      tip: 'Ensure your Sider.ini contains `cpk.root = ".\\livecpk\\NBC_Premier_League"`.'
    },
    {
      stepNumber: 4,
      title: 'Launch Game via Sider.exe',
      description: 'Run `sider.exe` as Administrator, then boot your game. Select Master League or Local Match and verify NBC Premier League teams and Benjamin Mkapa Stadium are active.',
    }
  ],
  MOBILE: [
    {
      stepNumber: 1,
      title: 'Download Mobile Kit Pack PNGs',
      description: 'Save the 2025/2026 Tanzanian kit images from our Kit Pack section directly to your phone gallery.',
    },
    {
      stepNumber: 2,
      title: 'Use eFootball Custom Team Editor App',
      description: 'Open your preferred eFootball mobile kit patcher app or custom club manager. Import the saved PNG kit textures as custom uniform layers.',
      tip: 'Set resolution scale to 1024x1024 if running on lower RAM mobile devices.'
    }
  ]
};

export const MOCK_PATCH_REQUESTS: PatchRequest[] = [
  {
    id: 'req-01',
    title: 'Taifa Stars 2026 AFCON Qualifiers Official Special Patch',
    requestedBy: 'Juma_TZ_Gamer',
    platform: 'PS4 / PS5',
    votes: 342,
    status: 'In Development',
    category: 'Option File',
    date: '2 days ago',
    commentsCount: 28
  },
  {
    id: 'req-02',
    title: 'Swahili PA Announcer Goal Chants for Simba & Yanga',
    requestedBy: 'KariakooDerbyKing',
    platform: 'PS5 & PC',
    votes: 289,
    status: 'Planned',
    category: 'Audio Patch',
    date: '4 days ago',
    commentsCount: 19
  },
  {
    id: 'req-03',
    title: 'Chamazi Complex Night Lighting & Pitch Reflection Fix',
    requestedBy: 'AzamFcFanatic',
    platform: 'PC Sider',
    votes: 195,
    status: 'Under Review',
    category: 'Stadium Mod',
    date: '1 week ago',
    commentsCount: 12
  },
  {
    id: 'req-04',
    title: 'Update 2025/2026 Mid-Season Player Transfers for All 16 Clubs',
    requestedBy: 'Salum_PES_Master',
    platform: 'All Platforms',
    votes: 512,
    status: 'Released',
    category: 'Roster Update',
    date: 'Just now',
    commentsCount: 45
  }
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-01',
    author: 'Modder_Rashid_TZ',
    authorRole: 'Verified Modder',
    timestamp: '2 hours ago',
    title: '🔥 How to fix PS5 "Maximum image limit reached" when importing NBC Option File',
    content: 'Habari za leo wachezaji! If you get the error saying image limit reached on PS5, go to Edit Menu -> Delete Images -> Delete All Uniform (L) and (S) images from previous patches, then import the NBC V3.5 Option File. Works 100%!',
    category: 'PS4/PS5 Help',
    likes: 84,
    repliesCount: 15,
    replies: [
      { author: 'Ally_Playstation', role: 'PS5 Gamer', content: 'Asante sana brother! This solved my problem in 2 minutes. Yanga and Simba kits now showing crystal clear!', timestamp: '1 hour ago' },
      { author: 'Juma_Mbeya', role: 'Community Member', content: 'Does this also fix the player duplicate faces in Master League?', timestamp: '45 mins ago' }
    ]
  },
  {
    id: 'post-02',
    author: 'Simba_Diehard_Gamer',
    authorRole: 'PS5 Gamer',
    timestamp: '5 hours ago',
    title: 'Fei Toto vs Aziz Ki in eFootball 2025: Who is your go-to playmaker?',
    content: 'In the new V3.5 patch, Aziz Ki has 87 Shooting and Fei Toto has 85 Long Shot & 85 Dribbling. In my Master League season with Simba, Fei Toto scores outside the box screamers every match. Who are you using in your squad?',
    category: 'General',
    likes: 62,
    repliesCount: 22
  },
  {
    id: 'post-03',
    author: 'Tanzania_eSports_Admin',
    authorRole: 'Verified Modder',
    timestamp: '1 day ago',
    title: '🏆 Dar es Salaam eFootball PS5 Championship 2026 Announced!',
    content: 'Calling all Tanzanian eFootball and PES players! Registration is now OPEN for the Dar es Salaam eFootball Championship. TZS 1,500,000 Prize Pool. Matches will be played using the official NBC Premier League Option File!',
    category: 'Tournaments',
    likes: 145,
    repliesCount: 38
  }
];

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: 'tourney-01',
    title: 'Dar es Salaam NBC Premier League PS5 Cup 2026',
    game: 'eFootball 2025 / PES 2021',
    platform: 'PlayStation 5',
    prizePool: 'TZS 1,500,000',
    startDate: 'August 15, 2026',
    status: 'Registration Open',
    participantsCount: 42,
    maxParticipants: 64,
    location: 'Mlimani City eSports Lounge, Dar es Salaam',
    organizer: 'eFootball NBC Community TZ'
  },
  {
    id: 'tourney-02',
    title: 'Kariakoo Derby Mobile eFootball Challenge',
    game: 'eFootball Mobile',
    platform: 'Android / iOS',
    prizePool: 'TZS 500,000 + 5,000 eFootball Coins',
    startDate: 'August 22, 2026',
    status: 'Upcoming',
    participantsCount: 88,
    maxParticipants: 128,
    location: 'Online (Discord / Swahili eSports Hub)',
    organizer: 'Tanzania Mobile Gaming Union'
  },
  {
    id: 'tourney-03',
    title: 'Arusha PES 2021 Master League LAN Tournament',
    game: 'PES 2021 (NBC V3.5 Patch)',
    platform: 'PC / PS4',
    prizePool: 'TZS 800,000',
    startDate: 'July 10, 2026',
    status: 'Completed',
    participantsCount: 32,
    maxParticipants: 32,
    location: 'Arusha Gaming Hub, Clock Tower',
    organizer: 'Arusha PES Club'
  }
];
