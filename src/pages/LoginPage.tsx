import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/layout/Logo';
import { UserRole } from '../types';
import { Lock, Mail, ArrowRight, ShieldCheck, Wrench, User } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { switchRole, navigateTo, pageParams } = useApp();

  const [selectedRolePreset, setSelectedRolePreset] = useState<UserRole>('customer');
  const [email, setEmail] = useState('priya.nair@gmail.com');
  const [password, setPassword] = useState('••••••••');

  const handlePresetSelect = (role: UserRole) => {
    setSelectedRolePreset(role);
    if (role === 'customer') {
      setEmail('priya.nair@gmail.com');
    } else if (role === 'provider') {
      setEmail('manaf.electrician@gmail.com');
    } else if (role === 'admin') {
      setEmail('admin@keralaservicehub.com');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    switchRole(selectedRolePreset);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <Logo size="lg" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Sign in to your account</h1>
        <p className="text-xs text-slate-500">
          Access your bookings, provider leads or administrative controls.
        </p>
      </div>

      {pageParams?.reason === 'booking' && (
        <div className="p-3 rounded-2xl bg-lime-100 border border-lime-300 text-xs font-bold text-black flex items-center gap-2">
          <Lock className="w-4 h-4 flex-shrink-0" />
          Please sign in to book a service. We'll take you straight to booking afterwards.
        </div>
      )}

      {/* Fast Demo Role Selector (Customer & Provider only) */}
      <div className="p-4 bg-zinc-100 rounded-2xl border border-zinc-200 text-xs space-y-2">
        <span className="font-bold text-black block">Quick Demo Login Presets:</span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handlePresetSelect('customer')}
            className={`p-2.5 rounded-xl text-center border font-bold text-xs transition-all ${
              selectedRolePreset === 'customer'
                ? 'bg-black text-white border-black'
                : 'bg-white text-zinc-700 border-zinc-200'
            }`}
          >
            <User className="w-4 h-4 mx-auto mb-1" />
            <span>Customer</span>
          </button>

          <button
            type="button"
            onClick={() => handlePresetSelect('provider')}
            className={`p-2.5 rounded-xl text-center border font-bold text-xs transition-all ${
              selectedRolePreset === 'provider'
                ? 'bg-black text-white border-black font-extrabold'
                : 'bg-white text-zinc-700 border-zinc-200'
            }`}
          >
            <Wrench className="w-4 h-4 mx-auto mb-1" />
            <span>Provider</span>
          </button>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLoginSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-xl space-y-4">
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-bold text-zinc-700">Password</label>
            <span className="text-[11px] text-zinc-600 cursor-pointer hover:underline">Forgot password?</span>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-black hover:bg-zinc-800 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          <span>Sign In as {selectedRolePreset.toUpperCase()}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="pt-2 text-center text-xs text-zinc-500">
          Don't have an account yet?{' '}
          <button
            type="button"
            onClick={() => navigateTo('customer-register')}
            className="text-black font-bold hover:underline"
          >
            Create Customer Account
          </button>
        </div>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={() => navigateTo('admin-dashboard')}
          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-zinc-400 hover:text-black transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Operations Staff? Open Separate Admin Portal →</span>
        </button>
      </div>

    </div>
  );
};
