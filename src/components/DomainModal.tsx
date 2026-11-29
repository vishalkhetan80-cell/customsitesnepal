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
  Lock,
  Unlock,
  Send,
  X,
  Share2
} from 'lucide-react';
import { SiteData } from '../types';
import { submitOrderToSupabase } from '../lib/supabase';

interface DomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  site: SiteData;
  isAdminMode?: boolean;
  onUpdateCustomDomain: (domain: string) => void;
}

export const DomainModal: React.FC<DomainModalProps> = ({
  isOpen,
  onClose,
  site,
  isAdminMode = false,
  onUpdateCustomDomain,
}) => {
  const [domainInput, setDomainInput] = useState(site.customDomain || '');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false);
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // The universal Direct Preview Link that opens the full screen interactive preview immediately
  const directPreviewUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/?site=${site.slug}` 
    : `https://customsitesnepal.com/?site=${site.slug}`;

  const customDomainUrl = domainInput ? `https://${domainInput.replace(/^https?:\/\//, '')}` : '';

  useEffect(() => {
    if (isOpen) {
      // The QR code encodes the Direct Preview Link so anyone scanning it opens the site directly!
      QRCode.toDataURL(directPreviewUrl, {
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
  }, [isOpen, directPreviewUrl]);

  if (!isOpen) return null;

  const handleSaveDomain = async () => {
    const cleanDomain = domainInput.trim().toLowerCase().replace(/^https?:\/\//, '');
    onUpdateCustomDomain(cleanDomain);

    if (cleanDomain) {
      setIsSavingOrder(true);
      await submitOrderToSupabase({
        site_slug: site.slug,
        customer_name: site.recipientName || 'Valued Customer',
        customer_phone: site.creatorPhone || '+9779866266021',
        requested_domain: cleanDomain,
        package_type: isPaymentConfirmed ? 'custom_domain_activated' : 'custom_domain_pending_payment',
        notes: `Custom domain request for ${site.occasion} site: ${cleanDomain}. Payment Status: ${isPaymentConfirmed ? 'Confirmed' : 'Pending'}`
      });
      setIsSavingOrder(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleCopy = (text: string, type: 'link' | 'domain') => {
    navigator.clipboard.writeText(text);
    if (type === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    }
  };

  const downloadQr = () => {
    const link = document.createElement('a');
    link.download = `${site.slug}-gift-qrcode.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const sharePreviewViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello! 🎉 Your special occasion website for ${site.recipientName || 'your loved one'} is ready for preview!\n\n` +
      `🔗 Direct Preview Link:\n${directPreviewUrl}\n\n` +
      `Tap the link above to view your website with music, photos, envelope letter, and secret scratch card! ✨\n` +
      `Once payment is confirmed, we will activate your custom domain (${domainInput || 'yourname.com'}) worldwide! 🚀`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  const orderDomainViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Customsitesnepal! 🚀\nI would like to activate a custom domain:\nRecipient: ${site.recipientName}\nDesired Domain: ${domainInput}\nSite Slug: ${site.slug}\nPlease share eSewa/Khalti QR for payment confirmation!`
    );
    window.open(`https://api.whatsapp.com/send?phone=9779866266021&text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative my-8 animate-fadeIn text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Direct Preview Link & Custom Domain</h3>
            <p className="text-xs text-slate-400">Share preview links, download gift QR codes, and manage custom domain activation</p>
          </div>
        </div>

        {/* Section 1: Direct Preview Link & QR Code (Send to Customer First) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/30 mb-6 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              1. Direct Link & Gift QR Code {isAdminMode ? '(Share With Customer)' : '(Delivered After Payment)'}
            </label>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
              isAdminMode 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
            }`}>
              {isAdminMode ? 'Admin Live Link' : '🔒 Locked Until Payment'}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {isAdminMode 
              ? 'Send this direct preview link & QR code to your customer on WhatsApp after verifying their payment.'
              : 'Your personalized Gift QR Code and direct link are prepared and delivered to your WhatsApp after payment confirmation.'}
          </p>

          <div className="flex items-center justify-between gap-2 bg-slate-900 px-3.5 py-2.5 rounded-xl border border-white/10 font-mono text-xs sm:text-sm">
            <span className="text-emerald-400 font-bold truncate flex-1">
              {isAdminMode ? directPreviewUrl : 'https://customsitesnepal.com/site/-----'}
            </span>
            {isAdminMode ? (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleCopy(directPreviewUrl, 'link')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied Link!' : 'Copy Link'}</span>
                </button>
                <a
                  href={directPreviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                  title="Open Direct Preview"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <span className="text-[11px] text-amber-400 font-sans flex items-center gap-1 shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>Protected</span>
              </span>
            )}
          </div>

          {/* QR Code and Quick WhatsApp Share */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2 border-t border-white/10">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Gift Hamper QR Code</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {isAdminMode
                  ? 'Send this QR to the customer so they can print it on a gift card, envelope, or cake box. Scanning it opens the website!'
                  : 'Delivered directly to your WhatsApp as high-resolution PNG upon payment confirmation.'}
              </p>
              {isAdminMode ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={downloadQr}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Download QR Code (PNG)</span>
                  </button>
                  <button
                    onClick={sharePreviewViaWhatsApp}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-emerald-600/20 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Share via WhatsApp</span>
                  </button>
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-[11px]">eSewa / Khalti Payment Hotline: +977 9866266021</span>
                </div>
              )}
            </div>

            <div className="flex justify-center sm:justify-end">
              {isAdminMode ? (
                qrDataUrl && (
                  <div className="p-2.5 bg-white rounded-2xl shadow-xl text-center">
                    <img src={qrDataUrl} alt="Gift Hamper QR Code" className="w-32 h-32 mx-auto" />
                    <p className="text-[10px] text-slate-900 font-bold mt-1">Scan for Live Surprise</p>
                  </div>
                )
              ) : (
                <div className="w-32 h-32 rounded-2xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center p-3 text-center">
                  <Lock className="w-8 h-8 text-amber-400 mb-1" />
                  <span className="text-[10px] text-slate-400 font-semibold">QR Code Locked</span>
                  <span className="text-[9px] text-amber-400">Sent on WhatsApp</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Custom Branded Domain (🔒 Locked Until Payment) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-white/10 mb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-400" />
              2. Custom Branded Domain (.com) — 🔒 Locked Until Payment
            </label>

            {/* Payment Status Badge */}
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${
              isPaymentConfirmed 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
            }`}>
              {isPaymentConfirmed ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              <span>{isPaymentConfirmed ? 'Payment Confirmed & Domain Unlocked' : 'Hidden from Client (Locked)'}</span>
            </span>
          </div>

          {/* Explanation Alert */}
          {!isPaymentConfirmed ? (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Custom Domain is Hidden from the Customer Until Payment</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                When a customer submits an inquiry, their desired domain is reserved in your Supabase backend. The customer only receives the <strong>Direct Preview Link & QR Code</strong>. Once they complete payment via eSewa / Khalti, toggle the switch below to unlock and deliver their custom domain!
              </p>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Payment Confirmed! Custom Domain Activated</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                You can now share the live custom domain URL with the customer: <strong className="text-emerald-400 font-mono">{customDomainUrl || 'https://' + domainInput}</strong>
              </p>
            </div>
          )}

          {/* Desired Domain Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Desired Custom Domain:
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="e.g. happy21staarav.com or rohitwedsanamika.com"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:outline-none focus:border-indigo-400 placeholder:text-slate-500 font-mono"
                />
              </div>
              <button
                onClick={handleSaveDomain}
                disabled={isSavingOrder}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                {isSavingOrder ? (
                  <span>Saving...</span>
                ) : saveSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Saved in Database!</span>
                  </>
                ) : (
                  <span>Save Domain Reservation</span>
                )}
              </button>
            </div>
          </div>

          {/* Admin Payment Toggle */}
          <div className="p-3 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-white block">Owner Payment Switch</span>
              <p className="text-[10px] text-slate-400">Toggle once the customer pays via eSewa / Khalti (+977 9866266021)</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPaymentConfirmed(!isPaymentConfirmed)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isPaymentConfirmed
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {isPaymentConfirmed ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{isPaymentConfirmed ? 'Payment Confirmed (Unlocked)' : 'Mark Paid & Unlock'}</span>
            </button>
          </div>

          {/* DNS Configuration Table shown when payment confirmed */}
          {isPaymentConfirmed && (
            <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2 text-xs animate-fadeIn">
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
          )}

          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Automatic Free 256-Bit SSL Certificate provisioned by Customsitesnepal.</span>
          </div>
        </div>

        {/* Footer Support */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>Customsitesnepal Hotline: <span className="text-white font-bold">+977 9866266021</span></span>
          </div>

          <button
            onClick={orderDomainViaWhatsApp}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all shadow-md shadow-emerald-600/30 cursor-pointer"
          >
            WhatsApp Domain Order Support
          </button>
        </div>
      </div>
    </div>
  );
};
