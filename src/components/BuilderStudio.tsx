import React, { useState } from 'react';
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
  HelpCircle,
  PhoneCall,
  Flame,
  Gift,
  Clock,
  Layers,
  Database,
  Cloud,
  CheckCircle2
} from 'lucide-react';
import { SiteData, OccasionType, ThemeConfig, PhotoItem, TimelineEvent, MusicSourceType } from '../types';
import { DEFAULT_THEMES } from '../data/defaultThemes';
import { VueContainer } from '../vue/VueContainer';
import { saveSiteToSupabase } from '../lib/supabase';

interface BuilderStudioProps {
  site: SiteData;
  onUpdateSite: (updated: SiteData) => void;
  onPreview: () => void;
  onOpenPinterestModal: () => void;
  onOpenDomainModal: () => void;
}

export const BuilderStudio: React.FC<BuilderStudioProps> = ({
  site,
  onUpdateSite,
  onPreview,
  onOpenPinterestModal,
  onOpenDomainModal,
}) => {
  const [activeTab, setActiveTab] = useState<'basics' | 'letter' | 'photos' | 'music' | 'domain' | 'vueEngine'>('basics');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [saveCloudSuccess, setSaveCloudSuccess] = useState(false);

  const handleSaveToSupabase = async () => {
    setIsSavingCloud(true);
    const res = await saveSiteToSupabase(site);
    setIsSavingCloud(false);
    if (res.success) {
      setSaveCloudSuccess(true);
      setTimeout(() => setSaveCloudSuccess(false), 3500);
    }
  };

  // Updates helper
  const updateField = <K extends keyof SiteData>(field: K, value: SiteData[K]) => {
    onUpdateSite({
      ...site,
      [field]: value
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

  const handleAddPhoto = () => {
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

  const handleRemovePhoto = (id: string) => {
    updateField('photos', site.photos.filter(p => p.id !== id));
  };

  // Quick preset messages
  const loadOccasionTemplate = (occ: OccasionType) => {
    let headline = '';
    let subheadline = '';
    let letter = '';
    let secret = '';

    if (occ === 'birthday') {
      headline = `Happy Birthday, ${site.recipientName || 'Bestie'}! 🎂✨`;
      subheadline = 'May your day be filled with endless joy, surprises, and laughter.';
      letter = `Dearest ${site.recipientName || 'One'},\n\nAnother trip around the sun! Thank you for bringing so much energy and warmth into our lives. May every dream you are chasing this year come true. Let\'s celebrate you today and always!`;
      secret = 'Your real birthday gift is waiting for you in person! 🎁';
    } else if (occ === 'anniversary') {
      headline = `Happy Anniversary, My Forever Love 💍✨`;
      subheadline = 'Celebrating every single moment and year spent holding your hand.';
      letter = `My Love,\n\nLooking back on our journey, every single hardship was easier with you and every joy was doubled. Thank you for choosing me every single day. Here is to a lifetime of love and togetherness.`;
      secret = 'Pack your bags for a weekend getaway! 🧳✈️';
    } else if (occ === 'valentines') {
      headline = `Will You Be My Valentine? 🌹❤️`;
      subheadline = 'You hold the key to my heart, today and forever.';
      letter = `To the love of my life,\n\nJust thinking about you makes my day instantly brighter. You make ordinary moments feel like poetry. Happy Valentine\'s Day, my sweetest angel.`;
      secret = 'Dinner reservation is set for tonight at 8 PM! 🍷';
    } else if (occ === 'sorry') {
      headline = `I Am Truly Sorry... Please Forgive Me 🌧️🕊️`;
      subheadline = 'Your peace and happiness mean everything to me, and I deeply regret hurting you.';
      letter = `Dear ${site.recipientName || 'Love'},\n\nI was careless and thoughtless, and seeing you hurt because of me breaks my heart. I value you more than words can say. Please know how deeply sorry I am, and I hope we can smile together again soon.`;
      secret = 'I made your favorite sweet treats to bring over. Can I see you? 🍰';
    } else if (occ === 'proposal') {
      headline = `${site.recipientName || 'My Love'}, Will You Marry Me? 💍💎`;
      subheadline = 'I want to spend every sunrise and sunset of my life by your side.';
      letter = `From the moment you entered my world, I knew you were the one. I want to build a lifetime of memories, laugh through every storm, and hold your hand forever. Will you do me the greatest honor of becoming my wife?`;
      secret = 'Look under the seat for the ring box! 💍✨';
    }

    onUpdateSite({
      ...site,
      occasion: occ,
      headline,
      subheadline,
      mainLetter: letter,
      secretMessage: secret
    });
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello Customsitesnepal! 🚀\nI created an occasion website:\nRecipient: ${site.recipientName}\nOccasion: ${site.occasion}\nSlug: ${site.slug}\nCustom Domain: ${site.customDomain || 'Standard'}\nPlease confirm hosting and launch! My contact: ${site.creatorPhone || '+9779866266021'}`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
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
            className="px-4 py-2 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/30 hover:bg-pink-500/30 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
          >
            <Palette className="w-4 h-4 text-pink-400" />
            <span>Import Pinterest Theme</span>
          </button>

          <button
            onClick={onOpenDomainModal}
            className="px-4 py-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
          >
            <Globe className="w-4 h-4 text-indigo-400" />
            <span>Domain & QR</span>
          </button>

          <button
            onClick={handleSaveToSupabase}
            disabled={isSavingCloud}
            className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
            title="Save to Supabase Database"
          >
            {isSavingCloud ? (
              <span className="animate-spin">⏳</span>
            ) : saveCloudSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <Database className="w-4 h-4 text-emerald-400" />
            )}
            <span>{isSavingCloud ? 'Saving...' : saveCloudSuccess ? 'Saved in Supabase!' : 'Save to Supabase'}</span>
          </button>

          <button
            onClick={onPreview}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-rose-500/30 transition-all transform hover:scale-105 active:scale-95"
          >
            <Eye className="w-4 h-4" />
            <span>Launch Live Preview</span>
          </button>
        </div>
      </div>

      {/* Occasion Quick Presets Bar */}
      <div className="mb-8">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          1. Select Occasion Presets
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {[
            { id: 'birthday', label: 'Birthday 🎂', icon: '🎉' },
            { id: 'anniversary', label: 'Anniversary 💍', icon: '🥂' },
            { id: 'valentines', label: 'Valentine\'s ❤️', icon: '🌹' },
            { id: 'sorry', label: 'Apology / Sorry 🥺', icon: '🕊️' },
            { id: 'proposal', label: 'Proposal 💎', icon: '💍' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => loadOccasionTemplate(item.id as OccasionType)}
              className={`p-3 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                site.occasion === item.id
                  ? 'bg-rose-600/20 border-rose-500 text-white shadow-md shadow-rose-600/20'
                  : 'bg-slate-900/60 border-white/10 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-bold leading-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Theme Cards Shelf */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            2. Choose Visual Theme & Aesthetic
          </label>
          <span className="text-xs text-rose-400 hover:underline cursor-pointer" onClick={onOpenPinterestModal}>
            Or pick from Pinterest Moodboard →
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {DEFAULT_THEMES.map((theme) => {
            const isSelected = site.themeId === theme.id;
            return (
              <div
                key={theme.id}
                onClick={() => handleSelectTheme(theme)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all bg-slate-900/70 hover:scale-[1.01] ${
                  isSelected
                    ? 'border-rose-500 ring-2 ring-rose-500/30 shadow-lg shadow-rose-500/10'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    {theme.name}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                    {theme.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                  {theme.tagline}
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: theme.primaryColor }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: theme.secondaryColor }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: theme.accentColor }} />
                  </div>
                  <span className="text-[10px] text-slate-500 ml-auto font-mono">
                    Font: {theme.fontFamily}
                  </span>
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
            { id: 'photos', label: 'Photo Gallery', icon: ImageIcon },
            { id: 'music', label: 'Music & Audio', icon: Music },
            { id: 'domain', label: 'Custom Domain', icon: Globe },
            { id: 'vueEngine', label: 'Vue 3 Live Engine', icon: Sparkles },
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
        </div>

        {/* Tab 1: Basics */}
        {activeTab === 'basics' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Recipient Name (Who is this for?) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aarav, Priya & Rohit, Anamika..."
                  value={site.recipientName}
                  onChange={(e) => updateField('recipientName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Sender Name (From whom?) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Samir, Your Best Friends, Bikash..."
                  value={site.senderName}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Main Headline Banner *
              </label>
              <input
                type="text"
                placeholder="e.g. Happy 21st Birthday, Aarav! 🎂"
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
                placeholder="e.g. To another year of crazy adventures and endless laughter!"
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

        {/* Tab 3: Photos */}
        {activeTab === 'photos' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-950 p-4 rounded-2xl border border-white/10 space-y-3">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Add New Photo to Polaroid Wall
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Paste Image URL (Unsplash, Imgur, direct link)..."
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
                <input
                  type="text"
                  placeholder="Photo Caption (e.g. Unforgettable trek in Pokhara! ✨)"
                  value={newPhotoCaption}
                  onChange={(e) => setNewPhotoCaption(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <button
                onClick={handleAddPhoto}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Memory Wall</span>
              </button>
            </div>

            {/* List of currently added photos */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Current Memories ({site.photos.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {site.photos.map((photo) => (
                  <div key={photo.id} className="bg-slate-950 rounded-2xl border border-white/10 p-3 relative group">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-800 mb-2">
                      <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-xs text-slate-300 font-medium truncate">{photo.caption}</p>
                    <button
                      onClick={() => handleRemovePhoto(photo.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-full bg-red-600/80 text-white hover:bg-red-600 opacity-90 transition-opacity"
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

        {/* Tab 4: Music & Audio */}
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

        {/* Tab 5: Domain & WhatsApp Order */}
        {activeTab === 'domain' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Site Web Address Slug
              </label>
              <div className="flex items-center bg-slate-950 px-4 py-2.5 rounded-xl border border-white/10 font-mono text-sm">
                <span className="text-slate-500 select-none">https://customsitesnepal.com/site/</span>
                <input
                  type="text"
                  value={site.slug}
                  onChange={(e) => updateField('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                  className="flex-1 bg-transparent text-emerald-400 focus:outline-none font-bold"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">This link is instantly available worldwide with zero lag.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Custom Customer Domain (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. priyabirthday2026.com or rohitlovespriya.com"
                value={site.customDomain || ''}
                onChange={(e) => updateField('customDomain', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-400 font-mono"
              />
              <div className="mt-2 flex items-center justify-between">
                <button
                  onClick={onOpenDomainModal}
                  className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Configure DNS & Download QR Code →</span>
                </button>
              </div>
            </div>

            {/* Customsitesnepal Hotline & Direct Service Launch */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  Customsitesnepal Order Hotline
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Phone: <span className="font-bold text-emerald-400">+977 9866266021</span> • We create custom websites for special occasions
                </p>
              </div>

              <button
                onClick={handleWhatsAppOrder}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Confirm Order via WhatsApp</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 6: Vue 3 Live Engine Interoperability */}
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
    </div>
  );
};
