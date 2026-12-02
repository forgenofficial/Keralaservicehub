import React from 'react';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <p className="text-xs text-slate-500 mt-1">Kerala Service Hub • Last updated: November 2026</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 space-y-5 leading-relaxed">
        <p>
          At <strong>Kerala Service Hub</strong> ("we", "our", or "us"), operating in Kottakkal, Malappuram district and across the state of Kerala, India, we are committed to safeguarding the privacy and confidential personal data of our customers, website visitors, and registered service providers.
        </p>

        <h3 className="text-base font-bold text-slate-900">1. Information We Collect</h3>
        <p>We collect only necessary information required to facilitate local service connections:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Customer Contact Data:</strong> Name, phone number, email address, service location address, and booking notes.</li>
          <li><strong>Provider Verification Data:</strong> Government ID credentials (Aadhaar, Electrical Licensing Board Wireman License, ITI certificates, trade registration).</li>
          <li><strong>Transactional Metadata:</strong> Booking reference IDs, payment status, transaction reference numbers, and customer ratings/reviews.</li>
        </ul>

        <h3 className="text-base font-bold text-slate-900">2. Security of Payment Information</h3>
        <p>
          We strictly follow payment gateway tokenization standards. We <strong>never store complete credit or debit card numbers, CVVs, or bank account passwords</strong> on our servers. All online transactions are processed through RBI-authorized payment aggregators (such as Razorpay).
        </p>

        <h3 className="text-base font-bold text-slate-900">3. Data Sharing & Disclosure</h3>
        <p>
          Customer addresses and phone numbers are shared strictly with the assigned service provider for the purpose of fulfilling the specific service appointment. We do not sell, rent, or monetize your contact information to third-party telemarketers.
        </p>

        <h3 className="text-base font-bold text-slate-900">4. Contact Grievance Officer</h3>
        <p>
          For privacy concerns or data correction requests in Malappuram district, please contact our Privacy Officer at <code>privacy@keralaservicehub.com</code> or write to our pilot office in Changuvetty, Kottakkal, Kerala - 676503.
        </p>
      </div>

    </div>
  );
};
