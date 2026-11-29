import React from 'react';
import { PhoneCall, Heart, Send, Globe, Mail, ShieldCheck, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectDemo: (demoKey: string) => void;
  onGoToBuilder: () => void;
  onOpenAdminLogin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectDemo, onGoToBuilder, onOpenAdminLogin }) => {
  return (
    <footer className="bg-slate-950 border-t border-white/10 text-slate-400 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                🎁
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Customsitesnepal
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We create custom websites for special occasions. Make your loved ones feel truly unforgettable with personalized music, flying animations, letters, and custom domains.
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Fast 60fps • Zero Lag • Fully Responsive</span>
            </div>
          </div>

          {/* Occasions Presets */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Occasions We Cover
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectDemo('birthday-aarav')} className="hover:text-rose-400 transition-colors">
                  🎂 Birthday Surprise Websites
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDemo('anniversary-rohit-priya')} className="hover:text-rose-400 transition-colors">
                  💍 Wedding & Love Anniversaries
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDemo('valentines-samir-alisha')} className="hover:text-rose-400 transition-colors">
                  🌹 Valentine's Day Special
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDemo('sorry-forgive-me')} className="hover:text-rose-400 transition-colors">
                  🥺 Heartfelt Apologies ("Sorry")
                </button>
              </li>
              <li>
                <button onClick={() => onSelectDemo('proposal-anushka')} className="hover:text-rose-400 transition-colors">
                  💎 Romantic Proposals ("Marry Me")
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Features */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Special Features
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-2">
                <span className="text-rose-400">💖</span>
                <span>Flying Hearts & Celebration Balloons</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-amber-400">🎵</span>
                <span>Spotify, YouTube & Apple Music Embeds</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-pink-400">🎨</span>
                <span>Pinterest Aesthetic Moodboard Importer</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-emerald-400">🌐</span>
                <span>Custom Domain & Printable Gift QR Codes</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-sky-400">⚡</span>
                <span>Built with React + Vue.js High Efficiency</span>
              </li>
            </ul>
          </div>

          {/* Contact Details & Direct Hotline */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Get In Touch
            </h4>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center space-x-2 text-xs text-white">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+9779866266021" className="hover:text-emerald-400 font-mono font-bold">
                  +977 9866266021
                </a>
              </div>
              <p className="text-[11px] text-slate-400">
                Hotline & WhatsApp active 7 days a week for immediate assistance & custom launches across Nepal and globally.
              </p>
              <a
                href="https://api.whatsapp.com/send?phone=9779866266021&text=Hello%20Customsitesnepal!%20I%20want%20to%20create%20a%20custom%20website%20for%20a%20special%20occasion."
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/30"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Customsitesnepal. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {onOpenAdminLogin && (
              <button
                onClick={onOpenAdminLogin}
                className="hover:text-rose-400 transition-colors flex items-center gap-1 cursor-pointer"
                title="Customsitesnepal Owner & Staff Login"
              >
                <span>🔒 Owner Portal</span>
              </button>
            )}
            <p className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> in Nepal for the world.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
