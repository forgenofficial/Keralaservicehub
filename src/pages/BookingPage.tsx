import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { pilotLocations } from '../data/initialData';
import { PaymentModal } from '../components/common/PaymentModal';
import { 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Star, 
  Tag, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const BookingPage: React.FC = () => {
  const { 
    categories, 
    providers, 
    selectedCity, 
    selectedDistrict, 
    selectedPinCode, 
    createBooking, 
    navigateTo, 
    pageParams,
    coupons,
    commissionRate,
    currentUser
  } = useApp();

  // Wizard Steps: 1: Service -> 2: Location -> 3: Provider -> 4: Date/Time -> 5: Details & Review -> 6: Confirmation
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [selectedServiceId, setSelectedServiceId] = useState<string>(pageParams?.serviceId || 'cat-electrical');
  const [locCity, setLocCity] = useState<string>(selectedCity || 'Kottakkal');
  const [locPin, setLocPin] = useState<string>(selectedPinCode || '676503');
  const [addressLine, setAddressLine] = useState<string>('Near Arya Vaidya Sala Main Gate, Changuvetty');
  const [landmark, setLandmark] = useState<string>('Opposite Cooperative Bank');

  const [selectedProviderId, setSelectedProviderId] = useState<string>(pageParams?.providerId || 'prov-1');
  const [bookingDate, setBookingDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState<string>('10:00 AM - 12:00 PM');
  const [customerNotes, setCustomerNotes] = useState<string>('Please call before arriving at the location.');
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [couponApplied, setCouponApplied] = useState<boolean>(false);
  const [couponError, setCouponError] = useState<string>('');

  // Payment Modal Trigger
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [completedBooking, setCompletedBooking] = useState<any>(null);

  // Selected entities
  const selectedCategory = categories.find(c => c.id === selectedServiceId) || categories[0];
  const availableProviders = providers.filter(p => 
    p.serviceCategoryIds.includes(selectedServiceId) && p.verificationStatus === 'verified'
  );
  const selectedProvider = providers.find(p => p.id === selectedProviderId) || availableProviders[0] || providers[0];

  // Pricing calculations
  const baseRate = selectedProvider?.startingRate || selectedCategory.startingPrice;
  const netEstimatedAmount = Math.max(0, baseRate - discountAmount);
  const platformComm = Math.round((netEstimatedAmount * commissionRate) / 100);
  const providerEarnings = netEstimatedAmount - platformComm;

  const handleApplyCoupon = () => {
    setCouponError('');
    const found = coupons.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.active);
    if (!found) {
      setCouponError('Invalid or expired coupon code.');
      return;
    }
    if (baseRate < found.minBookingValue) {
      setCouponError(`Minimum booking amount of ₹${found.minBookingValue} required for this coupon.`);
      return;
    }

    let disc = 0;
    if (found.discountType === 'fixed') {
      disc = found.discountValue;
    } else {
      disc = Math.round((baseRate * found.discountValue) / 100);
      if (found.maxDiscount && disc > found.maxDiscount) disc = found.maxDiscount;
    }
    setDiscountAmount(disc);
    setCouponApplied(true);
  };

  const handleConfirmBooking = () => {
    const booking = createBooking({
      serviceId: selectedCategory.id,
      serviceName: selectedCategory.name,
      categoryGroup: selectedCategory.group,
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      providerPhone: selectedProvider.phone,
      date: bookingDate,
      timeSlot: timeSlot,
      address: {
        line1: addressLine,
        city: locCity,
        district: selectedDistrict,
        pinCode: locPin,
        landmark: landmark
      },
      notes: customerNotes,
      estimatedAmount: netEstimatedAmount,
      finalAmount: netEstimatedAmount,
      commissionRate: commissionRate,
      platformCommission: platformComm,
      providerEarnings: providerEarnings,
      paymentStatus: 'Pending',
      status: 'Pending'
    });

    setCompletedBooking(booking);
    setCurrentStep(6);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Wizard Header Progress Bar */}
      <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
        <div className="flex items-center justify-between text-xs font-black text-zinc-500 mb-4">
          <span className="text-black font-black">
            Step {currentStep} of 5: {
              currentStep === 1 ? 'Select Service' :
              currentStep === 2 ? 'Location & Address' :
              currentStep === 3 ? 'Choose Provider' :
              currentStep === 4 ? 'Date & Time Slot' :
              currentStep === 5 ? 'Confirm & Price' : 'Confirmed'
            }
          </span>
          <span className="text-zinc-400 font-mono">Kerala Service Hub Booking Engine</span>
        </div>

        {/* Progress track */}
        <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-lime-400 h-full transition-all duration-300 shadow-xs shadow-lime-400/50"
            style={{ width: `${Math.min(100, (currentStep / 5) * 100)}%` }}
          ></div>
        </div>
      </div>

      {/* STEP 1: SELECT SERVICE */}
      {currentStep === 1 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-black">Step 1: Select Required Service</h2>
            <p className="text-xs text-zinc-500 mt-1">Choose the service you need in {locCity}, Malappuram</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto p-1">
            {categories.filter(c => c.active).map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedServiceId(cat.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  selectedServiceId === cat.id
                    ? 'border-black bg-lime-50 ring-2 ring-lime-400'
                    : 'border-zinc-200 hover:border-lime-400 bg-white'
                }`}
              >
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-black block">{cat.group.split(' ')[0]}</span>
                  <h4 className="font-bold text-xs sm:text-sm text-black mt-0.5">{cat.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-medium">{cat.nameMl}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="text-zinc-400 text-[10px]">From</span>
                  <span className="font-extrabold text-black">₹{cat.startingPrice}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-6 py-3 rounded-2xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <span>Next: Set Location</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: LOCATION & ADDRESS */}
      {currentStep === 2 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-black">Step 2: Service Location & Address</h2>
            <p className="text-xs text-zinc-500 mt-1">Specify where the service technician should arrive</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Town / Pilot Locality</label>
              <select
                value={locCity}
                onChange={(e) => {
                  const loc = pilotLocations.find(l => l.city === e.target.value);
                  if (loc) {
                    setLocCity(loc.city);
                    setLocPin(loc.pinCode);
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs font-bold text-black focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              >
                {pilotLocations.map(l => (
                  <option key={l.city} value={l.city}>{l.city} ({l.district})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Postal PIN Code</label>
              <input
                type="text"
                value={locPin}
                onChange={(e) => setLocPin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                placeholder="676503"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">House / Building / Street Address</label>
            <input
              type="text"
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              placeholder="Villa name, Street, Changuvetty"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">Landmark (Optional)</label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              placeholder="Near Arya Vaidya Sala Hospital"
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 font-bold text-xs hover:border-black"
            >
              Back
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="px-6 py-3 rounded-2xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <span>Next: Select Provider</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SELECT PROVIDER */}
      {currentStep === 3 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-black">Step 3: Choose Verified Provider</h2>
            <p className="text-xs text-zinc-500 mt-1">
              Showing verified professionals offering <strong>{selectedCategory.name}</strong> in {locCity}
            </p>
          </div>

          {availableProviders.length === 0 ? (
            <div className="p-6 bg-zinc-100 rounded-2xl border border-zinc-200 text-center">
              <p className="text-xs font-semibold text-zinc-800">
                Any available certified technician from our central Kottakkal hub will be automatically assigned.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {availableProviders.map(prov => (
                <div
                  key={prov.id}
                  onClick={() => setSelectedProviderId(prov.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedProviderId === prov.id
                      ? 'border-black bg-lime-50 ring-2 ring-lime-400'
                      : 'border-zinc-200 hover:border-lime-400 hover:bg-zinc-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={prov.avatar}
                      alt={prov.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-lime-400/30"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-black">{prov.name}</h4>
                      <p className="text-xs text-zinc-500">{prov.experienceYears} Years Exp • {prov.completedJobsCount} jobs completed</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-black font-extrabold flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-lime-400 text-lime-500" /> {prov.rating}
                        </span>
                        <span className="text-[10px] text-black bg-lime-400 px-2 py-0.5 rounded font-black">
                          Govt License Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-zinc-400 block font-medium">Estimated Fee</span>
                    <span className="text-lg font-extrabold text-black">₹{prov.startingRate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-4 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 font-bold text-xs hover:border-black"
            >
              Back
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className="px-6 py-3 rounded-2xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <span>Next: Date & Time</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: DATE & TIME SLOT */}
      {currentStep === 4 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-black">Step 4: Select Appointment Date & Time</h2>
            <p className="text-xs text-zinc-500 mt-1">Pick a convenient arrival window for technician visit</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-2">Preferred Service Date</label>
              <input
                type="date"
                value={bookingDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-2">Available Time Windows</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  '08:00 AM - 10:00 AM (Early Morning)',
                  '10:00 AM - 12:00 PM (Morning Slot)',
                  '02:00 PM - 04:00 PM (Afternoon Slot)',
                  '04:00 PM - 06:00 PM (Evening Slot)'
                ].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot.split(' (')[0])}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      timeSlot === slot.split(' (')[0]
                        ? 'border-black bg-black text-lime-400 ring-2 ring-lime-400'
                        : 'border-zinc-200 hover:bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">Specific Instructions / Issue Description</label>
            <textarea
              rows={3}
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              placeholder="E.g. Main switch tripping, bring copper washer for leak..."
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(3)}
              className="px-4 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 font-bold text-xs hover:border-black"
            >
              Back
            </button>
            <button
              onClick={() => setCurrentStep(5)}
              className="px-6 py-3 rounded-2xl bg-black hover:bg-lime-400 hover:text-black text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <span>Next: Review & Confirm</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: REVIEW & CONFIRM WITH COMMISSION BREAKDOWN */}
      {currentStep === 5 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-lg space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-black">Step 5: Review & Confirm Booking</h2>
            <p className="text-xs text-zinc-500 mt-1">Review appointment summary and transparent marketplace breakdown</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Booking Details Card */}
            <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-200 space-y-3 text-xs">
              <h3 className="font-bold text-black text-sm border-b border-zinc-200 pb-2">
                Booking Information
              </h3>
              <div>
                <span className="text-zinc-400 block">Service:</span>
                <span className="font-bold text-black">{selectedCategory.name} ({selectedCategory.nameMl})</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Assigned Provider:</span>
                <span className="font-black text-black">{selectedProvider.name}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Date & Time:</span>
                <span className="font-bold text-black">{bookingDate} ({timeSlot})</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Service Address:</span>
                <span className="font-semibold text-zinc-700">{addressLine}, {locCity}, {locPin}</span>
              </div>
              {customerNotes && (
                <div>
                  <span className="text-zinc-400 block">Notes:</span>
                  <span className="text-zinc-600">{customerNotes}</span>
                </div>
              )}
            </div>

            {/* Financial & Commission Breakdown Card */}
            <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-200 space-y-4">
              <h3 className="font-bold text-black text-sm border-b border-zinc-200 pb-2">
                Transparent Pricing Breakdown
              </h3>

              {/* Coupon input */}
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. KOTTAKKALFIRST)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 text-xs font-mono uppercase focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-3.5 py-2 bg-black hover:bg-lime-400 hover:text-black text-white rounded-xl text-xs font-black transition-all"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-[11px] text-lime-600 font-black">✓ Coupon applied! Saved ₹{discountAmount}</p>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-600 font-medium">{couponError}</p>
                )}
              </div>

              <div className="space-y-2 text-xs text-zinc-700 pt-2 border-t border-zinc-200">
                <div className="flex justify-between">
                  <span>Standard Inspection / Service Base:</span>
                  <span className="font-bold text-black">₹{baseRate}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-black font-black">
                    <span>Promotional Discount:</span>
                    <span>- ₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-500 text-[11px]">
                  <span>Platform Commission ({commissionRate}% included):</span>
                  <span>₹{platformComm}</span>
                </div>
                <div className="flex justify-between text-zinc-500 text-[11px]">
                  <span>Provider Direct Remittance:</span>
                  <span>₹{providerEarnings}</span>
                </div>

                <div className="flex justify-between pt-2 border-t border-zinc-300 text-base font-extrabold text-black">
                  <span>Total Payable:</span>
                  <span>₹{netEstimatedAmount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(4)}
              className="px-4 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 font-bold text-xs hover:border-black"
            >
              Back
            </button>
            <button
              onClick={handleConfirmBooking}
              className="px-8 py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs sm:text-sm shadow-xl shadow-lime-400/25 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <CheckCircle2 className="w-5 h-5 text-black" />
              <span>Confirm & Place Booking Request</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: CONFIRMATION & PAYMENT TRIGGER */}
      {currentStep === 6 && completedBooking && (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-zinc-200 shadow-xl text-center space-y-6 animate-in zoom-in-95">
          <div className="w-20 h-20 rounded-full bg-lime-400 text-black flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-black border border-lime-300">
              Booking Status: Pending Provider Acceptance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              Booking Placed Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
              Your service request <strong>{completedBooking.id}</strong> has been notified to{' '}
              <strong>{completedBooking.providerName}</strong> in Kottakkal.
            </p>
          </div>

          {/* Quick Summary Pill */}
          <div className="p-4 bg-zinc-50 rounded-2xl max-w-md mx-auto border border-zinc-200 text-xs space-y-1.5 text-zinc-700">
            <div className="flex justify-between">
              <span className="text-zinc-400">Scheduled Date:</span>
              <span className="font-bold text-black">{completedBooking.date} ({completedBooking.timeSlot})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Estimated Amount:</span>
              <span className="font-extrabold text-black">₹{completedBooking.estimatedAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Payment Status:</span>
              <span className="font-bold text-black">{completedBooking.paymentStatus}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setShowPaymentModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs sm:text-sm shadow-md shadow-lime-400/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <span>Pay Online via UPI / Card (Test Mode)</span>
            </button>

            <button
              onClick={() => navigateTo('customer-dashboard')}
              className="px-6 py-3.5 rounded-2xl border border-zinc-300 hover:bg-zinc-100 text-black font-bold text-xs sm:text-sm"
            >
              View in Customer Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Razorpay Test Payment Modal */}
      {completedBooking && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          amount={completedBooking.estimatedAmount}
          bookingId={completedBooking.id}
          serviceName={completedBooking.serviceName}
          providerName={completedBooking.providerName}
          onPaymentSuccess={(details) => {
            completedBooking.paymentStatus = 'Paid';
            completedBooking.status = 'Confirmed';
            completedBooking.transactionId = details.transactionId;
            completedBooking.paymentMethod = details.method;
            navigateTo('customer-dashboard');
          }}
        />
      )}

    </div>
  );
};
