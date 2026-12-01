import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Heart, 
  Music, 
  Palette, 
  Globe, 
  PhoneCall, 
  CheckCircle2, 
  Zap, 
  ShieldCheck,
  Send,
  Eye
} from 'lucide-react';
import { DEMO_SITES } from '../data/demoSites';

interface HomeHeroProps {
  onStartBuilding: () => void;
  onSelectDemo: (demoKey: string) => void;
  onOpenPinterestModal: () => void;
  onOpenInquiryModal?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  onStartBuilding,
  onSelectDemo,
  onOpenPinterestModal,
  onOpenInquiryModal,
}) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 sm:pb-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Hero Header */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-rose-300 shadow-xl">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
            <span>Customsitesnepal • Phone: +977 9866266021</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Nepal's #1 Occasion Website Studio</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            We Create Custom Websites for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300">
              Special Occasions
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Surprise your loved ones with a bespoke, zero-lag personal website. Add your photos, personal love letters, songs from Spotify & YouTube, flying hearts, and get a custom domain in minutes!
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onStartBuilding}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-rose-600/30 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Start Building Your Website</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            {onOpenInquiryModal && (
              <button
                onClick={onOpenInquiryModal}
                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-base backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>Book Custom Occasion Site</span>
              </button>
            )}

            <a
              href="https://api.whatsapp.com/send?phone=9779866266021&text=Hello%20Customsitesnepal!%20I%20want%20to%20order%20a%20custom%20website%20for%20a%20special%20occasion."
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-sm sm:text-base backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp: +977 9866266021</span>
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400 font-medium">
            <div className="flex items-center space-x-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Zero Lags (React + Vue.js)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Heart className="w-4 h-4 text-rose-400" />
              <span>Flying Hearts & Balloons</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Music className="w-4 h-4 text-sky-400" />
              <span>Spotify & YouTube Audio</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>Custom Domains & Gift QR</span>
            </div>
          </div>
        </div>

        {/* 5 Ready-To-Test Showcase Websites */}
        <div className="mt-16 sm:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">
                Real Working Examples
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                Explore The 5 Signature Occasion Sites
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Click any card to experience the live music, animations, and letters:
              </p>
            </div>
            <button
              onClick={onStartBuilding}
              className="text-xs sm:text-sm font-semibold text-rose-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Build your own now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Birthday */}
            <div
              onClick={() => onSelectDemo('birthday-aarav')}
              className="group cursor-pointer rounded-3xl bg-slate-900/90 border border-white/10 hover:border-amber-400/50 p-5 transition-all duration-300 hover:scale-[1.02] shadow-2xl relative overflow-hidden"
            >
              <div className="h-44 rounded-2xl overflow-hidden mb-4 relative bg-slate-800">
                <img
                  src={DEMO_SITES['birthday-aarav'].photos[0].url}
                  alt="Birthday Demo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                  🎂 Birthday Demo
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono flex items-center gap-1">
                  <Eye className="w-3 h-3 text-amber-400" />
                  <span>Interactive</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                {DEMO_SITES['birthday-aarav'].headline}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Includes celebration balloons, interactive candle blowout wish, countdown timer, and birthday music!
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-400 text-[11px]">{DEMO_SITES['birthday-aarav'].customDomain}</span>
                <span className="text-amber-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Site →
                </span>
              </div>
            </div>

            {/* 2. Anniversary */}
            <div
              onClick={() => onSelectDemo('anniversary-rohit-priya')}
              className="group cursor-pointer rounded-3xl bg-slate-900/90 border border-white/10 hover:border-rose-400/50 p-5 transition-all duration-300 hover:scale-[1.02] shadow-2xl relative overflow-hidden"
            >
              <div className="h-44 rounded-2xl overflow-hidden mb-4 relative bg-slate-800">
                <img
                  src={DEMO_SITES['anniversary-rohit-priya'].photos[0].url}
                  alt="Anniversary Demo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                  💍 Anniversary Demo
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono flex items-center gap-1">
                  <Eye className="w-3 h-3 text-rose-400" />
                  <span>Interactive</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-rose-300 transition-colors">
                {DEMO_SITES['anniversary-rohit-priya'].headline}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Features golden eternity aesthetic, Spotify acoustic slow music, memory timeline, and sealed vows letter!
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-400 text-[11px]">{DEMO_SITES['anniversary-rohit-priya'].customDomain}</span>
                <span className="text-rose-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Site →
                </span>
              </div>
            </div>

            {/* 3. Valentine's Day */}
            <div
              onClick={() => onSelectDemo('valentines-samir-alisha')}
              className="group cursor-pointer rounded-3xl bg-slate-900/90 border border-white/10 hover:border-pink-400/50 p-5 transition-all duration-300 hover:scale-[1.02] shadow-2xl relative overflow-hidden"
            >
              <div className="h-44 rounded-2xl overflow-hidden mb-4 relative bg-slate-800">
                <img
                  src={DEMO_SITES['valentines-samir-alisha'].photos[0].url}
                  alt="Valentine Demo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-pink-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                  🌹 Valentine's Demo
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono flex items-center gap-1">
                  <Eye className="w-3 h-3 text-pink-400" />
                  <span>Interactive</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-pink-300 transition-colors">
                {DEMO_SITES['valentines-samir-alisha'].headline}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Floating hearts, sealed wax envelope, scratch surprise reveal, and romantic lo-fi cello music!
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-400 text-[11px]">alishamyeverything.love</span>
                <span className="text-pink-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Site →
                </span>
              </div>
            </div>

            {/* 4. Apology (Sorry) */}
            <div
              onClick={() => onSelectDemo('sorry-forgive-me')}
              className="group cursor-pointer rounded-3xl bg-slate-900/90 border border-white/10 hover:border-indigo-400/50 p-5 transition-all duration-300 hover:scale-[1.02] shadow-2xl relative overflow-hidden"
            >
              <div className="h-44 rounded-2xl overflow-hidden mb-4 relative bg-slate-800">
                <img
                  src={DEMO_SITES['sorry-forgive-me'].photos[0].url}
                  alt="Apology Demo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                  🕊️ Apology / Sorry Demo
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono flex items-center gap-1">
                  <Eye className="w-3 h-3 text-indigo-400" />
                  <span>Interactive</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                {DEMO_SITES['sorry-forgive-me'].headline}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Gentle rain aesthetic, heartfelt confession letter, interactive "Forgiveness Meter" slider, and calming acoustic guitar!
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-400 text-[11px]">forgivemesorry.com</span>
                <span className="text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Site →
                </span>
              </div>
            </div>

            {/* 5. Proposal */}
            <div
              onClick={() => onSelectDemo('proposal-anushka')}
              className="group cursor-pointer rounded-3xl bg-slate-900/90 border border-white/10 hover:border-sky-400/50 p-5 transition-all duration-300 hover:scale-[1.02] shadow-2xl relative overflow-hidden lg:col-span-2 flex"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch w-full">
                <div className="h-52 sm:h-full sm:min-h-[240px] rounded-2xl overflow-hidden relative bg-slate-800">
                  <img
                    src={DEMO_SITES['proposal-anushka'].photos[0].url}
                    alt="Proposal Demo"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-sky-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                    💎 Proposal "Marry Me" Demo
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono flex items-center gap-1">
                    <Eye className="w-3 h-3 text-sky-400" />
                    <span>Interactive</span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-3 py-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {DEMO_SITES['proposal-anushka'].headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Interactive velvet jewelry box that opens to reveal the diamond ring, fireworks on "YES!", Ed Sheeran symphony music, and romantic photo memories.
                  </p>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono text-emerald-400 text-xs">{DEMO_SITES['proposal-anushka'].customDomain}</span>
                    <span className="text-sky-400 font-semibold group-hover:translate-x-1 transition-transform text-xs flex items-center gap-1">
                      Experience Live Proposal →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Callout Banner with Phone Number */}
        <div className="mt-16 sm:mt-24 p-8 rounded-3xl bg-gradient-to-r from-rose-900/40 via-purple-950/40 to-slate-900 border border-rose-500/30 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-white">
              Ready to Make Someone's Special Day Unforgettable?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              We create custom websites for special occasions. Get started in our studio or call us directly.
            </p>
            <p className="text-xs text-emerald-400 font-mono font-semibold">
              Hotline: +977 9866266021 (Call / WhatsApp Available 24/7)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onStartBuilding}
              className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all"
            >
              Open Studio Builder
            </button>
            <a
              href="tel:+9779866266021"
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call +977 9866266021</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
