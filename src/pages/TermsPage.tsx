import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">Terms & Conditions</h1>
        <p className="text-xs text-slate-500 mt-1">Kerala Service Hub • Applicable across Kerala, India</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 space-y-5 leading-relaxed">
        <p>
          Welcome to <strong>Kerala Service Hub</strong>. By accessing or using our marketplace platform in Kottakkal, Malappuram or other Kerala districts, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <h3 className="text-base font-bold text-slate-900">1. Nature of the Two-Sided Platform</h3>
        <p>
          Kerala Service Hub operates as a technology facilitator connecting independent local service professionals with customers seeking home, vehicle, and construction trade assistance. While all providers undergo credential verification, providers act as independent contractors.
        </p>

        <h3 className="text-base font-bold text-slate-900">2. Booking, Pricing & Commission</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Starting prices indicated on the website represent initial inspection fees or standard baseline estimates.</li>
          <li>Final pricing for complex works (such as replacement spare parts, copper pipes, or custom timber) will be quoted transparently on-site before work commences.</li>
          <li>Platform commissions are automatically calculated and deducted from the provider's earnings without imposing hidden fees on the consumer.</li>
        </ul>

        <h3 className="text-base font-bold text-slate-900">3. Customer Conduct</h3>
        <p>
          Customers must ensure a safe and respectful working environment for technicians visiting their residences in Kottakkal and provide accurate site location instructions.
        </p>

        <h3 className="text-base font-bold text-slate-900">4. Limitation of Liability</h3>
        <p>
          Kerala Service Hub provides customer dispute assistance and resolution mediation via our official grievance ticketing system (`KSH-CMP`).
        </p>
      </div>

    </div>
  );
};
