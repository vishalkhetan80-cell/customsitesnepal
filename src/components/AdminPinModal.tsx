import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Lock, Unlock, KeyRound, AlertTriangle, X, Check, ArrowLeft } from 'lucide-react';

interface AdminPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  targetSlug?: string;
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  targetSlug,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Secret Password: Must match 'www.gmail.com'
  const verifyPassword = (input: string) => {
    const clean = input.trim().toLowerCase();
    const customPass = typeof window !== 'undefined' ? localStorage.getItem('csn_owner_password') : null;

    if (customPass && clean === customPass.toLowerCase()) return true;
    // Primary password: www.gmail.com (case-insensitive, handles with or without protocol)
    if (clean === 'www.gmail.com' || clean === 'https://www.gmail.com' || clean === 'gmail.com') return true;
    // Backup access for owner
    if (clean === '9866' || clean === '986626') return true;

    return false;
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (verifyPassword(password)) {
      setIsSuccess(true);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('csn_admin_session', 'true');
      }
      setTimeout(() => {
        setIsSuccess(false);
        setPassword('');
        onSuccess();
        onClose();
      }, 500);
    } else {
      setError('Incorrect Password. Access Denied. Only the authorized owner of Customsitesnepal can access and edit this website.');
      setPassword('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-rose-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          title="Cancel and return to home"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center space-x-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center shadow-lg shadow-rose-500/20">
            {isSuccess ? <ShieldCheck className="w-6 h-6 text-emerald-400" /> : <ShieldAlert className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Owner Password Required</h3>
            <p className="text-xs text-slate-400">Customsitesnepal Admin Access Gate</p>
          </div>
        </div>

        {/* Explanation */}
        <div className="p-3.5 bg-slate-950/70 rounded-2xl border border-white/10 text-xs text-slate-300 space-y-1.5 mb-5 leading-relaxed">
          <p className="flex items-center gap-1.5 font-semibold text-rose-300">
            <Lock className="w-3.5 h-3.5 text-rose-400" />
            <span>Protected Admin & Edit Studio</span>
          </p>
          <p className="text-[11px] text-slate-400">
            This website {targetSlug ? `("${targetSlug}")` : ''} can only be reviewed, edited, and published by the owner. Enter your owner password to open the editable format.
          </p>
        </div>

        {/* Password Entry Form */}
        <form onSubmit={handleUnlock} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
              <span>Owner Password:</span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[11px] text-rose-400 hover:underline cursor-pointer"
              >
                {showPassword ? 'Hide Password' : 'Show Password'}
              </button>
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                autoFocus
                placeholder="Enter password (www.gmail.com)"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(null); }}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-sm font-mono text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs flex items-start gap-2 animate-shake">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {isSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Password Verified! Opening Editable Website Studio...</span>
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              disabled={!password.trim()}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock & Edit</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
