import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  ShieldCheck, 
  Star, 
  FileText, 
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  CreditCard
} from 'lucide-react';

export const ProviderDashboardPage: React.FC = () => {
  const { 
    currentUser, 
    providers, 
    bookings, 
    updateBookingStatus, 
    toggleProviderAvailability, 
    reviews, 
    commissionRate,
    navigateTo 
  } = useApp();

  // Find provider profile for current user
  const provider = providers.find(p => p.id === currentUser.id || p.email === currentUser.email) || providers[0];

  const [activeTab, setActiveTab] = useState<'requests' | 'active' | 'completed' | 'earnings' | 'reviews' | 'documents'>('requests');

  // Complete Job Modal
  const [completeJobModalBooking, setCompleteJobModalBooking] = useState<any | null>(null);
  const [finalInvoiceAmount, setFinalInvoiceAmount] = useState<number>(completeJobModalBooking?.estimatedAmount || 650);

  // Bookings belonging to this provider
  const providerBookings = bookings.filter(b => b.providerId === provider.id || b.providerName.includes(provider.name.split(' ')[0]));

  const incomingRequests = providerBookings.filter(b => b.status === 'Pending');
  const activeJobs = providerBookings.filter(b => b.status === 'Accepted' || b.status === 'Confirmed' || b.status === 'In Progress');
  const completedJobs = providerBookings.filter(b => b.status === 'Completed');

  // Financial calculations
  const totalGrossEarnings = completedJobs.reduce((sum, b) => sum + (b.finalAmount || b.estimatedAmount || 0), 0);
  const totalPlatformCommissionDeducted = completedJobs.reduce((sum, b) => sum + (b.platformCommission || 0), 0);
  const totalNetProviderEarnings = completedJobs.reduce((sum, b) => sum + (b.providerEarnings || 0), 0);

  // Reviews for this provider
  const myReviews = reviews.filter(r => r.providerId === provider.id);

  const handleAcceptRequest = (bookingId: string) => {
    updateBookingStatus(bookingId, 'Accepted');
  };

  const handleRejectRequest = (bookingId: string) => {
    updateBookingStatus(bookingId, 'Rejected');
  };

  const handleStartJob = (bookingId: string) => {
    updateBookingStatus(bookingId, 'In Progress');
  };

  const handleFinishCompleteJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (completeJobModalBooking) {
      updateBookingStatus(completeJobModalBooking.id, 'Completed', {
        finalAmount: Number(finalInvoiceAmount)
      });
      setCompleteJobModalBooking(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-6 sm:p-8 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={provider.avatar}
            alt={provider.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-lime-400/40 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold">{provider.name}</h1>
              <Badge variant={provider.verificationStatus as any} />
            </div>
            <p className="text-xs text-slate-600 mt-1">{provider.skills.slice(0, 2).join(' • ')}</p>
            <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-lime-600" />
              Base: {provider.city}, Malappuram ({provider.serviceAreas.join(', ')})
            </p>
          </div>
        </div>

        {/* Availability Toggle */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200 self-start md:self-auto">
          <div className="text-right">
            <span className="text-[10px] text-slate-600 block font-medium">Service Status:</span>
            <span className={`text-xs font-black ${provider.isAvailable ? 'text-lime-600' : 'text-zinc-500'}`}>
              {provider.isAvailable ? 'ONLINE (Ready for Leads)' : 'OFFLINE (Paused)'}
            </span>
          </div>

          <button
            onClick={() => toggleProviderAvailability(provider.id)}
            className="text-slate-900 hover:text-lime-600 transition-colors"
            title="Toggle availability status"
          >
            {provider.isAvailable ? (
              <ToggleRight className="w-9 h-9 text-lime-600" />
            ) : (
              <ToggleLeft className="w-9 h-9 text-zinc-500" />
            )}
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Incoming Requests</span>
            <span className="p-2 rounded-xl bg-zinc-50 text-zinc-600 font-bold text-xs">{incomingRequests.length}</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{incomingRequests.length}</p>
          <span className="text-[11px] text-zinc-700 font-medium">Awaiting acceptance</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Active Appointments</span>
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600 font-bold text-xs">{activeJobs.length}</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeJobs.length}</p>
          <span className="text-[11px] text-blue-700 font-medium">Accepted or In-progress</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Net Earnings</span>
            <span className="p-2 rounded-xl bg-zinc-50 text-black font-bold font-bold text-xs">₹</span>
          </div>
          <p className="text-2xl font-extrabold text-black font-black mt-2">₹{totalNetProviderEarnings}</p>
          <span className="text-[11px] text-slate-400 font-medium">After {commissionRate}% commission</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Rating & Trust</span>
            <Star className="w-4 h-4 text-lime-400 fill-lime-400" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{provider.rating} / 5</p>
          <span className="text-[11px] text-black font-bold font-medium">{provider.reviewsCount} customer reviews</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
        {[
          { id: 'requests', label: `New Requests (${incomingRequests.length})`, icon: Clock },
          { id: 'active', label: `Active Jobs (${activeJobs.length})`, icon: Calendar },
          { id: 'completed', label: `Completed (${completedJobs.length})`, icon: CheckCircle2 },
          { id: 'earnings', label: `Earnings & Commission (₹${totalNetProviderEarnings})`, icon: DollarSign },
          { id: 'reviews', label: `Customer Feedback (${myReviews.length})`, icon: Star },
          { id: 'documents', label: 'Verified Documents', icon: FileText }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-lime-400 hover:bg-lime-300 text-black font-black shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: INCOMING REQUESTS */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          {incomingRequests.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <Clock className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="text-base font-bold text-slate-800">No pending booking requests right now.</p>
              <p className="text-xs text-slate-500 mt-1">Keep your availability status "Online" to receive customer leads in Kottakkal.</p>
            </div>
          ) : (
            incomingRequests.map(booking => (
              <div
                key={booking.id}
                className="bg-white p-6 rounded-3xl border-2 border-lime-400 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">{booking.id}</span>
                    <span className="text-slate-300">•</span>
                    <h3 className="font-extrabold text-base text-slate-900">{booking.serviceName}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-zinc-100 text-zinc-800">
                      New Request
                    </span>
                  </div>

                  <p className="text-xs text-slate-700">
                    Customer: <strong>{booking.customerName}</strong> ({booking.customerPhone})
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {booking.date} ({booking.timeSlot})
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {booking.address.line1}, {booking.address.city}
                    </span>
                  </div>

                  {booking.notes && (
                    <p className="text-xs text-slate-600 italic bg-slate-50 p-2 rounded-xl border border-slate-100">
                      Customer notes: "{booking.notes}"
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="text-left md:text-right pr-4">
                    <span className="text-[10px] text-slate-400 block font-medium">Gross Estimate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{booking.estimatedAmount}</span>
                    <span className="text-[10px] text-black font-bold block font-semibold">
                      Your Payout: ₹{booking.providerEarnings}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRejectRequest(booking.id)}
                      className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleAcceptRequest(booking.id)}
                      className="px-6 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-extrabold shadow-md"
                    >
                      Accept Request
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: ACTIVE JOBS */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeJobs.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="text-base font-bold text-slate-800">No active service appointments currently.</p>
            </div>
          ) : (
            activeJobs.map(booking => (
              <div
                key={booking.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">{booking.id}</span>
                    <span className="text-slate-300">•</span>
                    <h3 className="font-extrabold text-base text-slate-900">{booking.serviceName}</h3>
                    <Badge variant={booking.status === 'In Progress' ? 'in-progress' : 'verified'} text={booking.status} />
                  </div>

                  <p className="text-xs text-slate-700">
                    Customer: <strong>{booking.customerName}</strong> (<a href={`tel:${booking.customerPhone}`} className="text-black font-bold font-bold">{booking.customerPhone}</a>)
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span>Date: <strong>{booking.date} ({booking.timeSlot})</strong></span>
                    <span>•</span>
                    <span>Address: {booking.address.line1}, {booking.address.city}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {booking.status !== 'In Progress' && (
                    <button
                      onClick={() => handleStartJob(booking.id)}
                      className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
                    >
                      Start Service
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setCompleteJobModalBooking(booking);
                      setFinalInvoiceAmount(booking.finalAmount || booking.estimatedAmount);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-bold shadow-md"
                  >
                    Complete & Invoice
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: COMPLETED JOBS */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {completedJobs.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="text-base font-bold text-slate-800">No completed jobs recorded yet.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold">
                  <tr>
                    <th className="p-4">Booking ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Gross Amount</th>
                    <th className="p-4">Platform Fee ({commissionRate}%)</th>
                    <th className="p-4">Your Net Earnings</th>
                    <th className="p-4">Payment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {completedJobs.map(job => (
                    <tr key={job.id} className="hover:bg-slate-50">
                      <td className="p-4 font-mono font-bold text-slate-700">{job.id}</td>
                      <td className="p-4 font-semibold text-slate-900">{job.customerName}</td>
                      <td className="p-4 text-slate-500">{job.date}</td>
                      <td className="p-4 font-bold text-slate-800">₹{job.finalAmount || job.estimatedAmount}</td>
                      <td className="p-4 text-slate-500">₹{job.platformCommission}</td>
                      <td className="p-4 font-extrabold text-black font-bold">₹{job.providerEarnings}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded font-bold bg-lime-100 text-black font-bold text-[11px]">
                          {job.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: EARNINGS & COMMISSION BREAKDOWN */}
      {activeTab === 'earnings' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm space-y-6">
            <h3 className="font-extrabold text-lg text-slate-900 border-b border-slate-100 pb-3">
              Commission & Payout Statement (Malappuram Pilot)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400 font-bold block">Total Completed Service Volume</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">₹{totalGrossEarnings}</span>
                <span className="text-[11px] text-slate-500">{completedJobs.length} completed transactions</span>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400 font-bold block">Platform Commission ({commissionRate}%)</span>
                <span className="text-2xl font-extrabold text-slate-700 mt-1 block">₹{totalPlatformCommissionDeducted}</span>
                <span className="text-[11px] text-slate-500">Covers insurance & platform leads</span>
              </div>

              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200">
                <span className="text-xs text-black font-bold font-bold block">Your Total Net Remittance</span>
                <span className="text-2xl font-extrabold text-black font-black mt-1 block">₹{totalNetProviderEarnings}</span>
                <span className="text-[11px] text-black font-bold font-semibold">Weekly Direct Bank Deposit</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2">
              <p className="font-bold text-slate-800">Kerala Service Hub Payout Policy:</p>
              <p>
                Service payments collected through digital UPI/Cards are settled directly into your linked bank account every Tuesday without manual withdrawal fees. Cash on Service bookings are settled against your platform commission balance.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Customer Reviews & Ratings</h3>
            <StarRating rating={provider.rating} reviewsCount={provider.reviewsCount} size="md" />
          </div>

          {myReviews.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No reviews received yet.</p>
          ) : (
            <div className="space-y-3">
              {myReviews.map(r => (
                <div key={r.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{r.customerName}</span>
                    <span className="text-[10px] text-slate-400">{r.date}</span>
                  </div>
                  <StarRating rating={r.rating} size="sm" showText={false} />
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{r.comment}"
                  </p>
                  {r.response && (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                      <span className="font-bold text-black font-bold block text-[11px]">Your Reply:</span>
                      <span>{r.response}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
          <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
            Government Verification & Credentials
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {provider.documents.map(doc => (
              <div key={doc.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-black font-bold" />
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{doc.name}</h4>
                    <p className="text-[10px] text-slate-400">{doc.type} • Uploaded {doc.uploadDate}</p>
                  </div>
                </div>
                <Badge variant="verified" text="Approved" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* COMPLETE JOB MODAL */}
      {completeJobModalBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleFinishCompleteJob} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Mark Service as Completed</h3>
            <p className="text-xs text-slate-500">
              Confirm final invoice amount for <strong>{completeJobModalBooking.serviceName}</strong> (Booking #{completeJobModalBooking.id})
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Final Service Amount (₹)</label>
              <input
                type="number"
                min={100}
                required
                value={finalInvoiceAmount}
                onChange={(e) => setFinalInvoiceAmount(Number(e.target.value))}
                className="w-full p-3 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>

            <div className="p-3 bg-zinc-50 rounded-xl text-xs space-y-1 text-slate-700 border border-zinc-200">
              <div className="flex justify-between">
                <span>Platform Commission ({commissionRate}%):</span>
                <span>₹{Math.round((finalInvoiceAmount * commissionRate) / 100)}</span>
              </div>
              <div className="flex justify-between font-bold text-black font-black">
                <span>Your Net Remittance:</span>
                <span>₹{finalInvoiceAmount - Math.round((finalInvoiceAmount * commissionRate) / 100)}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCompleteJobModalBooking(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-bold shadow-md"
              >
                Confirm Completion
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
