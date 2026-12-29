export type TabId = 'home' | 'digest' | 'boundary' | 'declaration';

export type GuardInterval = 20 | 30 | 45;
export type DigestTime = '08:00' | '12:30' | '20:30';
export type CardRatio = 'story' | 'square';
export type CardTheme = 'sage' | 'white';

export interface DigestItem {
  id: string;
  category: string;
  time: string;
  title: string;
  summary: string;
  keywords: string[];
}

export interface QuotePreset {
  id: string;
  label: string;
  quote: string;
  subtitle: string;
}

export type MainAccountVisibility = 'public' | 'followers';
export type AltAccountVisibility = 'closeFriends' | 'onlyMe';

export interface MindBoundState {
  guardEnabled: boolean;
  guardInterval: GuardInterval;
  digestEnabled: boolean;
  digestTime: DigestTime;
  includeTags: string[];
  muteTags: string[];
  isolationEnabled: boolean;
  quietHoursEnabled: boolean;
  mainDmFilterEnabled: boolean;
  mainVisibility: MainAccountVisibility;
  altVisibility: AltAccountVisibility;
  altHideActivityEnabled: boolean;
  fomoScore: number;
  replyScore: number;
  selectedQuote: string;
  shareRatio: CardRatio;
  shareTheme: CardTheme;
  snoozedCount: number;
  completedRests: number;
}
