import React, { useState, useEffect } from 'react';
import { SiteData, ThemeConfig } from './types';
import { DEMO_SITES } from './data/demoSites';
import { DEFAULT_THEMES } from './data/defaultThemes';
import { fetchSiteFromSupabase } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { BuilderStudio } from './components/BuilderStudio';
import { LiveSitePreview } from './components/LiveSitePreview';
import { DomainModal } from './components/DomainModal';
import { PinterestModal } from './components/PinterestModal';
import { InquiryModal } from './components/InquiryModal';

export const App: React.FC = () => {
  // Current view: 'home' | 'builder' | 'preview'
  const [view, setView] = useState<'home' | 'builder' | 'preview'>('home');

  // Currently active site data being edited or viewed
  const [currentSite, setCurrentSite] = useState<SiteData>(DEMO_SITES['birthday-aarav']);

  // Modals state
  const [isDomainModalOpen, setIsDomainModalOpen] = useState(false);
  const [isPinterestModalOpen, setIsPinterestModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  // Check URL query on load to allow direct viewing of saved sites (e.g. ?site=happy-birthday-rahul)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('site') || params.get('view') || params.get('demo');
    if (slug) {
      if (DEMO_SITES[slug]) {
        setCurrentSite(DEMO_SITES[slug]);
        setView('preview');
      } else {
        fetchSiteFromSupabase(slug).then((site) => {
          if (site) {
            setCurrentSite(site);
            setView('preview');
          }
        });
      }
    }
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
    setCurrentSite(prev => ({
      ...prev,
      themeId: newTheme.id,
      themeConfig: newTheme,
      flyingHeartsActive: newTheme.effects.flyingHearts,
      flyingBalloonsActive: newTheme.effects.flyingBalloons,
    }));
  };

  const handleUpdateCustomDomain = (domain: string) => {
    setCurrentSite(prev => ({
      ...prev,
      customDomain: domain
    }));
  };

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
            onUpdateSite={setCurrentSite}
            onPreview={() => { setView('preview'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            onOpenPinterestModal={() => setIsPinterestModalOpen(true)}
            onOpenDomainModal={() => setIsDomainModalOpen(true)}
          />
        )}

        {view === 'preview' && (
          <LiveSitePreview
            site={currentSite}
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
