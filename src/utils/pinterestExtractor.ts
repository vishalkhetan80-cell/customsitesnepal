import { ThemeConfig } from '../types';

export interface PinterestPalette {
  name: string;
  category: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  cardBg: string;
  fontFamily: 'serif' | 'sans' | 'cursive' | 'mono';
  bannerImage: string;
  description: string;
}

export const PINTEREST_AESTHETIC_PRESETS: PinterestPalette[] = [
  {
    name: 'Coquette Aesthetic 🎀',
    category: 'Trending Aesthetic',
    primaryColor: '#f43f5e',
    secondaryColor: '#fbcfe8',
    accentColor: '#ffe4e6',
    bgColor: 'from-pink-950 via-neutral-900 to-rose-950',
    textColor: '#fff1f2',
    cardBg: 'rgba(244, 63, 94, 0.12)',
    fontFamily: 'cursive',
    bannerImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    description: 'Ribbons, lace, soft blush tones, and dreamy nostalgic romance.'
  },
  {
    name: 'Vintage 90s Polaroid 🎞️',
    category: 'Retro & Film',
    primaryColor: '#d97706',
    secondaryColor: '#78350f',
    accentColor: '#fef3c7',
    bgColor: 'from-stone-950 via-amber-950 to-stone-900',
    textColor: '#fef3c7',
    cardBg: 'rgba(217, 119, 6, 0.1)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
    description: 'Sepia film grain, warm nostalgic amber tones, analog tape aesthetic.'
  },
  {
    name: 'Midnight Starry Celestial 🌌',
    category: 'Dreamy & Cosmic',
    primaryColor: '#38bdf8',
    secondaryColor: '#818cf8',
    accentColor: '#e0e7ff',
    bgColor: 'from-slate-950 via-sky-950 to-indigo-950',
    textColor: '#f0f9ff',
    cardBg: 'rgba(56, 189, 248, 0.08)',
    fontFamily: 'sans',
    bannerImage: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80',
    description: 'Constellations, deep indigo nebula, glowing stars, and infinite horizons.'
  },
  {
    name: 'Dark Academia Poetry 📜',
    category: 'Intellectual & Moody',
    primaryColor: '#ca8a04',
    secondaryColor: '#451a03',
    accentColor: '#fef08a',
    bgColor: 'from-neutral-950 via-stone-900 to-amber-950',
    textColor: '#fefce8',
    cardBg: 'rgba(202, 138, 4, 0.08)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80',
    description: 'Leather-bound journals, antique fountain pens, deep candlelit hues.'
  },
  {
    name: 'Cottagecore Wildflowers 🌸',
    category: 'Nature & Whimsical',
    primaryColor: '#10b981',
    secondaryColor: '#ec4899',
    accentColor: '#a7f3d0',
    bgColor: 'from-emerald-950 via-slate-950 to-teal-950',
    textColor: '#ecfdf5',
    cardBg: 'rgba(16, 185, 129, 0.09)',
    fontFamily: 'cursive',
    bannerImage: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
    description: 'Meadow blossoms, sunshine through leaves, pastel floral bouquets.'
  },
  {
    name: 'Cyberpunk Neon Velvet ⚡',
    category: 'Modern & Futuristic',
    primaryColor: '#a855f7',
    secondaryColor: '#ec4899',
    accentColor: '#06b6d4',
    bgColor: 'from-purple-950 via-slate-950 to-fuchsia-950',
    textColor: '#faf5ff',
    cardBg: 'rgba(168, 85, 247, 0.12)',
    fontFamily: 'mono',
    bannerImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
    description: 'Electrifying neon pink and violet glows, synthwave vibes, high energy.'
  },
  {
    name: 'French Riviera Sunset 🌅',
    category: 'Sunset & Warmth',
    primaryColor: '#f97316',
    secondaryColor: '#e11d48',
    accentColor: '#fef08a',
    bgColor: 'from-orange-950 via-rose-950 to-amber-950',
    textColor: '#fff7ed',
    cardBg: 'rgba(249, 115, 22, 0.1)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Golden hour terracotta, Mediterranean warmth, romantic sunset hues.'
  },
  {
    name: 'Royal Emerald Glamour 💎',
    category: 'Luxury & Regal',
    primaryColor: '#059669',
    secondaryColor: '#d97706',
    accentColor: '#fbbf24',
    bgColor: 'from-emerald-950 via-teal-950 to-slate-950',
    textColor: '#ecfdf5',
    cardBg: 'rgba(5, 150, 105, 0.1)',
    fontFamily: 'serif',
    bannerImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    description: 'Deep royal emerald, champagne sparkles, opulent golden accents.'
  }
];

export function extractPinterestTheme(urlOrQuery: string): ThemeConfig {
  const cleanInput = urlOrQuery.toLowerCase().trim();
  
  // Pick matching aesthetic or generate dynamic vibe
  let matched = PINTEREST_AESTHETIC_PRESETS[0];

  // If input contains pin ID or numbers, hash them to select a unique aesthetic preset
  const pinDigits = cleanInput.replace(/\D/g, '');
  if (pinDigits.length >= 4) {
    const hash = pinDigits.split('').reduce((acc, digit) => (acc * 31 + parseInt(digit, 10)) % 100000, 0);
    const index = hash % PINTEREST_AESTHETIC_PRESETS.length;
    matched = PINTEREST_AESTHETIC_PRESETS[index];
  } else {
    for (const preset of PINTEREST_AESTHETIC_PRESETS) {
      if (
        cleanInput.includes(preset.name.toLowerCase().split(' ')[0]) ||
        cleanInput.includes(preset.category.toLowerCase()) ||
        (cleanInput.includes('retro') && preset.name.includes('90s')) ||
        (cleanInput.includes('flower') && preset.name.includes('Cottagecore')) ||
        (cleanInput.includes('neon') && preset.name.includes('Cyberpunk')) ||
        (cleanInput.includes('star') && preset.name.includes('Starry')) ||
        (cleanInput.includes('sunset') && preset.name.includes('Riviera')) ||
        (cleanInput.includes('emerald') && preset.name.includes('Emerald'))
      ) {
        matched = preset;
        break;
      }
    }
  }

  return {
    id: `pinterest-${Date.now()}`,
    name: matched.name,
    occasion: 'custom',
    tagline: matched.description,
    primaryColor: matched.primaryColor,
    secondaryColor: matched.secondaryColor,
    accentColor: matched.accentColor,
    bgColor: matched.bgColor,
    textColor: matched.textColor,
    cardBg: matched.cardBg,
    fontFamily: matched.fontFamily,
    bannerImage: matched.bannerImage,
    badge: 'Pinterest Aesthetic',
    effects: {
      flyingHearts: true,
      flyingBalloons: true,
      confettiOnLoad: true,
      sparkles: true,
      envelopeUnwrap: true
    }
  };
}
