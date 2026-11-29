import { ThemeConfig } from '../types';

export const DEFAULT_THEMES: ThemeConfig[] = [
  {
    id: 'birthday-sparkle',
    name: 'Birthday Euphoria',
    occasion: 'birthday',
    tagline: 'Vibrant celebration with confetti, pastel balloons & celebratory vibes',
    primaryColor: '#f59e0b',
    secondaryColor: '#ec4899',
    accentColor: '#8b5cf6',
    bgColor: 'from-amber-950 via-slate-900 to-rose-950',
    textColor: '#ffffff',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    fontFamily: 'sans',
    bannerImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    badge: 'Popular for Birthdays',
    effects: {
      flyingHearts: false,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      candleBlowout: true,
      envelopeUnwrap: false
    }
  },
  {
    id: 'anniversary-gold',
    name: 'Golden Eternity',
    occasion: 'anniversary',
    tagline: 'Rich burgundy, champagne gold & timeless love story timeline',
    primaryColor: '#d97706',
    secondaryColor: '#991b1b',
    accentColor: '#fbbf24',
    bgColor: 'from-amber-950 via-stone-950 to-red-950',
    textColor: '#fef3c7',
    cardBg: 'rgba(251, 191, 36, 0.07)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    badge: 'Luxury Anniversary',
    effects: {
      flyingHearts: true,
      flyingBalloons: false,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  },
  {
    id: 'valentines-velvet',
    name: 'Velvet Romance',
    occasion: 'valentines',
    tagline: 'Deep crimson roses, floating hearts, sealed wax envelope and countdown',
    primaryColor: '#e11d48',
    secondaryColor: '#be123c',
    accentColor: '#fda4af',
    bgColor: 'from-rose-950 via-neutral-950 to-pink-950',
    textColor: '#fff1f2',
    cardBg: 'rgba(225, 29, 72, 0.1)',
    fontFamily: 'cursive',
    bannerImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
    badge: 'Valentine Special',
    effects: {
      flyingHearts: true,
      flyingBalloons: false,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  },
  {
    id: 'sorry-rain-whisper',
    name: 'Heartfelt Forgiveness (Sorry)',
    occasion: 'sorry',
    tagline: 'Gentle pastel lavender, soft rain aesthetic, sincere typewriter letter & forgiveness slider',
    primaryColor: '#818cf8',
    secondaryColor: '#6366f1',
    accentColor: '#c7d2fe',
    bgColor: 'from-slate-950 via-indigo-950 to-slate-900',
    textColor: '#e0e7ff',
    cardBg: 'rgba(99, 102, 241, 0.08)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1200&q=80',
    badge: 'Peace & Apology',
    effects: {
      flyingHearts: true,
      flyingBalloons: false,
      confettiOnLoad: false,
      sparkles: false,
      envelopeUnwrap: true
    }
  },
  {
    id: 'proposal-starlight',
    name: 'Marry Me Starlight',
    occasion: 'proposal',
    tagline: 'Enchanting midnight blue, glowing stars, interactive velvet ring box & love question',
    primaryColor: '#38bdf8',
    secondaryColor: '#6366f1',
    accentColor: '#f472b6',
    bgColor: 'from-slate-950 via-sky-950 to-violet-950',
    textColor: '#f0f9ff',
    cardBg: 'rgba(56, 189, 248, 0.08)',
    fontFamily: 'cursive',
    bannerImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80',
    badge: 'Proposal Special',
    effects: {
      flyingHearts: true,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      ringBox: true
    }
  },
  {
    id: 'pinterest-coquette',
    name: 'Pinterest Coquette Aesthetic',
    occasion: 'custom',
    tagline: 'Soft pink ribbons, vintage lace, dreamy pastels and nostalgic film vibe',
    primaryColor: '#f43f5e',
    secondaryColor: '#fbcfe8',
    accentColor: '#ffe4e6',
    bgColor: 'from-pink-950 via-stone-900 to-rose-950',
    textColor: '#fff1f2',
    cardBg: 'rgba(244, 63, 94, 0.12)',
    fontFamily: 'cursive',
    bannerImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    badge: 'Trending on Pinterest',
    effects: {
      flyingHearts: true,
      flyingBalloons: false,
      confettiOnLoad: false,
      sparkles: true,
      envelopeUnwrap: true
    }
  },
  {
    id: 'graduation-regal',
    name: 'Graduation Glory',
    occasion: 'graduation',
    tagline: 'Regal navy blue, celebratory gold sparkles, diploma reveal & soaring mortarboard caps',
    primaryColor: '#1d4ed8',
    secondaryColor: '#f59e0b',
    accentColor: '#fbbf24',
    bgColor: 'from-blue-950 via-slate-950 to-indigo-950',
    textColor: '#ffffff',
    cardBg: 'rgba(29, 78, 216, 0.1)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    badge: 'Graduation Special',
    effects: {
      flyingHearts: false,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  },
  {
    id: 'congratulations-cheers',
    name: 'Golden Victory & Cheers',
    occasion: 'congratulations',
    tagline: 'Grand celebration for promotions, triumphs, milestone achievements & proud victories',
    primaryColor: '#059669',
    secondaryColor: '#d97706',
    accentColor: '#fbbf24',
    bgColor: 'from-emerald-950 via-slate-950 to-amber-950',
    textColor: '#fef3c7',
    cardBg: 'rgba(5, 150, 105, 0.1)',
    fontFamily: 'sans',
    bannerImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    badge: 'Celebration Special',
    effects: {
      flyingHearts: false,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  },
  {
    id: 'others-studio',
    name: 'Custom Celebration Canvas',
    occasion: 'others',
    tagline: 'Create any unique occasion: custom title, bespoke colors, personalized story & celebration vibe',
    primaryColor: '#8b5cf6',
    secondaryColor: '#ec4899',
    accentColor: '#06b6d4',
    bgColor: 'from-purple-950 via-slate-950 to-pink-950',
    textColor: '#ffffff',
    cardBg: 'rgba(139, 92, 246, 0.1)',
    fontFamily: 'sans',
    bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    badge: 'Design Your Own ✨',
    effects: {
      flyingHearts: true,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  }
];
