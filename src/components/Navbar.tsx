import React from 'react';
import { Sparkles, PhoneCall, Heart, Send, Globe, Menu, X, ArrowUpRight } from 'lucide-react';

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
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              🎂 Birthday
            </button>
            <button
              onClick={() => onSelectDemo('anniversary-rohit-priya')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              💍 Anniversary
            </button>
            <button
              onClick={() => onSelectDemo('valentines-samir-alisha')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              🌹 Valentine's
            </button>
            <button
              onClick={() => onSelectDemo('sorry-forgive-me')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              🕊️ Apology (Sorry)
            </button>
            <button
              onClick={() => onSelectDemo('proposal-anushka')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              💎 Proposal
            </button>
            <button
              onClick={() => onSelectDemo('graduation-kiran')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              🎓 Graduation
            </button>
            <button
              onClick={() => onSelectDemo('congratulations-shreya')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              🏆 Congrats
            </button>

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
              Preview 5 Pre-Built Occasions:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { onSelectDemo('birthday-aarav'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                🎂 Birthday Party
              </button>
              <button
                onClick={() => { onSelectDemo('anniversary-rohit-priya'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                💍 Anniversary
              </button>
              <button
                onClick={() => { onSelectDemo('valentines-samir-alisha'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                🌹 Valentine's Day
              </button>
              <button
                onClick={() => { onSelectDemo('sorry-forgive-me'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                🕊️ Apology (Sorry)
              </button>
              <button
                onClick={() => { onSelectDemo('proposal-anushka'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                💎 Proposal
              </button>
              <button
                onClick={() => { onSelectDemo('graduation-kiran'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200"
              >
                🎓 Graduation
              </button>
              <button
                onClick={() => { onSelectDemo('congratulations-shreya'); setMobileMenuOpen(false); }}
                className="p-2.5 rounded-xl bg-white/5 text-left text-xs font-semibold text-slate-200 col-span-2"
              >
                🏆 Congratulations
              </button>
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
