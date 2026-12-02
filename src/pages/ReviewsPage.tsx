import React from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Star, ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { reviews, navigateTo } = useApp();

  const publishedReviews = reviews.filter(r => r.status === 'published');
  const averageRating = (
    publishedReviews.reduce((sum, r) => sum + r.rating, 0) / (publishedReviews.length || 1)
  ).toFixed(1);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-8 sm:p-10 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-bold border border-lime-300 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Verified Booking Feedback</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Customer Reviews & Ratings
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            Read honest opinions and authentic experiences from families and business owners in Kottakkal, Malappuram, and across Kerala.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 text-center self-start md:self-auto min-w-[160px]">
          <span className="text-3xl sm:text-4xl font-black text-lime-600">{averageRating}</span>
          <div className="flex justify-center my-1">
            <StarRating rating={Number(averageRating)} size="sm" showText={false} />
          </div>
          <span className="text-[11px] text-slate-600">{publishedReviews.length} Verified Reviews</span>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {publishedReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.customerAvatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"}
                    alt={rev.customerName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-emerald-500/30"
                  />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900">{rev.customerName}</h4>
                    <span className="text-[10px] text-slate-400 block">{rev.date}</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-black font-bold bg-zinc-50 px-2 py-0.5 rounded border border-zinc-200">
                  <CheckCircle2 className="w-3 h-3 text-lime-600" />
                  Verified
                </span>
              </div>

              <div className="mt-3">
                <StarRating rating={rev.rating} size="sm" showText={false} />
                <p className="text-xs text-slate-700 leading-relaxed italic mt-2">
                  "{rev.comment}"
                </p>
              </div>

              {rev.response && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 mt-3 space-y-1">
                  <span className="font-bold text-black font-bold text-[11px] block">Provider Response:</span>
                  <p className="text-slate-600 text-[11px]">{rev.response}</p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Service: <strong className="text-slate-800">{rev.serviceName}</strong></span>
              <span>Pro: <strong className="text-black font-bold">{rev.providerName}</strong></span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
