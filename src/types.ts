export type CategoryType = 'all' | 'option_file' | 'kit_pack' | 'face_pack' | 'stadium' | 'audio_commentary' | 'scoreboard';
export type PlatformType = 'All' | 'PS4' | 'PS5' | 'PC' | 'Mobile';
export type GameVersionType = 'All' | 'PES 2021' | 'eFootball 2024' | 'eFootball 2025' | 'Football Life';

export interface OptionFilePatch {
  id: string;
  title: string;
  category: 'option_file' | 'kit_pack' | 'face_pack' | 'stadium' | 'audio_commentary' | 'scoreboard';
  version: string;
  releaseDate: string;
  fileSize: string;
  platform: ('PS4' | 'PS5' | 'PC' | 'Mobile')[];
  gameVersion: ('PES 2021' | 'eFootball 2024' | 'eFootball 2025' | 'Football Life')[];
  downloadUrl: string;
  downloadCount: number;
  rating: number;
  author: string;
  description: string;
  features: string[];
  compatibilityNote: string;
  md5Checksum: string;
  previewImage: string;
  includedClubs: string[];
  isFeatured?: boolean;
  changelog: string[];
}

export interface PlayerStats {
  name: string;
  position: string;
  overall: number;
  number: number;
  nationality: string;
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  specialSkill: string;
}

export interface ClubKit {
  type: 'Home' | 'Away' | 'Third' | 'GK';
  name: string;
  colors: string[];
  sponsor: string;
  description: string;
}

export interface NBCClub {
  id: string;
  name: string;
  shortName: string;
  nickname: string;
  city: string;
  stadium: string;
  stadiumCapacity: string;
  badgeBg: string;
  badgeTextColor: string;
  accentColor: string;
  ovrRating: number;
  attackRating: number;
  midfieldRating: number;
  defenseRating: number;
  manager: string;
  rivalClub: string;
  starPlayers: PlayerStats[];
  kits: ClubKit[];
  history: string;
}

export interface InstallationGuideStep {
  stepNumber: number;
  title: string;
  description: string;
  tip?: string;
  warning?: string;
}

export interface PatchRequest {
  id: string;
  title: string;
  requestedBy: string;
  platform: string;
  votes: number;
  status: 'Under Review' | 'In Development' | 'Released' | 'Planned';
  category: string;
  date: string;
  hasVoted?: boolean;
  commentsCount: number;
}

export interface CommunityPost {
  id: string;
  author: string;
  authorRole: 'Verified Modder' | 'PS5 Gamer' | 'PC Gamer' | 'Community Member';
  timestamp: string;
  title: string;
  content: string;
  category: 'General' | 'PS4/PS5 Help' | 'Master League' | 'Kit Design' | 'Tournaments';
  likes: number;
  repliesCount: number;
  isLiked?: boolean;
  replies?: { author: string; role: string; content: string; timestamp: string }[];
}

export interface Tournament {
  id: string;
  title: string;
  game: string;
  platform: string;
  prizePool: string;
  startDate: string;
  status: 'Registration Open' | 'Ongoing' | 'Upcoming' | 'Completed';
  participantsCount: number;
  maxParticipants: number;
  location: string;
  organizer: string;
}
