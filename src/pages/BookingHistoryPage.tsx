import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/common/Badge';
import { Calendar, MapPin, Phone, ArrowLeft, Star, Clock } from 'lucide-react';

export const BookingHistoryPage: React.FC = () => {
  const { bookings, currentUser, navigateTo } = useApp();

  const [filter, setFilter] = useState<string>('ALL');

  const customerBookings = bookings.filter(b => b.customerId === currentUser.id || b.customerEmail === currentUser.email);

  const filtered = customerBookings.filter(b => {
    if (filter === 'ALL') return true;
    return b.status === filter;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigateTo('customer-dashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-black font-bold hover:text-black font-black mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Booking History</h1>
          <p className="text-xs text-slate-500 mt-1">Review all your previous and active bookings in Kottakkal</p>
        </div>

        <button
          onClick={() => navigateTo('booking')}
          className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 rounded-xl text-xs font-bold shadow-xs"
        >
          Book Again
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-semibold">
        {['ALL', 'Pending', 'Accepted', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map(st => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              filter === st
                ? 'bg-slate-900 text-white shadow-xs font-bold'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filtered.map(b => (
          <div key={b.id} className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-400">{b.id}</span>
                <span className="text-slate-300">•</span>
                <h3 className="font-extrabold text-base text-slate-900">{b.serviceName}</h3>
                <Badge variant={b.status.toLowerCase().replace(' ', '-') as any} text={b.status} />
              </div>
              <p className="text-xs text-slate-600">Assigned Pro: <strong className="text-black font-bold">{b.providerName}</strong></p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {b.date} ({b.timeSlot})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {b.address.line1}, {b.address.city}
                </span>
              </div>
            </div>

            <div className="text-left md:text-right">
              <span className="text-[10px] text-slate-400 block font-medium">Total Amount</span>
              <span className="text-xl font-extrabold text-slate-900">₹{b.finalAmount || b.estimatedAmount}</span>
              <span className="block text-[11px] font-bold text-black font-bold">{b.paymentStatus}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
