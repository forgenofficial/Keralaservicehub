import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Sparkles, ArrowRight, Filter, Plus } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { categories, selectedCity, selectedDistrict, navigateTo, pageParams, role } = useApp();

  const [search, setSearch] = useState(pageParams?.search || '');
  const [selectedGroup, setSelectedGroup] = useState<string>(pageParams?.group || 'ALL');

  const groups = [
    { id: 'ALL', label: 'All Services' },
    { id: 'HOME SERVICES', label: 'Home Services' },
    { id: 'CONSTRUCTION SERVICES', label: 'Construction & Labour' },
    { id: 'VEHICLE SERVICES', label: 'Vehicle & Mechanics' },
    { id: 'OTHER SERVICES', label: 'General Maintenance & Others' }
  ];

  const filteredCategories = categories.filter(cat => {
    const matchesGroup = selectedGroup === 'ALL' || cat.group === selectedGroup;
    const matchesSearch = 
      cat.name.toLowerCase().includes(search.toLowerCase()) ||
      cat.nameMl.includes(search) ||
      cat.description.toLowerCase().includes(search.toLowerCase());
    return matchesGroup && matchesSearch && cat.active;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-11 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-lime-300/30 blur-3xl" aria-hidden="true" />

        <div className="relative space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-[11px] sm:text-xs font-bold border border-lime-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Kerala Service Directory</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            All local services in <span className="text-lime-600">{selectedCity}</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Choose from 20+ verified residential, technical and construction trades serving {selectedCity}, {selectedDistrict}.
          </p>
        </div>

        {role === 'admin' && (
          <button
            onClick={() => navigateTo('admin-dashboard', { tab: 'categories' })}
            className="relative px-4 py-3 rounded-xl bg-black hover:bg-zinc-800 text-lime-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 self-start md:self-center transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Categories</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Search service name, plumbing, AC..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
          />
        </div>

        {/* Group Selector Pill Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
          {groups.map(g => (
            <button
              key={g.id}
              onClick={() => setSelectedGroup(g.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                selectedGroup === g.id
                  ? 'bg-black text-lime-400 border-2 border-lime-400 shadow-sm'
                  : 'bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

      </div>

      {/* Results Count & Location indicator */}
      <div className="flex items-center justify-between text-xs text-zinc-500 px-1">
        <span>Showing <strong>{filteredCategories.length}</strong> services</span>
        <span className="flex items-center gap-1 text-black font-semibold">
          <MapPin className="w-3.5 h-3.5 text-lime-500" />
          Serving {selectedCity}, Malappuram
        </span>
      </div>

      {/* Services Grid */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200 space-y-3">
          <p className="text-base font-bold text-zinc-800">No services found matching "{search}"</p>
          <p className="text-xs text-zinc-500">Try searching with a different keyword or choose another category filter.</p>
          <button
            onClick={() => { setSearch(''); setSelectedGroup('ALL'); }}
            className="px-4 py-2 bg-lime-400 text-black font-black rounded-xl text-xs mt-2 hover:bg-lime-300"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCategories.map(cat => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl overflow-hidden border border-zinc-200 shadow-xs hover:border-lime-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-zinc-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-lime-400 border border-lime-400/30 text-[10px] font-black uppercase">
                      {cat.group.split(' ')[0]}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-extrabold text-base leading-tight drop-shadow-sm">{cat.name}</h3>
                    <p className="text-[11px] text-lime-300 font-bold drop-shadow-sm">{cat.nameMl}</p>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <p className="text-xs text-zinc-600 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                  <p className="text-[11px] text-zinc-500 line-clamp-2 italic pt-1 border-t border-zinc-100">
                    {cat.descriptionMl}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-400 block font-medium">Starting from</span>
                  <span className="text-base font-extrabold text-black">₹{cat.startingPrice}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigateTo('service-detail', { serviceId: cat.id })}
                    className="px-2.5 py-2 rounded-xl border border-zinc-300 text-black hover:bg-zinc-100 text-xs font-semibold"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => navigateTo('booking', { serviceId: cat.id })}
                    className="px-3.5 py-2 rounded-xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs shadow-xs flex items-center gap-1 transition-all"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
