import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { pilotLocations, keralaDistricts } from '../data/initialData';
import { Logo } from '../components/layout/Logo';
import { 
  Briefcase, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  Upload,
  ArrowRight
} from 'lucide-react';

export const ProviderRegisterPage: React.FC = () => {
  const { registerProvider, categories, navigateTo } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Malappuram');
  const [city, setCity] = useState('Kottakkal');
  const [serviceCategoryId, setServiceCategoryId] = useState('cat-electrical');
  const [experienceYears, setExperienceYears] = useState(5);
  const [startingRate, setStartingRate] = useState(400);
  const [skills, setSkills] = useState('Govt License B-Grade, 3-Phase Wiring, Fault Finding');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerProvider({
      name,
      email,
      phone,
      district,
      city,
      serviceAreas: [city, 'Changuvetty', 'Edarikkode'],
      serviceCategoryIds: [serviceCategoryId],
      experienceYears: Number(experienceYears),
      startingRate: Number(startingRate),
      skills: skills.split(',').map(s => s.trim()),
      description: description || `Certified professional offering services in ${city}, ${district}.`,
      verificationStatus: 'pending'
    });

    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <Logo size="lg" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Service Provider Registration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Join Kerala Service Hub. Get direct customer bookings in Kottakkal, Malappuram with guaranteed weekly payouts.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl text-center space-y-5 animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-lime-100 text-black font-bold flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Application Submitted for Review!</h2>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you, <strong>{name}</strong>. Your provider profile and verification documents have been forwarded to our Malappuram verification desk.
            You will be approved and listed with the public <strong>Verified Pro</strong> badge within 24 hours.
          </p>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => navigateTo('home')}
              className="px-6 py-3 bg-lime-400 hover:bg-lime-300 text-black font-black rounded-xl text-xs font-bold"
            >
              Return to Homepage
            </button>
            <button
              onClick={() => navigateTo('admin-dashboard', { tab: 'approvals' })}
              className="px-6 py-3 bg-purple-900 text-white rounded-xl text-xs font-bold"
            >
              Inspect in Admin Desk (Demo)
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-5">
          
          <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs text-black font-black flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-black font-bold flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Verification Requirement Notice:</span>
              <p className="text-black font-black text-[11px] mt-0.5">
                Every provider is physically reviewed by Kerala Service Hub administrators before receiving the Verified Pro badge and appearing publicly on search results.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="E.g. K. Manaf"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number (WhatsApp Enabled)</label>
              <input
                type="tel"
                required
                placeholder="+91 94471 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="provider@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Trade Category</label>
              <select
                value={serviceCategoryId}
                onChange={(e) => setServiceCategoryId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.nameMl})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              >
                {keralaDistricts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Town / Base Hub</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              >
                {pilotLocations.map(l => (
                  <option key={l.city} value={l.city}>{l.city}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Years of Experience</label>
              <input
                type="number"
                min={1}
                max={50}
                required
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Standard Starting Inspection Rate (₹)</label>
              <input
                type="number"
                min={150}
                required
                value={startingRate}
                onChange={(e) => setStartingRate(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Skills & Certifications (Comma separated)</label>
            <input
              type="text"
              required
              placeholder="E.g. Wireman License B-Grade, CPVC Piping, Inverter Repair"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Professional Profile Bio</label>
            <textarea
              rows={3}
              required
              placeholder="Tell customers about your craftsmanship, punctuality, and service warranty..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium"
            />
          </div>

          {/* Document Upload Simulator */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2 text-center">
            <Upload className="w-6 h-6 text-black font-bold mx-auto" />
            <p className="text-xs font-bold text-slate-800">Verification Document Upload (Aadhaar / Trade License)</p>
            <p className="text-[11px] text-slate-500">PDF, JPG, PNG accepted (Simulated upload automatically attached)</p>
            <span className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-mono text-black font-bold">
              ✓ Attached: aadhaar_verification_copy.pdf
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Submit Application for Admin Verification</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}

    </div>
  );
};
