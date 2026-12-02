import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { 
  Search, 
  MapPin, 
  Filter, 
  ShieldCheck, 
  Briefcase, 
  Star, 
  Phone, 
  ArrowRight,
  Heart
} from 'lucide-react';

export const ProvidersPage: React.FC = () => {
  const { 
    providers, 
    categories, 
    selectedCity, 
    selectedDistrict, 
    navigateTo, 
    favorites, 
    toggleFavorite 
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);

  // Filter providers
  const filteredProviders = providers.filter(p => {
    // Verified only for public listing
    if (p.verificationStatus !== 'verified') return false;

    // Search query
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.skills.some(s => s.toLowerCase().includes(search.toLowerCase())) ||
      p.city.toLowerCase().includes(search.toLowerCase());

    // Category filter
    const matchesCategory = selectedCategory === 'ALL' || p.serviceCategoryIds.includes(selectedCategory);

    // Rating filter
    const matchesRating = p.rating >= minRating;

    // Availability filter
    const matchesAvailability = !onlyAvailable || p.isAvailable;

    return matchesSearch && matchesCategory && matchesRating && matchesAvailability;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-11 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-lime-300/30 blur-3xl" aria-hidden="true" />

        <div className="relative space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-[11px] sm:text-xs font-bold border border-lime-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Govt License & Aadhaar Verified Professionals</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Find service providers in <span className="text-lime-600">{selectedCity}</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Compare verified electricians, plumbers, carpenters and technicians serving {selectedCity} and nearby panchayats in Malappuram.
          </p>
        </div>

        <button
          onClick={() => navigateTo('provider-register')}
          className="relative px-5 py-3 rounded-xl bg-black hover:bg-zinc-800 text-lime-400 font-bold text-xs sm:text-sm self-start md:self-center flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          <Briefcase className="w-4 h-4" />
          <span>Become a Service Provider</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Keyword Search */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search provider by name, skill, trade..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
            />
          </div>

          {/* Trade Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold bg-white text-black focus:outline-hidden"
            >
              <option value="ALL">All Trade Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Rating Filter */}
          <div>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold bg-white text-black focus:outline-hidden"
            >
              <option value="0">Any Rating</option>
              <option value="4.5">4.5+ Stars & Above</option>
              <option value="4.8">4.8+ Top Rated</option>
            </select>
          </div>
        </div>

        {/* Quick Toggles */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 text-xs">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-black">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="w-4 h-4 rounded text-black accent-lime-400 focus:ring-lime-400"
            />
            <span>Show Only Available / Online Providers Today</span>
          </label>

          <span className="text-zinc-500 font-bold">
            {filteredProviders.length} verified pros listed
          </span>
        </div>
      </div>

      {/* Providers Grid */}
      {filteredProviders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200 space-y-3">
          <p className="text-base font-bold text-black">No verified service providers matched your filters.</p>
          <p className="text-xs text-zinc-500">Try adjusting your filters or search query.</p>
          <button
            onClick={() => { setSearch(''); setSelectedCategory('ALL'); setMinRating(0); setOnlyAvailable(false); }}
            className="px-4 py-2 bg-lime-400 text-black font-black rounded-xl text-xs mt-2 hover:bg-lime-300"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map(provider => {
            const isFav = favorites.includes(provider.id);

            return (
              <div
                key={provider.id}
                className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-xs hover:border-lime-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
              >
                {/* Favorite Bookmark Button */}
                <button
                  onClick={() => toggleFavorite(provider.id)}
                  className={`absolute top-5 right-5 p-2 rounded-full transition-colors ${
                    isFav ? 'bg-red-50 text-red-500' : 'bg-zinc-100 text-zinc-400 hover:text-red-500'
                  }`}
                  title={isFav ? 'Remove from favorites' : 'Save to favorites'}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500' : ''}`} />
                </button>

                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={provider.avatar}
                      alt={provider.name}
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-lime-400/30 flex-shrink-0"
                    />
                    <div className="pr-8">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="font-extrabold text-base text-black leading-tight">
                          {provider.name}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-500 font-medium mt-0.5">
                        {provider.nameMl || `${provider.city}, ${provider.district}`}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="verified" text="Verified Pro" />
                        {provider.isAvailable ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black text-black bg-lime-400 px-2 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
                            Online
                          </span>
                        ) : (
                          <span className="text-[10px] text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full font-medium">
                            Busy
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Rating and Experience */}
                  <div className="flex items-center justify-between py-3 border-y border-zinc-100 my-4 text-xs">
                    <StarRating rating={provider.rating} reviewsCount={provider.reviewsCount} size="sm" />
                    <span className="font-bold text-zinc-600">
                      {provider.experienceYears} yrs experience
                    </span>
                  </div>

                  {/* Service Areas */}
                  <div className="flex items-start gap-1.5 text-xs text-zinc-600 mb-3">
                    <MapPin className="w-4 h-4 text-lime-500 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">Areas: {provider.serviceAreas.join(', ')}</span>
                  </div>

                  {/* Skills badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {provider.skills.slice(0, 3).map((skill, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-zinc-100 text-black px-2 py-0.5 rounded-md font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                    {provider.skills.length > 3 && (
                      <span className="text-[10px] text-zinc-400 self-center">
                        +{provider.skills.length - 3} more
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                    {provider.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-medium">Starting Rate</span>
                    <span className="text-lg font-extrabold text-black">₹{provider.startingRate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigateTo('provider-detail', { providerId: provider.id })}
                      className="px-3 py-2 rounded-xl border border-zinc-300 hover:border-black text-black font-bold text-xs"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => navigateTo('booking', { providerId: provider.id })}
                      className="px-4 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs shadow-xs flex items-center gap-1 transition-all"
                    >
                      <span>Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
