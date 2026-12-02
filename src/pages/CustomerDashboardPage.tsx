import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { PaymentModal } from '../components/common/PaymentModal';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Heart, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  DollarSign, 
  MessageSquare, 
  Star,
  ChevronRight,
  ShieldCheck,
  Plus
} from 'lucide-react';

export const CustomerDashboardPage: React.FC = () => {
  const { 
    currentUser, 
    bookings, 
    providers, 
    favorites, 
    toggleFavorite, 
    cancelBooking, 
    addReview, 
    complaints, 
    navigateTo 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'bookings' | 'favorites' | 'complaints' | 'profile'>('bookings');
  const [bookingFilter, setBookingFilter] = useState<string>('ALL');

  // Cancel Modal State
  const [cancelModalBookingId, setCancelModalBookingId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('Schedule changed / No longer needed');

  // Review Modal State
  const [reviewModalBooking, setReviewModalBooking] = useState<any | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');

  // Payment Modal
  const [payBooking, setPayBooking] = useState<any | null>(null);

  // Filter bookings for this customer
  const customerBookings = bookings.filter(b => b.customerId === currentUser.id || b.customerEmail === currentUser.email);

  const displayedBookings = customerBookings.filter(b => {
    if (bookingFilter === 'ALL') return true;
    return b.status === bookingFilter;
  });

  // Customer complaints
  const customerComplaints = complaints.filter(c => c.customerId === currentUser.id || c.customerEmail === currentUser.email);

  // Favorite providers objects
  const favoriteProvidersList = providers.filter(p => favorites.includes(p.id));

  const handleConfirmCancel = () => {
    if (cancelModalBookingId) {
      cancelBooking(cancelModalBookingId, cancelReason);
      setCancelModalBookingId(null);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewModalBooking) {
      addReview({
        bookingId: reviewModalBooking.id,
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerAvatar: currentUser.avatar,
        providerId: reviewModalBooking.providerId,
        providerName: reviewModalBooking.providerName,
        serviceName: reviewModalBooking.serviceName,
        rating: reviewRating,
        comment: reviewComment || "Excellent and prompt service in Kottakkal!"
      });
      setReviewModalBooking(null);
      setReviewComment('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Customer Header Banner */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-6 sm:p-8 text-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"}
            alt={currentUser.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-lime-400/40 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold">{currentUser.name}</h1>
              <span className="px-2 py-0.5 rounded text-[10px] bg-lime-400 text-black font-black uppercase">
                Customer
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">{currentUser.email} • {currentUser.phone}</p>
            <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-lime-600" />
              {currentUser.location}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigateTo('booking')}
          className="px-5 py-3 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs sm:text-sm shadow-md shadow-lime-400/20 transition-all self-start sm:self-auto flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>Book a New Service</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
        {[
          { id: 'bookings', label: `My Bookings (${customerBookings.length})`, icon: Calendar },
          { id: 'favorites', label: `Saved Providers (${favoriteProvidersList.length})`, icon: Heart },
          { id: 'complaints', label: `Complaints & Support (${customerComplaints.length})`, icon: AlertCircle },
          { id: 'profile', label: 'Customer Profile', icon: ShieldCheck }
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

      {/* TAB 1: BOOKINGS LIST */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          {/* Status Sub-Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
            {['ALL', 'Pending', 'Accepted', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map(st => (
              <button
                key={st}
                onClick={() => setBookingFilter(st)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  bookingFilter === st
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {displayedBookings.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-base font-bold text-slate-800">No bookings found in this status.</p>
              <p className="text-xs text-slate-500">Need a repair or cleaning in Kottakkal? Book your trusted provider today.</p>
              <button
                onClick={() => navigateTo('booking')}
                className="mt-2 px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-black font-black rounded-xl text-xs font-bold"
              >
                Book a Service Now
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {displayedBookings.map(booking => (
                <div
                  key={booking.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-slate-400">{booking.id}</span>
                      <span className="text-slate-300">•</span>
                      <h3 className="font-extrabold text-base text-slate-900">{booking.serviceName}</h3>
                      <Badge variant={booking.status.toLowerCase().replace(' ', '-') as any} text={booking.status} />
                    </div>

                    <p className="text-xs text-slate-600">
                      Assigned Pro: <strong className="text-black font-bold">{booking.providerName}</strong> ({booking.providerPhone})
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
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
                      <p className="text-xs text-slate-500 italic bg-slate-50 p-2 rounded-xl border border-slate-100">
                        "{booking.notes}"
                      </p>
                    )}
                  </div>

                  {/* Actions & Price */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:border-l md:border-slate-100 md:pl-6">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-slate-400 block font-medium">Estimated Amount</span>
                      <span className="text-xl font-extrabold text-slate-900">₹{booking.finalAmount || booking.estimatedAmount}</span>
                      <span className={`block text-[11px] font-bold ${booking.paymentStatus === 'Paid' ? 'text-black font-bold' : 'text-zinc-700'}`}>
                        Payment: {booking.paymentStatus}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Online Payment button if pending */}
                      {booking.paymentStatus !== 'Paid' && booking.status !== 'Cancelled' && (
                        <button
                          onClick={() => setPayBooking(booking)}
                          className="px-3.5 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-bold text-xs shadow-xs"
                        >
                          Pay Online
                        </button>
                      )}

                      {/* Review button if completed */}
                      {booking.status === 'Completed' && !booking.reviewGiven && (
                        <button
                          onClick={() => setReviewModalBooking(booking)}
                          className="px-3.5 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs shadow-xs flex items-center gap-1"
                        >
                          <Star className="w-3.5 h-3.5 fill-black text-black" />
                          <span>Leave Review</span>
                        </button>
                      )}

                      {/* Cancel button if pending or accepted */}
                      {(booking.status === 'Pending' || booking.status === 'Accepted') && (
                        <button
                          onClick={() => setCancelModalBookingId(booking.id)}
                          className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FAVORITE PROVIDERS */}
      {activeTab === 'favorites' && (
        <div>
          {favoriteProvidersList.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <Heart className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="text-base font-bold text-slate-800">No favorite providers saved yet.</p>
              <p className="text-xs text-slate-500 mt-1">Bookmark preferred electricians and plumbers for quick 1-click booking.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteProvidersList.map(prov => (
                <div key={prov.id} className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={prov.avatar} alt={prov.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">{prov.name}</h4>
                          <p className="text-xs text-slate-500">{prov.city}, Malappuram</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleFavorite(prov.id)}
                        className="text-red-500 hover:text-slate-400 p-1"
                      >
                        <Heart className="w-4 h-4 fill-red-500" />
                      </button>
                    </div>

                    <div className="my-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <StarRating rating={prov.rating} size="sm" />
                      <span className="font-bold text-black font-bold">₹{prov.startingRate}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigateTo('booking', { providerId: prov.id })}
                    className="w-full py-2 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 rounded-xl text-xs font-bold text-center mt-3"
                  >
                    Book Again
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: COMPLAINTS & SUPPORT */}
      {activeTab === 'complaints' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Customer Support & Grievances</h3>
              <p className="text-xs text-slate-500 mt-0.5">Track resolution status for all submitted complaints</p>
            </div>
            <button
              onClick={() => navigateTo('complaints')}
              className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-black font-black rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>File New Complaint</span>
            </button>
          </div>

          {customerComplaints.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-2" />
              <p className="text-base font-bold text-slate-800">No active complaints or grievances.</p>
              <p className="text-xs text-slate-500 mt-1">Our customer satisfaction team in Kottakkal is always ready to assist you.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {customerComplaints.map(comp => (
                <div key={comp.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-500">{comp.id}</span>
                      <span className="text-slate-300">•</span>
                      <h4 className="font-bold text-sm text-slate-900">{comp.subject}</h4>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      comp.status === 'Resolved' ? 'bg-lime-100 text-black font-bold' : 'bg-zinc-100 text-zinc-800'
                    }`}>
                      {comp.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{comp.description}</p>

                  {comp.adminResponse && (
                    <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 text-xs text-black font-black">
                      <span className="font-bold block text-[11px] text-black font-bold mb-0.5">Official Admin Resolution:</span>
                      <span>{comp.adminResponse}</span>
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                    Category: {comp.category} • Submitted on {new Date(comp.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 max-w-xl space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 border-b border-slate-100 pb-2">
            Customer Profile Details
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block font-semibold mb-1">Full Name</label>
              <input type="text" readOnly value={currentUser.name} className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold" />
            </div>
            <div>
              <label className="text-slate-400 block font-semibold mb-1">Email Address</label>
              <input type="email" readOnly value={currentUser.email} className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block font-semibold mb-1">Mobile Contact</label>
              <input type="tel" readOnly value={currentUser.phone} className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold" />
            </div>
            <div>
              <label className="text-slate-400 block font-semibold mb-1">Saved Address (Pilot Area)</label>
              <input type="text" readOnly value={currentUser.location} className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200" />
            </div>
          </div>
        </div>
      )}

      {/* CANCELLATION MODAL */}
      {cancelModalBookingId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Cancel Service Booking?</h3>
            <p className="text-xs text-slate-500">
              Please let us know the reason for cancellation. Any prepaid fees will be automatically initiated for refund.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Cancellation</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              >
                <option value="Schedule changed / No longer needed">Schedule changed / No longer needed</option>
                <option value="Issue resolved independently">Issue resolved independently</option>
                <option value="Provider delayed / unavailable">Provider delayed / unavailable</option>
                <option value="Accidental booking">Accidental booking</option>
              </select>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                onClick={() => setCancelModalBookingId(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Keep Booking
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEAVE REVIEW MODAL */}
      {reviewModalBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmitReview} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Rate & Review Service</h3>
            <p className="text-xs text-slate-500">
              Rate your completed experience with <strong>{reviewModalBooking.providerName}</strong> ({reviewModalBooking.serviceName})
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Your Star Rating (1 to 5)</label>
              <StarRating
                rating={reviewRating}
                interactive={true}
                size="lg"
                onRatingChange={(r) => setReviewRating(r)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Written Review & Feedback</label>
              <textarea
                rows={3}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your feedback about punctuality, workmanship, cleanliness..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReviewModalBooking(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-bold shadow-md"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ONLINE PAYMENT MODAL */}
      {payBooking && (
        <PaymentModal
          isOpen={true}
          onClose={() => setPayBooking(null)}
          amount={payBooking.finalAmount || payBooking.estimatedAmount}
          bookingId={payBooking.id}
          serviceName={payBooking.serviceName}
          providerName={payBooking.providerName}
          onPaymentSuccess={(details) => {
            payBooking.paymentStatus = 'Paid';
            payBooking.transactionId = details.transactionId;
            payBooking.paymentMethod = details.method;
            setPayBooking(null);
          }}
        />
      )}

    </div>
  );
};
