import React from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  Award, 
  Clock, 
  Briefcase,
  Heart
} from 'lucide-react';

export const ProviderDetailPage: React.FC = () => {
  const { 
    providers, 
    categories, 
    reviews, 
    pageParams, 
    navigateTo, 
    favorites, 
    toggleFavorite 
  } = useApp();

  const providerId = pageParams?.providerId || 'prov-1';
  const provider = providers.find(p => p.id === providerId) || providers[0];

  const isFav = favorites.includes(provider.id);

  // Reviews for this provider
  const providerReviews = reviews.filter(r => r.providerId === provider.id);

  // Categories this provider services
  const providerCategories = categories.filter(c => provider.serviceCategoryIds.includes(c.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Back Button */}
      <button
        onClick={() => navigateTo('providers')}
        className="inline-flex items-center gap-2 text-xs font-bold text-black font-bold hover:text-black font-black"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Providers Directory</span>
      </button>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-lg space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          
          <div className="flex items-start sm:items-center gap-5">
            <img
              src={provider.avatar}
              alt={provider.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover ring-4 ring-lime-400/30 shadow-md flex-shrink-0"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">{provider.name}</h1>
                <Badge variant={provider.verificationStatus as any} />
              </div>
              <p className="text-xs sm:text-sm text-black font-bold font-semibold">
                {provider.nameMl || `${provider.city}, ${provider.district}`}
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-lime-600" />
                  {provider.city}, {provider.district}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-lime-500" />
                  {provider.experienceYears} Years Exp.
                </span>
                <span>•</span>
                <span className="text-black font-bold font-semibold">
                  {provider.completedJobsCount} Jobs Completed
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => toggleFavorite(provider.id)}
              className={`p-3 rounded-2xl border transition-colors ${
                isFav ? 'bg-red-50 text-red-500 border-red-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-red-500' : ''}`} />
            </button>
            <button
              onClick={() => navigateTo('booking', { providerId: provider.id })}
              className="flex-1 sm:flex-none px-6 py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-extrabold text-xs sm:text-sm shadow-md transition-all text-center"
            >
              Book Service with {provider.name.split(' ')[0]}
            </button>
          </div>

        </div>

        {/* 3 Column Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Col 1 & 2: Bio, Skills & Documents */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">About & Experience</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {provider.description}
              </p>
            </div>

            {/* Skills & Specializations */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Skills & Certifications</h3>
              <div className="flex flex-wrap gap-2">
                {provider.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-50 text-black font-black border border-zinc-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-600" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Documents */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Government Verified Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {provider.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-black font-bold" />
                      <div>
                        <p className="text-xs font-bold text-slate-800">{doc.name}</p>
                        <p className="text-[10px] text-slate-400">{doc.type} • Verified on {doc.uploadDate}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-black font-bold bg-lime-100 px-2 py-0.5 rounded">
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Reviews for this Provider */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">
                  Customer Ratings & Verified Feedback
                </h3>
                <StarRating rating={provider.rating} reviewsCount={provider.reviewsCount} size="md" />
              </div>

              {providerReviews.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No public reviews yet for this provider.</p>
              ) : (
                <div className="space-y-3">
                  {providerReviews.map(r => (
                    <div key={r.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{r.customerName}</span>
                        <span className="text-[10px] text-slate-400">{r.date}</span>
                      </div>
                      <StarRating rating={r.rating} size="sm" showText={false} />
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        "{r.comment}"
                      </p>
                      {r.response && (
                        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 mt-2">
                          <span className="font-bold text-black font-bold text-[11px] block">Provider Response:</span>
                          <span className="text-slate-600 text-[11px]">{r.response}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Col 3: Service Areas, Pricing & Direct Action */}
          <div className="space-y-6">
            <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-200/80 space-y-4">
              <div>
                <span className="text-xs font-semibold text-black font-bold uppercase tracking-wider block">Standard Pricing</span>
                <span className="text-3xl font-extrabold text-black font-black">₹{provider.startingRate}</span>
                <span className="text-xs text-slate-500 ml-1">/ {provider.rateType}</span>
              </div>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between py-1 border-b border-zinc-200/50">
                  <span>Inspection Fee:</span>
                  <span className="font-bold text-slate-900">₹{provider.startingRate}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-zinc-200/50">
                  <span>Platform Commission:</span>
                  <span className="font-bold text-black font-bold">Included (10%)</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-zinc-200/50">
                  <span>Doorstep Visit:</span>
                  <span className="font-bold text-slate-900">Guaranteed</span>
                </div>
              </div>

              <button
                onClick={() => navigateTo('booking', { providerId: provider.id })}
                className="w-full py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-extrabold text-xs sm:text-sm shadow-md transition-all text-center"
              >
                Proceed to Book
              </button>
            </div>

            {/* Service Localities */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Service Localities in Malappuram
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {provider.serviceAreas.map(area => (
                  <span key={area} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Contact info for verified bookings */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-600">
              <span className="font-bold text-slate-800 block mb-1">Direct Verification Desk:</span>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-lime-600" />
                <span>{provider.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-lime-600" />
                <span>{provider.email}</span>
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
