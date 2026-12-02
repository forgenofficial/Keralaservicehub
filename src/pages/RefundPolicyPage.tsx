import React from 'react';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">Cancellation & Refund Policy</h1>
        <p className="text-xs text-slate-500 mt-1">Kerala Service Hub • Transparent Customer Protection</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 space-y-5 leading-relaxed">
        <p>
          At <strong>Kerala Service Hub</strong>, customer satisfaction and fair treatment of hardworking technicians are our dual priorities. We provide an equitable, transparent cancellation and refund procedure.
        </p>

        <h3 className="text-base font-bold text-slate-900">1. Booking Cancellation by Customer</h3>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Prior to Provider Dispatch:</strong> If cancelled at least 2 hours before the scheduled time slot, a 100% full refund of any prepaid amount will be credited back immediately to the original payment source.</li>
          <li><strong>After Provider Arrival:</strong> If a technician has already arrived at your doorstep in Kottakkal, a nominal base inspection fee (typically ₹150 - ₹250) applies to cover the technician's fuel and time.</li>
        </ul>

        <h3 className="text-base font-bold text-slate-900">2. Provider Cancellation or No-Show</h3>
        <p>
          In the rare event that a technician is unable to reach your address due to breakdown or emergency, Kerala Service Hub will either assign an immediate replacement pro or issue a <strong>100% full refund + ₹100 courtesy service credit</strong>.
        </p>

        <h3 className="text-base font-bold text-slate-900">3. Service Quality Discrepancies & Re-Work Guarantee</h3>
        <p>
          If a completed plumbing, electrical, or repair job exhibits issues within 7 days of completion, customers can lodge a ticket under "Poor Service Quality". A senior inspection will be arranged, and re-work will be performed free of charge.
        </p>

        <h3 className="text-base font-bold text-slate-900">4. Refund Processing Timelines</h3>
        <p>
          Approved refunds are processed via UPI or original card rails within 3 to 5 business banking days.
        </p>
      </div>

    </div>
  );
};
