import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Heart, 
  Send,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, t } = useApp();
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setNewsletterSubscribed(true);
      setEmailInput('');
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-black text-zinc-400 pt-16 pb-10 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Banner inside Footer: Kottakkal Pilot & Expansion Callout */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 mb-14 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/20 text-lime-400 text-xs font-black uppercase tracking-wider border border-lime-400/40">
                <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
                <span>Pilot Operations: Kottakkal, Malappuram</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Expanding Across Kerala's 14 Districts
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Starting from Kottakkal & Malappuram, Kerala Service Hub is on a mission to organize local skilled service sectors across Malappuram, Kozhikode, Thrissur, Ernakulam and beyond with certified reliability.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigateTo('provider-register')}
                className="px-5 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black uppercase text-xs sm:text-sm tracking-wider transition-all shadow-md shadow-lime-400/20"
              >
                Join as Provider
              </button>
              <button
                onClick={() => navigateTo('services')}
                className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm border border-zinc-700 hover:border-lime-400 transition-all"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>

        {/* 4 Column Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Col 1 & 2: Brand & Local Kerala Focus */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" lightMode={true} />
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mt-3">
              Kerala Service Hub is the premier two-sided local services marketplace connecting families, commercial spaces, and residential villas with vetted, skilled technicians, mechanics, cleaners, and construction masters.
            </p>

            <div className="space-y-2 pt-2 text-xs text-zinc-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Pilot Office:</strong> Near Arya Vaidya Sala Junction, Changuvetty, Kottakkal, Malappuram, Kerala - 676503, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span>+91 94471 00000 / 0483 2742000 (Mon-Sat, 8am-8pm)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span>support@keralaservicehub.com</span>
              </div>
            </div>
          </div>

          {/* Col 3: Popular Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-zinc-850 pb-2">
              Popular Services
            </h4>
            <ul className="space-y-2 text-xs">
              {['Plumbing', 'Electrical Works', 'Home Cleaning', 'AC Installation & Repair', 'Carpenter Services', 'Mason Workers', 'Bike Mechanics'].map((svc) => (
                <li key={svc}>
                  <button
                    onClick={() => navigateTo('services')}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-zinc-600" />
                    <span>{svc}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Links & Dashboards */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-zinc-850 pb-2">
              Platform Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Customer Dashboard', page: 'customer-dashboard' },
                { name: 'Provider Dashboard', page: 'provider-dashboard' },
                { name: 'Admin Portal (/admin)', page: 'admin-dashboard' },
                { name: 'Register as Provider', page: 'provider-register' },
                { name: 'Booking History', page: 'booking-history' },
                { name: 'Customer Complaints & Support', page: 'complaints' },
                { name: 'Customer Reviews', page: 'reviews' },
                { name: 'Service Guides & Blog', page: 'blog' },
                { name: 'Frequently Asked Questions', page: 'faq' }
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigateTo(item.page)}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-zinc-600" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Newsletter & Legal */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-zinc-850 pb-2">
              Stay Updated
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Subscribe for local seasonal discounts, monsoon safety tips, and new service expansions in Malappuram.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter email in Kerala"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-white hover:bg-zinc-200 text-black rounded-lg text-xs font-bold transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {newsletterSubscribed && (
                <p className="text-[11px] text-white font-semibold">
                  ✓ Nandri! You're subscribed to local service updates.
                </p>
              )}
            </form>

            <div className="pt-2">
              <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block mb-1">Languages:</span>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-zinc-900 text-white border border-zinc-800">English</span>
                <span className="px-2 py-0.5 rounded bg-zinc-900 text-white border border-zinc-800">മലയാളം</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright and Mandatory Policies */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} <strong>KERALA SERVICE HUB</strong>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-zinc-400">
            <button onClick={() => navigateTo('privacy-policy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => navigateTo('terms-conditions')} className="hover:text-white transition-colors">
              Terms & Conditions
            </button>
            <span>•</span>
            <button onClick={() => navigateTo('refund-policy')} className="hover:text-white transition-colors">
              Cancellation & Refund Policy
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
