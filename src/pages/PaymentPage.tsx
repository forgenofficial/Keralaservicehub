import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CreditCard, 
  Smartphone, 
  Landmark, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export const PaymentPage: React.FC = () => {
  const { bookings, commissionRate, navigateTo } = useApp();

  const paidBookings = bookings.filter(b => b.paymentStatus === 'Paid');
  const pendingBookings = bookings.filter(b => b.paymentStatus === 'Pending');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-8 sm:p-10 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-bold border border-lime-300 mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Digital Payments Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Payments & Transactions
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            Integrated payment gateway architecture supporting UPI (GPay, PhonePe, Paytm), RuPay/Visa Cards, and Kerala NetBanking.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs text-slate-600">
          <span className="font-bold block text-slate-900 mb-1">Sandbox Test Mode Active</span>
          <p className="text-[11px] text-slate-600">
            Simulates instant webhook confirmation and invoice generation without debiting real bank accounts.
          </p>
        </div>
      </div>

      {/* Production Integration Architecture Note */}
      <div className="bg-zinc-50 rounded-3xl p-6 border border-zinc-200 text-xs space-y-2 text-zinc-950">
        <div className="flex items-center gap-2 font-bold text-sm text-zinc-900">
          <AlertTriangle className="w-5 h-5 text-zinc-700" />
          <span>Payment Gateway Production Integration Readiness</span>
        </div>
        <p className="leading-relaxed">
          Kerala Service Hub is architected with a decoupled payment adapter pattern. For production launch, specify your external 
          <code>RAZORPAY_KEY_ID</code> and <code>RAZORPAY_KEY_SECRET</code> in the environment config. Real payments and automated provider payouts 
          must only be activated after appropriate business verification, merchant KYC approval, and adult supervisory clearance.
        </p>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden p-6 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">
          Recent Payment Transactions ({bookings.length})
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold">
              <tr>
                <th className="p-3.5">Booking / Txn ID</th>
                <th className="p-3.5">Service</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Provider</th>
                <th className="p-3.5">Gross (₹)</th>
                <th className="p-3.5">Platform ({commissionRate}%)</th>
                <th className="p-3.5">Method</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="p-3.5 font-mono">
                    <span className="font-bold text-slate-800">{b.id}</span>
                    <span className="block text-[10px] text-slate-400">{b.transactionId || 'Pending Online'}</span>
                  </td>
                  <td className="p-3.5 font-semibold text-slate-900">{b.serviceName}</td>
                  <td className="p-3.5 text-slate-600">{b.customerName}</td>
                  <td className="p-3.5 text-black font-bold">{b.providerName}</td>
                  <td className="p-3.5 font-bold">₹{b.finalAmount || b.estimatedAmount}</td>
                  <td className="p-3.5 text-black font-bold font-semibold">₹{b.platformCommission}</td>
                  <td className="p-3.5 text-slate-600 font-medium">{b.paymentMethod || 'UPI'}</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                      b.paymentStatus === 'Paid' ? 'bg-lime-100 text-black font-bold' : 'bg-zinc-100 text-zinc-800'
                    }`}>
                      {b.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
