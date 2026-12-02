import React from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, Star, Phone } from 'lucide-react';

export const ServiceDetailPage: React.FC = () => {
  const { categories, providers, pageParams, navigateTo, selectedCity, selectedDistrict } = useApp();

  const serviceId = pageParams?.serviceId || 'cat-plumbing';
  const category = categories.find(c => c.id === serviceId) || categories[0];

  // Available verified providers for this service
  const availableProviders = providers.filter(p => 
    p.serviceCategoryIds.includes(category.id) && p.verificationStatus === 'verified'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Back button */}
      <button
        onClick={() => navigateTo('services')}
        className="inline-flex items-center gap-2 text-xs font-bold text-black font-bold hover:text-black font-black"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Services</span>
      </button>

      {/* Main Service Hero Card */}
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg grid grid-cols-1 lg:grid-cols-2">
        <div className="h-72 lg:h-full relative bg-slate-100">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden"></div>
          <div className="absolute bottom-4 left-4 text-white lg:hidden">
            <span className="px-2.5 py-1 rounded bg-black/60 text-[10px] font-bold uppercase">{category.group}</span>
            <h1 className="text-2xl font-extrabold mt-1">{category.name}</h1>
          </div>
        </div>

        <div className="p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-50 text-black font-bold text-xs font-bold border border-zinc-200">
              <span>{category.group}</span>
              <span>•</span>
              <span>Available in {selectedCity}</span>
            </div>

            <h1 className="hidden lg:block text-3xl font-extrabold text-slate-900">
              {category.name}
            </h1>
            <p className="text-base text-black font-bold font-semibold">
              {category.nameMl}
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {category.description}
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Service Highlights in Kerala:</span>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime-600 flex-shrink-0" />
                  <span>Licensed and background-verified technicians in Kottakkal & Malappuram</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime-600 flex-shrink-0" />
                  <span>Upfront estimates before starting work (Zero surprise charges)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime-600 flex-shrink-0" />
                  <span>Doorstep convenience with standard Kerala Service Hub guarantee</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Standard Starting Rate</span>
              <span className="text-2xl font-extrabold text-black font-black">₹{category.startingPrice}</span>
            </div>

            <button
              onClick={() => navigateTo('booking', { serviceId: category.id })}
              className="px-6 py-3 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
            >
              <span>Book This Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Available Providers Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Verified Providers Offering {category.name} in {selectedCity}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select any technician to view complete credentials or proceed with immediate booking.
            </p>
          </div>
        </div>

        {availableProviders.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <p className="text-sm font-semibold text-slate-700">Currently expanding provider coverage for {category.name} in {selectedCity}.</p>
            <button
              onClick={() => navigateTo('booking', { serviceId: category.id })}
              className="mt-3 px-4 py-2 bg-lime-400 hover:bg-lime-300 text-black font-black rounded-xl text-xs font-bold"
            >
              Post a Booking Request
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableProviders.map(prov => (
              <div
                key={prov.id}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <img
                      src={prov.avatar}
                      alt={prov.name}
                      className="w-12 h-12 rounded-xl object-cover ring-1 ring-emerald-500/30 flex-shrink-0"
                    />
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">{prov.name}</h3>
                      <p className="text-[11px] text-slate-500">{prov.city}, {prov.district}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-lime-500">
                        <Star className="w-3.5 h-3.5 fill-lime-400" />
                        <span className="font-bold text-slate-800">{prov.rating}</span>
                        <span className="text-slate-400 text-[11px]">({prov.reviewsCount} reviews)</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mt-3 leading-relaxed">
                    {prov.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{prov.experienceYears} Years Exp.</span>
                    <span className="font-bold text-black font-bold">₹{prov.startingRate}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => navigateTo('provider-detail', { providerId: prov.id })}
                    className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 text-center"
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => navigateTo('booking', { serviceId: category.id, providerId: prov.id })}
                    className="flex-1 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs font-bold text-center hover:bg-zinc-900"
                  >
                    Select & Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
