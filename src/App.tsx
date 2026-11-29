import React, { useState, useEffect } from 'react';
import { SiteData, ThemeConfig } from './types';
import { DEMO_SITES } from './data/demoSites';
import { DEFAULT_THEMES } from './data/defaultThemes';
import { fetchSiteFromSupabase, getSiteFromLocal, saveSiteToLocal } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { BuilderStudio } from './components/BuilderStudio';
import { LiveSitePreview } from './components/LiveSitePreview';
import { DomainModal } from './components/DomainModal';
import { PinterestModal } from './components/PinterestModal';
import { InquiryModal } from './components/InquiryModal';
import { Sparkles, AlertCircle, Lock, PhoneCall, ArrowLeft } from 'lucide-react';

export const App: React.FC = () => {
  // Current view: 'home' | 'builder' | 'preview'
  const [view, setView] = useState<'home' | 'builder' | 'preview'>('home');

  // Currently active site data being edited or viewed
  const [currentSite, setCurrentSite] = useState<SiteData>(DEMO_SITES['birthday-aarav']);

  // Admin Mode (Owner has full edit rights, can view direct link, and download QR)
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Loading state when resolving direct links or edit links
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  // Modals state
  const [isDomainModalOpen, setIsDomainModalOpen] = useState(false);
  const [isPinterestModalOpen, setIsPinterestModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  // Helper to extract target route from query string, pathname, or hash
  const extractUrlRoute = () => {
    const searchParams = new URLSearchParams(window.location.search);
    
    // 1. Check search params: ?edit=... or ?admin=... or ?admin_edit=...
    const editParam = searchParams.get('edit') || searchParams.get('admin') || searchParams.get('admin_edit');
    if (editParam) {
      return { mode: 'edit' as const, slug: editParam.trim().toLowerCase() };
    }

    // 2. Check search params: ?site=... or ?view=... or ?demo=... or ?preview=...
    const previewParam = searchParams.get('site') || searchParams.get('view') || searchParams.get('preview') || searchParams.get('demo');
    if (previewParam) {
      return { mode: 'preview' as const, slug: previewParam.trim().toLowerCase() };
    }

    // 3. Check pathname: /site/slug or /edit/slug
    const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
    if (cleanPath) {
      const parts = cleanPath.split('/');
      if (parts[0] === 'site' && parts[1]) {
        return { mode: 'preview' as const, slug: parts[1].trim().toLowerCase() };
      }
      if ((parts[0] === 'edit' || parts[0] === 'admin') && parts[1]) {
        return { mode: 'edit' as const, slug: parts[1].trim().toLowerCase() };
      }
    }

    // 4. Check hash: #site=... or #edit=... or #/site/...
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash) {
      const hashParams = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : hash);
      const hEdit = hashParams.get('edit') || hashParams.get('admin');
      if (hEdit) return { mode: 'edit' as const, slug: hEdit.trim().toLowerCase() };
      const hSite = hashParams.get('site') || hashParams.get('view');
      if (hSite) return { mode: 'preview' as const, slug: hSite.trim().toLowerCase() };
      if (hash.startsWith('site/')) return { mode: 'preview' as const, slug: hash.replace('site/', '').trim().toLowerCase() };
      if (hash.startsWith('edit/')) return { mode: 'edit' as const, slug: hash.replace('edit/', '').trim().toLowerCase() };
    }

    return null;
  };

  // Check URL on load to allow direct viewing of saved sites or loading into Admin Edit format
  useEffect(() => {
    const route = extractUrlRoute();
    if (!route) return;

    setIsLoadingRoute(true);
    setRouteError(null);

    const applySite = (site: SiteData) => {
      setCurrentSite(site);
      if (route.mode === 'edit') {
        setIsAdminMode(true);
        setView('builder');
      } else {
        setView('preview');
      }
      setIsLoadingRoute(false);
    };

    // 1. Instant check from localStorage
    const localSite = getSiteFromLocal(route.slug);
    if (localSite) {
      applySite(localSite);
      return;
    }

    // 2. Check DEMO_SITES
    if (DEMO_SITES[route.slug]) {
      applySite(DEMO_SITES[route.slug]);
      return;
    }

    // 3. Fetch from Supabase
    fetchSiteFromSupabase(route.slug).then((site) => {
      if (site) {
        applySite(site);
      } else {
        setIsLoadingRoute(false);
        setRouteError(`We could not find an occasion website with address "${route.slug}". It may still be in draft or undergoing creation.`);
      }
    }).catch((err) => {
      console.error('Route load error:', err);
      setIsLoadingRoute(false);
      setRouteError(`Error loading website "${route.slug}". Please check your internet connection.`);
    });
  }, []);

  // Switch to a prebuilt occasion demo
  const handleSelectDemo = (demoKey: string) => {
    if (DEMO_SITES[demoKey]) {
      setCurrentSite(DEMO_SITES[demoKey]);
      setView('preview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleApplyPinterestTheme = (newTheme: ThemeConfig) => {
    setCurrentSite(prev => {
      const updated = {
        ...prev,
        themeId: newTheme.id,
        themeConfig: newTheme,
        flyingHeartsActive: newTheme.effects.flyingHearts,
        flyingBalloonsActive: newTheme.effects.flyingBalloons,
      };
      saveSiteToLocal(updated);
      return updated;
    });
  };

  const handleUpdateCustomDomain = (domain: string) => {
    setCurrentSite(prev => {
      const updated = {
        ...prev,
        customDomain: domain
      };
      saveSiteToLocal(updated);
      return updated;
    });
  };

  // If resolving a URL route, show branded loading screen
  if (isLoadingRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-rose-600/20 text-rose-500 border border-rose-500/40 flex items-center justify-center animate-bounce mb-4 shadow-xl shadow-rose-600/20">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold">Loading Occasion Website...</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm">
          Fetching interactive music, photo gallery memories, and animated love letters.
        </p>
      </div>
    );
  }

  // If route error occurred
  if (routeError) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mb-4 shadow-xl">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold">Website Not Found</h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md leading-relaxed">
          {routeError}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            onClick={() => { setRouteError(null); setView('home'); window.history.replaceState({}, '', '/'); }}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go to Homepage</span>
          </button>
          <button
            onClick={() => { setRouteError(null); setView('builder'); window.history.replaceState({}, '', '/'); }}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-600/30 cursor-pointer"
          >
            Create New Occasion Website
          </button>
        </div>
      </div>
    );
  }

  // If customer visits direct link, but website is still pending review and customer is not admin
  const isSitePendingLock = view === 'preview' && currentSite.status === 'pending_review' && !isAdminMode;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      {/* Show Navbar only if not in standalone full-screen preview */}
      {view !== 'preview' && (
        <Navbar
          onGoToBuilder={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onSelectDemo={handleSelectDemo}
          onOpenDomainModal={() => setIsDomainModalOpen(true)}
          onOpenPinterestModal={() => setIsPinterestModalOpen(true)}
          onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
          currentView={view}
        />
      )}

      {/* Main View Router */}
      <div className="flex-1">
        {view === 'home' && (
          <HomeHero
            onStartBuilding={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            onSelectDemo={handleSelectDemo}
            onOpenPinterestModal={() => setIsPinterestModalOpen(true)}
            onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
          />
        )}

        {view === 'builder' && (
          <BuilderStudio
            site={currentSite}
            isAdminMode={isAdminMode}
            onUpdateSite={(updated) => {
              setCurrentSite(updated);
              saveSiteToLocal(updated);
            }}
            onPreview={() => { setView('preview'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            onOpenPinterestModal={() => setIsPinterestModalOpen(true)}
            onOpenDomainModal={() => setIsDomainModalOpen(true)}
          />
        )}

        {/* Lock holding screen if site is still pending review */}
        {isSitePendingLock ? (
          <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-3xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mb-5 shadow-2xl">
              <Lock className="w-10 h-10" />
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-3">
              Payment & Review Pending
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Occasion Surprise Under Review!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg leading-relaxed">
              This personalized occasion website for <strong>{currentSite.recipientName || 'your loved one'}</strong> has been submitted to Customsitesnepal. Our team is currently reviewing your customization, configuring music, and preparing your gift pack.
            </p>
            <div className="mt-6 p-4 rounded-2xl bg-slate-900 border border-white/10 max-w-md w-full text-left space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Occasion:</span>
                <span className="text-white font-bold capitalize">{currentSite.occasion}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Request ID / Slug:</span>
                <span className="text-emerald-400 font-mono font-bold">{currentSite.slug}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Status:</span>
                <span className="text-amber-400 font-bold">🔒 Locked (Awaiting Confirmation)</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <a
                href={`https://api.whatsapp.com/send?phone=9779866266021&text=Hello%20Customsitesnepal!%20I%20am%20checking%20the%20status%20of%20my%20order:%20${currentSite.slug}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Customsitesnepal WhatsApp (+977 9866266021)</span>
              </a>
              <button
                onClick={() => { setView('home'); window.history.replaceState({}, '', '/'); }}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : (
          view === 'preview' && (
            <LiveSitePreview
              site={currentSite}
              onBackToBuilder={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onOpenDomainModal={() => setIsDomainModalOpen(true)}
              onOpenQrModal={() => setIsDomainModalOpen(true)}
            />
          )
        )}
      </div>

      {/* Footer (shown on home & builder) */}
      {view !== 'preview' && (
        <Footer
          onSelectDemo={handleSelectDemo}
          onGoToBuilder={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      )}

      {/* Domain & QR Code Modal */}
      <DomainModal
        isOpen={isDomainModalOpen}
        onClose={() => setIsDomainModalOpen(false)}
        site={currentSite}
        onUpdateCustomDomain={handleUpdateCustomDomain}
      />

      {/* Pinterest Theme Extractor Modal */}
      <PinterestModal
        isOpen={isPinterestModalOpen}
        onClose={() => setIsPinterestModalOpen(false)}
        onApplyTheme={handleApplyPinterestTheme}
      />

      {/* Inquiry & Booking Modal (Saved to Supabase) */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
      />
    </div>
  );
};

export default App;
