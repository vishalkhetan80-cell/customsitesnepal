import React, { useState } from 'react';
import { Send, CheckCircle2, PhoneCall, Sparkles, X, User, Mail } from 'lucide-react';
import { DateInputDDMMYYYY } from './DateInputDDMMYYYY';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatIsoToDDMMYYYY = (iso: string): string => {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return iso;
};

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [targetDate, setTargetDate] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const formattedDate = targetDate ? formatIsoToDDMMYYYY(targetDate) : 'Not specified';
    const lines = [
      `Hello Customsitesnepal! ✨`,
      `I would like to book a custom occasion website:`,
      ``,
      `• Full Name: ${name.trim()}`,
      `• Phone / WhatsApp: ${phone.trim()}`,
      ...(email.trim() ? [`• Email: ${email.trim()}`] : []),
      `• Special Occasion: ${occasion}`,
      `• Target Date: ${formattedDate}`,
      ...(message.trim() ? [`• Vision / Notes: ${message.trim()}`] : []),
      ``,
      `Please let me know the next steps!`,
    ];
    const encodedText = encodeURIComponent(lines.join('\n'));
    return `https://api.whatsapp.com/send?phone=9779866266021&text=${encodedText}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }

    setErrorMsg('');
    const url = buildWhatsAppUrl();
    setWhatsappUrl(url);
    window.open(url, '_blank');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setOccasion('Birthday');
    setTargetDate('');
    setMessage('');
    setIsSubmitted(false);
    setWhatsappUrl('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative my-8 animate-fadeIn text-slate-100">
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Book a Custom Website</h3>
                <p className="text-xs text-emerald-400">Sent directly to our WhatsApp (+977 9866266021)</p>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Thapa"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone / WhatsApp *</label>
                  <div className="relative">
                    <PhoneCall className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+977 98..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email (Optional)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Special Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                  >
                    <option value="Birthday">Birthday Surprise 🎂</option>
                    <option value="Anniversary">Wedding Anniversary 💍</option>
                    <option value="Valentines">Valentine's Day 🌹</option>
                    <option value="Sorry">Heartfelt Apology ("Sorry") 🥺</option>
                    <option value="Proposal">Romantic Proposal 💎</option>
                    <option value="Graduation">Graduation / Academic Milestone 🎓</option>
                    <option value="Congratulations">Congratulations & Victory 🏆</option>
                    <option value="Others">Others / Custom Celebration ✨</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                    <span>Target Date</span>
                    <span className="text-[10px] text-rose-400 font-mono">Format: DD/MM/YYYY</span>
                  </label>
                  <DateInputDDMMYYYY
                    value={targetDate}
                    onChange={(iso) => setTargetDate(iso)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400"
                    placeholder="DD/MM/YYYY"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tell us your vision / notes</label>
                <div className="relative">
                  <textarea
                    rows={3}
                    placeholder="Specific songs, themes, Pinterest links, or messages you want included..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-400 leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Inquiry Ready on WhatsApp!</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              Your inquiry details have been prepared for WhatsApp (<span className="text-emerald-400 font-mono font-bold">+977 9866266021</span>). Tap Send in WhatsApp to message us directly!
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={whatsappUrl || buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open WhatsApp Again</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
