import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { pilotLocations } from '../data/initialData';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Briefcase, 
  ThumbsUp, 
  PhoneCall, 
  Users, 
  ChevronRight, 
  Tag, 
  HelpCircle,
  Copy,
  Check,
  Star,
  Zap,
  Calculator,
  AlertTriangle,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Sliders,
  Wrench,
  CheckCircle,
  Flame,
  ShieldAlert,
  RefreshCcw,
  Wallet
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { 
    t, 
    language,
    categories, 
    providers, 
    reviews, 
    coupons, 
    selectedCity, 
    selectedDistrict, 
    navigateTo, 
    setSelectedLocation 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);

  // Modern Feature 1: AI Instant Cost Estimator State
  const [estimatorTrade, setEstimatorTrade] = useState<'electrical' | 'plumbing' | 'ac' | 'cleaning'>('electrical');
  const [estimatorScope, setEstimatorScope] = useState<'basic' | 'standard' | 'major'>('basic');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);

  // Rate Matrix for Estimator
  const estimatorRates: Record<string, Record<string, { price: number; time: string; desc: string; icon: string }>> = {
    electrical: {
      basic: { price: 300, time: '30-45 mins', desc: 'Single switchboard fix, fan regulator, or MCB trip check', icon: '🔌' },
      standard: { price: 650, time: '1-2 hours', desc: 'Inverter connection, room rewiring, or 3-4 light fixture installations', icon: '🔌' },
      major: { price: 1500, time: '3-4 hours', desc: 'Full DB box installation, 3-phase balancing, or comprehensive safety audit', icon: '💡' }
    },
    plumbing: {
      basic: { price: 350, time: '30-45 mins', desc: 'Tap washer replace, angle valve leak, or drain unblock', icon: '🚰' },
      standard: { price: 750, time: '1-2 hours', desc: 'CPVC pipe joint repair, mixer tap fitment, or flush tank overhaul', icon: '🔧' },
      major: { price: 1800, time: '3-5 hours', desc: 'Motor pump line installation, overhead water tank connection, or bathroom reroute', icon: '🚿' }
    },
    ac: {
      basic: { price: 599, time: '45 mins', desc: 'Filter clean, air flow check, and outdoor unit inspection', icon: '❄️' },
      standard: { price: 1199, time: '1.5 hours', desc: 'High pressure Jet Foam deep wash with antibacterial coil treatment', icon: '💨' },
      major: { price: 2499, time: '2-3 hours', desc: 'R32/R410A gas leak test & full refrigerant refill with compressor check', icon: '🌡️' }
    },
    cleaning: {
      basic: { price: 799, time: '2 hours', desc: 'Single room / kitchen deep degrease and floor scrub', icon: '✨' },
      standard: { price: 1999, time: '4 hours', desc: '2BHK / 3BHK full villa sanitization, bathroom acid wash & glass polish', icon: '🏠' },
      major: { price: 3999, time: 'Full Day', desc: 'Post-construction heavy cleaning, tile buffing & complete house handover wash', icon: '🧹' }
    }
  };

  const currentEstimate = estimatorRates[estimatorTrade][estimatorScope];

  // Filter categories by group
  const filteredCategories = categories.filter(c => {
    if (selectedGroup === 'ALL') return true;
    return c.group === selectedGroup;
  });

  // Top verified providers
  const topProviders = providers
    .filter(p => p.verificationStatus === 'verified')
    .slice(0, 4);

  // Copy coupon handler
  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('services', { search: searchQuery });
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. PREMIUM HERO */}
      <section className="relative isolate overflow-hidden bg-black text-white">

        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2200&q=85"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[70%_center] lg:object-center grayscale contrast-110 brightness-[0.75]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/10 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40 lg:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent hidden lg:block" />
          <div className="absolute -top-32 -right-24 w-[28rem] h-[28rem] bg-lime-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-24 w-[26rem] h-[26rem] bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-24 lg:pb-20 items-center">

          {/* LEFT: message + actions */}
          <div className="max-w-3xl space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 pl-2 pr-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-zinc-100">
              <span className="w-5 h-5 rounded-full bg-lime-400 flex items-center justify-center">
                <ShieldCheck className="w-3 h-3 text-black" />
              </span>
              {language === 'ml' ? 'സർക്കാർ ID പരിശോധിച്ച വിദഗ്ദ്ധർ' : 'Govt ID verified professionals'}
            </div>

            <h1 className="font-black tracking-tight leading-[1.04] text-[2.15rem] sm:text-5xl lg:text-6xl xl:text-7xl">
              {language === 'ml' ? (
                <>
                  നിങ്ങൾക്കരികിലെ വിശ്വസ്ത സേവനങ്ങൾ{' '}
                  <span className="text-lime-400">കേരളത്തിലെ ഓരോ വീട്ടിലേക്കും</span>
                </>
              ) : (
                <>
                  Local services that{' '}
                  <span className="relative whitespace-nowrap text-lime-400">
                    keep your home
                    <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute left-0 -bottom-1.5 w-full h-2 text-lime-400/70">
                      <path d="M2 8 C 70 2, 150 2, 298 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>{' '}
                  moving.
                </>
              )}
            </h1>

            <p className="max-w-xl text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed">
              {language === 'ml'
                ? 'പരിശോധിച്ചുറപ്പിച്ച ഇലക്ട്രീഷ്യൻ, പ്ലംബർ, എസി മെക്കാനിക് വിദഗ്ദ്ധർ നിങ്ങളുടെ വീട്ടുപടിക്കൽ.'
                : 'Verified electricians, licensed plumbers, AC technicians and cleaners at your doorstep in Kottakkal & across Kerala.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => navigateTo('booking')}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lime-400 hover:bg-lime-300 active:scale-[0.98] text-black font-black text-sm sm:text-base px-7 py-4 shadow-[0_10px_40px_-8px_rgba(163,230,53,0.6)] transition-all"
              >
                <span>{t('bookService')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigateTo('services')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/15 active:scale-[0.98] backdrop-blur-md border border-white/20 text-white font-bold text-sm sm:text-base px-7 py-4 transition-all"
              >
                {language === 'ml' ? 'സേവനങ്ങൾ കാണുക' : 'Browse Services'}
              </button>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-zinc-300">
              {(language === 'ml'
                ? ['മുൻകൂർ നിശ്ചിത നിരക്ക്', 'അഡ്വാൻസ് വേണ്ട', '~30 മിനിറ്റിൽ എത്തും']
                : ['Upfront fixed rates', 'No advance required', '~30 min average arrival']
              ).map(item => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigateTo('provider-register')}
              className="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-lime-400 underline underline-offset-4 decoration-white/20 transition-colors"
            >
              {t('becomeProvider')} →
            </button>
          </div>

        </div>

        {/* TRUST STATS */}
        <div className="border-t border-white/10 bg-black/60 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
            <dl className="grid grid-cols-3 gap-2 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-white/10">
              {[
                { icon: Star, value: '4.9/5', label: 'Customer Trust', fill: true },
                { icon: ShieldCheck, value: '250+', label: 'Verified Pros' },
                { icon: CheckCircle2, value: '4,800+', label: 'Jobs Done' }
              ].map(({ icon: Icon, value, label, fill }) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center sm:text-left lg:px-6 rounded-2xl bg-white/5 sm:bg-transparent border border-white/10 sm:border-0 py-2.5 sm:py-0"
                >
                  <span className="hidden sm:flex w-10 h-10 rounded-xl bg-lime-400/15 items-center justify-center flex-shrink-0">
                    <Icon className={`w-5 h-5 text-lime-400 ${fill ? 'fill-lime-400' : ''}`} />
                  </span>
                  <Icon className={`sm:hidden w-4 h-4 text-lime-400 ${fill ? 'fill-lime-400' : ''}`} />
                  <div className="leading-tight">
                    <dd className="text-base sm:text-xl font-black tracking-tight">{value}</dd>
                    <dt className="text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider">{label}</dt>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SOS EMERGENCY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white text-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <span className="w-11 h-11 rounded-xl bg-lime-400 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-black" />
            </span>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-extrabold leading-tight">Emergency? Help in 60 minutes</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">Power cut, pipe burst or AC leak in Kottakkal.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2.5">
            <button
              onClick={() => setShowEmergencyModal(true)}
              className="px-5 py-3 bg-lime-400 hover:bg-lime-300 text-black font-bold text-sm rounded-xl transition-colors whitespace-nowrap"
            >
              Book SOS
            </button>
            <a
              href="tel:04832742000"
              className="px-5 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-lime-600" />
              <span>Call</span>
            </a>
          </div>
        </div>
      </section>

      {/* MODERN FEATURE 2: INTERACTIVE AI SMART COST ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
            
            {/* Left Controls (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-lime-950 text-xs font-bold mb-2 border border-lime-300">
                  <Calculator className="w-3.5 h-3.5 text-black" />
                  <span>Kottakkal Transparent Pricing Calculator</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  Instant Cost & Time Estimator
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                  Select your service trade and job complexity to view standard upfront market rates in Kottakkal & Malappuram.
                </p>
              </div>

              {/* Step 1: Select Trade */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                  1. Select Service Trade
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'electrical', label: 'Electrical', icon: '🔌' },
                    { id: 'plumbing', label: '🚰 Plumbing', icon: '🚰' },
                    { id: 'ac', label: '❄️ AC Repair', icon: '❄️' },
                    { id: 'cleaning', label: '✨ Deep Clean', icon: '✨' }
                  ].map(trade => (
                    <button
                      key={trade.id}
                      type="button"
                      onClick={() => setEstimatorTrade(trade.id as any)}
                      className={`p-3 rounded-2xl border text-xs font-extrabold transition-all text-center flex flex-col items-center gap-1 ${
                        estimatorTrade === trade.id
                          ? 'border-lime-400 bg-black text-lime-400 shadow-md ring-2 ring-lime-400'
                          : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:border-lime-400/50'
                      }`}
                    >
                      <span className="text-xl">{trade.icon}</span>
                      <span>{trade.label.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Job Scope / Complexity */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                  2. Choose Job Scope
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'basic', label: 'Basic Fix', badge: 'Standard Inspection' },
                    { id: 'standard', label: 'Medium Repair', badge: 'Most Common' },
                    { id: 'major', label: 'Major Overhaul', badge: 'Full Work' }
                  ].map(scope => (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setEstimatorScope(scope.id as any)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        estimatorScope === scope.id
                          ? 'border-black bg-lime-100 text-black ring-2 ring-lime-400 shadow-xs'
                          : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="text-xs font-black block">{scope.label}</span>
                      <span className="text-[10px] text-zinc-500 font-medium block mt-0.5">{scope.badge}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs text-zinc-700 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Scope Summary:</strong> {currentEstimate.desc}. Genuine replacement parts are billed at standard MRP with receipt.
                </p>
              </div>
            </div>

            {/* Right Result Preview (5 Cols) */}
            <div className="lg:col-span-5 bg-black p-6 sm:p-8 text-white flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <span className="text-[11px] font-mono text-lime-400 font-bold uppercase tracking-wider">
                    Official Rate Card • Kottakkal Pilot
                  </span>
                  <span className="text-[10px] bg-zinc-900 text-lime-400 font-bold px-2 py-0.5 rounded-full border border-lime-500/50">
                    Live Verified
                  </span>
                </div>

                <div className="mt-6 text-left space-y-4">
                  <div>
                    <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider block">
                      Estimated Starting Fee
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-black text-lime-400">₹{currentEstimate.price}</span>
                      <span className="text-xs text-zinc-400 font-semibold">+ parts if required</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-800 text-xs">
                    <div>
                      <span className="text-zinc-400 text-[10px] uppercase font-bold block">Estimated Time</span>
                      <p className="font-extrabold text-white mt-0.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-lime-400" />
                        <span>{currentEstimate.time}</span>
                      </p>
                    </div>
                    <div>
                      <span className="text-zinc-400 text-[10px] uppercase font-bold block">Guarantee</span>
                      <p className="font-extrabold text-white mt-0.5 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
                        <span>7-Day Free Revisit</span>
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-900 rounded-2xl border border-zinc-800 text-[11px] text-zinc-300 space-y-1">
                    <p className="flex items-center gap-1.5 text-zinc-200">
                      <Check className="w-3.5 h-3.5 text-lime-400" />
                      <span>Zero Advance Required • Pay Only After Satisfaction</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-zinc-200">
                      <Check className="w-3.5 h-3.5 text-lime-400" />
                      <span>Govt Wireman / Certified Trade Technicians</span>
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigateTo('booking', { serviceId: `cat-${estimatorTrade}` })}
                className="w-full py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-lime-400/25 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <span>Book With This Estimate</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* MODERN FEATURE 3: KOTTAKKAL LIVE TECHNICIAN RADAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-black rounded-3xl p-6 sm:p-8 text-white border border-zinc-800 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-lime-400/40 text-lime-400 text-xs font-black mb-2">
                <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping"></span>
                <span>Live Kottakkal Technician Radar</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Technicians Online Near You in Kottakkal
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Real-time availability of verified professionals active in Changuvetty, Kottakkal Town, and Malappuram.
              </p>
            </div>

            <div className="text-xs text-zinc-300 flex items-center gap-2 bg-zinc-900 px-3.5 py-2 rounded-xl border border-zinc-800">
              <MapPin className="w-3.5 h-3.5 text-lime-400" />
              <span>Current Hub: <strong>Kottakkal (Pilot HQ)</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {[
              {
                id: 'prov-1',
                name: 'Manaf Kottakkal',
                trade: 'Wireman & Electrical',
                license: 'Govt License A-Grade',
                area: 'Changuvetty, Kottakkal',
                status: 'Available Now',
                eta: '~20 Mins Arrival',
                rating: 4.9,
                reviews: 142,
                rate: '₹350',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
                online: true
              },
              {
                id: 'prov-2',
                name: 'Suresh Kumar',
                trade: 'Plumbing & Pipe Expert',
                license: 'ITI Certified Plumber',
                area: 'Kottakkal Town Bypass',
                status: 'Available Now',
                eta: '~30 Mins Arrival',
                rating: 4.8,
                reviews: 98,
                rate: '₹350',
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
                online: true
              },
              {
                id: 'prov-3',
                name: 'Faisal P.',
                trade: 'AC Service & Inverter Gas',
                license: 'HVAC Specialist',
                area: 'Edarikkode, Kottakkal',
                status: 'Free at 3:15 PM',
                eta: 'Book Ahead Slot',
                rating: 4.9,
                reviews: 115,
                rate: '₹599',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
                online: false
              },
              {
                id: 'prov-4',
                name: 'Haris Parappur',
                trade: 'Home Deep Cleaning',
                license: 'Verified Team Lead',
                area: 'Parappur / Kottakkal',
                status: 'Available Today',
                eta: 'Same-Day Dispatch',
                rating: 4.7,
                reviews: 84,
                rate: '₹799',
                avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
                online: true
              }
            ].map(tech => (
              <div
                key={tech.id}
                className="bg-zinc-900/90 rounded-2xl p-4 border border-zinc-800 hover:border-lime-400/60 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-zinc-800">
                    <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase">
                      <span className={`w-2 h-2 rounded-full ${tech.online ? 'bg-lime-400 animate-ping' : 'bg-zinc-600'}`}></span>
                      <span className={tech.online ? 'text-lime-400' : 'text-zinc-400'}>{tech.status}</span>
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono bg-black px-2 py-0.5 rounded border border-zinc-800">
                      {tech.eta}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <img
                      src={tech.avatar}
                      alt={tech.name}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-lime-400/30 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-sm text-white truncate">{tech.name}</h4>
                      <p className="text-[11px] text-lime-300 font-bold truncate">{tech.trade}</p>
                      <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-black bg-lime-400/10 text-lime-400 border border-lime-400/20 mt-1">
                        {tech.license}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 flex items-center justify-between text-xs text-zinc-400">
                    <span className="text-[11px] truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-500 flex-shrink-0" />
                      {tech.area}
                    </span>
                    <span className="text-lime-400 font-extrabold flex items-center gap-1 text-[11px] flex-shrink-0">
                      ⭐ {tech.rating} ({tech.reviews})
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-zinc-400 block uppercase font-bold">Standard Fee</span>
                    <span className="text-sm font-black text-lime-400">{tech.rate}</span>
                  </div>
                  <button
                    onClick={() => navigateTo('booking', { providerId: tech.id })}
                    className="px-3.5 py-1.5 bg-lime-400 hover:bg-lime-300 text-black font-black text-xs rounded-xl shadow-md shadow-lime-400/20 transition-all flex items-center gap-1"
                  >
                    <span>Instant Book</span>
                    <ArrowRight className="w-3 h-3 text-black" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POPULAR SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black mb-2 border border-lime-300">
              <Sparkles className="w-3.5 h-3.5 text-lime-700" />
              <span>Explore Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              {t('popularServices')}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              {t('popularServicesSub')}
            </p>
          </div>

          <button
            onClick={() => navigateTo('services')}
            className="text-xs sm:text-sm font-bold text-black hover:text-zinc-600 flex items-center gap-1 group self-start md:self-auto"
          >
            <span>{t('viewAllServices')}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Category Group Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {[
            { id: 'ALL', label: 'All Services' },
            { id: 'HOME SERVICES', label: 'Home Services' },
            { id: 'CONSTRUCTION SERVICES', label: 'Construction & Labour' },
            { id: 'VEHICLE SERVICES', label: 'Vehicle & Mechanics' },
            { id: 'OTHER SERVICES', label: 'Maintenance & Others' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedGroup(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black whitespace-nowrap transition-all ${
                selectedGroup === tab.id
                  ? 'bg-black text-lime-400 border-2 border-lime-400 shadow-md shadow-lime-400/10'
                  : 'bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCategories.slice(0, 8).map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl overflow-hidden border border-zinc-200 shadow-xs hover:border-lime-400 hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-zinc-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-lime-400 border border-lime-400/30 text-[10px] font-black tracking-wider uppercase">
                    {cat.group.split(' ')[0]}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-extrabold text-base leading-tight drop-shadow-sm">{cat.name}</h3>
                  <p className="text-[11px] text-lime-300 font-bold drop-shadow-sm">{cat.nameMl}</p>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-medium">Starting from</span>
                    <span className="text-base font-extrabold text-black">₹{cat.startingPrice}</span>
                  </div>

                  <button
                    onClick={() => navigateTo('booking', { serviceId: cat.id })}
                    className="px-3.5 py-2 rounded-xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs transition-colors flex items-center gap-1"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TOP-RATED SERVICE PROVIDERS */}
      <section className="bg-zinc-50 py-16 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black mb-2 border border-lime-300">
                <Award className="w-3.5 h-3.5 text-lime-700" />
                <span>Verified Professionals</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
                {t('topRatedProviders')}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                {t('topRatedProvidersSub')}
              </p>
            </div>

            <button
              onClick={() => navigateTo('providers')}
              className="text-xs sm:text-sm font-bold text-black hover:text-zinc-600 flex items-center gap-1 group self-start md:self-auto"
            >
              <span>{t('viewAllProviders')}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProviders.map((provider) => (
              <div
                key={provider.id}
                className="bg-white rounded-3xl p-5 border border-zinc-200 shadow-xs hover:border-lime-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3 mb-4">
                    <img
                      src={provider.avatar}
                      alt={provider.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-lime-400/30 flex-shrink-0"
                    />
                    <div>
                      <h3 className="font-extrabold text-sm text-black leading-snug">{provider.name}</h3>
                      <p className="text-[11px] text-zinc-500 font-medium">{provider.nameMl || provider.city}</p>
                      <div className="mt-1">
                        <Badge variant="verified" text="Verified ID" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2 border-y border-zinc-100 my-3">
                    <StarRating rating={provider.rating} reviewsCount={provider.reviewsCount} size="sm" />
                    <span className="text-[11px] font-semibold text-zinc-500">
                      {provider.experienceYears} yrs exp.
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-zinc-600 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-black flex-shrink-0" />
                    <span className="truncate">{provider.serviceAreas.join(', ')}</span>
                  </div>

                  <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                    {provider.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-medium">Rate starts</span>
                    <span className="text-base font-extrabold text-black">₹{provider.startingRate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigateTo('provider-detail', { providerId: provider.id })}
                      className="px-3 py-1.5 rounded-xl border border-zinc-300 hover:border-black text-black text-xs font-bold"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => navigateTo('booking', { providerId: provider.id })}
                      className="px-3 py-1.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-black shadow-sm"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black mb-2 border border-lime-300">
            <Clock className="w-3.5 h-3.5 text-lime-700" />
            <span>Fast & Transparent</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
            How Kerala Service Hub Works
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-2">
            Book certified local technicians in 4 effortless steps with guaranteed pricing and safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {[
            {
              step: '01',
              title: 'Choose Service & Area',
              desc: 'Select your required trade and your locality in Kottakkal or Malappuram.',
              icon: MapPin,
            },
            {
              step: '02',
              title: 'Compare Verified Pros',
              desc: 'Browse background-verified electricians, plumbers, and mechanics with real customer ratings.',
              icon: ShieldCheck,
            },
            {
              step: '03',
              title: 'Confirm Date & Slot',
              desc: 'Pick your preferred date, morning/afternoon slot, and input job requirements.',
              icon: Clock,
            },
            {
              step: '04',
              title: 'Hassle-Free Service',
              desc: 'Pro completes the job at your doorstep. Pay securely via UPI, Card or Cash and rate your experience.',
              icon: CheckCircle2,
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-xs relative flex flex-col items-center text-center hover:border-lime-400 transition-colors group">
                <span className="absolute top-4 right-4 text-3xl font-black text-zinc-100 group-hover:text-lime-400/20 transition-colors select-none">
                  {item.step}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-black text-lime-400 border border-lime-400/30 flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-7 h-7 text-lime-400" />
                </div>
                <h3 className="font-extrabold text-base text-black mb-2">{item.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-black text-white py-16 border-y border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Why Choose Kerala Service Hub?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Built specifically for Kerala families and businesses with highest integrity and local trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900/90 p-6 rounded-3xl border border-zinc-800 hover:border-lime-400/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-lime-400 text-black flex items-center justify-center mb-4 font-black shadow-lg shadow-lime-400/20">
                <ShieldCheck className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% ID Verified Professionals</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Govt wireman licenses, ITI trade certificates, and Aadhaar identities are individually verified before any pro appears on our platform.
              </p>
            </div>

            <div className="bg-zinc-900/90 p-6 rounded-3xl border border-zinc-800 hover:border-lime-400/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-lime-400 text-black flex items-center justify-center mb-4 font-black shadow-lg shadow-lime-400/20">
                <Tag className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Transparent Standard Pricing</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Clear inspection fees and upfront estimates. Zero surprise charges or arbitrary pricing for residents in Kottakkal and beyond.
              </p>
            </div>

            <div className="bg-zinc-900/90 p-6 rounded-3xl border border-zinc-800 hover:border-lime-400/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-lime-400 text-black flex items-center justify-center mb-4 font-black shadow-lg shadow-lime-400/20">
                <Award className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Service Guarantee & Support</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Dedicated local complaint desk with tracking IDs (`KSH-CMP`). Re-work assistance or prompt refunds if work does not match expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SPECIAL OFFERS / COUPONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black mb-2 border border-lime-300">
              <Tag className="w-3.5 h-3.5 text-lime-700" />
              <span>Special Offers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              {t('specialOffers')}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Save on your home maintenance bookings in Kottakkal & Malappuram pilot areas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white rounded-3xl p-5 border-2 border-dashed border-zinc-300 shadow-sm flex flex-col justify-between space-y-4 hover:border-lime-400 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-black text-lime-400 border border-lime-400/40 text-xs font-mono font-black tracking-wider">
                    {coupon.code}
                  </span>
                  <span className="text-xs font-bold text-zinc-400">
                    Min ₹{coupon.minBookingValue}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-black mt-3">
                  {coupon.discountType === 'fixed' ? `Flat ₹${coupon.discountValue} OFF` : `${coupon.discountValue}% OFF`}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  {coupon.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">Valid till {coupon.validUntil}</span>
                <button
                  onClick={() => handleCopyCoupon(coupon.code)}
                  className="px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-lime-400 hover:text-black text-black text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  {copiedCoupon === coupon.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-black" />
                      <span className="font-black">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS */}
      <section className="bg-zinc-50 py-16 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              {t('customerReviews')}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-2">
              Real feedback from homeowners and businesses across Kottakkal & Malappuram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <StarRating rating={rev.rating} size="sm" showText={false} />
                    <span className="text-[11px] text-zinc-400">{rev.date}</span>
                  </div>
                  <p className="text-xs text-zinc-700 leading-relaxed italic mb-4">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-xs text-black">{rev.customerName}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">Verified for {rev.serviceName}</p>
                  </div>
                  <span className="text-[10px] bg-lime-100 text-black px-2 py-0.5 rounded font-black border border-lime-300">
                    Verified Booking
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BECOME A SERVICE PROVIDER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-black rounded-3xl p-8 sm:p-12 text-white border border-zinc-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/10 text-lime-400 text-xs font-black border border-lime-400/30">
              <Briefcase className="w-3.5 h-3.5 text-lime-400" />
              <span>Provider Network Partnership</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {t('becomeProviderBanner')}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {t('becomeProviderSub')} Enjoy direct customer leads in Kottakkal & Malappuram, guaranteed weekly payouts, and zero registration fees during pilot launch.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => navigateTo('provider-register')}
                className="px-6 py-3 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs sm:text-sm shadow-xl shadow-lime-400/20 transition-all hover:scale-[1.02]"
              >
                Register as Provider Now
              </button>
              <button
                onClick={() => navigateTo('about')}
                className="px-6 py-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm border border-zinc-700 hover:border-lime-400/50 transition-all"
              >
                Learn How We Partner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROTECTION SHIELD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-lime-50 via-white to-white text-slate-900 border border-lime-200/70 p-6 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-lime-300/30 blur-3xl" aria-hidden="true" />

          <div className="relative max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-lime-100 border border-lime-300 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-black">
              <ShieldCheck className="w-3.5 h-3.5" /> Kerala Protection Shield
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
              Complete peace of mind on every service
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We protect homes across Kottakkal & Malappuram with strong safety standards and clear financial accountability.
            </p>
          </div>

          <div className="relative mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {[
              {
                icon: ShieldCheck,
                stat: '₹10,000',
                title: 'Damage Insurance',
                text: 'Property damage cover on every verified electrical and plumbing job.'
              },
              {
                icon: RefreshCcw,
                stat: '7 Days',
                title: 'Free Re-Work Guarantee',
                text: 'Issue not resolved? The technician returns and fixes it at no extra charge.'
              },
              {
                icon: Wallet,
                stat: '₹0 Advance',
                title: 'Pay After Service',
                text: 'Pay securely only once the work is complete and you are satisfied.'
              }
            ].map(({ icon: Icon, stat, title, text }) => (
              <div
                key={title}
                className="group rounded-2xl bg-white hover:shadow-lg border border-slate-200 hover:border-lime-400 p-5 sm:p-6 transition-colors flex md:block items-start gap-4"
              >
                <span className="w-11 h-11 rounded-xl bg-lime-100 text-lime-700 flex items-center justify-center flex-shrink-0 md:mb-5">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-none">{stat}</p>
                  <h4 className="mt-2 text-sm sm:text-base font-extrabold text-slate-900">{title}</h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION (UPGRADED INTERACTIVE ACCORDION) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black mb-2 border border-lime-300">
            <HelpCircle className="w-3.5 h-3.5 text-lime-700" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
            {t('faqTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Everything you need to know about booking, guarantees, and pricing in Kerala Service Hub
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "How does Kerala Service Hub verify service providers in Kottakkal?",
              a: "Every provider must submit government-issued identification (Aadhaar Card, Wireman License, ITI diploma, or Trade license) and undergo address verification. Administrators physically review and approve profiles before granting the public 'Verified' badge."
            },
            {
              q: "What areas are currently covered in Malappuram?",
              a: "Our initial pilot launch is centered in Kottakkal (Changuvetty, Town, Indianoor, Edarikkode, Ponmala, Marakkara, Parappur). We are rapidly expanding to Tirur, Edappal, Ponnani, and Malappuram Town before rolling out to all 14 districts of Kerala."
            },
            {
              q: "How does the platform commission work?",
              a: "Kerala Service Hub operates on a transparent, commission-based marketplace model. Administrators configure the platform commission (typically 10%). For example, on a ₹1,000 service booking, platform commission is ₹100 and the service provider receives ₹900. No hidden fees or surprise charges for customers."
            },
            {
              q: "What payment options are supported?",
              a: "Customers can pay via all major Indian digital methods including UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay/Visa/Mastercard Credit and Debit Cards, NetBanking (SBI, Federal Bank, South Indian Bank, Kerala Gramin Bank), and Cash on Service completion."
            },
            {
              q: "What if I am unhappy with the service quality?",
              a: "Kerala Service Hub includes a 7-day free rework guarantee. If a repaired tap leaks again or wiring trips, submit a complaint via your Customer Dashboard or call our helpline. We dispatch a technician for a free revisit or process an immediate refund."
            }
          ].map((faq, i) => {
            const isOpen = expandedFaq === i;
            return (
              <div 
                key={i} 
                className="bg-white rounded-2xl border border-zinc-200 shadow-xs overflow-hidden transition-all hover:border-lime-400"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaq(isOpen ? null : i)}
                  className="w-full p-5 text-left font-bold text-sm text-black flex items-center justify-between gap-3 hover:bg-zinc-50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-black text-lime-400 text-xs font-black flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-lime-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-zinc-600 pl-14 leading-relaxed border-t border-zinc-100 bg-zinc-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      {showEmergencyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-zinc-300 text-zinc-900 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2 text-black font-black text-base">
                <AlertTriangle className="w-5 h-5 text-lime-500" />
                <span>60-Min Emergency SOS Dispatch</span>
              </div>
              <button
                onClick={() => setShowEmergencyModal(false)}
                className="text-zinc-400 hover:text-black font-bold text-lg"
              >
                &times;
              </button>
            </div>

            <p className="text-xs text-zinc-600 leading-relaxed">
              For rapid response within <strong>Kottakkal & Malappuram pilot areas</strong>, our on-call coordinator will dispatch the nearest active technician within 30-60 minutes.
            </p>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Select Urgent Issue:</span>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                {['🔌 Power Cut / Fuse', '🚰 Water Pipe Burst', '💨 AC Burning Smell', '🚪 Lockout / Door Stuck'].map(issue => (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => {
                      setShowEmergencyModal(false);
                      navigateTo('booking', { serviceId: 'cat-electrical' });
                    }}
                    className="p-2.5 rounded-xl border border-zinc-200 hover:border-lime-500 hover:bg-lime-50 text-left transition-all"
                  >
                    {issue}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href="tel:04832742000"
                className="flex-1 py-3 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black uppercase text-center flex items-center justify-center gap-1.5 shadow-lg shadow-lime-400/25"
              >
                <PhoneCall className="w-3.5 h-3.5 text-black" />
                <span>Call SOS Helpline</span>
              </a>
              <button
                onClick={() => setShowEmergencyModal(false)}
                className="px-4 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
