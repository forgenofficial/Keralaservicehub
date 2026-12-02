import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  lightMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md', 
  showSubtitle = true,
  lightMode = false 
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const titleSizes = {
    sm: 'text-sm font-extrabold',
    md: 'text-lg sm:text-xl font-extrabold',
    lg: 'text-2xl sm:text-3xl font-black'
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none flex-shrink-0 whitespace-nowrap ${className}`}>
      {/* Kerala Service Hub Emblem: Luxury Black, White & Lime Green */}
      <div className={`relative ${iconSizes[size]} flex-shrink-0 flex items-center justify-center rounded-xl bg-black p-2 shadow-md border border-zinc-800 group-hover:scale-105 transition-transform`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Outer Dashed Gear Ring */}
          <circle cx="20" cy="20" r="15" stroke="#a3e635" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.85" />
          
          {/* Coconut Palm Curve */}
          <path d="M8 25C13 21 17 20 20 21C23 22 27 24 32 21" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M11 28C14 24 18 23 20 24C22 25 26 27 29 25" stroke="#a3e635" strokeWidth="1.8" strokeLinecap="round" />
          
          {/* Nilavilakku Flame */}
          <path d="M20 6.5C20 6.5 24.5 13 24.5 16.5C24.5 19 22.5 21 20 21C17.5 21 15.5 19 15.5 16.5C15.5 13 20 6.5 20 6.5Z" fill="#a3e635" />
          <path d="M20 11C20 11 22 14 22 16C22 17.1 21.1 18 20 18C18.9 18 18 17.1 18 16C18 14 20 11 20 11Z" fill="#000000" />
          
          {/* Wrench Socket Hub */}
          <circle cx="20" cy="28" r="3.5" fill="#ffffff" />
          <circle cx="20" cy="28" r="1.5" fill="#000000" />
        </svg>

        {/* Electric Lime Green Pulse Dot */}
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-lime-400 ring-2 ring-black animate-pulse"></span>
      </div>

      {/* Brand Typography (Never Wraps) */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight whitespace-nowrap">
          <span className={`${titleSizes[size]} ${lightMode ? 'text-white' : 'text-black'} tracking-tight`}>
            KERALA <span className="font-light">SERVICE</span> <span className="font-black text-lime-500">HUB</span>
          </span>
        </div>
        {showSubtitle && (
          <div className="flex items-center gap-1.5 mt-1 whitespace-nowrap">
            <span className={`font-semibold text-[10px] sm:text-[11px] ${lightMode ? 'text-zinc-300' : 'text-zinc-600'} whitespace-nowrap`}>
              കേരള സർവീസ് ഹബ്
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-lime-400"></span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-bold bg-lime-400 text-black border border-lime-500 whitespace-nowrap">
              Kottakkal Pilot
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
