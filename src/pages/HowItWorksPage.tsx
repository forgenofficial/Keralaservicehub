import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowRight,
  Search,
  ShieldCheck,
  CalendarClock,
  Wrench,
  CreditCard,
  Sparkles,
  Clock,
  BadgeCheck,
  Wallet
} from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Select your service & location',
    desc: 'Browse 20+ services across Home, Construction, Vehicle and General categories, then pick your town (Kottakkal, Tirur, Edappal and more).',
    tags: ['20+ services', 'Malappuram towns']
  },
  {
    icon: ShieldCheck,
    title: 'Compare verified technicians',
    desc: 'View government ID-verified electricians, plumbers and mechanics with real ratings, reviews and standard upfront starting prices.',
    tags: ['Govt ID verified', 'Real reviews']
  },
  {
    icon: CalendarClock,
    title: 'Choose date & time window',
    desc: 'Select a morning, afternoon or evening slot and add notes about your specific problem or request.',
    tags: ['Morning', 'Afternoon', 'Evening']
  },
  {
    icon: Wrench,
    title: 'Technician arrives & completes the job',
    desc: 'Your assigned professional visits your doorstep, inspects the issue, confirms the price upfront and finishes the job with care.',
    tags: ['Upfront confirmation', '~30 min arrival']
  },
  {
    icon: CreditCard,
    title: 'Pay securely & share a rating',
    desc: 'Pay through UPI, Card, NetBanking or Cash on Service. Leave a verified review to help the Kerala community.',
    tags: ['UPI', 'Card', 'Cash on Service']
  }
];

const highlights = [
  { icon: Clock, value: '~30 min', label: 'Average arrival' },
  { icon: BadgeCheck, value: '100%', label: 'ID-verified pros' },
  { icon: Wallet, value: '₹0', label: 'Advance payment' }
];

export const HowItWorksPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10 sm:space-y-14">

      {/* Header */}
      <header className="relative overflow-hidden rounded-3xl border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white px-5 py-8 sm:px-10 sm:py-12 text-center">
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-lime-300/30 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-100 border border-lime-300 px-3 py-1 text-[11px] sm:text-xs font-bold text-black">
            <Sparkles className="w-3.5 h-3.5" /> Simple 5-step process
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
            How it <span className="text-lime-600">works</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The seamless workflow connecting customers with verified local technicians in Kottakkal and Malappuram.
          </p>
        </div>

        <dl className="relative mt-8 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto">
          {highlights.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-2xl bg-white border border-slate-200 px-2 py-3 sm:py-4 shadow-xs">
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 mx-auto text-lime-600" />
              <dd className="mt-1 text-sm sm:text-lg font-black text-slate-900">{value}</dd>
              <dt className="text-[9px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{label}</dt>
            </div>
          ))}
        </dl>
      </header>

      {/* Timeline */}
      <ol className="relative space-y-4 sm:space-y-6">
        {/* connector line */}
        <span className="absolute left-[1.35rem] sm:left-[1.7rem] top-6 bottom-6 w-px bg-gradient-to-b from-lime-400 via-lime-300 to-transparent" aria-hidden="true" />

        {steps.map(({ icon: Icon, title, desc, tags }, i) => (
          <li key={title} className="relative flex gap-4 sm:gap-6">
            {/* Number node */}
            <div className="relative z-10 flex-shrink-0">
              <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-lime-400 text-black font-black text-lg sm:text-xl flex items-center justify-center shadow-lg shadow-lime-400/30 ring-4 ring-white">
                {i + 1}
              </span>
            </div>

            {/* Card */}
            <article className="group flex-1 min-w-0 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs hover:shadow-xl hover:border-lime-300 transition-all">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 leading-snug">{title}</h2>
                <span className="hidden sm:flex w-10 h-10 rounded-xl bg-lime-100 text-lime-700 items-center justify-center flex-shrink-0 group-hover:bg-lime-400 group-hover:text-black transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map(tag => (
                  <li key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-slate-700">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      {/* CTA */}
      <section className="rounded-3xl border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white p-6 sm:p-10 text-center space-y-5">
        <div className="space-y-2">
          <h2 className="text-lg sm:text-2xl font-black tracking-tight text-slate-900">Ready to get started?</h2>
          <p className="text-xs sm:text-sm text-slate-600">Book a verified professional in Kottakkal in under a minute.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            onClick={() => navigateTo('booking')}
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lime-400 hover:bg-lime-300 active:scale-[0.98] text-black font-black text-xs sm:text-sm px-7 py-3.5 shadow-[0_10px_30px_-8px_rgba(163,230,53,0.7)] transition-all"
          >
            Book your first service
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => navigateTo('services')}
            className="inline-flex items-center justify-center rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 font-bold text-xs sm:text-sm px-7 py-3.5 transition-colors"
          >
            Browse services
          </button>
        </div>
      </section>

    </div>
  );
};
