import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Mail,
  Phone,
  MapPin,
  CalendarCheck,
  Heart,
  MessageSquareWarning,
  Bell,
  LayoutDashboard,
  ChevronRight,
  Languages,
  LogOut,
  LogIn,
  UserPlus,
  Briefcase,
  ShieldCheck,
  HelpCircle,
  FileText,
  Lock,
  RefreshCcw,
  Star,
  IndianRupee,
  Users,
  CheckCircle2
} from 'lucide-react';

const formatINR = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

type RowProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  hint?: string;
  badge?: string | number;
  onClick: () => void;
};

const Row: React.FC<RowProps> = ({ icon: Icon, label, hint, badge, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
  >
    <span className="w-9 h-9 rounded-xl bg-lime-100 text-black flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4" />
    </span>
    <span className="flex-1 min-w-0">
      <span className="block text-sm font-bold text-slate-900">{label}</span>
      {hint && <span className="block text-[11px] text-slate-500 truncate">{hint}</span>}
    </span>
    {badge !== undefined && badge !== 0 && (
      <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-black text-lime-400 text-[11px] font-black flex items-center justify-center">
        {badge}
      </span>
    )}
    <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
  </button>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-2">
    <h2 className="px-1 text-[11px] font-black uppercase tracking-wider text-slate-500">{title}</h2>
    <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
      {children}
    </div>
  </section>
);

export const ProfilePage: React.FC = () => {
  const {
    role,
    currentUser,
    bookings,
    providers,
    favorites,
    complaints,
    notifications,
    revenueStats,
    language,
    toggleLanguage,
    switchRole,
    navigateTo
  } = useApp();

  // ───────── GUEST ─────────
  if (role === 'guest') {
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-zinc-100 flex items-center justify-center">
          <Lock className="w-8 h-8 text-zinc-400" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900">You're browsing as a guest</h1>
          <p className="text-sm text-slate-500">
            Sign in to see your bookings, saved providers, payments and support tickets.
          </p>
        </div>
        <div className="space-y-2.5">
          <button
            onClick={() => navigateTo('login')}
            className="w-full py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black text-sm flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" /> Sign In
          </button>
          <button
            onClick={() => navigateTo('customer-register')}
            className="w-full py-3 rounded-xl bg-black text-white font-bold text-sm flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" /> Create Customer Account
          </button>
          <button
            onClick={() => navigateTo('provider-register')}
            className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-sm flex items-center justify-center gap-2"
          >
            <Briefcase className="w-4 h-4" /> Become a Provider
          </button>
        </div>
      </div>
    );
  }

  // ───────── DATA ─────────
  const dashboardPage =
    role === 'customer' ? 'customer-dashboard' : role === 'provider' ? 'provider-dashboard' : 'admin-dashboard';

  const myBookings = bookings.filter(b =>
    role === 'provider'
      ? b.providerId === currentUser.id
      : b.customerId === currentUser.id || b.customerEmail === currentUser.email
  );
  const myComplaints = complaints.filter(c => c.customerId === currentUser.id || c.customerEmail === currentUser.email);
  const myProvider = providers.find(p => p.id === currentUser.id);
  const unread = notifications.filter(
    n => !n.read && (n.recipientRole === 'all' || n.recipientRole === role)
  ).length;
  const recent = [...myBookings].slice(0, 3);

  const completed = myBookings.filter(b => b.status === 'Completed');
  const spent = completed.reduce((s, b) => s + (b.finalAmount ?? b.estimatedAmount), 0);
  const earned = completed.reduce((s, b) => s + b.providerEarnings, 0);

  const stats =
    role === 'customer'
      ? [
          { icon: CalendarCheck, label: 'Bookings', value: myBookings.length },
          { icon: CheckCircle2, label: 'Completed', value: completed.length },
          { icon: Heart, label: 'Saved', value: favorites.length },
          { icon: IndianRupee, label: 'Spent', value: formatINR(spent) }
        ]
      : role === 'provider'
      ? [
          { icon: CalendarCheck, label: 'Jobs', value: myBookings.length },
          { icon: Star, label: 'Rating', value: myProvider ? myProvider.rating.toFixed(1) : '—' },
          { icon: CheckCircle2, label: 'Completed', value: myProvider?.completedJobsCount ?? completed.length },
          { icon: IndianRupee, label: 'Earned', value: formatINR(earned) }
        ]
      : [
          { icon: CalendarCheck, label: 'Pending', value: revenueStats.pendingBookingsCount },
          { icon: Users, label: 'Customers', value: revenueStats.totalCustomersCount },
          { icon: Briefcase, label: 'Providers', value: revenueStats.totalProvidersCount },
          { icon: IndianRupee, label: 'Revenue', value: formatINR(revenueStats.platformRevenue) }
        ];

  const statusTone = (s: string) =>
    s === 'Completed'
      ? 'bg-emerald-100 text-emerald-700'
      : s === 'Cancelled' || s === 'Rejected'
      ? 'bg-red-100 text-red-700'
      : 'bg-zinc-100 text-zinc-700';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* HEADER CARD */}
      <div className="relative overflow-hidden rounded-3xl bg-black text-white p-5 sm:p-6">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-lime-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-2 ring-lime-400 flex-shrink-0"
          />
          <div className="min-w-0 space-y-1">
            <h1 className="text-lg sm:text-xl font-black leading-tight truncate">{currentUser.name}</h1>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-lime-400 text-black text-[10px] font-black uppercase">{role}</span>
              {role === 'provider' && myProvider?.verificationStatus === 'verified' && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-lime-400">
                  <ShieldCheck className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <dl className="relative mt-5 space-y-2 text-xs text-zinc-300">
          <div className="flex items-center gap-2.5">
            <Mail className="w-3.5 h-3.5 text-lime-400 flex-shrink-0" />
            <dd className="truncate">{currentUser.email}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-3.5 h-3.5 text-lime-400 flex-shrink-0" />
            <dd>{currentUser.phone}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-3.5 h-3.5 text-lime-400 flex-shrink-0" />
            <dd className="truncate">{currentUser.location}</dd>
          </div>
        </dl>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white border border-slate-200 rounded-2xl p-2.5 text-center shadow-xs">
            <Icon className="w-4 h-4 mx-auto text-lime-600" />
            <p className="mt-1 text-sm sm:text-base font-black text-slate-900 truncate">{value}</p>
            <p className="text-[10px] font-semibold text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* ACTIVITY */}
      <Section title="My Activity">
        <Row
          icon={LayoutDashboard}
          label={role === 'admin' ? 'Admin Dashboard' : role === 'provider' ? 'Provider Dashboard' : 'My Dashboard'}
          hint="Overview, tools and management"
          onClick={() => navigateTo(dashboardPage)}
        />
        <Row
          icon={CalendarCheck}
          label="My Bookings"
          hint="Track, reschedule or cancel"
          badge={myBookings.length}
          onClick={() => navigateTo('booking-history')}
        />
        {role === 'customer' && (
          <Row
            icon={Heart}
            label="Saved Providers"
            hint="Your favourite professionals"
            badge={favorites.length}
            onClick={() => navigateTo('customer-dashboard')}
          />
        )}
        <Row
          icon={Bell}
          label="Notifications"
          hint={unread ? `${unread} unread` : 'You are all caught up'}
          badge={unread}
          onClick={() => navigateTo(dashboardPage)}
        />
        <Row
          icon={MessageSquareWarning}
          label="Complaints & Support"
          hint="Raise or follow up on an issue"
          badge={myComplaints.length}
          onClick={() => navigateTo('complaints')}
        />
      </Section>

      {/* RECENT BOOKINGS */}
      {recent.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-500">Recent Bookings</h2>
            <button
              onClick={() => navigateTo('booking-history')}
              className="text-[11px] font-bold text-slate-900 underline underline-offset-2"
            >
              View all
            </button>
          </div>
          <div className="space-y-2">
            {recent.map(b => (
              <div
                key={b.id}
                className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{b.serviceName}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {role === 'provider' ? b.customerName : b.providerName} · {b.date} · {b.timeSlot}
                  </p>
                </div>
                <div className="text-right flex-shrink-0 space-y-1">
                  <p className="text-xs font-black text-slate-900">{formatINR(b.finalAmount ?? b.estimatedAmount)}</p>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${statusTone(b.status)}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PREFERENCES */}
      <Section title="Preferences">
        <button
          type="button"
          onClick={toggleLanguage}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 transition-colors"
        >
          <span className="w-9 h-9 rounded-xl bg-lime-100 flex items-center justify-center">
            <Languages className="w-4 h-4" />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-bold text-slate-900">Language</span>
            <span className="block text-[11px] text-slate-500">{language === 'en' ? 'English' : 'മലയാളം'}</span>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-black text-lime-400 text-[11px] font-black">
            {language === 'en' ? 'മലയാളം' : 'English'}
          </span>
        </button>
        {role === 'customer' && (
          <Row
            icon={Briefcase}
            label="Become a Provider"
            hint="Earn by offering your skills"
            onClick={() => navigateTo('provider-register')}
          />
        )}
      </Section>

      {/* HELP & LEGAL */}
      <Section title="Help & Policies">
        <Row icon={HelpCircle} label="FAQs" onClick={() => navigateTo('faq')} />
        <Row icon={Phone} label="Contact Us" hint="Call, WhatsApp or send a message" onClick={() => navigateTo('contact')} />
        <Row icon={FileText} label="Terms & Conditions" onClick={() => navigateTo('terms-conditions')} />
        <Row icon={Lock} label="Privacy Policy" onClick={() => navigateTo('privacy-policy')} />
        <Row icon={RefreshCcw} label="Refund Policy" onClick={() => navigateTo('refund-policy')} />
      </Section>

      {/* DEMO ROLE SWITCH + SIGN OUT */}
      <div className="space-y-3">
        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <span>Demo view:</span>
          {(['customer', 'provider'] as const).map(r => (
            <button
              key={r}
              onClick={() => {
                switchRole(r);
                navigateTo('profile');
              }}
              className={`px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                role === r ? 'bg-black text-lime-400' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <button
          onClick={() => switchRole('guest')}
          className="w-full py-3 rounded-xl border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 font-bold text-sm flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
        <p className="text-center text-[10px] text-slate-400">Kerala Service Hub · v1.0 · Kottakkal pilot</p>
      </div>
    </div>
  );
};
