import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { loginAdmin, exitAdminToSite } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const attemptLogin = async (adminEmail: string, passkey: string) => {
    setError('');
    if (!adminEmail.trim().toLowerCase().includes('admin')) {
      setError('Please enter a valid administrator email (e.g. admin@keralaservicehub.com).');
      return;
    }
    if (passkey.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setSubmitting(true);
    try {

      await loginAdmin(adminEmail.trim(), passkey.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    attemptLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden">
      {/* Subtle Ambient Lime Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[320px] bg-lime-400/15 blur-[120px] rounded-full" />

      {/* Top Return Bar */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={exitAdminToSite}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Public Website</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-lime-400">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
          /admin • Isolated Operations Portal
        </span>
      </div>

      {/* Centered Auth Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-lime-400 text-black flex items-center justify-center mx-auto shadow-lg shadow-lime-400/25">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-lime-400 block">
              Kerala Service Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Admin Control Center
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Restricted portal for provider verifications, commission controls & grievance resolution.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4"
        >
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-semibold text-red-300">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-white focus:border-lime-400 focus:outline-hidden"
                placeholder="admin@keralaservicehub.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              Security Passkey
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-white focus:border-lime-400 focus:outline-hidden"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-lime-400 hover:bg-lime-300 disabled:opacity-60 disabled:cursor-wait text-black font-black text-xs sm:text-sm shadow-lg shadow-lime-400/20 transition-all flex items-center justify-center gap-2"
          >
            <span>{submitting ? 'Verifying…' : 'Unlock Admin Panel'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Bottom Security Note */}
      <div className="relative z-10 text-center text-[11px] text-zinc-500">
        Separate Operations Interface • Kottakkal & Malappuram Pilot Control
      </div>
    </div>
  );
};
