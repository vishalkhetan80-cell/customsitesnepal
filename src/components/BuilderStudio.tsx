import React, { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { 
  Sparkles, 
  Palette, 
  Heart, 
  Music, 
  Image as ImageIcon, 
  FileText, 
  Globe, 
  Eye, 
  Send, 
  Plus, 
  Trash2, 
  Wand2, 
  Check, 
  PhoneCall, 
  Flame, 
  Gift, 
  Clock, 
  Layers,
  Database,
  CheckCircle2,
  Upload,
  ImagePlus,
  Clipboard,
  Calendar,
  Edit3,
  Bookmark,
  ExternalLink,
  QrCode,
  Lock,
  Unlock,
  Download,
  Copy,
  Share2,
  ShieldCheck,
  X
} from 'lucide-react';
import { SiteData, OccasionType, ThemeConfig, PhotoItem, TimelineEvent, MusicSourceType } from '../types';
import { DEFAULT_THEMES } from '../data/defaultThemes';
import { VueContainer } from '../vue/VueContainer';
import { saveSiteToSupabase, saveSiteToLocal } from '../lib/supabase';

interface BuilderStudioProps {
  site: SiteData;
  isAdminMode?: boolean;
  onUpdateSite: (updated: SiteData) => void;
  onPreview: () => void;
  onOpenPinterestModal: () => void;
  onOpenDomainModal: () => void;
}

// Helper to generate clean URL slug
const generateSlug = (recipient: string, occasion: string, customOccasion?: string): string => {
  const cleanName = (recipient || 'special-one')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  const occLabel = (occasion === 'others' && customOccasion) ? customOccasion : occasion;
  const cleanOcc = occLabel.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `${cleanName}-${cleanOcc || 'celebration'}`;
};

// Helper to generate clean suggested custom domain
const generateDomain = (recipient: string, occasion: string, customOccasion?: string): string => {
  const cleanName = (recipient || 'special').toLowerCase().replace(/[^a-z0-9]/g, '');
  const occLabel = (occasion === 'others' && customOccasion) ? customOccasion : occasion;
  const cleanOcc = occLabel.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `${cleanName}${cleanOcc || 'celebration'}.com`;
};

// Helper for preset chapter milestones by occasion
const getPresetMilestones = (occ: OccasionType, recipient: string): TimelineEvent[] => {
  const name = recipient.trim() || 'You';
  if (occ === 'birthday') {
    return [
      { id: 'm1', date: 'The Beginning', title: 'A Star Was Born ✨', description: `The day ${name} came into this world and made it so much brighter.` },
      { id: 'm2', date: 'Growing Up', title: 'Unforgettable Adventures 🎒', description: 'Countless laughs, school day triumphs, and memories that will last a lifetime.' },
      { id: 'm3', date: 'Today', title: 'Entering This Grand Chapter 🎉', description: 'Celebrating this milestone with everyone who cherishes and adores you.' },
    ];
  }
  if (occ === 'anniversary') {
    return [
      { id: 'm1', date: 'Day One', title: 'When Our Paths Crossed 💫', description: 'A casual hello that turned into the greatest love story of our lives.' },
      { id: 'm2', date: 'The Vows', title: 'The Day We Said Forever 💍', description: 'Promising to hold hands through every storm, dream, and sunrise.' },
      { id: 'm3', date: 'Today', title: 'Years of Magic & Devotion 🥂', description: 'Still laughing, still in love, and ready for all the chapters ahead.' },
    ];
  }
  if (occ === 'valentines') {
    return [
      { id: 'm1', date: 'First Date', title: 'Butterflies & Heartbeats 🌹', description: 'Two cups of coffee, endless conversation, and falling in love.' },
      { id: 'm2', date: 'Special Trip', title: 'Adventures Hand in Hand ✈️', description: 'Exploring new places and finding home right in your eyes.' },
      { id: 'm3', date: 'Valentine Today', title: 'Forever My Valentine ❤️', description: `Choosing ${name} today, tomorrow, and every single second of forever.` },
    ];
  }
  if (occ === 'sorry') {
    return [
      { id: 'm1', date: 'The Mistake', title: 'Speaking Without Thinking 🌧️', description: 'I let carelessness hurt the person who matters most to me.' },
      { id: 'm2', date: 'The Reflection', title: 'Realizing What Truly Matters 🕊️', description: 'No disagreement or ego is ever worth your tears or peace of mind.' },
      { id: 'm3', date: 'The Promise', title: 'A Sincere New Beginning 🤍', description: 'Pledging to listen better, be more patient, and treasure your heart always.' },
    ];
  }
  if (occ === 'proposal') {
    return [
      { id: 'm1', date: 'Where It Began', title: 'The Spark ✨', description: 'The first moment I saw your smile, my heart knew you were the one.' },
      { id: 'm2', date: 'Falling In Love', title: 'Growing Stronger Together 💑', description: 'Every season with you has been a blessing beyond words.' },
      { id: 'm3', date: 'Tonight', title: 'The Big Question 💎', description: 'One velvet box, one question, two souls united forever.' },
    ];
  }
  if (occ === 'graduation') {
    return [
      { id: 'm1', date: 'Freshman Days', title: 'Where The Dream Began 📚', description: 'Stepping onto campus with ambition, excitement, and big goals.' },
      { id: 'm2', date: 'Late Nights', title: 'Conquering All-Nighters & Exams ☕', description: 'Countless study sessions, group projects, and memories that forged resilience.' },
      { id: 'm3', date: 'Graduation Day', title: 'Degree Earned & Cap In The Air 🎓', description: `${name} stepping proudly across the stage into a bright future!` },
    ];
  }
  if (occ === 'congratulations') {
    return [
      { id: 'm1', date: 'Setting The Goal', title: 'Dreaming Big 🎯', description: 'Aiming high and daring to pursue an ambitious milestone.' },
      { id: 'm2', date: 'The Grind', title: 'Relentless Dedication 💪', description: 'Putting in tireless effort, learning, and never giving up along the way.' },
      { id: 'm3', date: 'Victory Today', title: 'Cheers to Your Success! 🏆🎉', description: `Celebrating ${name}'s incredible achievement and victory with everyone who loves you.` },
    ];
  }
  if (occ === 'others' || occ === 'custom') {
    return [
      { id: 'm1', date: 'Chapter 1', title: 'The Spark & Start ✨', description: 'Every memorable journey begins with a special moment.' },
      { id: 'm2', date: 'Chapter 2', title: 'Unforgettable Memories 🌟', description: 'Cherishing laughter, milestones, and meaningful experiences together.' },
      { id: 'm3', date: 'Today', title: 'Celebrating This Grand Milestone 🥂', description: `Honoring ${name} on this beautiful, customized celebration!` },
    ];
  }
  return [
    { id: 'm1', date: 'Chapter 1', title: 'Where it all began', description: 'The start of an unforgettable journey together.' },
    { id: 'm2', date: 'Chapter 2', title: 'Special Milestones', description: 'Making memories that we will cherish forever.' },
  ];
};

export const BuilderStudio: React.FC<BuilderStudioProps> = ({
  site,
  isAdminMode = false,
  onUpdateSite,
  onPreview,
  onOpenPinterestModal,
  onOpenDomainModal,
}) => {
  const [activeTab, setActiveTab] = useState<'basics' | 'letter' | 'chapters' | 'photos' | 'music' | 'domain' | 'vueEngine'>('basics');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [saveCloudSuccess, setSaveCloudSuccess] = useState(false);
  const [isSubmittedModalOpen, setIsSubmittedModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Chapter editing states
  const [newChapterDate, setNewChapterDate] = useState('');
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterDesc, setNewChapterDesc] = useState('');
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);

  // Direct Preview Link & QR Code States (Share with Customer First)
  const directPreviewUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/?site=${site.slug}`
    : `https://customsitesnepal.com/?site=${site.slug}`;

  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copiedDirectLink, setCopiedDirectLink] = useState(false);
  const [isDomainPaid, setIsDomainPaid] = useState(false);

  // Auto-save changes to localStorage and debounced to Supabase (so every link immediately works on mobile & new tabs)
  useEffect(() => {
    saveSiteToLocal(site);
    const timer = setTimeout(() => {
      if (site.slug && site.recipientName) {
        saveSiteToSupabase(site, 'published');
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [site]);

  useEffect(() => {
    if (site.slug) {
      QRCode.toDataURL(directPreviewUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      }).then((url) => {
        setQrCodeDataUrl(url);
      }).catch((err) => {
        console.error('QR generation error:', err);
      });
    }
  }, [site.slug, directPreviewUrl]);

  const handleLaunchPreview = async () => {
    saveSiteToLocal(site);
    await saveSiteToSupabase(site, 'published');
    onPreview();
  };

  const handleOpenDomainModal = async () => {
    saveSiteToLocal(site);
    await saveSiteToSupabase(site, 'published');
    onOpenDomainModal();
  };

  const handleCopyDirectLink = async () => {
    navigator.clipboard.writeText(directPreviewUrl);
    setCopiedDirectLink(true);
    setTimeout(() => setCopiedDirectLink(false), 2000);
    await saveSiteToSupabase(site, 'published');
  };

  const downloadQrCode = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement('a');
    link.download = `${site.slug || 'customsitesnepal'}-gift-qrcode.png`;
    link.href = qrCodeDataUrl;
    link.click();
  };

  const sharePreviewViaWhatsApp = async () => {
    await saveSiteToSupabase(site, 'published');
    const text = encodeURIComponent(
      `Hello! 🎉 Your special occasion website for ${site.recipientName || 'your loved one'} is ready for preview!\n\n` +
      `🔗 Direct Preview Link:\n${directPreviewUrl}\n\n` +
      `Tap the link above to view your website with music, photos, envelope letter, and secret scratch card! ✨\n` +
      `Once payment is confirmed, we will activate your custom domain (${site.customDomain || 'yourname.com'}) worldwide! 🚀`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  // Customer submit order function
  const handleCustomerSubmitOrder = async () => {
    setIsSavingCloud(true);
    const updated = { ...site, status: 'pending_review' as const };
    onUpdateSite(updated);
    saveSiteToLocal(updated);
    await saveSiteToSupabase(updated, 'pending_review');
    setIsSavingCloud(false);
    setIsSubmittedModalOpen(true);
  };

  // Open customer WhatsApp to send order to owner (+977 9866266021)
  const openCustomerWhatsApp = () => {
    const slugVal = site.slug || generateSlug(site.recipientName, site.occasion);
    const domainVal = site.customDomain ? `\n• Desired Custom Domain: ${site.customDomain} (Locked until payment)` : '';
    const adminEditUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/?edit=${slugVal}`
      : `https://customsitesnepal.com/?edit=${slugVal}`;

    const text = encodeURIComponent(
      `Hello Customsitesnepal! 🚀\n` +
      `I have created an occasion website and would like to confirm my order:\n` +
      `• Recipient: ${site.recipientName || 'Special Person'}\n` +
      `• Occasion: ${site.occasion}\n` +
      `• Customer Phone: ${site.creatorPhone || '+977 98...'}\n` +
      `• Request ID: ${slugVal}${domainVal}\n\n` +
      `👉 Admin Edit Link:\n${adminEditUrl}\n\n` +
      `Please check my design, share your payment details (eSewa / Khalti), and send me my Live Link & Gift QR Code once confirmed!`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  // Admin: Toggle approval status
  const handleToggleApproval = async () => {
    const newStatus = site.status === 'published' ? 'pending_review' : 'published';
    const updated = { ...site, status: newStatus as any };
    onUpdateSite(updated);
    saveSiteToLocal(updated);
    setIsSavingCloud(true);
    await saveSiteToSupabase(updated, newStatus);
    setIsSavingCloud(false);
  };

  // Admin: Deliver finalized live link and QR code to customer on WhatsApp
  const handleDeliverToCustomerOnWhatsApp = async () => {
    const updated = { ...site, status: 'published' as const };
    onUpdateSite(updated);
    saveSiteToLocal(updated);
    await saveSiteToSupabase(updated, 'published');

    const clientPhone = (site.creatorPhone || '').replace(/[^0-9]/g, '');
    const targetPhone = clientPhone.length >= 10 ? clientPhone : '9779866266021';

    const liveDirectUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/?site=${site.slug}`
      : `https://customsitesnepal.com/?site=${site.slug}`;

    const customDomainText = site.customDomain ? `\n🌐 Custom Domain: https://${site.customDomain.replace(/^https?:\/\//, '')}` : '';

    const text = encodeURIComponent(
      `Hello! 🎉 Your special occasion website for ${site.recipientName || 'your loved one'} has been polished, verified, and activated worldwide! 🚀\n\n` +
      `🔗 Your Live Direct Link:\n${liveDirectUrl}${customDomainText}\n\n` +
      `🎁 Open the link above or scan your Gift QR code to experience the website with background music, polaroid photo memories, sealed love letter, and secret scratch card!\n\n` +
      `Thank you for choosing Customsitesnepal (+977 9866266021). Have an unforgettable celebration! ✨`
    );
    window.open(`https://api.whatsapp.com/send?phone=${targetPhone}&text=${text}`, '_blank');
  };

  // Update helper
  const updateField = <K extends keyof SiteData>(field: K, value: SiteData[K]) => {
    onUpdateSite({
      ...site,
      [field]: value
    });
  };

  // Recipient Name change: automatically syncs slug and suggested custom domain!
  const handleRecipientNameChange = (name: string) => {
    const updatedSlug = generateSlug(name, site.occasion, site.customOccasionName);
    const updatedDomain = generateDomain(name, site.occasion, site.customOccasionName);
    onUpdateSite({
      ...site,
      recipientName: name,
      slug: updatedSlug,
      customDomain: updatedDomain
    });
  };

  // Custom Occasion Name change: automatically updates slug, domain, and headlines for 'others'
  const handleCustomOccasionNameChange = (customName: string) => {
    const recName = site.recipientName.trim() || 'My Favorite Person';
    const updatedSlug = generateSlug(recName, 'others', customName);
    const updatedDomain = generateDomain(recName, 'others', customName);
    onUpdateSite({
      ...site,
      customOccasionName: customName,
      slug: updatedSlug,
      customDomain: updatedDomain,
      headline: customName ? `Celebrating ${customName}, ${recName}! ✨` : site.headline,
      subheadline: customName ? `A special customized website to celebrate ${customName} in grand style!` : site.subheadline,
    });
  };

  const handleSelectTheme = (theme: ThemeConfig) => {
    onUpdateSite({
      ...site,
      themeId: theme.id,
      themeConfig: theme,
      occasion: theme.occasion !== 'custom' ? theme.occasion : site.occasion,
      flyingHeartsActive: theme.effects.flyingHearts,
      flyingBalloonsActive: theme.effects.flyingBalloons,
    });
  };

  // Add photo via direct URL
  const handleAddPhotoUrl = () => {
    if (!newPhotoUrl.trim()) return;
    const newPhoto: PhotoItem = {
      id: `photo-${Date.now()}`,
      url: newPhotoUrl.trim(),
      caption: newPhotoCaption.trim() || 'Precious moment ❤️',
      rotation: Math.floor(Math.random() * 8 - 4)
    };
    updateField('photos', [...site.photos, newPhoto]);
    setNewPhotoUrl('');
    setNewPhotoCaption('');
  };

  // Upload photo from device (Gallery / Photos / My Files on Mobile & Desktop)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newPhoto: PhotoItem = {
            id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            url: event.target.result as string,
            caption: newPhotoCaption.trim() || file.name.replace(/\.[^/.]+$/, "") || 'Memory ❤️',
            rotation: Math.floor(Math.random() * 8 - 4)
          };
          onUpdateSite({
            ...site,
            photos: [...site.photos, newPhoto]
          });
        }
      };
      reader.readAsDataURL(file);
    });
    setNewPhotoCaption('');
    e.target.value = '';
  };

  // Clipboard Paste handler for images
  const handlePasteImage = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              const newPhoto: PhotoItem = {
                id: `photo-${Date.now()}`,
                url: event.target.result as string,
                caption: newPhotoCaption.trim() || 'Pasted memory ❤️',
                rotation: Math.floor(Math.random() * 8 - 4)
              };
              updateField('photos', [...site.photos, newPhoto]);
              setNewPhotoCaption('');
            }
          };
          reader.readAsDataURL(file);
          e.preventDefault();
          break;
        }
      }
    }
  };

  const handleClipboardPasteButtonClick = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          for (const type of item.types) {
            if (type.startsWith('image/')) {
              const blob = await item.getType(type);
              const reader = new FileReader();
              reader.onload = (event) => {
                if (event.target?.result) {
                  const newPhoto: PhotoItem = {
                    id: `photo-${Date.now()}`,
                    url: event.target.result as string,
                    caption: 'Pasted memory ❤️',
                    rotation: Math.floor(Math.random() * 8 - 4)
                  };
                  updateField('photos', [...site.photos, newPhoto]);
                }
              };
              reader.readAsDataURL(blob);
              return;
            }
          }
        }
      }
      alert('Press Ctrl+V (or long-press paste on mobile) to paste any copied image directly into this section!');
    } catch {
      alert('Press Ctrl+V (or long-press paste on mobile) to paste any copied image directly into this section!');
    }
  };

  const handleRemovePhoto = (id: string) => {
    updateField('photos', site.photos.filter(p => p.id !== id));
  };

  // Chapters & Milestones handlers
  const handleAddChapter = () => {
    if (!newChapterTitle.trim()) return;
    const newChapter: TimelineEvent = {
      id: `chapter-${Date.now()}`,
      date: newChapterDate.trim() || 'Milestone',
      title: newChapterTitle.trim(),
      description: newChapterDesc.trim() || 'A cherished chapter in our story.'
    };
    updateField('timeline', [...site.timeline, newChapter]);
    setNewChapterDate('');
    setNewChapterTitle('');
    setNewChapterDesc('');
  };

  const handleDeleteChapter = (id: string) => {
    updateField('timeline', site.timeline.filter(item => item.id !== id));
  };

  const handleUpdateChapter = (id: string, updated: Partial<TimelineEvent>) => {
    updateField('timeline', site.timeline.map(item => item.id === id ? { ...item, ...updated } : item));
    setEditingChapterId(null);
  };

  const handleLoadOccasionMilestones = (occ: OccasionType) => {
    const milestones = getPresetMilestones(occ, site.recipientName);
    updateField('timeline', milestones);
  };

  // Quick preset template loader: synchronizes occasion, theme, slug, domain, messages & chapters!
  const loadOccasionTemplate = (occ: OccasionType) => {
    let headline = '';
    let subheadline = '';
    let letter = '';
    let secret = '';

    const recName = site.recipientName.trim() || 'My Favorite Person';
    const updatedSlug = generateSlug(recName, occ, occ === 'others' ? site.customOccasionName : undefined);
    const updatedDomain = generateDomain(recName, occ, occ === 'others' ? site.customOccasionName : undefined);

    if (occ === 'birthday') {
      headline = `Happy Birthday, ${recName}! 🎂✨`;
      subheadline = 'May your day be filled with endless joy, surprises, and laughter.';
      letter = `Dearest ${recName},\n\nAnother trip around the sun! Thank you for bringing so much energy and warmth into our lives. May every dream you are chasing this year come true. Let\'s celebrate you today and always!`;
      secret = 'Your real birthday gift is waiting for you in person! 🎁';
    } else if (occ === 'anniversary') {
      headline = `Happy Anniversary, ${recName} 💍✨`;
      subheadline = 'Celebrating every single moment and year spent holding your hand.';
      letter = `My Beloved ${recName},\n\nLooking back on our journey, every single hardship was easier with you and every joy was doubled. Thank you for choosing me every single day. Here is to a lifetime of love and togetherness.`;
      secret = 'Pack your bags for a weekend getaway! 🧳✈️';
    } else if (occ === 'valentines') {
      headline = `Will You Be My Valentine, ${recName}? 🌹❤️`;
      subheadline = 'You hold the key to my heart, today and forever.';
      letter = `To my dearest ${recName},\n\nJust thinking about you makes my day instantly brighter. You make ordinary moments feel like poetry. Happy Valentine\'s Day, my sweetest angel.`;
      secret = 'Dinner reservation is set for tonight at 8 PM! 🍷';
    } else if (occ === 'sorry') {
      headline = `I Am Truly Sorry, ${recName}... Please Forgive Me 🌧️🕊️`;
      subheadline = 'Your peace and happiness mean everything to me, and I deeply regret hurting you.';
      letter = `Dear ${recName},\n\nI was careless and thoughtless, and seeing you hurt because of me breaks my heart. I value you more than words can say. Please know how deeply sorry I am, and I hope we can smile together again soon.`;
      secret = 'I made your favorite sweet treats to bring over. Can I see you? 🍰';
    } else if (occ === 'proposal') {
      headline = `${recName}, Will You Marry Me? 💍💎`;
      subheadline = 'I want to spend every sunrise and sunset of my life by your side.';
      letter = `From the moment you entered my world, I knew you were the one. I want to build a lifetime of memories, laugh through every storm, and hold your hand forever. Will you do me the greatest honor of becoming my wife?`;
      secret = 'Look under the seat for the ring box! 💍✨';
    } else if (occ === 'graduation') {
      headline = `Congratulations Graduate, ${recName}! 🎓✨`;
      subheadline = 'The tassel was worth the hassle! So incredibly proud of all your hard work and achievements.';
      letter = `Dearest ${recName},\n\nYou did it! Watching your dedication, late-night study sessions, and perseverance culminate in this graduation milestone is an inspiration to all of us.\n\nNever forget how hard you worked to get here. The world is waiting for your talents, passion, and brilliance. Congratulations on your graduation!\n\nCaps off to you! 🎓✨`;
      secret = 'Your real graduation gift is waiting for you tonight! 🎁🥂';
    } else if (occ === 'congratulations') {
      headline = `Huge Congratulations, ${recName}! 🏆🎉`;
      subheadline = 'Celebrating this incredible milestone and victory with immense pride and joy!';
      letter = `Dear ${recName},\n\nYour hard work, patience, and unrelenting dedication have truly paid off. Milestones like this come only to those who dare to dream big and put in the real effort.\n\nWe couldn't be prouder of this triumph. Here's to celebrating your win today and all the bigger heights you will reach next!`;
      secret = 'Your celebration treat is on us! Check with the sender! 🥂🍾';
    } else if (occ === 'others' || occ === 'custom') {
      const customTitle = site.customOccasionName || 'Special Milestone';
      headline = `Celebrating ${customTitle}, ${recName}! ✨`;
      subheadline = 'A personalized website crafted especially to celebrate this unique occasion.';
      letter = `Dearest ${recName},\n\nSpecial moments deserve to be celebrated in a special way! This website was customized just for you to mark this meaningful milestone.\n\nThank you for bringing so much brightness to our lives. Here's to making memories that will last forever!`;
      secret = 'A special surprise is waiting for you! 🎁';
    }

    const matchingTheme = DEFAULT_THEMES.find(t => t.occasion === occ) || DEFAULT_THEMES[0];

    onUpdateSite({
      ...site,
      occasion: occ,
      themeId: matchingTheme.id,
      themeConfig: matchingTheme,
      flyingHeartsActive: matchingTheme.effects.flyingHearts,
      flyingBalloonsActive: matchingTheme.effects.flyingBalloons,
      headline,
      subheadline,
      mainLetter: letter,
      secretMessage: secret,
      slug: updatedSlug,
      customDomain: updatedDomain,
      timeline: getPresetMilestones(occ, recName)
    });
  };

  const handleWhatsAppOrder = () => {
    const slugVal = site.slug || generateSlug(site.recipientName, site.occasion);
    const domainVal = site.customDomain || generateDomain(site.recipientName, site.occasion);
    const text = encodeURIComponent(
      `Hello Customsitesnepal! 🚀\nI created an occasion website:\nRecipient: ${site.recipientName || 'Special Person'}\nOccasion: ${site.occasion}\nSlug: ${slugVal}\nDesired Custom Domain: ${domainVal} (🔒 Reserved - Locked until payment)\nPlease send me the Direct Preview Link, QR Code, and payment details! My contact: ${site.creatorPhone || '+9779866266021'}`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  const handleSaveToSupabase = async () => {
    setIsSavingCloud(true);
    const res = await saveSiteToSupabase(site);
    setIsSavingCloud(false);
    if (res.success) {
      setSaveCloudSuccess(true);
      setTimeout(() => setSaveCloudSuccess(false), 3500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Admin Workspace Toolbar when loaded in Editable Format (?edit=slug) */}
      {isAdminMode && (
        <div className="mb-8 p-5 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border-2 border-indigo-500/50 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500 text-white uppercase tracking-wider">
                  👑 Owner Admin Mode
                </span>
                <span className="text-xs font-bold text-indigo-300">
                  Editing Customer Request: <span className="font-mono text-emerald-400">{site.slug}</span>
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Recipient: <strong className="text-white">{site.recipientName || 'Valued Recipient'}</strong> • Occasion: <strong className="text-white capitalize">{site.occasion}</strong> • Customer Contact: <strong className="text-emerald-400 font-mono">{site.creatorPhone || 'Not provided'}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Approval status toggle */}
              <button
                type="button"
                onClick={handleToggleApproval}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  site.status === 'published'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                }`}
                title="Toggle whether customer can view live website"
              >
                {site.status === 'published' ? <Check className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                <span>{site.status === 'published' ? '✅ Status: Approved & Live' : '⏳ Status: Pending Review'}</span>
              </button>

              {/* Save changes to cloud */}
              <button
                type="button"
                onClick={handleSaveToSupabase}
                disabled={isSavingCloud}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {isSavingCloud ? <span className="animate-spin">⏳</span> : <Database className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{saveCloudSuccess ? 'Saved in Cloud!' : 'Save Edits'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-300">
              💡 As the owner, you can edit all text, chapters, photos, and songs below. Once verified, deliver the live link and gift QR code to the customer!
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenDomainModal}
                className="px-3.5 py-2 rounded-xl bg-indigo-600/40 hover:bg-indigo-600/60 text-indigo-200 border border-indigo-500/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-indigo-300" />
                <span>View Link & QR</span>
              </button>

              <button
                type="button"
                onClick={handleDeliverToCustomerOnWhatsApp}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>📲 Deliver to Customer on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Studio Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-white/10 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Wand2 className="w-4 h-4" />
            <span>Interactive Website Builder Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Customise Your Occasion Website
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build zero-lag, premium custom websites for birthdays, anniversaries, apologies, and love in minutes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenPinterestModal}
            className="px-4 py-2 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/30 hover:bg-pink-500/30 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm cursor-pointer"
          >
            <Palette className="w-4 h-4 text-pink-400" />
            <span>Import Pinterest Theme</span>
          </button>

          {/* Launch Live Preview: ALWAYS available so customer can see exactly how it looks before payment! */}
          <button
            onClick={handleLaunchPreview}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-rose-500/30 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            title="Preview your website with full animations, music, and interactive surprises"
          >
            <Eye className="w-4 h-4" />
            <span>Launch Live Preview 👁️</span>
          </button>
        </div>
      </div>

      {/* Occasion Quick Presets Bar: Displayed in 2 Columns with Full Words (No Truncation) */}
      <div className="mb-8">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          1. Select Occasion Presets (Auto-Configures Theme, Story, Slug & Domain)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
          {[
            { id: 'birthday', label: 'Birthday 🎂', icon: '🎉', desc: 'Party balloons, birthday cake & candle blowout' },
            { id: 'anniversary', label: 'Anniversary 💍', icon: '🥂', desc: 'Milestone timeline, champagne toast & love letter' },
            { id: 'valentines', label: "Valentine's ❤️", icon: '🌹', desc: 'Sealed wax envelope, hearts & secret scratchcard' },
            { id: 'sorry', label: 'Apology / Sorry 🥺', icon: '🕊️', desc: 'Forgiveness score slider, rain aesthetic & peace notes' },
            { id: 'proposal', label: 'Proposal 💎', icon: '💍', desc: 'Velvet ring box reveal, fireworks & Ed Sheeran songs' },
            { id: 'congratulations', label: 'Congratulations 🏆', icon: '🍾', desc: 'Celebrate victory, promotions, trophies & achievements' },
            { id: 'graduation', label: 'Graduation 🎓', icon: '🎓', desc: 'Convocation party, honors list & cap toss celebration' },
            { id: 'others', label: 'Others / Custom ✨', icon: '✨', desc: 'Design your own custom celebration or family event' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => loadOccasionTemplate(item.id as OccasionType)}
              className={`p-3.5 sm:p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all cursor-pointer ${
                site.occasion === item.id
                  ? 'bg-rose-600/20 border-rose-500 text-white shadow-lg shadow-rose-600/20 scale-[1.01]'
                  : 'bg-slate-900/70 border-white/10 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <span className="text-2xl shrink-0">{item.icon}</span>
              <div className="min-w-0 flex-1">
                <span className="text-sm font-bold text-white block leading-tight">{item.label}</span>
                <span className="text-[11px] text-slate-400 block mt-0.5 leading-snug">{item.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Section for Others / Custom Occasions */}
      {(site.occasion === 'others' || site.occasion === 'custom') && (
        <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-purple-950/40 via-slate-900 to-pink-950/30 border border-purple-500/30 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center space-x-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Custom Occasion Studio (Create Your Own Celebration)</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Design Your Own Unique Occasion
              </h3>
              <p className="text-xs text-slate-400">
                Craft a website for Baby Showers, Farewells, Promotions, Housewarmings, Pet Birthdays, or any event!
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-semibold border border-purple-500/40 self-start sm:self-auto">
              ✨ Freeform Custom Mode
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                What is this celebration for? (Custom Occasion Name) *
              </label>
              <input
                type="text"
                placeholder="e.g. Baby Shower, Farewell Party, Friendship Day, Housewarming..."
                value={site.customOccasionName || ''}
                onChange={(e) => handleCustomOccasionNameChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-500/40 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Quick Idea Suggestions (Click to Apply):
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Baby Shower 🍼',
                  'Farewell Party ✈️',
                  'Housewarming 🏡',
                  'New Job / Promotion 💼',
                  'Mother\'s Day 💐',
                  'Friendship Day 🌟',
                  'Pet Celebration 🐾',
                  'Retirement Party 🥂'
                ].map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => handleCustomOccasionNameChange(idea)}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-400 text-[11px] text-slate-300 hover:text-white transition-all cursor-pointer"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Theme Cards Shelf - Visual Theme Previews with Actual Cover Samples & Aesthetics */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
              2. Choose Visual Theme & Aesthetic (Live Visual Previews)
            </label>
            <p className="text-[11px] text-slate-500">
              Each theme comes with custom color gradients, typography, and interactive particle animations
            </p>
          </div>
          <span className="text-xs text-rose-400 hover:underline cursor-pointer flex items-center gap-1 shrink-0" onClick={onOpenPinterestModal}>
            <span>Pinterest Moodboards</span>
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>

        {/* Pinterest Theme Active Banner */}
        {site.themeId.startsWith('pinterest-') && (
          <div className="mb-4 p-3.5 rounded-2xl bg-pink-500/15 border border-pink-500/40 flex flex-wrap items-center justify-between gap-2 text-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
              <span className="text-pink-100 font-semibold">
                Pinterest Theme Active: "{site.themeConfig.name}" ({site.themeConfig.tagline})
              </span>
            </div>
            <span className="font-mono text-[10px] text-pink-300 bg-pink-500/20 px-2.5 py-0.5 rounded-full border border-pink-500/30">
              ✨ Applied to Site
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(!DEFAULT_THEMES.some(t => t.id === site.themeConfig.id)
            ? [site.themeConfig, ...DEFAULT_THEMES]
            : DEFAULT_THEMES
          ).map((theme) => {
            const isSelected = site.themeId === theme.id;
            return (
              <div
                key={theme.id}
                onClick={() => handleSelectTheme(theme)}
                className={`group rounded-2xl border cursor-pointer transition-all duration-200 overflow-hidden bg-slate-900/90 hover:scale-[1.02] shadow-xl relative ${
                  isSelected
                    ? 'border-rose-500 ring-2 ring-rose-500/40 shadow-rose-500/20'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Visual Cover Banner Sample */}
                <div className="h-32 w-full relative overflow-hidden bg-slate-950">
                  <img
                    src={theme.bannerImage}
                    alt={theme.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Badges on cover */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/10">
                      {theme.badge}
                    </span>
                  </div>

                  {isSelected && (
                    <div className="absolute top-2.5 right-2.5 flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold shadow-lg">
                      <Check className="w-3 h-3" />
                      <span>Active</span>
                    </div>
                  )}

                  {/* Mini Mockup Visual Preview of Typography & Ambient Gradient */}
                  <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
                    <div>
                      <p className={`text-sm font-bold text-white drop-shadow-md ${
                        theme.fontFamily === 'serif' ? 'font-serif' :
                        theme.fontFamily === 'cursive' ? 'font-cursive text-base' :
                        theme.fontFamily === 'mono' ? 'font-mono' : 'font-sans'
                      }`}>
                        {theme.name}
                      </p>
                      <span className="text-[10px] text-slate-300 font-mono">Font: {theme.fontFamily}</span>
                    </div>
                    {/* Interactive effect badges */}
                    <div className="flex space-x-1">
                      {theme.effects.flyingHearts && <span title="Flying Hearts" className="text-xs">💖</span>}
                      {theme.effects.flyingBalloons && <span title="Flying Balloons" className="text-xs">🎈</span>}
                      {theme.effects.ringBox && <span title="Velvet Ring Box" className="text-xs">💍</span>}
                      {theme.effects.candleBlowout && <span title="Blowout Candle" className="text-xs">🎂</span>}
                    </div>
                  </div>
                </div>

                {/* Card Content & Color Palette */}
                <div className="p-3.5 space-y-2">
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {theme.tagline}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: theme.primaryColor }} />
                      <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: theme.secondaryColor }} />
                      <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: theme.accentColor }} />
                      <span className="text-[10px] text-slate-400 font-mono ml-1">{theme.primaryColor}</span>
                    </div>

                    <span className={`text-[10px] font-semibold ${isSelected ? 'text-rose-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                      {isSelected ? '✓ Selected' : 'Click to Apply'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tab Navigation for Detailed Customization */}
      <div className="bg-slate-900/90 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 border-b border-white/10 scrollbar-none">
          {[
            { id: 'basics', label: 'Recipient & Titles', icon: FileText },
            { id: 'letter', label: 'Message & Letter', icon: Heart },
            { id: 'chapters', label: 'Chapter Milestones ⏳', icon: Clock },
            { id: 'photos', label: 'Photo Gallery 📸', icon: ImageIcon },
            { id: 'music', label: 'Music & Audio', icon: Music },
            { id: 'vueEngine', label: 'Vue 3 Live Engine', icon: Sparkles },
            { id: 'domain', label: isAdminMode ? 'Admin: Domain & QR 📱' : 'Submit & Request QR 🚀', icon: isAdminMode ? QrCode : Send },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          {/* Live Preview Button Added Directly After Custom Domain */}
          <button
            onClick={onPreview}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-md shadow-rose-500/25 transition-all transform hover:scale-105 active:scale-95 ml-2 cursor-pointer"
            title="Launch Full Live Preview"
          >
            <Eye className="w-4 h-4" />
            <span>Live Preview 👁️</span>
          </button>
        </div>

        {/* Tab 1: Basics - Recipient, Titles, AND Live Auto-Generated Slug/Domain */}
        {activeTab === 'basics' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Recipient Name (Who is this website for?) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mummy and Papa, Aarav, Alisha..."
                  value={site.recipientName}
                  onChange={(e) => handleRecipientNameChange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-semibold"
                />
                <p className="text-[11px] text-emerald-400 mt-1">
                  ✨ Auto-syncs your website slug & domain as you type!
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Sender Name (From whom?) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Samir, Your Loving Kids, Bikash..."
                  value={site.senderName}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            {/* Live Website Slug & Custom Domain Showcase in Tab 1 */}
            <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  Your Website Addresses (Live Synced)
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isAdminMode 
                    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
                    : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                }`}>
                  {isAdminMode ? 'Ready to Share' : '🔒 Protected'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Instant Web Link (Slug):</label>
                  <div className="flex items-center bg-slate-950 px-3 py-2 rounded-xl border border-white/10 font-mono">
                    <span className="text-slate-500 text-[11px] select-none">customsitesnepal.com/site/</span>
                    {isAdminMode ? (
                      <input
                        type="text"
                        value={site.slug}
                        onChange={(e) => updateField('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                        className="flex-1 bg-transparent text-emerald-400 font-bold focus:outline-none text-xs ml-0.5"
                      />
                    ) : (
                      <div className="flex items-center justify-between flex-1 ml-0.5">
                        <span className="text-slate-400 font-bold text-xs tracking-widest font-mono">-----</span>
                        <span className="text-[10px] text-amber-400 flex items-center gap-1 font-sans">
                          <Lock className="w-3 h-3" />
                          <span>Locked until payment</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Custom Customer Domain (Locked until payment):</label>
                  <div className="flex items-center bg-slate-950 px-3 py-2 rounded-xl border border-white/10 font-mono">
                    <span className="text-slate-500 text-[11px] select-none">https://</span>
                    {isAdminMode ? (
                      <input
                        type="text"
                        placeholder="e.g. mummyandpapaanniversary.com"
                        value={site.customDomain || ''}
                        onChange={(e) => updateField('customDomain', e.target.value.toLowerCase())}
                        className="flex-1 bg-transparent text-indigo-300 font-bold focus:outline-none text-xs ml-0.5"
                      />
                    ) : (
                      <div className="flex items-center justify-between flex-1 ml-0.5">
                        <span className="text-slate-400 font-bold text-xs tracking-widest font-mono">-----</span>
                        <span className="text-[10px] text-amber-400 flex items-center gap-1 font-sans">
                          <Lock className="w-3 h-3" />
                          <span>Locked</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Direct Preview & QR Access */}
              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                {isAdminMode ? (
                  <>
                    <span className="text-slate-300 font-mono text-[11px] truncate max-w-sm">
                      Direct Link: <strong className="text-emerald-400">{directPreviewUrl}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopyDirectLink}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedDirectLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedDirectLink ? 'Copied!' : 'Copy Direct Link'}</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('domain')}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <QrCode className="w-3 h-3 text-indigo-400" />
                        <span>View QR Code →</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-slate-400 font-mono text-[11px] truncate max-w-sm">
                      Website Slug: <strong className="text-slate-400 font-mono tracking-widest">-----</strong>
                    </span>
                    <span className="text-amber-400 text-[11px] font-semibold flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Gift QR Code & Live Link delivered after payment confirmation</span>
                    </span>
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Main Headline Banner *
              </label>
              <input
                type="text"
                placeholder="e.g. 5 Years of Pure Magic & Love 💍"
                value={site.headline}
                onChange={(e) => updateField('headline', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Subheadline / Catchy Note
              </label>
              <input
                type="text"
                placeholder="e.g. Celebrating every single moment and year spent holding your hand."
                value={site.subheadline}
                onChange={(e) => updateField('subheadline', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Occasion Target Date (For Countdown Timer)
                </label>
                <input
                  type="date"
                  value={site.eventDate || ''}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your Phone / WhatsApp (For Orders)
                </label>
                <input
                  type="text"
                  placeholder="+977 9866266021"
                  value={site.creatorPhone}
                  onChange={(e) => updateField('creatorPhone', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Letter & Interactive Effects */}
        {activeTab === 'letter' && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Letter Heading
              </label>
              <input
                type="text"
                placeholder="e.g. A Special Message For You / My Sincere Apology"
                value={site.letterHeading}
                onChange={(e) => updateField('letterHeading', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Heartfelt Personal Message / Love Letter *
              </label>
              <textarea
                rows={6}
                placeholder="Write your genuine emotions, memories, wishes, or apology here..."
                value={site.mainLetter}
                onChange={(e) => updateField('mainLetter', e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Secret Message (Hidden Behind Scratch Card) 🎁
              </label>
              <input
                type="text"
                placeholder="e.g. Check the glovebox tonight! / I bought us movie tickets!"
                value={site.secretMessage || ''}
                onChange={(e) => updateField('secretMessage', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            {/* Interactive Feature Toggles */}
            <div className="pt-4 border-t border-white/10">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                Engagement & Animation Toggles
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div
                  onClick={() => updateField('flyingHeartsActive', !site.flyingHeartsActive)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    site.flyingHeartsActive
                      ? 'bg-rose-500/20 border-rose-500 text-white'
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Heart className="w-4 h-4 text-rose-400" />
                    <span className="text-xs font-bold">Flying Hearts</span>
                  </div>
                  <span className="text-xs font-mono font-bold">
                    {site.flyingHeartsActive ? 'ON' : 'OFF'}
                  </span>
                </div>

                <div
                  onClick={() => updateField('flyingBalloonsActive', !site.flyingBalloonsActive)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    site.flyingBalloonsActive
                      ? 'bg-amber-500/20 border-amber-500 text-white'
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-base">🎈</span>
                    <span className="text-xs font-bold">Flying Balloons</span>
                  </div>
                  <span className="text-xs font-mono font-bold">
                    {site.flyingBalloonsActive ? 'ON' : 'OFF'}
                  </span>
                </div>

                <div
                  onClick={() => updateField('enableEnvelopeReveal', !site.enableEnvelopeReveal)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    site.enableEnvelopeReveal
                      ? 'bg-purple-500/20 border-purple-500 text-white'
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-base">💌</span>
                    <span className="text-xs font-bold">Wax Sealed Letter</span>
                  </div>
                  <span className="text-xs font-mono font-bold">
                    {site.enableEnvelopeReveal ? 'ON' : 'OFF'}
                  </span>
                </div>

                <div
                  onClick={() => updateField('enableScratchCard', !site.enableScratchCard)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    site.enableScratchCard
                      ? 'bg-emerald-500/20 border-emerald-500 text-white'
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Gift className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold">Scratch Card</span>
                  </div>
                  <span className="text-xs font-mono font-bold">
                    {site.enableScratchCard ? 'ON' : 'OFF'}
                  </span>
                </div>

                <div
                  onClick={() => updateField('enableCountDown', !site.enableCountDown)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    site.enableCountDown
                      ? 'bg-sky-500/20 border-sky-500 text-white'
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <span className="text-xs font-bold">Countdown Clock</span>
                  </div>
                  <span className="text-xs font-mono font-bold">
                    {site.enableCountDown ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Chapter Milestones (FIX FOR IMAGE 2: Complete Chapter & Milestone Editing) */}
        {activeTab === 'chapters' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-white/10 gap-3">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-rose-400" />
                  Our Chapter Milestones & Story Timeline ⏳
                </h4>
                <p className="text-xs text-slate-400">
                  Add and edit the chapters of your journey shown on the occasion website
                </p>
              </div>

              <button
                onClick={() => handleLoadOccasionMilestones(site.occasion)}
                className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all self-start sm:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reset to {site.occasion} chapters</span>
              </button>
            </div>

            {/* Add New Milestone Card */}
            <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                + Add A New Chapter / Milestone
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Date / Year Badge *</label>
                  <input
                    type="text"
                    placeholder="e.g. 2018 or Nov 2021 or Today"
                    value={newChapterDate}
                    onChange={(e) => setNewChapterDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400 font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-slate-400 mb-1">Chapter Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Where It All Began / First Trip to Pokhara"
                    value={newChapterTitle}
                    onChange={(e) => setNewChapterTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Chapter Description & Memory *</label>
                <textarea
                  rows={2}
                  placeholder="Describe this special moment, what happened, and why it is unforgettable..."
                  value={newChapterDesc}
                  onChange={(e) => setNewChapterDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400 leading-relaxed"
                />
              </div>

              <button
                onClick={handleAddChapter}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Milestone to Timeline</span>
              </button>
            </div>

            {/* List of Existing Chapters */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Current Milestones ({site.timeline?.length || 0})
              </span>

              {site.timeline && site.timeline.length > 0 ? (
                <div className="space-y-3">
                  {site.timeline.map((chapter, idx) => (
                    <div
                      key={chapter.id || idx}
                      className="p-4 rounded-2xl bg-slate-950 border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group hover:border-rose-500/40 transition-colors"
                    >
                      {editingChapterId === chapter.id ? (
                        <div className="w-full space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              defaultValue={chapter.date}
                              id={`edit-date-${chapter.id}`}
                              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/20 text-xs text-white"
                            />
                            <input
                              type="text"
                              defaultValue={chapter.title}
                              id={`edit-title-${chapter.id}`}
                              className="sm:col-span-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/20 text-xs text-white font-bold"
                            />
                          </div>
                          <textarea
                            rows={2}
                            defaultValue={chapter.description}
                            id={`edit-desc-${chapter.id}`}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/20 text-xs text-slate-200"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                const d = (document.getElementById(`edit-date-${chapter.id}`) as HTMLInputElement)?.value;
                                const t = (document.getElementById(`edit-title-${chapter.id}`) as HTMLInputElement)?.value;
                                const desc = (document.getElementById(`edit-desc-${chapter.id}`) as HTMLTextAreaElement)?.value;
                                handleUpdateChapter(chapter.id, { date: d, title: t, description: desc });
                              }}
                              className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                            >
                              Save Chapter
                            </button>
                            <button
                              onClick={() => setEditingChapterId(null)}
                              className="px-3 py-1 rounded-lg bg-white/10 text-slate-300 text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold">
                                {chapter.date}
                              </span>
                              <h5 className="text-sm font-bold text-white">{chapter.title}</h5>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">
                              {chapter.description}
                            </p>
                          </div>

                          <div className="flex items-center space-x-2 self-end sm:self-start shrink-0">
                            <button
                              onClick={() => setEditingChapterId(chapter.id)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                              title="Edit Chapter"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteChapter(chapter.id)}
                              className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/30 text-red-400 transition-colors"
                              title="Delete Chapter"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic p-4 text-center bg-slate-950 rounded-2xl">
                  No chapters added yet. Click "+ Add A New Chapter" above to start your story!
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Photos (FIX FOR IMAGE 5: Choose from Gallery/Files + Paste Image + Paste URL) */}
        {activeTab === 'photos' && (
          <div className="space-y-6 animate-fadeIn" onPaste={handlePasteImage}>
            {/* Hidden device file input for mobile gallery & desktop files */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />

            {/* Modern Multi-Option Upload Dropzone */}
            <div className="bg-slate-950 p-5 rounded-3xl border-2 border-dashed border-rose-500/30 hover:border-rose-500/60 transition-colors space-y-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto shadow-md">
                  <ImagePlus className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">Add Photos to Your Polaroid Memory Wall</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Pick images from your <strong className="text-white">Mobile Gallery</strong>, <strong className="text-white">Desktop Photos/Files</strong>, or <strong className="text-white">Paste directly</strong> from clipboard!
                </p>
              </div>

              {/* Action Buttons for Device Gallery & Clipboard Paste */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose from Gallery / My Files</span>
                </button>

                <button
                  type="button"
                  onClick={handleClipboardPasteButtonClick}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-2 transition-all border border-white/10 cursor-pointer"
                >
                  <Clipboard className="w-4 h-4 text-rose-400" />
                  <span>Paste Image (or Ctrl+V)</span>
                </button>
              </div>

              {/* Optional Caption & URL fallback accordion */}
              <div className="pt-3 border-t border-white/5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Optional Photo Caption</label>
                    <input
                      type="text"
                      placeholder="e.g. Unforgettable trek in Pokhara! ✨"
                      value={newPhotoCaption}
                      onChange={(e) => setNewPhotoCaption(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Or Paste Image URL (Unsplash, Imgur, direct link)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/..."
                        value={newPhotoUrl}
                        onChange={(e) => setNewPhotoUrl(e.target.value)}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400"
                      />
                      <button
                        type="button"
                        onClick={handleAddPhotoUrl}
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs shrink-0 cursor-pointer"
                      >
                        Add URL
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* List of currently added photos */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Current Memory Wall Photos ({site.photos.length})
                </h4>
                <span className="text-[11px] text-slate-500">Polaroid cards in website</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {site.photos.map((photo) => (
                  <div key={photo.id} className="bg-slate-950 rounded-2xl border border-white/10 p-3 relative group shadow-lg">
                    <div className="w-full h-52 rounded-xl overflow-hidden bg-slate-900/90 mb-2 flex items-center justify-center p-1">
                      <img src={photo.url} alt={photo.caption} className="w-full h-full object-contain" />
                    </div>
                    <p className="text-xs text-slate-300 font-medium truncate font-cursive text-sm">{photo.caption}</p>
                    <button
                      onClick={() => handleRemovePhoto(photo.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-full bg-red-600/80 text-white hover:bg-red-600 transition-opacity shadow-md cursor-pointer"
                      title="Remove Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Music & Audio */}
        {activeTab === 'music' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                Select Music Source
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'spotify', label: 'Spotify Track', icon: '🎧' },
                  { id: 'youtube', label: 'YouTube Video', icon: '▶️' },
                  { id: 'preset', label: 'Curated Audio', icon: '🎶' },
                  { id: 'apple', label: 'Apple Music', icon: '🍎' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => updateField('musicType', item.id as MusicSourceType)}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      site.musicType === item.id
                        ? 'bg-rose-600/20 border-rose-500 text-white shadow-md shadow-rose-600/20'
                        : 'bg-slate-950 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-xl block mb-1">{item.icon}</span>
                    <span className="text-xs font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {site.musicType === 'spotify' && 'Spotify Track URL (e.g. https://open.spotify.com/track/...)'}
                {site.musicType === 'youtube' && 'YouTube URL (e.g. https://www.youtube.com/watch?v=...)'}
                {site.musicType === 'preset' && 'Preset Theme Audio (Choose melody below)'}
                {site.musicType === 'apple' && 'Apple Music Track URL'}
              </label>
              {site.musicType === 'preset' ? (
                <select
                  value={site.musicUrl}
                  onChange={(e) => updateField('musicUrl', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                >
                  <option value="romantic-strings">Romantic Piano & Cello Serenade</option>
                  <option value="gentle-rain-acoustic">Gentle Rain & Calming Acoustic Guitar</option>
                  <option value="happy-birthday-party">Celebration Birthday Instrumental</option>
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="Paste URL here..."
                  value={site.musicUrl}
                  onChange={(e) => updateField('musicUrl', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-mono"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Song Title</label>
                <input
                  type="text"
                  placeholder="e.g. Perfect Symphony / Until I Found You"
                  value={site.musicTitle}
                  onChange={(e) => updateField('musicTitle', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Artist Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ed Sheeran / Stephen Sanchez"
                  value={site.musicArtist}
                  onChange={(e) => updateField('musicArtist', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-950 rounded-xl border border-white/10">
              <input
                type="checkbox"
                id="autoPlayCheck"
                checked={site.autoPlayAudio}
                onChange={(e) => updateField('autoPlayAudio', e.target.checked)}
                className="w-4 h-4 accent-rose-500 rounded cursor-pointer"
              />
              <label htmlFor="autoPlayCheck" className="text-xs text-slate-300 cursor-pointer">
                Auto-play background music on load (where browser policies allow)
              </label>
            </div>
          </div>
        )}

        {/* Tab 6: Custom Domain & QR / Order Submission */}
        {activeTab === 'domain' && (
          <div className="space-y-6 animate-fadeIn">
            {isAdminMode ? (
              /* --- ADMIN / OWNER WORKSPACE VIEW --- */
              <div className="space-y-6">
                {/* Owner PIN Security Notice */}
                <div className="flex flex-wrap items-center justify-between text-xs text-slate-300 bg-slate-900/80 px-4 py-2.5 rounded-2xl border border-rose-500/20 gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-rose-400" />
                    <span>Owner PIN Protection: <strong className="text-white">Active (Default: 9866)</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newPin = prompt('Set your new Custom Owner PIN (minimum 4 digits):', localStorage.getItem('csn_custom_pin') || '9866');
                      if (newPin && newPin.trim().length >= 4) {
                        localStorage.setItem('csn_custom_pin', newPin.trim());
                        alert(`✅ New Owner PIN saved successfully: ${newPin.trim()}`);
                      }
                    }}
                    className="text-xs text-rose-400 hover:text-rose-300 font-bold hover:underline cursor-pointer"
                  >
                    Change Secret PIN
                  </button>
                </div>

                {/* Section 1: Direct Preview Link & QR Code (Admin Full Access) */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/30 space-y-4 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      1. Direct Preview Link & QR Code (Owner Management)
                    </label>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Owner Access
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    This is your customer's live preview link and printable QR code. After confirming payment, you can download the PNG or send it directly to your customer on WhatsApp.
                  </p>

                  {/* Direct Preview Link Field */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-900 p-2.5 rounded-xl border border-white/10 font-mono text-xs sm:text-sm">
                    <span className="text-emerald-400 font-bold truncate flex-1 px-2 select-all">
                      {directPreviewUrl}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleCopyDirectLink}
                        className="px-3.5 py-2 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedDirectLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedDirectLink ? 'Copied Link!' : 'Copy Direct Link'}</span>
                      </button>
                      <a
                        href={directPreviewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                        title="Open Direct Preview"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* QR Code and Actions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center pt-3 border-t border-white/10">
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <QrCode className="w-4 h-4 text-emerald-400" />
                          Gift Hamper QR Code (Instant Scan)
                        </h4>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                          This QR code automatically opens the direct preview link. Print this onto gift cards, envelopes, cake tags, or deliver the PNG to your customer on WhatsApp!
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={downloadQrCode}
                          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-yellow-400" />
                          <span>Download QR Code (PNG)</span>
                        </button>
                        <button
                          onClick={handleDeliverToCustomerOnWhatsApp}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-emerald-600/20 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Deliver Link & QR to Customer</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center sm:items-end">
                      {qrCodeDataUrl ? (
                        <div className="p-3 bg-white rounded-2xl shadow-xl text-center border-2 border-emerald-500/40">
                          <img src={qrCodeDataUrl} alt="Gift QR Code" className="w-32 h-32 mx-auto" />
                          <p className="text-[10px] text-slate-900 font-bold mt-1">Scan for Live Surprise</p>
                        </div>
                      ) : (
                        <div className="w-32 h-32 bg-slate-900 rounded-2xl flex items-center justify-center text-xs text-slate-500">
                          Generating QR...
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2: Custom Branded Domain (.com) */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-indigo-400" />
                      2. Custom Branded Domain (.com) — 🔒 Locked Until Payment
                    </label>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${
                      isDomainPaid 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {isDomainPaid ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                      <span>{isDomainPaid ? 'Domain Unlocked (Paid)' : 'Hidden From Customer (Locked)'}</span>
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Desired Custom Domain (e.g. yourname.com)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        placeholder="e.g. mummyandpapaanniversary.com"
                        value={site.customDomain || ''}
                        onChange={(e) => updateField('customDomain', e.target.value.toLowerCase())}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-400 font-mono"
                      />
                      <button
                        onClick={onOpenDomainModal}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Open Domain & DNS Manager →</span>
                      </button>
                    </div>
                  </div>

                  {/* Owner Payment Switch */}
                  <div className="p-3 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">Owner Payment Switch</span>
                      <p className="text-[10px] text-slate-400">Toggle once the customer pays via eSewa / Khalti (+977 9866266021)</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsDomainPaid(!isDomainPaid)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        isDomainPaid
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {isDomainPaid ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>{isDomainPaid ? 'Payment Confirmed (Unlocked)' : 'Mark Paid & Unlock'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* --- CUSTOMER SUBMISSION VIEW (LINK & QR ARE LOCKED) --- */
              <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-rose-500/30 space-y-6 shadow-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">Submit Website & Request Gift QR Code</h3>
                    <p className="text-xs text-slate-400">Your design is reviewed and activated by our team at Customsitesnepal</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 text-rose-200 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-rose-300 text-sm">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <span>How Customsitesnepal Surprise Delivery Works</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    To protect your occasion surprise and ensure premium quality (music streaming, HD photo polaroids, animated letters), your website is submitted directly to our design team. Once you send us your request and confirm payment via eSewa / Khalti (+977 9866266021), we deliver your exclusive Gift QR Code and Live Direct Link directly to your WhatsApp!
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-300">
                    Your Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <PhoneCall className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      placeholder="e.g. 9801055669"
                      value={site.creatorPhone || ''}
                      onChange={(e) => updateField('creatorPhone', e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-mono"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400">
                    We will send your Live Link, Gift QR Code (PNG), and payment confirmation directly to this WhatsApp number.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs font-mono space-y-1.5">
                  <div className="flex justify-between"><span className="text-slate-400">Recipient:</span> <strong className="text-white">{site.recipientName || 'Special One'}</strong></div>
                  <div className="flex justify-between"><span className="text-slate-400">Occasion:</span> <strong className="text-white capitalize">{site.occasion}</strong></div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Request Slug:</span> 
                    <strong className="text-slate-400 font-mono tracking-widest">{isAdminMode ? site.slug : '-----'}</strong>
                  </div>
                  <div className="flex justify-between"><span className="text-slate-400">Custom Domain (.com):</span> <strong className="text-amber-400">🔒 Locked (Activated after payment)</strong></div>
                </div>

                {/* Secure Status Notice: Direct Link & QR Code Delivered After Payment Confirmation */}
                <div className="p-3.5 bg-slate-900/90 rounded-2xl border border-amber-500/30 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 text-amber-300">
                    <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs leading-relaxed">
                      Shareable Live Link & Gift Hamper QR Code will be unlocked & delivered directly to your WhatsApp after payment confirmation.
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleLaunchPreview}
                    className="flex-1 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/15 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-rose-400" />
                    <span>See How It Looks (Live Preview)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCustomerSubmitOrder}
                    disabled={isSavingCloud}
                    className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSavingCloud ? 'Saving Website...' : '🚀 Submit & Request Payment QR'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Customsitesnepal Hotline */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  Customsitesnepal Order Hotline
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Phone: <span className="font-bold text-emerald-400">+977 9866266021</span> • We create custom websites for special occasions
                </p>
                <p className="text-[11px] font-mono text-emerald-300/80 mt-1">
                  Recipient: {site.recipientName || 'Special One'} • Slug: {site.slug} • Status: {site.status === 'published' ? 'Active' : 'Pending Review'}
                </p>
              </div>

              <button
                onClick={openCustomerWhatsApp}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Chat on WhatsApp (+977 9866266021)</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 7: Vue 3 Live Engine Interoperability */}
        {activeTab === 'vueEngine' && (
          <div className="space-y-4 animate-fadeIn">
            <VueContainer
              primaryColor={site.themeConfig.primaryColor}
              accentColor={site.themeConfig.accentColor}
              flyingHearts={site.flyingHeartsActive}
              flyingBalloons={site.flyingBalloonsActive}
              onThemeUpdate={({ primaryColor, accentColor }) => {
                onUpdateSite({
                  ...site,
                  themeConfig: {
                    ...site.themeConfig,
                    primaryColor,
                    accentColor,
                  }
                });
              }}
              onToggleHearts={(active) => updateField('flyingHeartsActive', active)}
              onToggleBalloons={(active) => updateField('flyingBalloonsActive', active)}
              onTriggerConfetti={() => {
                onPreview();
              }}
            />
          </div>
        )}
      </div>

      {/* Order Submitted Confirmation Modal (Customer View) */}
      {isSubmittedModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative animate-fadeIn text-center space-y-4 text-slate-100">
            <button
              onClick={() => setIsSubmittedModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-400">
              <Check className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white">Website Saved & Submitted!</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              Your occasion website for <strong className="text-white">{site.recipientName || 'your loved one'}</strong> is securely saved in our system. Send us a message on WhatsApp to confirm payment via eSewa / Khalti and receive your live link & Gift QR code!
            </p>

            <div className="p-3.5 bg-black/50 rounded-2xl border border-white/10 text-xs text-left font-mono space-y-1.5">
              <div className="flex justify-between"><span className="text-slate-400">Recipient:</span> <strong className="text-white">{site.recipientName}</strong></div>
              <div className="flex justify-between"><span className="text-slate-400">Occasion:</span> <strong className="text-white capitalize">{site.occasion}</strong></div>
              <div className="flex justify-between"><span className="text-slate-400">Order Slug:</span> <strong className="text-emerald-400">{site.slug}</strong></div>
              <div className="flex justify-between"><span className="text-slate-400">Status:</span> <strong className="text-amber-400">🔒 Awaiting Payment Confirmation</strong></div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsSubmittedModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Continue Editing
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSubmittedModalOpen(false);
                  openCustomerWhatsApp();
                }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Open WhatsApp to Confirm (+977 9866266021)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
