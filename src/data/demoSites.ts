import { SiteData } from '../types';
import { DEFAULT_THEMES } from './defaultThemes';

// Helper to always provide a future YYYY-MM-DD date so countdown timers actively count DOWN
const getFutureDateISO = (daysFromNow: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const DEMO_SITES: Record<string, SiteData> = {
  'birthday-aarav': {
    id: 'demo-1',
    slug: 'happy-birthday-sagar-bhandari',
    customDomain: 'sagarbhandaribirthday.com',
    occasion: 'birthday',
    themeId: 'birthday-sparkle',
    themeConfig: DEFAULT_THEMES[0],
    recipientName: 'Sagar Bhandari',
    senderName: 'Your Besties & Family',
    headline: 'Happy Birthday, Sagar Bhandari! 🎂✨',
    subheadline: 'To another year of crazy adventures, endless laughter, and boundless success!',
    eventDate: getFutureDateISO(15),
    letterHeading: 'A Special Message For You',
    mainLetter: 'Dearest Sagar Bhandari,\n\nWatching you grow into the incredible, kind-hearted, and driven person you are today has been one of life\'s greatest joys. May this year bring you closer to all your dreams, bring unforgettable trips, and fill every single day with energy and joy.\n\nCheers to the best memories we have made and the million more waiting ahead! Keep shining brightly!',
    secretMessage: 'PS: Check the car trunk tonight for your surprise gift! 🎁',
    flyingHeartsActive: false,
    flyingBalloonsActive: true,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
        caption: 'The unforgettable trek to Pokhara mountains! 🏔️',
        rotation: -3
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80',
        caption: 'Late night cafe jams & endless laughter ☕✨',
        rotation: 4
      },
      {
        id: 'p3',
        url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
        caption: 'Always the life of the celebration 🎉',
        rotation: -2
      }
    ],
    timeline: [
      {
        id: 't1',
        date: '2015',
        title: 'Where it all began',
        description: 'First day we sat together in school and bonded over football.'
      },
      {
        id: 't2',
        date: '2022',
        title: 'College Graduation & High Fives',
        description: 'Pulling all-nighters and conquering finals side-by-side.'
      },
      {
        id: 't3',
        date: 'Today',
        title: 'Entering the 21st Chapter',
        description: 'Stepping into greatness with your favorite people by your side.'
      }
    ],
    musicType: 'youtube',
    musicUrl: 'https://www.youtube.com/watch?v=nl62hhiBMOM',
    musicTitle: 'Celebration Birthday Beats',
    musicArtist: 'Customsitesnepal Ambient Vibes',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-20'
  },

  'anniversary-rohit-priya': {
    id: 'demo-2',
    slug: 'sagar-and-srijana-bhandari-anniversary',
    customDomain: 'sagarandsrijanaanniversary.com',
    occasion: 'anniversary',
    themeId: 'anniversary-gold',
    themeConfig: DEFAULT_THEMES[1],
    recipientName: 'Sagar Bhandari and Srijana Bhandari',
    senderName: 'Forever & Always',
    headline: 'Happy Wedding Anniversary, Sagar & Srijana! 💍',
    subheadline: 'Celebrating years of holding hands, dreaming together, and building a beautiful world.',
    eventDate: getFutureDateISO(21),
    letterHeading: 'Celebrating Your Timeless Love Story',
    mainLetter: 'Dearest Sagar Bhandari and Srijana Bhandari,\n\nLooking back on your beautiful journey together, every season has been filled with warmth, laughter, and unconditional devotion. Watching the two of you stand side by side through every dream and milestone is truly inspiring.\n\nMay your days always be filled with cozy morning teas, endless smiles, and a lifetime of togetherness. Wishing you both a magical wedding anniversary!\n\nWith endless love & blessings ❤️',
    secretMessage: 'Our flight tickets to Bali are booked for next month! ✈️🏝️',
    flyingHeartsActive: true,
    flyingBalloonsActive: false,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
        caption: 'The day we said "I Do" under the golden sky ✨',
        rotation: 2
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
        caption: 'Our first home together in Lalitpur 🏡',
        rotation: -4
      },
      {
        id: 'p3',
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
        caption: 'Sunset strolls that never get old 🌅',
        rotation: 3
      }
    ],
    timeline: [
      {
        id: 't1',
        date: 'Nov 12, 2019',
        title: 'The First Date at Jhamsikhel',
        description: 'Two cups of cappuccino and four hours that felt like four minutes.'
      },
      {
        id: 't2',
        date: 'Dec 14, 2021',
        title: 'The Wedding Day',
        description: 'Surrounded by blessings, marigold flowers, and teary smiles.'
      },
      {
        id: 't3',
        date: 'Dec 14, 2026',
        title: '5 Years Strong',
        description: 'Stronger, closer, and more in love than yesterday.'
      }
    ],
    musicType: 'spotify',
    musicUrl: 'https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b',
    musicTitle: 'Blinding Lights & Slow Romance',
    musicArtist: 'The Weeknd / Acoustic Strings',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-19'
  },

  'valentines-samir-alisha': {
    id: 'demo-3',
    slug: 'be-my-valentine-alisha',
    customDomain: 'alishamyeverything.love',
    occasion: 'valentines',
    themeId: 'valentines-velvet',
    themeConfig: DEFAULT_THEMES[2],
    recipientName: 'Alisha (My Angel)',
    senderName: 'Samir',
    headline: 'Will You Be My Valentine, Always? 🌹❤️',
    subheadline: 'Every love story is beautiful, but ours is my absolute favorite.',
    eventDate: getFutureDateISO(30),
    letterHeading: 'From My Heart to Yours',
    mainLetter: 'Dear Alisha,\n\nYou walked into my life and suddenly everything turned into vibrant color. You know how to make me smile on my hardest days, your laughter is my favorite song, and your warmth feels like home.\n\nOn this Valentine\'s Day and every single day that follows, I want to keep choosing you, spoiling you, and standing by your side.\n\nI love you unconditionally ❤️',
    secretMessage: 'Meet me at the rooftop garden at 7:00 PM tonight! 🌹',
    flyingHeartsActive: true,
    flyingBalloonsActive: false,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80',
        caption: 'Roses remind me of your grace 🌹',
        rotation: -3
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
        caption: 'That smile that stole my heart completely 💕',
        rotation: 4
      }
    ],
    timeline: [
      {
        id: 't1',
        date: 'Valentine 2023',
        title: 'First Box of Chocolates',
        description: 'You laughed at my cheesy card, and that was the moment.'
      },
      {
        id: 't2',
        date: 'Valentine 2026',
        title: 'Deeply in Love',
        description: 'Celebrating 3 magical Valentine seasons together.'
      }
    ],
    musicType: 'preset',
    musicUrl: 'romantic-strings',
    musicTitle: 'Passionate Piano & Cello Serenade',
    musicArtist: 'Customsitesnepal Lo-Fi Studio',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-20'
  },

  'sorry-forgive-me': {
    id: 'demo-4',
    slug: 'im-truly-sorry-anamika',
    customDomain: 'forgivemesorry.com',
    occasion: 'sorry',
    themeId: 'sorry-rain-whisper',
    themeConfig: DEFAULT_THEMES[3],
    recipientName: 'Anamika',
    senderName: 'With all my heart, Bikash',
    headline: 'I Am Truly Sorry... Can We Start Fresh? 🌧️🕊️',
    subheadline: 'I hate seeing you hurt, especially when it was because of my words.',
    eventDate: getFutureDateISO(7),
    letterHeading: 'A Sincere Apology From Bikash',
    mainLetter: 'Dear Anamika,\n\nI have been replaying what happened in my mind, and I realize how careless and insensitive I was. Seeing you upset broke my heart, and I take full responsibility for my actions.\n\nYou mean the world to me. Your happiness and peace are far more important to me than my ego or being right. I promise to listen better, be more patient, and treasure your feelings.\n\nPlease take all the time you need, but know that I am here waiting and hoping for your forgiveness.\n\nWith sincere remorse,\nBikash',
    secretMessage: 'I bought your favorite blueberry cheesecake from the bakery. Let me bring it over? 🍰🥺',
    apologyForgivenessScore: 85,
    flyingHeartsActive: true,
    flyingBalloonsActive: false,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: false,
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
        caption: 'The peaceful times we cherish so deeply 🕊️',
        rotation: -2
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
        caption: 'Hoping to bring this bright smile back soon ✨',
        rotation: 3
      }
    ],
    timeline: [
      {
        id: 't1',
        date: 'The Mistake',
        title: 'I Misunderstood & Spoke Carelessly',
        description: 'I reacted without understanding how much it would hurt you.'
      },
      {
        id: 't2',
        date: 'The Reflection',
        title: 'Realizing What Truly Matters',
        description: 'No disagreement is ever worth losing your trust or peace of mind.'
      },
      {
        id: 't3',
        date: 'The Promise',
        title: 'A Better Tomorrow Together',
        description: 'Pledging to cherish and respect your feelings with open honesty.'
      }
    ],
    musicType: 'preset',
    musicUrl: 'gentle-rain-acoustic',
    musicTitle: 'Acoustic Rain & Soft Guitar',
    musicArtist: 'Customsitesnepal Calming Melodies',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-21'
  },

  'proposal-anushka': {
    id: 'demo-5',
    slug: 'marry-me-anushka',
    customDomain: 'anushkasaysyes.com',
    occasion: 'proposal',
    themeId: 'proposal-starlight',
    themeConfig: DEFAULT_THEMES[4],
    recipientName: 'Anushka',
    senderName: 'Kabir',
    headline: 'Anushka, Will You Marry Me? 💎💍',
    subheadline: 'Underneath a million stars, I only have eyes for you.',
    eventDate: getFutureDateISO(25),
    letterHeading: 'My Forever Question',
    mainLetter: 'My Sweet Anushka,\n\nFrom our first coffee in Thamel to climbing hills under the starlight, every moment with you feels like destiny. You have taught me what true partnership, unconditional kindness, and pure bliss feel like.\n\nI want to spend the rest of my days making you coffee in the morning, holding you tight in the cold, and cheering the loudest for all your victories.\n\nWill you do me the greatest honor in this world and be my wife?',
    secretMessage: 'Click the Ring Box below to open the sparkle! 💍✨',
    flyingHeartsActive: true,
    flyingBalloonsActive: true,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
        caption: 'The sparkle that will soon belong to you 💍',
        rotation: -3
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
        caption: 'Our favorite spot overlooking the Valley 🌆',
        rotation: 4
      }
    ],
    timeline: [
      {
        id: 't1',
        date: 'Oct 2022',
        title: 'When Our Paths Crossed',
        description: 'A bookstore encounter that turned into a lifelong love story.'
      },
      {
        id: 't2',
        date: 'July 2024',
        title: 'The Realization',
        description: 'Knowing that without you, home is nowhere.'
      },
      {
        id: 't3',
        date: 'Tonight',
        title: 'The Big Question',
        description: 'One ring, one question, two hearts united.'
      }
    ],
    musicType: 'youtube',
    musicUrl: 'https://www.youtube.com/watch?v=rtOvBOTyX00',
    musicTitle: 'Perfect Symphony Strings',
    musicArtist: 'Ed Sheeran & Royal Philharmonic',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-20'
  },
  'graduation-kiran': {
    id: 'demo-graduation',
    slug: 'kiran-graduation-class-of-2026',
    customDomain: 'kirangraduate.com',
    occasion: 'graduation',
    themeId: 'graduation-regal',
    themeConfig: DEFAULT_THEMES.find(t => t.id === 'graduation-regal') || DEFAULT_THEMES[0],
    recipientName: 'Kiran KC',
    senderName: 'Proud Family & Friends',
    headline: 'Congratulations Graduate, Kiran! 🎓✨',
    subheadline: 'The tassel was worth the hassle! Cheers to all your dedication, brilliance, and success.',
    eventDate: getFutureDateISO(12),
    letterHeading: 'To Our Inspiring Graduate',
    mainLetter: 'Dear Kiran,\n\nWatching you walk across that stage to receive your degree fills our hearts with boundless pride. From the early morning lectures and intense exam weeks to this glorious graduation milestone, your dedication has shone brightly.\n\nTake pride in how far you have come, and have faith in how far you can go. The world is yours to conquer!\n\nCaps off to you! 🎓🥂',
    secretMessage: 'Your graduation trip tickets are booked! Check your WhatsApp! ✈️🎁',
    flyingHeartsActive: false,
    flyingBalloonsActive: true,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'gp1',
        url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
        caption: 'Tossing our caps into the sky! Class of 2026 🎓',
        rotation: -2
      },
      {
        id: 'gp2',
        url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        caption: 'Campus library late nights with our study squad 📚✨',
        rotation: 3
      }
    ],
    timeline: [
      {
        id: 'gt1',
        date: '2022',
        title: 'Where the Journey Began 📚',
        description: 'First steps on campus with grand aspirations.'
      },
      {
        id: 'gt2',
        date: '2024',
        title: 'Overcoming the Hardest Exams 💪',
        description: 'Pulling all-nighters and building lifelong friendships.'
      },
      {
        id: 'gt3',
        date: 'Today',
        title: 'Degree Completed & Cap in the Air 🎓',
        description: 'Stepping forward into greatness with proud hearts.'
      }
    ],
    musicType: 'preset',
    musicUrl: 'https://assets.mixkit.co/music/preview/mixkit-inspiring-cinematic-ambient-1162.mp3',
    musicTitle: 'Pomp & Inspiring Triumph',
    musicArtist: 'Symphonic Cinematic Strings',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-29'
  },
  'congratulations-shreya': {
    id: 'demo-congrats',
    slug: 'congratulations-shreya-milestone',
    customDomain: 'shreyavictory.com',
    occasion: 'congratulations',
    themeId: 'congratulations-cheers',
    themeConfig: DEFAULT_THEMES.find(t => t.id === 'congratulations-cheers') || DEFAULT_THEMES[0],
    recipientName: 'Shreya Adhikari',
    senderName: 'Your Biggest Cheerleaders',
    headline: 'Huge Congratulations, Shreya! 🏆🎉',
    subheadline: 'Celebrating this monumental achievement and proud victory with all our hearts!',
    eventDate: getFutureDateISO(18),
    letterHeading: 'A Salute to Your Victory',
    mainLetter: 'Dear Shreya,\n\nSuccess comes to those who dare to dream and refuse to give up. You worked tirelessly behind the scenes when nobody was watching, and today we celebrate your triumph!\n\nThis is just the beginning of many more milestones to come. Pop the champagne, celebrate yourself, and keep soaring higher!\n\nSo proud of you always! 🥂🏆',
    secretMessage: 'Dinner and drinks are on us tonight at 7:30 PM! 🍾✨',
    flyingHeartsActive: false,
    flyingBalloonsActive: true,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: [
      {
        id: 'cp1',
        url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
        caption: 'Pop the champagne! Celebration night 🥂',
        rotation: 2
      },
      {
        id: 'cp2',
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
        caption: 'Victory smiles with our favorite people 🎉',
        rotation: -3
      }
    ],
    timeline: [
      {
        id: 'ct1',
        date: 'Day 1',
        title: 'Setting the Ambitious Goal 🎯',
        description: 'Daring to dream big when it felt impossible.'
      },
      {
        id: 'ct2',
        date: 'The Grind',
        title: 'Tireless Dedication & Grit 💪',
        description: 'Working late hours with unrelenting commitment.'
      },
      {
        id: 'ct3',
        date: 'Victory Day',
        title: 'Raising the Trophy! 🏆🍾',
        description: 'Reaping the rewards of hard work and triumph.'
      }
    ],
    musicType: 'preset',
    musicUrl: 'https://assets.mixkit.co/music/preview/mixkit-celebration-happiness-guitar-14.mp3',
    musicTitle: 'Celebration Strings',
    musicArtist: 'Acoustic Cheers Ensemble',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: '2026-11-29'
  }
};
