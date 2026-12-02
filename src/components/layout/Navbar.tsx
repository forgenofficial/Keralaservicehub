import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import { 
  Search, 
  MapPin, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Briefcase, 
  Calendar, 
  Shield, 
  LogOut,
  Sparkles,
  PhoneCall,
  HelpCircle,
  Palette,
  Star,
  Languages,
  ChevronRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    role, 
    currentUser, 
    currentPage, 
    navigateTo, 
    t, 
    selectedCity, 
    switchRole,
    palette,
    setPalette,
    availablePalettes,
    language,
    toggleLanguage
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-slate-200 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18 gap-4">
          
          {/* ZONE 1 (LEFT): BOLD EDITORIAL LOGO */}
          <div 
            onClick={() => navigateTo('home')} 
            className="cursor-pointer flex items-center flex-shrink-0 py-1 select-none"
          >
            <div className="lg:hidden"><Logo size="sm" showSubtitle={false} /></div>
            <div className="hidden lg:block"><Logo size="md" /></div>
          </div>

          {/* ZONE 2 (CENTER): CLEAN ALL-CAPS EDITORIAL NAVIGATION (REFERENCE MODEL) */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-[11px] xl:text-[12px] font-bold uppercase tracking-wider text-slate-800 whitespace-nowrap">
            
            <button
              onClick={() => navigateTo('home')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPage === 'home'
                  ? 'text-black font-black bg-lime-100 border-b-2 border-lime-500'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
              }`}
            >
              {t('home')}
            </button>

            <button
              onClick={() => navigateTo('services')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPage === 'services' || currentPage === 'service-detail'
                  ? 'text-black font-black bg-lime-100 border-b-2 border-lime-500'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
              }`}
            >
              {t('services')}
            </button>

            <button
              onClick={() => navigateTo('providers')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPage === 'providers' || currentPage === 'provider-detail'
                  ? 'text-black font-black bg-lime-100 border-b-2 border-lime-500'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
              }`}
            >
              {t('providers')}
            </button>

            <button
              onClick={() => navigateTo('how-it-works')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentPage === 'how-it-works'
                  ? 'text-black font-black bg-lime-100 border-b-2 border-lime-500'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
              }`}
            >
              {t('howItWorks')}
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                (currentPage === 'about' || currentPage === 'contact')
                  ? 'text-black font-black bg-lime-100 border-b-2 border-lime-500'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
              }`}
            >
              {t('aboutUs')} &amp; {t('contact')}
            </button>


          </nav>

          {/* ZONE 3 (RIGHT): ACTIONS & PRIMARY HIGH-CONTRAST CTA BUTTON */}
          <div className="hidden lg:flex items-center gap-3 whitespace-nowrap flex-shrink-0">
            
            {/* "Become a Provider" Understated Link */}
            <button
              onClick={() => navigateTo('provider-register')}
              className="px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider text-slate-700 hover:text-black hover:bg-slate-50 transition-colors flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 min-w-fit"
            >
              <Briefcase className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
              <span className="whitespace-nowrap">{t('becomeProvider')}</span>
            </button>

            {/* User Profile / Dashboard / Login */}
            {role !== 'guest' ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl border border-slate-200 hover:border-black hover:shadow-xs transition-all bg-white"
                >
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-lime-400 flex-shrink-0"
                  />
                  <div className="text-left hidden md:block">
                    <p className="text-xs font-black text-slate-900 leading-none truncate max-w-[80px]">{currentUser.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-black bg-lime-400 px-1 rounded font-black uppercase mt-0.5">{role}</p>
                  </div>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{currentUser.email}</p>
                    </div>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        if (role === 'customer') navigateTo('customer-dashboard');
                        else if (role === 'provider') navigateTo('provider-dashboard');
                        else navigateTo('admin-dashboard');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-black bg-lime-400 hover:bg-lime-300 flex items-center gap-2 mb-1 transition-colors"
                    >
                      <Shield className="w-4 h-4 text-black" />
                      <span>{t('dashboard')}</span>
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        navigateTo('profile');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        navigateTo('booking-history');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span>My Bookings</span>
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        navigateTo('complaints');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-500" />
                      <span>Complaints & Support</span>
                    </button>

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        switchRole('guest');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      <span>{t('logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('login')}
                  className="px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-black hover:bg-slate-100 transition-colors"
                >
                  {t('login')}
                </button>
              </div>
            )}

            {/* PRIMARY HIGH-CONTRAST LIME ACTION BUTTON */}
            <button
              onClick={() => navigateTo('booking')}
              className="px-5 py-2.5 rounded-lg text-xs font-black tracking-wider uppercase text-black bg-lime-400 hover:bg-lime-300 shadow-md shadow-lime-400/25 transition-all flex items-center gap-2 whitespace-nowrap flex-shrink-0 min-w-fit hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5 text-black flex-shrink-0" />
              <span className="whitespace-nowrap">{t('bookService')}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => navigateTo('booking')}
              className="px-3 py-1.5 rounded-lg text-xs font-black uppercase text-black bg-lime-400 shadow-sm"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile / Tablet side sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Menu">
          {/* Backdrop */}
          <button
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
          />

          {/* Panel */}
          <aside className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 flex-shrink-0">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-black" />
              </button>
            </div>

            {/* Links */}
            <nav aria-label="More" className="flex-1 overflow-y-auto px-5 py-3">
              {[
                { page: 'how-it-works', label: t('howItWorks') },
                { page: 'reviews', label: 'Reviews' },
                { page: 'faq', label: 'FAQs' },
                { page: 'contact', label: t('contact') },
                { page: 'provider-register', label: t('becomeProvider') }
              ].map(({ page, label }) => (
                <button
                  key={page}
                  onClick={() => { navigateTo(page); setMobileMenuOpen(false); }}
                  className="group w-full flex items-center justify-between py-4 border-b border-slate-100 text-left"
                >
                  <span className={`text-xl font-extrabold tracking-tight ${currentPage === page ? 'text-lime-600' : 'text-slate-900'}`}>
                    {label}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}

              <div className="flex items-center justify-between pt-5 text-sm">
                <span className="flex items-center gap-2 font-semibold text-slate-600">
                  <MapPin className="w-4 h-4 text-lime-600" /> {selectedCity}
                </span>
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {language === 'en' ? 'മലയാളം' : 'English'}
                </button>
              </div>
            </nav>

            {/* Footer: account + primary action */}
            <div className="flex-shrink-0 p-5 border-t border-slate-100 space-y-3 bg-slate-50/60" style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}>
              {role !== 'guest' ? (
                <button
                  onClick={() => { navigateTo('profile'); setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 text-left"
                >
                  <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-bold text-slate-900 truncate">{currentUser.name}</span>
                    <span className="block text-xs text-slate-500">View profile</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ) : (
                <button
                  onClick={() => { navigateTo('login'); setMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 hover:bg-white"
                >
                  Sign in
                </button>
              )}
              <button
                onClick={() => { navigateTo('booking'); setMobileMenuOpen(false); }}
                className="w-full py-3.5 rounded-xl bg-black hover:bg-zinc-800 text-lime-400 text-sm font-black transition-colors"
              >
                {t('bookService')}
              </button>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
