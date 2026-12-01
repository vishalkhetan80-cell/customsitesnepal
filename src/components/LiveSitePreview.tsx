import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Heart, 
  Sparkles, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  Calendar, 
  Clock, 
  Send, 
  Gift, 
  Mail, 
  ChevronRight, 
  ArrowLeft,
  Flame,
  CheckCircle2,
  PhoneCall,
  ExternalLink
} from 'lucide-react';
import { SiteData } from '../types';
import { FlyingHearts } from './FlyingHearts';
import { FlyingBalloons } from './FlyingBalloons';
import { MusicPlayer } from './MusicPlayer';

interface LiveSitePreviewProps {
  site: SiteData;
  isStandalone?: boolean;
  isAdminMode?: boolean;
  onBackToBuilder?: () => void;
  onOpenDomainModal?: () => void;
  onOpenQrModal?: () => void;
}

export const LiveSitePreview: React.FC<LiveSitePreviewProps> = ({
  site,
  isStandalone = false,
  isAdminMode = false,
  onBackToBuilder,
  onOpenDomainModal,
  onOpenQrModal,
}) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(!site.enableEnvelopeReveal);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [ringBoxOpen, setRingBoxOpen] = useState(false);
  const [graduationCapTossed, setGraduationCapTossed] = useState(false);
  const [champagnePopped, setChampagnePopped] = useState(false);
  const [proposalAnswer, setProposalAnswer] = useState<string | null>(null);
  const [forgivenessLevel, setForgivenessLevel] = useState(site.apologyForgivenessScore || 60);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Countdown time remaining (strictly counts DOWN, never increases)
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isEventReached, setIsEventReached] = useState(false);

  // Parse YYYY-MM-DD in local time to prevent UTC timezone offset shifts
  const parseLocalDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) {
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 0, 0, 0, 0);
    }
    const parsed = new Date(dateStr);
    return isNaN(parsed.getTime()) ? null : parsed;
  };

  useEffect(() => {
    // Initial celebration burst
    if (site.themeConfig.effects.confettiOnLoad) {
      setTimeout(() => {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 }
        });
      }, 600);
    }
  }, [site]);

  useEffect(() => {
    const targetDate = parseLocalDate(site.eventDate);
    if (!targetDate) return;
    const target = targetDate.getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = target - now;

      if (diff > 0) {
        setIsEventReached(false);
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        // Never count up once the target date is reached — hold cleanly at 00:00:00:00
        setIsEventReached(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // Run immediately on load so timer doesn't flash 00 first
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [site.eventDate]);

  const isPrebuiltDemo = site.id.startsWith('demo-');

  const handleCopyLink = () => {
    if (!isAdminMode && !isPrebuiltDemo) {
      alert('🔒 Your live shareable link & Gift QR code will be delivered to your WhatsApp after payment confirmation!');
      return;
    }
    const url = `https://customsitesnepal.com/site/${site.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const shareViaWhatsApp = () => {
    if (!isAdminMode && !isPrebuiltDemo) {
      alert('🔒 Your live shareable link & Gift QR code will be delivered to your WhatsApp after payment confirmation!');
      return;
    }
    const siteUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/?site=${site.slug}`
      : `https://customsitesnepal.com/site/${site.slug}`;
    const text = encodeURIComponent(
      `Hey ${site.recipientName}! ❤️ I created a special custom website just for you: ${siteUrl}\nMade with love via Customsitesnepal!`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f59e0b', '#ec4899', '#fbbf24', '#ffffff']
    });
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const handleProposalYes = () => {
    setProposalAnswer('yes');
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#e11d48', '#fda4af', '#f43f5e', '#ffffff', '#fbbf24']
    });
  };

  const getFontFamilyClass = (f: string) => {
    switch (f) {
      case 'serif': return 'font-serif';
      case 'cursive': return 'font-cursive';
      case 'mono': return 'font-mono';
      default: return 'font-sans';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b ${site.themeConfig.bgColor} text-slate-100 relative overflow-x-hidden ${getFontFamilyClass(site.themeConfig.fontFamily)}`}>
      {/* Dynamic Animated Particles: Hearts or Balloons */}
      <FlyingHearts active={site.flyingHeartsActive} color={site.themeConfig.primaryColor} />
      <FlyingBalloons active={site.flyingBalloonsActive} />

      {/* Floating Music Player */}
      <MusicPlayer
        type={site.musicType}
        url={site.musicUrl}
        title={site.musicTitle}
        artist={site.musicArtist}
        autoPlay={site.autoPlayAudio !== false}
      />

      {/* Top Navigation & Status Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/70 backdrop-blur-md border-b border-white/10 px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {onBackToBuilder && (
              <button
                onClick={onBackToBuilder}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Studio</span>
              </button>
            )}
            <div className="hidden sm:flex items-center space-x-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-mono">
                {isAdminMode || isPrebuiltDemo
                  ? (site.customDomain ? `domain: ${site.customDomain}` : `customsitesnepal.com/site/${site.slug}`)
                  : 'customsitesnepal.com/site/----- (Preview Mode)'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenDomainModal && (
              <button
                onClick={onOpenDomainModal}
                className="px-2.5 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 text-xs font-medium flex items-center gap-1.5 transition-all"
                title="Manage custom domain"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Custom Domain</span>
              </button>
            )}

            {onOpenQrModal && (
              <button
                onClick={onOpenQrModal}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="View QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
            </button>

            <button
              onClick={shareViaWhatsApp}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Share WhatsApp</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto px-4 py-10 md:py-16 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 relative">
          <div className="inline-flex items-center space-x-2 px-5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-sm sm:text-base font-semibold tracking-wider uppercase text-rose-200 shadow-lg">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
            <span>Specially Created for {site.recipientName}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-200 leading-tight">
            {site.headline}
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
            {site.subheadline}
          </p>

          <p className="text-sm sm:text-base uppercase tracking-widest text-slate-400 font-mono">
            With endless love from <span className="text-white font-bold">{site.senderName}</span>
          </p>
        </div>

        {/* Countdown / Milestone Timer Card */}
        {site.enableCountDown && site.eventDate && (
          <div className="bg-white/5 border border-white/15 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-sm font-semibold text-rose-300 uppercase tracking-widest mb-4">
              <Clock className="w-5 h-5" />
              <span>
                {isEventReached ? 'Celebration Date: ' : 'Countdown to '}
                {(parseLocalDate(site.eventDate) || new Date(site.eventDate)).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:gap-5">
              {[
                { label: 'Days', val: timeLeft.days },
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Minutes', val: timeLeft.minutes },
                { label: 'Seconds', val: timeLeft.seconds },
              ].map((item, idx) => (
                <div key={idx} className="bg-black/30 rounded-2xl p-4 border border-white/5">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-white">
                    {String(item.val).padStart(2, '0')}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 font-sans tracking-wide uppercase mt-1 font-bold">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {isEventReached && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs sm:text-sm font-bold">
                <span>🎉 The Special Day Has Arrived!</span>
              </div>
            )}
          </div>
        )}

        {/* Interactive Occasion Special: Birthday Cake Candle Blowout */}
        {site.occasion === 'birthday' && (
          <div className="bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-purple-500/10 border border-white/15 backdrop-blur-xl rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-2xl">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-wide">
              Make a Birthday Wish! 🎂
            </h3>
            <p className="text-base sm:text-xl text-slate-200 mb-8 font-medium">
              Tap the candle to blow it out and make your secret wish come true!
            </p>

            <div className="relative inline-block cursor-pointer select-none py-4" onClick={handleBlowCandles}>
              <div className="text-8xl sm:text-9xl transition-transform hover:scale-105 active:scale-95">
                {candlesBlown ? '🎂' : '🎂'}
              </div>

              {!candlesBlown ? (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <Flame className="w-9 h-9 text-amber-400 animate-bounce drop-shadow-[0_0_16px_rgba(251,191,36,0.95)]" />
                </div>
              ) : (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-sm font-bold text-amber-300 bg-black/70 px-4 py-1.5 rounded-full border border-amber-400/50 shadow-lg">
                  ✨ Wish Made! ✨
                </div>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={handleBlowCandles}
                className="px-6 py-3 rounded-full text-sm sm:text-base font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30 transition-all cursor-pointer"
              >
                {candlesBlown ? 'Wish Released to the Stars ✨' : 'Click to Blow Candle 🕯️'}
              </button>
            </div>
          </div>
        )}

        {/* Interactive Occasion Special: Heartfelt Apology ("Sorry") Forgiveness Slider */}
        {site.occasion === 'sorry' && (
          <div className="bg-indigo-950/40 border border-indigo-400/20 backdrop-blur-xl rounded-3xl p-6 md:p-10 text-center max-w-xl mx-auto shadow-2xl space-y-5">
            <div className="inline-flex p-3 rounded-full bg-indigo-500/20 text-indigo-300 mb-2">
              🕊️
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">How Angry Are You Right Now? 🥺</h3>
            <p className="text-base sm:text-lg text-slate-200">Slide to tell {site.senderName} how much you're ready to forgive:</p>

            <div className="py-4">
              <input
                type="range"
                min="0"
                max="100"
                value={forgivenessLevel}
                onChange={(e) => setForgivenessLevel(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer h-3 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-300 mt-2 font-mono font-medium">
                <span>0% Still Pouty 😤</span>
                <span>50% Warming Up ☕</span>
                <span>100% Forgiven with Hugs! 🤗</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-base sm:text-xl font-semibold text-indigo-200">
                {forgivenessLevel < 30 && "I understand you're still upset, I will wait patiently for your smile."}
                {forgivenessLevel >= 30 && forgivenessLevel < 75 && "Getting closer... How about that cheesecake we love? 🍰"}
                {forgivenessLevel >= 75 && "Thank you for having such a big, beautiful heart! I love you so much! ❤️"}
              </span>
            </div>
          </div>
        )}

        {/* Interactive Occasion Special: Velvet Ring Box for Proposal */}
        {site.occasion === 'proposal' && (
          <div className="bg-gradient-to-br from-sky-950/60 to-violet-950/60 border border-sky-400/30 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-2xl">
            <h3 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-pink-200 mb-3">
              Open the Velvet Box 💎
            </h3>
            <p className="text-base sm:text-xl text-slate-200 mb-6 font-medium">Click to unbox what belongs to you forever</p>

            <div
              onClick={() => {
                setRingBoxOpen(!ringBoxOpen);
                if (!ringBoxOpen) {
                  confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 } });
                }
              }}
              className="cursor-pointer inline-block transform transition-transform hover:scale-105 active:scale-95"
            >
              <div className="w-32 h-32 mx-auto rounded-3xl bg-gradient-to-tr from-rose-950 via-red-900 to-rose-700 border-2 border-amber-400/60 shadow-2xl flex items-center justify-center relative">
                {ringBoxOpen ? (
                  <div className="text-6xl animate-pulse">💍</div>
                ) : (
                  <div className="text-6xl">🎁</div>
                )}
                <div className="absolute -bottom-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                  {ringBoxOpen ? 'Opened' : 'Click to Open'}
                </div>
              </div>
            </div>

            {ringBoxOpen && (
              <div className="mt-8 space-y-4 animate-fadeIn">
                <p className="text-2xl sm:text-4xl font-extrabold text-white">{site.recipientName || 'My Love'}, will you make me the happiest person alive?</p>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={handleProposalYes}
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold text-base sm:text-lg shadow-xl shadow-rose-500/30 transition-all transform hover:scale-105 cursor-pointer"
                  >
                    YES! A MILLION TIMES YES! 💍✨
                  </button>
                  <button
                    onClick={handleProposalYes}
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-base font-semibold transition-all cursor-pointer"
                  >
                    Yes (Of Course!) 😉
                  </button>
                </div>

                {proposalAnswer && (
                  <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-200 text-sm sm:text-base font-bold">
                    🎉 It is official! The wedding bells are ringing! ❤️🥂
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Interactive Occasion Special: Graduation Cap Toss */}
        {site.occasion === 'graduation' && (
          <div className="bg-gradient-to-br from-blue-950/60 via-slate-950 to-indigo-950/60 border border-blue-400/30 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-2xl">
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white mb-3">
              Toss the Graduation Cap! 🎓✨
            </h3>
            <p className="text-base sm:text-xl text-slate-200 mb-6 font-medium">
              Tap the mortarboard cap to launch it high into the air with gold confetti!
            </p>

            <div
              onClick={() => {
                setGraduationCapTossed(!graduationCapTossed);
                confetti({
                  particleCount: 130,
                  spread: 85,
                  origin: { y: 0.6 },
                  colors: ['#1d4ed8', '#f59e0b', '#fbbf24', '#ffffff']
                });
              }}
              className="cursor-pointer inline-block transform transition-transform hover:scale-110 active:scale-95 py-2 select-none"
            >
              <div className="text-8xl sm:text-9xl animate-bounce">
                🎓
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  setGraduationCapTossed(!graduationCapTossed);
                  confetti({
                    particleCount: 130,
                    spread: 85,
                    origin: { y: 0.6 },
                    colors: ['#1d4ed8', '#f59e0b', '#fbbf24', '#ffffff']
                  });
                }}
                className="px-7 py-3 rounded-full text-sm sm:text-base font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                {graduationCapTossed ? 'Toss Again! 🎓✨' : 'Toss Caps & Gold Confetti 🎉'}
              </button>
            </div>
          </div>
        )}

        {/* Interactive Occasion Special: Champagne Pop for Congratulations */}
        {site.occasion === 'congratulations' && (
          <div className="bg-gradient-to-br from-emerald-950/60 via-slate-950 to-amber-950/60 border border-emerald-400/30 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-2xl">
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white mb-3">
              Pop the Champagne & Toast! 🍾🥂
            </h3>
            <p className="text-base sm:text-xl text-slate-200 mb-6 font-medium">
              Tap to pop the cork and raise a glass to this monumental victory!
            </p>

            <div
              onClick={() => {
                setChampagnePopped(!champagnePopped);
                confetti({
                  particleCount: 140,
                  spread: 90,
                  origin: { y: 0.55 },
                  colors: ['#059669', '#eab308', '#fbbf24', '#fef08a']
                });
              }}
              className="cursor-pointer inline-block transform transition-transform hover:scale-110 active:scale-95 py-2 select-none"
            >
              <div className="text-8xl sm:text-9xl">
                {champagnePopped ? '🥂' : '🍾'}
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  setChampagnePopped(!champagnePopped);
                  confetti({
                    particleCount: 140,
                    spread: 90,
                    origin: { y: 0.55 },
                    colors: ['#059669', '#eab308', '#fbbf24', '#fef08a']
                  });
                }}
                className="px-7 py-3 rounded-full text-sm sm:text-base font-bold bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500 text-white shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                {champagnePopped ? 'Raise Another Toast! 🥂' : 'Pop The Champagne! 🍾🎉'}
              </button>
            </div>
          </div>
        )}

        {/* Interactive Occasion Special: Custom Celebration Sparkler */}
        {(site.occasion === 'others' || site.occasion === 'custom') && (
          <div className="bg-gradient-to-br from-purple-950/60 via-slate-950 to-pink-950/60 border border-purple-400/30 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-2xl">
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {site.customOccasionName ? `Celebrate ${site.customOccasionName}! ✨` : 'Celebrate This Special Moment! ✨'}
            </h3>
            <p className="text-base sm:text-xl text-slate-200 mb-6 font-medium">
              Tap to shower celebratory sparkles and confetti for {site.recipientName || 'our star'}!
            </p>

            <div
              onClick={() => {
                confetti({
                  particleCount: 130,
                  spread: 85,
                  origin: { y: 0.6 },
                  colors: ['#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b']
                });
              }}
              className="cursor-pointer inline-block transform transition-transform hover:scale-110 active:scale-95 py-2 select-none"
            >
              <div className="text-8xl sm:text-9xl animate-pulse">
                ✨
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  confetti({
                    particleCount: 130,
                    spread: 85,
                    origin: { y: 0.6 },
                    colors: ['#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b']
                  });
                }}
                className="px-7 py-3 rounded-full text-sm sm:text-base font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
              >
                Shower Celebration Sparkles ✨🎉
              </button>
            </div>
          </div>
        )}

        {/* Sealed Wax Envelope / Heartfelt Letter */}
        <div className="relative">
          {!envelopeOpen ? (
            <div
              onClick={handleOpenEnvelope}
              className="max-w-md mx-auto bg-gradient-to-br from-amber-100 to-orange-50 text-slate-900 rounded-3xl p-8 text-center cursor-pointer shadow-2xl border border-amber-200 hover:scale-[1.02] transition-transform select-none"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-rose-700 text-amber-200 flex items-center justify-center shadow-lg border-2 border-amber-300 mb-4 text-2xl font-bold font-serif">
                💌
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">A Sealed Letter For You</h3>
              <p className="text-sm sm:text-base text-slate-700 mb-5 font-medium">Click the wax seal to break open your letter</p>
              <span className="inline-block px-6 py-2.5 rounded-full bg-rose-600 text-white text-sm sm:text-base font-bold shadow-md hover:bg-rose-500 transition-colors">
                Click to Unseal & Read 📜
              </span>
            </div>
          ) : (
            <div className="bg-slate-900/80 border border-white/15 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center space-x-3 pb-6 border-b border-white/10 mb-6">
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-4xl font-bold text-white">{site.letterHeading || 'Dearest One'}</h3>
                  <p className="text-sm sm:text-base text-rose-300">Written from the bottom of my heart</p>
                </div>
              </div>

              <div className="text-slate-200 text-xl sm:text-2xl md:text-3xl leading-relaxed whitespace-pre-line font-normal">
                {site.mainLetter}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="text-sm sm:text-base text-slate-300 font-medium">
                  With eternal affection,
                  <div className="text-white font-extrabold text-lg sm:text-xl mt-1">{site.senderName}</div>
                </div>
                <div className="text-3xl">❤️</div>
              </div>
            </div>
          )}
        </div>

        {/* Scratch Card Mystery Surprise */}
        {site.enableScratchCard && site.secretMessage && (
          <div className="bg-white/5 border border-white/15 backdrop-blur-xl rounded-3xl p-6 sm:p-8 text-center max-w-xl mx-auto shadow-2xl">
            <div className="inline-flex p-3 rounded-full bg-amber-500/20 text-amber-300 mb-3">
              <Gift className="w-6 h-6" />
            </div>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Mystery Scratch Surprise 🎁</h4>
            <p className="text-base sm:text-lg text-slate-200 mb-4 font-medium">Tap to scratch and reveal the secret note:</p>

            <div
              onClick={() => {
                setScratchRevealed(true);
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
              }}
              className="cursor-pointer relative overflow-hidden rounded-2xl p-6 border-2 border-dashed border-amber-400/40 min-h-[100px] flex items-center justify-center transition-all bg-black/40 hover:bg-black/60"
            >
              {!scratchRevealed ? (
                <div className="flex items-center space-x-2 text-amber-300 font-bold text-base sm:text-lg">
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>[ ✨ Tap to Scratch & Reveal ✨ ]</span>
                </div>
              ) : (
                <div className="text-amber-200 font-black text-xl sm:text-2xl animate-fadeIn">
                  {site.secretMessage}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Polaroid Memory Photo Wall */}
        {site.photos && site.photos.length > 0 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-3xl sm:text-5xl font-black text-white">Memories Frozen In Time 📸</h3>
              <p className="text-base sm:text-lg text-slate-300 mt-2 font-medium">Click any photo to enlarge and cherish</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4">
              {site.photos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo.url)}
                  className="bg-white p-3.5 pb-6 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 hover:z-20 cursor-pointer transform group"
                  style={{ transform: `rotate(${photo.rotation || 0}deg)` }}
                >
                  <div className="w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-xl bg-slate-100/90 flex items-center justify-center p-1.5 shadow-inner">
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-slate-800 font-cursive text-xl sm:text-2xl font-bold truncate">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Memory Timeline & Milestones */}
        {site.timeline && site.timeline.length > 0 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-3xl sm:text-5xl font-black text-white">Our Chapter Milestones ⏳</h3>
              <p className="text-base sm:text-lg text-slate-300 mt-2 font-medium">Every chapter that brought us here today</p>
            </div>

            <div className="relative border-l-2 border-white/20 ml-4 sm:ml-32 space-y-8 pl-6 sm:pl-8 py-4">
              {site.timeline.map((item, idx) => (
                <div key={item.id || idx} className="relative group">
                  {/* Glowing Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-2 w-4 h-4 rounded-full bg-rose-500 border-4 border-slate-950 shadow-md shadow-rose-500/50 group-hover:scale-125 transition-transform" />

                  {/* Year badge for desktop */}
                  <div className="hidden sm:block absolute -left-36 top-1 text-right w-24 text-sm sm:text-base font-mono font-bold text-rose-300">
                    {item.date}
                  </div>

                  {/* Card Content */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md shadow-lg group-hover:border-rose-400/40 transition-colors">
                    <span className="sm:hidden text-sm font-mono font-bold text-rose-300 block mb-1">
                      {item.date}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-white mb-2">{item.title}</h4>
                    <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer info & Customsitesnepal Branding */}
        <div className="pt-12 border-t border-white/10 text-center space-y-4">
          <p className="text-xs text-slate-400">
            Lovingly made for {site.recipientName} • Crafted on{' '}
            <span className="text-white font-semibold">Customsitesnepal</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+9779866266021"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>Call: +977 9866266021</span>
            </a>
            <button
              onClick={() => {
                if (onBackToBuilder) onBackToBuilder();
                else window.location.href = '/';
              }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-600/30 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Build A Custom Website Like This</span>
            </button>
          </div>
        </div>
      </main>

      {/* Lightbox Modal for Photo viewing */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl relative">
            <img src={selectedPhoto} alt="Memory" className="w-full h-full object-contain" />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full text-xs font-bold hover:bg-black/80"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
