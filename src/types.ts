export type OccasionType = 
  | 'birthday'
  | 'anniversary'
  | 'valentines'
  | 'sorry'
  | 'proposal'
  | 'graduation'
  | 'congratulations'
  | 'others'
  | 'custom';

export type MusicSourceType = 'spotify' | 'youtube' | 'apple' | 'preset' | 'custom_audio';

export interface PhotoItem {
  id: string;
  url: string;
  caption: string;
  rotation?: number;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  occasion: OccasionType;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  cardBg: string;
  fontFamily: 'serif' | 'sans' | 'cursive' | 'mono';
  bannerImage: string;
  badge: string;
  previewUrl?: string;
  effects: {
    flyingHearts: boolean;
    flyingBalloons: boolean;
    confettiOnLoad: boolean;
    sparkles: boolean;
    candleBlowout?: boolean;
    envelopeUnwrap?: boolean;
    ringBox?: boolean;
  };
}

export interface SiteData {
  id: string;
  slug: string;
  customDomain?: string;
  occasion: OccasionType;
  themeId: string;
  themeConfig: ThemeConfig;
  
  // Basic Details
  recipientName: string;
  senderName: string;
  customOccasionName?: string;
  headline: string;
  subheadline: string;
  eventDate?: string;
  
  // Deep Content
  mainLetter: string;
  letterHeading: string;
  secretMessage?: string;
  apologyForgivenessScore?: number;
  
  // Interactive elements
  flyingHeartsActive: boolean;
  flyingBalloonsActive: boolean;
  enableScratchCard: boolean;
  enableEnvelopeReveal: boolean;
  enableCountDown: boolean;
  
  // Media
  photos: PhotoItem[];
  timeline: TimelineEvent[];
  
  // Music
  musicType: MusicSourceType;
  musicUrl: string;
  musicTitle: string;
  musicArtist: string;
  autoPlayAudio: boolean;
  
  // Contact & Order Info
  creatorPhone: string;
  createdAt: string;
  status?: 'draft' | 'pending_review' | 'published';
  isPaid?: boolean;
}
