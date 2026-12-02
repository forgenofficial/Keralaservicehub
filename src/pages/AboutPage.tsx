import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ContactPage } from './ContactPage';
import { 
  ShieldCheck, 
  MapPin, 
  Users, 
  Target, 
  Award, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { currentPage } = useApp();
  useEffect(() => {
    if (currentPage === 'contact') {
      setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [currentPage]);

  const { navigateTo } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-8 sm:p-12 text-slate-900">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-bold border border-lime-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transforming Local Services in Kerala</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Kerala Service Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Kerala Service Hub is a modern, transparent two-sided service marketplace engineered to connect homeowners, flats, and enterprises with verified, skilled tradespeople. Born in Kottakkal, Malappuram, our vision extends to all 14 districts of God's Own Country.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-lime-100 text-black font-bold flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Our Core Mission</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            To eliminate the uncertainty, inflated pricing, and unreliability associated with everyday home repairs. By verifying every technician's identity and standardizing price guidelines, we empower Kerala families to book with complete peace of mind.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-lime-400/10 text-lime-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Empowering Local Technicians</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Skilled electricians, plumbers, masons, and mechanics across Malappuram deserve respectful, steady livelihoods. We provide them a digital storefront, guaranteed weekly remittances, insurance protection, and direct access to high-value customers.
          </p>
        </div>
      </div>

      {/* Kottakkal Pilot Launch Details */}
      <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold text-black font-bold uppercase tracking-wider block mb-1">
            Pilot Phase 1
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Why Kottakkal & Malappuram First?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Kottakkal is world-renowned as a hub of wellness and culture, anchored by the iconic Arya Vaidya Sala. The surrounding region of Malappuram district features a fast-growing residential community with thousands of independent villas and flats requiring top-notch maintenance. 
            By perfecting our service protocols in Kottakkal, Changuvetty, and Indianoor, we build a rock-solid model for all of Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-lime-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-slate-900">Phase 1 (Active)</h4>
              <p className="text-xs text-slate-500">Kottakkal, Changuvetty, Indianoor, Edarikkode, Ponmala.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-lime-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-slate-900">Phase 2 (Expanding)</h4>
              <p className="text-xs text-slate-500">Tirur, Edappal, Ponnani, Parappur, Malappuram Town.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-slate-900">Phase 3 (Statewide)</h4>
              <p className="text-xs text-slate-500">Kozhikode, Thrissur, Ernakulam & all 14 districts.</p>
            </div>
          </div>
        </div>
      </div>

      <section id="contact" className="scroll-mt-32 pt-6 border-t border-slate-200">
        <ContactPage />
      </section>

    </div>
  );
};
