import React from 'react';
import { Sparkles, PhoneCall, Heart, Send, Globe, Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onGoToBuilder: () => void;
  onSelectDemo: (demoKey: string) => void;
  onOpenDomainModal: () => void;
  onOpenPinterestModal: () => void;
  onOpenInquiryModal: () => void;
  currentView: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onGoToBuilder,
  onSelectDemo,
  onOpenDomainModal,
  onOpenPinterestModal,
  onOpenInquiryModal,
  currentView,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isMoreOpen, setIsMoreOpen] = React.useState(false);
  const moreRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-xl border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            onClick={onGoToBuilder} 
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-rose-600/30 group-hover:scale-105 transition-transform">
              🎁
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-rose-400 transition-colors">
                  Customsitesnepal
                </span>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">
                Custom websites for special occasions
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => onSelectDemo('birthday-aarav')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              🎂 Birthday
            </button>
            <button
              onClick={() => onSelectDemo('anniversary-rohit-priya')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              💍 Anniversary
            </button>
            <button
              onClick={() => onSelectDemo('valentines-samir-alisha')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              🌹 Valentine's
            </button>
            <button
              onClick={() => onSelectDemo('sorry-forgive-me')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              🕊️ Apology (Sorry)
            </button>
            <button
              onClick={() => onSelectDemo('proposal-anushka')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              💎 Proposal
            </button>
            {/* Congrats placed BEFORE More / Graduation as requested */}
            <button
              onClick={() => onSelectDemo('congratulations-shreya')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              🏆 Congrats
            </button>

            {/* "More" Button containing all other types of services */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  isMoreOpen
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>✨ More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMoreOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 p-2 rounded-2xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl z-50 animate-fadeIn">
                  <div className="px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      More Occasion Services
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      All Themes
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                    <button
                      onClick={() => { onSelectDemo('graduation-kiran'); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">🎓</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-amber-300 transition-colors">Graduation</p>
                          <p className="text-[10px] text-slate-400">Cap toss, degrees & honors</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-400 group-hover:translate-x-0.5 transition-transform">Demo →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">👯</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-pink-300 transition-colors">Friendship Day</p>
                          <p className="text-[10px] text-slate-400">Best friends memories & polaroids</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-pink-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">💐</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-rose-300 transition-colors">Mother's & Father's Day</p>
                          <p className="text-[10px] text-slate-400">Heartfelt gratitude & family love</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-rose-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">🍼</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-sky-300 transition-colors">Baby Shower / Newborn</p>
                          <p className="text-[10px] text-slate-400">Welcome the sweet little angel</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-sky-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">🌻</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-emerald-300 transition-colors">Get Well Soon</p>
                          <p className="text-[10px] text-slate-400">Warm recovery wishes & blessings</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">👋</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-indigo-300 transition-colors">Farewell / Goodbye</p>
                          <p className="text-[10px] text-slate-400">Abroad & colleague send-offs</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-indigo-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onGoToBuilder(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">💌</span>
                        <div>
                          <p className="font-semibold text-white group-hover:text-purple-300 transition-colors">Wedding & Save The Date</p>
                          <p className="text-[10px] text-slate-400">Digital invitation & RSVP</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-purple-400 group-hover:translate-x-0.5 transition-transform">Create →</span>
                    </button>

                    <button
                      onClick={() => { onOpenInquiryModal(); setIsMoreOpen(false); }}
                      className="w-full px-2.5 py-2 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">✨</span>
                        <div>
                          <p className="font-semibold text-purple-300">Custom Celebrations</p>
                          <p className="text-[10px] text-slate-400">Create any celebration idea</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-purple-400 group-hover:translate-x-0.5 transition-transform">Book →</span>
                    </button>
                  </div>

                  <div className="pt-2 mt-1 border-t border-white/10">
                    <button
                      onClick={() => { onOpenInquiryModal(); setIsMoreOpen(false); }}
                      className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs text-center shadow-lg shadow-rose-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Book Any Custom Service</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <span className="h-4 w-px bg-white/20 mx-2" />

            <button
              onClick={onOpenPinterestModal}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-pink-300 hover:bg-pink-500/10 transition-colors"
            >
              Pinterest Themes
            </button>
          </div>

          {/* Right Action & Phone */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href="tel:+9779866266021"
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/40 text-xs font-semibold text-slate-200 hover:text-emerald-400 transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>+977 9866266021</span>
            </a>

            <button
              onClick={onOpenInquiryModal}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Book Custom Site</span>
            </button>

            <button
              onClick={onGoToBuilder}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 transition-all transform hover:scale-105"
            >
              Studio Builder
            </button>
          </div>

          {/* Mobile menu hamburger */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              href="tel:+9779866266021"
              className="p-2 rounded-lg bg-white/5 text-emerald-400"
              title="Call Customsitesnepal"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10 space-y-2 animate-fadeIn">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2">
              Preview Pre-Built Occasions:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { onSelectDemo('birthday-aarav'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                🎂 Birthday Party
              </button>
              <button
                onClick={() => { onSelectDemo('anniversary-rohit-priya'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                💍 Anniversary
              </button>
              <button
                onClick={() => { onSelectDemo('valentines-samir-alisha'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                🌹 Valentine's Day
              </button>
              <button
                onClick={() => { onSelectDemo('sorry-forgive-me'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                🕊️ Apology (Sorry)
              </button>
              <button
                onClick={() => { onSelectDemo('proposal-anushka'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                💎 Proposal
              </button>
              <button
                onClick={() => { onSelectDemo('congratulations-shreya'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                🏆 Congratulations
              </button>
            </div>

            {/* Mobile More Occasions & Services Grid */}
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2 mt-2">
              <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>More Services & Celebrations:</span>
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <button
                  onClick={() => { onSelectDemo('graduation-kiran'); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>🎓</span> <span className="truncate">Graduation Demo</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>👯</span> <span className="truncate">Friendship Day</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>💐</span> <span className="truncate">Mother's / Father's</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>🍼</span> <span className="truncate">Baby Shower</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>🌻</span> <span className="truncate">Get Well Soon</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>👋</span> <span className="truncate">Farewell & Abroad</span>
                </button>
                <button
                  onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-slate-200 flex items-center gap-1.5"
                >
                  <span>💌</span> <span className="truncate">Wedding Invite</span>
                </button>
                <button
                  onClick={() => { onOpenInquiryModal(); setMobileMenuOpen(false); }}
                  className="p-2 rounded-lg bg-black/40 hover:bg-white/10 text-left text-purple-300 flex items-center gap-1.5"
                >
                  <span>✨</span> <span className="truncate">Custom Occasions</span>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => { onOpenPinterestModal(); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-pink-500/20 text-pink-300 text-xs font-semibold text-center"
              >
                🎨 Pinterest Theme Importer
              </button>
              <button
                onClick={() => { onOpenDomainModal(); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 text-xs font-semibold text-center"
              >
                🌐 Custom Domain & QR Code
              </button>
              <button
                onClick={() => { onOpenInquiryModal(); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold text-center"
              >
                ✨ Book Custom Occasion Site
              </button>
              <button
                onClick={() => { onGoToBuilder(); setMobileMenuOpen(false); }}
                className="p-3 rounded-xl bg-rose-600 text-white font-bold text-xs text-center shadow-lg"
              >
                Open Studio Builder
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
