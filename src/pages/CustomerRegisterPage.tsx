import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/layout/Logo';
import { User, Mail, Phone, MapPin, Lock, ArrowRight } from 'lucide-react';

export const CustomerRegisterPage: React.FC = () => {
  const { switchRole, navigateTo } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [city, setCity] = useState('Kottakkal');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Register customer and switch to customer dashboard
    switchRole('customer');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <Logo size="lg" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Create Customer Account</h1>
        <p className="text-xs text-slate-500">
          Join thousands of families in Kottakkal & Malappuram booking verified local pros.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xl space-y-4">
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Full Name</label>
          <div className="relative">
            <User className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="text"
              required
              placeholder="E.g. Priya Nair"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Mobile Number (WhatsApp Enabled)</label>
          <div className="relative">
            <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="tel"
              required
              placeholder="+91 94951 88200"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="email"
              required
              placeholder="priya@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Location / Town in Malappuram</label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-black focus:outline-hidden"
            >
              <option value="Kottakkal">Kottakkal (Pilot Launch)</option>
              <option value="Tirur">Tirur</option>
              <option value="Edappal">Edappal</option>
              <option value="Ponnani">Ponnani</option>
              <option value="Parappur">Parappur</option>
              <option value="Malappuram Town">Malappuram Town</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="password"
              required
              placeholder="Create secure password"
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
          <span>Complete Registration</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="pt-2 text-center text-xs text-zinc-500">
          Already registered?{' '}
          <button
            type="button"
            onClick={() => navigateTo('login')}
            className="text-black font-bold hover:underline"
          >
            Sign In here
          </button>
        </div>
      </form>

    </div>
  );
};
