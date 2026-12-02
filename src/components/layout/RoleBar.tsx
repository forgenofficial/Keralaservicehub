import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { pilotLocations, keralaDistricts } from '../../data/initialData';
import { 
  Users, 
  Wrench, 
  ShieldCheck, 
  Globe, 
  MapPin, 
  Bell, 
  CheckCircle2, 
  ChevronDown,
  Sparkles,
  Palette,
  Check,
  Info
} from 'lucide-react';

export const RoleBar: React.FC = () => {
  const { 
    role, 
    switchRole, 
    language, 
    toggleLanguage, 
    palette,
    setPalette,
    availablePalettes,
    selectedDistrict, 
    selectedCity, 
    setSelectedLocation,
    notifications,
    markNotificationAsRead,
    navigateTo 
  } = useApp();

  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showPaletteMenu, setShowPaletteMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-black text-zinc-300 text-[11px] border-b border-zinc-850 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-2">
        
        {/* Left: Interactive Role Switcher Pills */}
        <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          <span className="flex items-center gap-1 font-bold text-zinc-500 uppercase tracking-wider text-[10px] hidden sm:flex mr-1">
            <Sparkles className="w-3 h-3 text-lime-400" /> Demo:
          </span>

          <button
            onClick={() => switchRole('customer')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded font-black uppercase text-[10px] tracking-wider transition-all ${
              role === 'customer'
                ? 'bg-lime-400 text-black shadow-xs'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            title="Customer View (Priya Nair)"
          >
            <Users className="w-3 h-3" />
            <span>Customer</span>
          </button>

          <button
            onClick={() => switchRole('provider')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded font-black uppercase text-[10px] tracking-wider transition-all ${
              role === 'provider'
                ? 'bg-lime-400 text-black shadow-xs'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            title="Service Provider View (Manaf Kottakkal)"
          >
            <Wrench className="w-3 h-3" />
            <span>Provider</span>
          </button>

          <button
            onClick={() => switchRole('admin')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded font-black uppercase text-[10px] tracking-wider transition-all ${
              role === 'admin'
                ? 'bg-lime-400 text-black shadow-xs'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            title="Central Admin View"
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Admin</span>
          </button>

          <button
            onClick={() => switchRole('guest')}
            className={`px-2 py-0.5 rounded font-medium uppercase text-[10px] transition-all ${
              role === 'guest'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            <span>Guest</span>
          </button>
        </div>

        {/* Right: Location & Language */}
        <div className="flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto justify-between lg:justify-end">
          {/* Location Picker */}
          <button
            onClick={() => setShowLocationModal(true)}
            className="flex items-center gap-1 hover:text-white text-zinc-300 font-medium transition-colors"
          >
            <MapPin className="w-3 h-3 text-lime-400" />
            <span className="font-bold text-[11px] truncate max-w-[140px] sm:max-w-none"><span>{selectedCity}</span><span className="hidden sm:inline">, {selectedDistrict}</span></span>
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {/* Theme Palette Switcher Popover */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setShowPaletteMenu(!showPaletteMenu)}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-black transition-colors"
              title="Change Color Palette (Lime, Emerald, Teal, Amber)"
            >
              <Palette className="w-3 h-3 text-lime-400" />
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: availablePalettes.find(p => p.id === palette)?.colorHex || '#a3e635' }}></span>
              <span className="text-[10px] hidden sm:inline capitalize">{palette}</span>
              <ChevronDown className="w-2.5 h-2.5 text-zinc-500" />
            </button>

            {showPaletteMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-black text-white rounded-2xl shadow-2xl border border-zinc-800 p-2.5 z-50 animate-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 px-1">
                  <span className="font-extrabold text-[11px] text-zinc-300 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-lime-400" />
                    Color Palette (തീം)
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Live Preview</span>
                </div>

                <div className="space-y-1">
                  {availablePalettes.map((p) => {
                    const isSelected = palette === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setPalette(p.id);
                          setShowPaletteMenu(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                          isSelected
                            ? 'bg-zinc-900 border border-zinc-700 text-white font-black'
                            : 'hover:bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span 
                            className="w-4 h-4 rounded-full ring-2 ring-white/20 flex-shrink-0"
                            style={{ backgroundColor: p.colorHex }}
                          />
                          <div>
                            <span className="text-xs font-bold text-white block leading-tight">{p.name}</span>
                            <span className="text-[10px] text-zinc-500 block">{p.badge} • {p.nameMl}</span>
                          </div>
                        </div>

                        {isSelected && (
                          <Check className="w-4 h-4 text-white flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold transition-colors"
            title="Switch Language English / Malayalam"
          >
            <Globe className="w-3 h-3 text-lime-400" />
            <span className="text-[10px]">{language === 'en' ? 'മലയാളം' : 'English'}</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="relative p-1 text-zinc-400 hover:text-white"
            >
              <Bell className="w-3.5 h-3.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-lime-400 text-black text-[9px] flex items-center justify-center font-black">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Popover */}
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="font-bold text-xs text-black">Notifications</span>
                  <span className="text-[10px] text-black bg-lime-400 px-2 py-0.5 rounded-full font-black">
                    {unreadCount} new
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-2 text-xs">
                  {notifications.map(n => (
                    <div 
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-2 rounded-lg cursor-pointer transition-colors ${n.read ? 'bg-zinc-50' : 'bg-lime-50 border border-lime-200'}`}
                    >
                      <p className="font-bold text-xs text-black">{n.title}</p>
                      <p className="text-zinc-600 text-[11px] mt-0.5 leading-snug">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-zinc-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-zinc-200">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <h3 className="font-extrabold text-sm text-black flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-lime-500" />
                Select Service Location
              </h3>
              <button onClick={() => setShowLocationModal(false)} className="text-zinc-400 hover:text-black font-bold text-lg">&times;</button>
            </div>

            <div className="my-4 space-y-2">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Malappuram Pilot Towns</span>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {pilotLocations.map(l => (
                  <button
                    key={l.city}
                    onClick={() => {
                      setSelectedLocation(l.district, l.city, l.pinCode);
                      setShowLocationModal(false);
                    }}
                    className={`p-2 rounded-xl border text-left text-xs transition-all ${
                      selectedCity === l.city
                        ? 'border-black bg-black font-black text-lime-400'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:border-zinc-400'
                    }`}
                  >
                    <span>{l.city}</span>
                    <span className="text-[10px] text-zinc-400 block">{l.pinCode}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowLocationModal(false)}
              className="w-full py-2.5 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black shadow-md shadow-lime-400/20"
            >
              Confirm Location
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
