import React, { useState, useEffect } from 'react';
import { SiteData, ThemeConfig, OccasionType } from './types';
import { DEMO_SITES } from './data/demoSites';
import { DEFAULT_THEMES } from './data/defaultThemes';
import { fetchSiteFromSupabase, getSiteFromLocal, saveSiteToLocal, saveSiteToSupabase } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { BuilderStudio } from './components/BuilderStudio';
import { LiveSitePreview } from './components/LiveSitePreview';
import { DomainModal } from './components/DomainModal';
import { PinterestModal } from './components/PinterestModal';
import { InquiryModal } from './components/InquiryModal';
import { AdminPinModal } from './components/AdminPinModal';
import { Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';

// Helper to synthesize a fresh site from a slug so "Website Not Found" NEVER occurs
const createSiteFromSlug = (slug: string): SiteData => {
  const clean = slug.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^\/site\//, '');
  const parts = clean.split('-');
  let occ: OccasionType = 'birthday';
  let name = 'Special One';

  if (clean.includes('birthday')) {
    occ = 'birthday';
    name = parts.filter(p => p !== 'birthday' && p !== 'happy').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else if (clean.includes('anniversary')) {
    occ = 'anniversary';
    name = parts.filter(p => p !== 'anniversary').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari and Srijana Bhandari';
  } else if (clean.includes('valentine')) {
    occ = 'valentines';
    name = parts.filter(p => p !== 'valentine' && p !== 'valentines' && p !== 'be' && p !== 'my').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else if (clean.includes('sorry')) {
    occ = 'sorry';
    name = parts.filter(p => p !== 'sorry' && p !== 'im' && p !== 'truly').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else if (clean.includes('proposal') || clean.includes('marry')) {
    occ = 'proposal';
    name = parts.filter(p => p !== 'proposal' && p !== 'marry' && p !== 'me').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else if (clean.includes('graduation')) {
    occ = 'graduation';
    name = parts.filter(p => p !== 'graduation' && p !== 'graduate').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else if (clean.includes('congratulations') || clean.includes('congrats')) {
    occ = 'congratulations';
    name = parts.filter(p => p !== 'congratulations' && p !== 'congrats').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  } else {
    name = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Sagar Bhandari';
  }

  const matchingTheme = DEFAULT_THEMES.find(t => t.occasion === occ) || DEFAULT_THEMES[0];
  const demoRef = DEMO_SITES['birthday-aarav'];

  const template: SiteData = {
    id: `site-${Date.now()}`,
    slug: clean,
    customDomain: `${clean.replace(/[^a-z0-9]/g, '')}.com`,
    occasion: occ,
    themeId: matchingTheme.id,
    themeConfig: matchingTheme,
    recipientName: name,
    senderName: 'With Love',
    headline: occ === 'birthday' ? `Happy Birthday, ${name}! 🎂✨` : `Celebrating ${name} ✨`,
    subheadline: 'A personalized occasion website crafted especially to celebrate this unique moment.',
    mainLetter: `Dearest ${name},\n\nSpecial moments deserve to be celebrated in an extraordinary way! This website was customized especially for you.\n\nThank you for bringing so much brightness, laughter, and joy to our lives. Here's to making memories that will last forever! 🎈`,
    letterHeading: occ === 'birthday' ? 'A Special Birthday Message' : 'A Special Occasion Message',
    secretMessage: 'A special surprise is waiting for you! 🎁',
    flyingHeartsActive: matchingTheme.effects.flyingHearts,
    flyingBalloonsActive: matchingTheme.effects.flyingBalloons,
    enableScratchCard: true,
    enableEnvelopeReveal: true,
    enableCountDown: true,
    photos: demoRef ? demoRef.photos : [],
    timeline: [
      { id: 'm1', date: 'Chapter 1', title: 'Where it all began ✨', description: `The start of an unforgettable story with ${name}.` },
      { id: 'm2', date: 'Chapter 2', title: 'Special Milestones 💫', description: 'Countless laughs, triumphs, and memories we cherish forever.' },
      { id: 'm3', date: 'Today', title: 'Celebrating This Grand Milestone 🎉', description: `Honoring ${name} on this beautiful, customized occasion!` }
    ],
    musicType: 'preset',
    musicUrl: 'happy-birthday-party',
    musicTitle: 'Celebration Occasion Music',
    musicArtist: 'Customsitesnepal',
    autoPlayAudio: true,
    creatorPhone: '+9779866266021',
    createdAt: new Date().toISOString(),
    status: 'published'
  };

  // Asynchronously sync to Supabase & localStorage so it persists everywhere
  saveSiteToSupabase(template, 'published');
  saveSiteToLocal(template);

  return template;
};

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
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState(false);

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
        const isSessionAuthed = typeof window !== 'undefined' && sessionStorage.getItem('csn_admin_session') === 'true';
        if (isSessionAuthed) {
          setIsAdminMode(true);
          setView('builder');
        } else {
          // Require Owner Password: Keep admin privileges locked until correct secret password is verified
          setIsAdminMode(false);
          setIsAdminPinModalOpen(true);
          setView('home');
        }
      } else {
        setView('preview');
      }
      setIsLoadingRoute(false);
    };

    // 1. Check DEMO_SITES by key or slug first for built-in demos
    const demoSite = Object.values(DEMO_SITES).find(s => s.slug === route.slug || s.customDomain === route.slug) || DEMO_SITES[route.slug];
    if (demoSite && route.mode !== 'edit') {
      applySite(demoSite);
      return;
    }

    // 2. Always fetch the latest customer-submitted version from Supabase first (with localStorage fallback)
    fetchSiteFromSupabase(route.slug).then((site) => {
      if (site) {
        applySite(site);
        return;
      }
      const localSite = getSiteFromLocal(route.slug);
      if (localSite) {
        applySite(localSite);
        return;
      }
      if (demoSite) {
        applySite(demoSite);
        return;
      }
      // Automatic Smart Fallback: generate and persist site so link NEVER fails
      const autoSite = createSiteFromSlug(route.slug);
      applySite(autoSite);
    }).catch((err) => {
      console.error('Route load error:', err);
      const localSite = getSiteFromLocal(route.slug);
      if (localSite) {
        applySite(localSite);
        return;
      }
      const autoSite = createSiteFromSlug(route.slug);
      applySite(autoSite);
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
      saveSiteToSupabase(updated, 'published');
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
      saveSiteToSupabase(updated, 'published');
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
            onPreview={() => { 
              setView('preview'); 
              window.scrollTo({ top: 0, behavior: 'smooth' }); 
            }}
            onOpenPinterestModal={() => setIsPinterestModalOpen(true)}
            onOpenDomainModal={() => setIsDomainModalOpen(true)}
          />
        )}

        {/* Live Preview: ALWAYS accessible so customer and owner can see exactly how it looks before payment! */}
        {view === 'preview' && (
          <LiveSitePreview
            site={currentSite}
            isAdminMode={isAdminMode}
            onBackToBuilder={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            onOpenDomainModal={() => setIsDomainModalOpen(true)}
            onOpenQrModal={() => setIsDomainModalOpen(true)}
          />
        )}
      </div>

      {/* Footer (shown on home & builder) */}
      {view !== 'preview' && (
        <Footer
          onSelectDemo={handleSelectDemo}
          onGoToBuilder={() => { setView('builder'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onOpenAdminLogin={() => setIsAdminPinModalOpen(true)}
        />
      )}

      {/* Domain & QR Code Modal */}
      <DomainModal
        isOpen={isDomainModalOpen}
        onClose={() => setIsDomainModalOpen(false)}
        site={currentSite}
        isAdminMode={isAdminMode}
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

      {/* Admin Owner Password Security Gate Modal */}
      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        onClose={() => {
          setIsAdminPinModalOpen(false);
          const isAuthed = isAdminMode || (typeof window !== 'undefined' && sessionStorage.getItem('csn_admin_session') === 'true');
          if (!isAuthed) {
            setView('home');
            window.history.replaceState({}, '', '/');
          }
        }}
        onSuccess={() => {
          setIsAdminPinModalOpen(false);
          setIsAdminMode(true);
          setView('builder');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        targetSlug={currentSite.slug}
      />
    </div>
  );
};

export default App;
