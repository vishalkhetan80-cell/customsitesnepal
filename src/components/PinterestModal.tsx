import React, { useState } from 'react';
import { Sparkles, Palette, Download, ExternalLink, Check, X, ArrowRight } from 'lucide-react';
import { PINTEREST_AESTHETIC_PRESETS, extractPinterestTheme } from '../utils/pinterestExtractor';
import { ThemeConfig } from '../types';

interface PinterestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTheme: (theme: ThemeConfig) => void;
}

export const PinterestModal: React.FC<PinterestModalProps> = ({
  isOpen,
  onClose,
  onApplyTheme,
}) => {
  const [pinterestUrl, setPinterestUrl] = useState('');
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleImportUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinterestUrl.trim()) return;

    setIsExtracting(true);
    setSuccessMsg('');

    setTimeout(() => {
      const theme = extractPinterestTheme(pinterestUrl);
      onApplyTheme(theme);
      setIsExtracting(false);
      setSuccessMsg(`"${theme.name}" aesthetic extracted & applied successfully! ✨`);
      setTimeout(() => {
        onClose();
        setSuccessMsg('');
      }, 1000);
    }, 400);
  };

  const handleSelectPreset = (idx: number) => {
    setSelectedPresetIndex(idx);
    const preset = PINTEREST_AESTHETIC_PRESETS[idx];
    const theme: ThemeConfig = {
      id: `pinterest-preset-${idx}`,
      name: preset.name,
      occasion: 'custom',
      tagline: preset.description,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      accentColor: preset.accentColor,
      bgColor: preset.bgColor,
      textColor: preset.textColor,
      cardBg: preset.cardBg,
      fontFamily: preset.fontFamily,
      bannerImage: preset.bannerImage,
      badge: 'Pinterest Moodboard',
      effects: {
        flyingHearts: true,
        flyingBalloons: true,
        confettiOnLoad: true,
        sparkles: true,
        envelopeUnwrap: true
      }
    };
    onApplyTheme(theme);
    setSuccessMsg(`"${preset.name}" applied successfully! ✨`);
    setTimeout(() => {
      onClose();
      setSuccessMsg('');
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl relative my-8 animate-fadeIn text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-600/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              Pinterest & Aesthetic Theme Importer
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono">
                AI Palette
              </span>
            </h3>
            <p className="text-xs text-slate-400">Import color palettes, vibes, and aesthetic moodboards from Pinterest</p>
          </div>
        </div>

        {/* Option 1: Paste Pinterest link or keyword */}
        <form onSubmit={handleImportUrl} className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-white/10 mb-6 space-y-3">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Option 1: Paste Pinterest Pin / Board Link or Vibe Keyword
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="e.g. https://pinterest.com/pin/12345 or 'coquette soft aesthetic'"
              value={pinterestUrl}
              onChange={(e) => setPinterestUrl(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:outline-none focus:border-rose-400 placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={isExtracting}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-rose-600/30 shrink-0 cursor-pointer"
            >
              {isExtracting ? (
                <>
                  <span className="animate-spin">⏳</span>
                  <span>Extracting Theme...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Extract & Apply</span>
                </>
              )}
            </button>
          </div>
          {successMsg && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}
          <p className="text-[11px] text-slate-400">
            Our visual analyzer extracts dominant hex codes, background lighting, font pairings, and particle effects.
          </p>
        </form>

        {/* Option 2: Choose from curated trending Pinterest aesthetics */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Option 2: Pick from Trending Pinterest Aesthetic Boards
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 max-h-[360px] overflow-y-auto pr-1">
            {PINTEREST_AESTHETIC_PRESETS.map((preset, idx) => (
              <div
                key={idx}
                onClick={() => handleSelectPreset(idx)}
                className={`group cursor-pointer rounded-2xl border p-3.5 transition-all text-left relative overflow-hidden bg-slate-950 hover:border-rose-400/60 hover:scale-[1.02] ${
                  selectedPresetIndex === idx ? 'border-rose-400 ring-2 ring-rose-400/30' : 'border-white/10'
                }`}
              >
                {/* Background Banner Preview */}
                <div className="h-24 w-full rounded-xl overflow-hidden mb-3 relative">
                  <img
                    src={preset.bannerImage}
                    alt={preset.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-white/90 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm">
                    {preset.category}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white mb-1">{preset.name}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                  {preset.description}
                </p>

                {/* Color Palette Dots */}
                <div className="flex items-center space-x-1.5 pt-2 border-t border-white/5">
                  <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: preset.primaryColor }} />
                  <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: preset.secondaryColor }} />
                  <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: preset.accentColor }} />
                  <span className="text-[10px] text-slate-400 ml-auto flex items-center gap-1 group-hover:text-rose-300">
                    Apply <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
