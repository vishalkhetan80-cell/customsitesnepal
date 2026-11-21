import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { 
  Globe, 
  Check, 
  Copy, 
  ShieldCheck, 
  Download, 
  ExternalLink, 
  PhoneCall, 
  Sparkles,
  Server,
  X,
  Database
} from 'lucide-react';
import { SiteData } from '../types';
import { submitOrderToSupabase } from '../lib/supabase';

interface DomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  site: SiteData;
  onUpdateCustomDomain: (domain: string) => void;
}

export const DomainModal: React.FC<DomainModalProps> = ({
  isOpen,
  onClose,
  site,
  onUpdateCustomDomain,
}) => {
  const [domainInput, setDomainInput] = useState(site.customDomain || '');
  const [copiedSlug, setCopiedSlug] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [dnsVerified, setDnsVerified] = useState(false);

  const subDomainUrl = `https://customsitesnepal.com/site/${site.slug}`;
  const customDomainUrl = domainInput ? `https://${domainInput.replace(/^https?:\/\//, '')}` : '';

  useEffect(() => {
    if (isOpen) {
      const targetUrl = customDomainUrl || subDomainUrl;
      QRCode.toDataURL(targetUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff'
        }
      }).then((url) => {
        setQrDataUrl(url);
      });
    }
  }, [isOpen, customDomainUrl, subDomainUrl]);

  if (!isOpen) return null;

  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveDomain = async () => {
    const cleanDomain = domainInput.trim().toLowerCase().replace(/^https?:\/\//, '');
    onUpdateCustomDomain(cleanDomain);
    setDnsVerified(true);

    if (cleanDomain) {
      setIsSavingOrder(true);
      await submitOrderToSupabase({
        site_slug: site.slug,
        customer_name: site.recipientName || 'Valued Customer',
        customer_phone: site.creatorPhone || '+9779866266021',
        requested_domain: cleanDomain,
        package_type: 'custom_domain',
        notes: `Custom domain request for ${site.occasion} site: ${cleanDomain}`
      });
      setIsSavingOrder(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleCopy = (text: string, type: 'slug' | 'domain') => {
    navigator.clipboard.writeText(text);
    if (type === 'slug') {
      setCopiedSlug(true);
      setTimeout(() => setCopiedSlug(false), 2000);
    } else {
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    }
  };

  const downloadQr = () => {
    const link = document.createElement('a');
    link.download = `${site.slug}-qrcode.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const orderDomainViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Customsitesnepal! I would like to activate a custom domain for my website.\nSite Slug: ${site.slug}\nDesired Domain: ${domainInput || site.recipientName + '.com'}\nPhone: +9779866266021`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative my-8 animate-fadeIn text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Custom Domain & Live Links</h3>
            <p className="text-xs text-slate-400">Give your customer a personalized web address with SSL</p>
          </div>
        </div>

        {/* Section 1: Standard Live URL */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-white/10 mb-6">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            1. Free Instant Subdomain (Ready Now)
          </label>
          <div className="flex items-center justify-between gap-2 bg-slate-900 px-3 py-2.5 rounded-xl border border-white/10">
            <span className="text-xs sm:text-sm font-mono text-emerald-400 truncate">
              {subDomainUrl}
            </span>
            <button
              onClick={() => handleCopy(subDomainUrl, 'slug')}
              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
            >
              {copiedSlug ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSlug ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Section 2: Custom Domain Mapping */}
        <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-white/10 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              2. Custom Branded Domain
            </label>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Customsitesnepal Premium
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="e.g. happy21staarav.com or rohitwedsanamika.com"
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:outline-none focus:border-indigo-400 placeholder:text-slate-500 font-mono"
            />
            <button
              onClick={handleSaveDomain}
              disabled={isSavingOrder}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5 shrink-0"
            >
              {isSavingOrder ? (
                <span>Saving to Supabase...</span>
              ) : saveSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Saved in Supabase!</span>
                </>
              ) : (
                <span>Save & Verify Domain</span>
              )}
            </button>
          </div>

          {/* DNS Configuration Table */}
          <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400 font-mono text-[11px] pb-1 border-b border-white/5">
              <span>TYPE</span>
              <span>HOST</span>
              <span>TARGET / VALUE</span>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-200">
              <span className="text-amber-400 font-bold">CNAME</span>
              <span>@ or www</span>
              <span className="text-emerald-400">customsitesnepal.com</span>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-200">
              <span className="text-sky-400 font-bold">A RECORD</span>
              <span>@</span>
              <span className="text-emerald-400">76.76.21.21</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Automatic Free 256-Bit SSL Certificate provisioned by Customsitesnepal.</span>
          </div>
        </div>

        {/* Section 3: QR Code for Printing & Gifting */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-slate-950 p-4 sm:p-5 rounded-2xl border border-white/10">
          <div className="text-center sm:text-left space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Gift Hamper QR Code
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Print this QR code on a card, chocolate box, or envelope. When scanned with any smartphone camera, the website plays instantly!
            </p>
            <div className="pt-2">
              <button
                onClick={downloadQr}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors mx-auto sm:mx-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download QR Code (PNG)</span>
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            {qrDataUrl && (
              <div className="p-3 bg-white rounded-2xl shadow-xl">
                <img src={qrDataUrl} alt="Occasion Site QR Code" className="w-36 h-36" />
                <p className="text-[10px] text-slate-900 font-bold text-center mt-1">Scan to Open</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Support */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>Need domain registration help? Hotline: <span className="text-white font-bold">+977 9866266021</span></span>
          </div>

          <button
            onClick={orderDomainViaWhatsApp}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all shadow-md shadow-emerald-600/30"
          >
            Request Custom Domain via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
