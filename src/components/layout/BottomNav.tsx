import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, LayoutGrid, Users, Info, User } from 'lucide-react';

type Tab = {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  target: string;
  matches: string[];
};

// Mobile / tablet app-style bottom navigation (hidden on desktop where the top navbar is used)
export const BottomNav: React.FC = () => {
  const { currentPage, navigateTo } = useApp();

  const tabs: Tab[] = [
    { key: 'home', label: 'Home', icon: Home, target: 'home', matches: ['home'] },
    {
      key: 'services',
      label: 'Services',
      icon: LayoutGrid,
      target: 'services',
      matches: ['services', 'service-detail', 'booking', 'payment'],
    },
    {
      key: 'providers',
      label: 'Providers',
      icon: Users,
      target: 'providers',
      matches: ['providers', 'provider-detail'],
    },
    { key: 'about', label: 'About', icon: Info, target: 'about', matches: ['about', 'contact'] },
    {
      key: 'profile',
      label: 'Profile',
      icon: User,
      target: 'profile',
      matches: [
        'profile',
        'customer-dashboard',
        'provider-dashboard',
        'admin-dashboard',
        'booking-history',
        'complaints',
        'login',
        'customer-register',
        'provider-register',
      ],
    },
  ];

  return (
    <nav
      aria-label="Primary"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40 mx-auto max-w-md"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      {/* Glass surface */}
      <div className="relative rounded-[28px] overflow-hidden border border-white/25 bg-zinc-900/45 backdrop-blur-2xl backdrop-saturate-200 shadow-[0_10px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]">
        {/* top sheen + lime ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
        <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-16 bg-lime-400/25 blur-2xl rounded-full" />
      <ul className="relative grid grid-cols-5 px-1.5">
        {tabs.map(({ key, label, icon: Icon, target, matches }) => {
          const active = matches.includes(currentPage);
          return (
            <li key={key}>
              <button
                type="button"
                onClick={() => navigateTo(target)}
                aria-current={active ? 'page' : undefined}
                className="relative w-full flex flex-col items-center justify-center gap-1 pt-2.5 pb-2 group focus:outline-none focus-visible:bg-white/5"
              >
                {/* Active indicator */}
                <span
                  className={`absolute top-0 h-0.5 rounded-full bg-lime-400 transition-all duration-300 ${
                    active ? 'w-8 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
                <span
                  className={`flex items-center justify-center w-10 h-7 rounded-full transition-all duration-200 ${
                    active ? 'bg-lime-400 text-black shadow-[0_0_18px_rgba(163,230,53,0.55)]' : 'text-zinc-200 group-active:scale-90 group-hover:text-white'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.5 : 2} />
                </span>
                <span
                  className={`text-[10px] leading-none tracking-wide ${
                    active ? 'font-black text-lime-400' : 'font-semibold text-zinc-200'
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      </div>
    </nav>
  );
};
