export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type ThemeMode = 'dark' | 'light';

export type ShopId =
  | 'about'
  | 'experience'
  | 'uiux'
  | 'build'
  | 'creative'
  | 'contact';

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: 'UI/UX' | 'Mobile' | 'Web Dev' | 'Python' | 'Illustration' | 'Print' | 'Video';
  summary: string;
  highlights: string[];
  tools: string[];
  note?: string;
  links: ExternalLinkItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: 'Work' | 'Client' | 'Training' | 'Academic';
  timeframe: string;
  summary: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ShopDef {
  id: ShopId;
  code: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  promptQuestion: string;
  level: 'street' | 'sky';
  /** Center X in virtual world coords (0..1800) */
  x: number;
  /** Top/bottom anchor in virtual world coords (0..760, ground is ~655) */
  y: number;
  width: number;
  height: number;
  accentHex: string;
  glowClass: string;
  xpReward: number;
}

export interface PlatformDef {
  id: string;
  x: number;
  y: number;
  width: number;
  oneWay: boolean;
  kind?: 'street' | 'steel' | 'island' | 'bridge';
  label?: string;
}

export interface OrbDef {
  id: string;
  x: number;
  y: number;
  zone: 'street' | 'mid' | 'sky';
  xp: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
}

export interface SaveData {
  visitedShops: ShopId[];
  collectedOrbs: string[];
  seasonsTried: Season[];
  ghostChats: number;
  hasJumpedToSky: boolean;
  unlockedAchievements: string[];
  bonusXp: number;
  theme: ThemeMode;
  season: Season;
  rainEnabled: boolean;
  soundEnabled: boolean;
  savedNoteDraft: {
    name: string;
    email: string;
    service: string;
    message: string;
  };
}
