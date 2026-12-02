import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CreditCard, 
  Smartphone, 
  Landmark, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  AlertCircle,
  QrCode,
  Sparkles
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  bookingId: string;
  serviceName: string;
  providerName: string;
  onPaymentSuccess: (details: { method: 'UPI' | 'Card' | 'NetBanking' | 'Cash on Service'; transactionId: string }) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  amount,
  bookingId,
  serviceName,
  providerName,
  onPaymentSuccess
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'Cash on Service'>('UPI');
  const [upiId, setUpiId] = useState('priya.nair@okhdfcbank');
  const [cardHolder, setCardHolder] = useState('Priya Nair');
  const [cardNumber, setCardNumber] = useState('4532 8900 1234 5678');
  const [cardExpiry, setCardExpiry] = useState('11/28');
  const [cardCvv, setCardCvv] = useState('890');
  const [selectedBank, setSelectedBank] = useState('Federal Bank');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedTxnId, setGeneratedTxnId] = useState('');

  if (!isOpen) return null;

  const handlePayNow = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const txnId = `pay_rzp_test_${Math.floor(1000000 + Math.random() * 9000000)}`;
      setGeneratedTxnId(txnId);
      setIsProcessing(false);
      setIsSuccess(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setTimeout(() => {
        onPaymentSuccess({
          method: selectedMethod,
          transactionId: txnId
        });
        setIsSuccess(false);
        onClose();
      }, 2200);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-zinc-200 overflow-hidden animate-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="bg-black text-white p-5 flex items-center justify-between border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-1.5 text-lime-400 text-xs font-black tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              <span>Razorpay Test Gateway Simulator</span>
            </div>
            <h3 className="text-lg font-extrabold mt-1 text-white">Kerala Service Hub Checkout</h3>
            <p className="text-xs text-zinc-400 font-mono">Ref: {bookingId}</p>
          </div>
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="text-zinc-400 hover:text-white text-2xl font-bold p-1 leading-none"
          >
            &times;
          </button>
        </div>

        {/* Success Overlay */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-lime-400 text-black rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-extrabold text-black">Payment Successful!</h4>
            <p className="text-xs text-zinc-600">
              Amount of <strong>₹{amount}</strong> paid securely for {serviceName}.
            </p>
            <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 text-xs font-mono text-black font-bold">
              Txn ID: {generatedTxnId}
            </div>
            <p className="text-[11px] text-lime-600 font-black animate-pulse">
              Updating your booking status...
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Price Summary Card */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-black font-extrabold">{serviceName}</p>
                <p className="text-xs text-zinc-500">Provider: {providerName}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block font-medium">Total Due</span>
                <span className="text-2xl font-black text-black">₹{amount}</span>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-zinc-100 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSelectedMethod('UPI')}
                className={`py-2 px-1 rounded-lg text-center transition-all ${
                  selectedMethod === 'UPI'
                    ? 'bg-black text-lime-400 shadow-sm font-black'
                    : 'text-zinc-600 hover:text-black'
                }`}
              >
                <Smartphone className="w-4 h-4 mx-auto mb-1 text-lime-400" />
                <span>UPI</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMethod('Card')}
                className={`py-2 px-1 rounded-lg text-center transition-all ${
                  selectedMethod === 'Card'
                    ? 'bg-black text-lime-400 shadow-sm font-black'
                    : 'text-zinc-600 hover:text-black'
                }`}
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-lime-400" />
                <span>Cards</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMethod('NetBanking')}
                className={`py-2 px-1 rounded-lg text-center transition-all ${
                  selectedMethod === 'NetBanking'
                    ? 'bg-black text-lime-400 shadow-sm font-black'
                    : 'text-zinc-600 hover:text-black'
                }`}
              >
                <Landmark className="w-4 h-4 mx-auto mb-1 text-lime-400" />
                <span>NetBank</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMethod('Cash on Service')}
                className={`py-2 px-1 rounded-lg text-center transition-all ${
                  selectedMethod === 'Cash on Service'
                    ? 'bg-black text-lime-400 shadow-sm font-black'
                    : 'text-zinc-600 hover:text-black'
                }`}
              >
                <Lock className="w-4 h-4 mx-auto mb-1 text-lime-400" />
                <span>Cash/COD</span>
              </button>
            </div>

            {/* Method Inputs */}
            {selectedMethod === 'UPI' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-zinc-700">Enter VPA / UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                  placeholder="name@okhdfcbank or @upi"
                />

                <div className="flex items-center gap-2 pt-1 text-[11px] text-zinc-500">
                  <span className="font-semibold text-black">Supported:</span>
                  <span className="px-2 py-0.5 bg-zinc-100 rounded text-black font-medium">GPay</span>
                  <span className="px-2 py-0.5 bg-zinc-100 rounded text-black font-medium">PhonePe</span>
                  <span className="px-2 py-0.5 bg-zinc-100 rounded text-black font-medium">Paytm</span>
                  <span className="px-2 py-0.5 bg-zinc-100 rounded text-black font-medium">BHIM</span>
                </div>
              </div>
            )}

            {selectedMethod === 'Card' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">Card Number (RuPay/Visa/Mastercard)</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 text-xs font-mono focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 mb-1">Expiry</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs font-mono focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 mb-1">CVV (Test)</label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs font-mono focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'NetBanking' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-zinc-700">Select Kerala / National Bank</label>
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
                >
                  <option value="Federal Bank">Federal Bank (Aluva, Kerala)</option>
                  <option value="South Indian Bank">South Indian Bank (Thrissur)</option>
                  <option value="Kerala Gramin Bank">Kerala Gramin Bank (Malappuram)</option>
                  <option value="State Bank of India">State Bank of India</option>
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="Canara Bank">Canara Bank</option>
                </select>
              </div>
            )}

            {selectedMethod === 'Cash on Service' && (
              <div className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl text-xs text-zinc-800 leading-relaxed">
                Pay directly to your verified technician <strong>{providerName}</strong> in cash or via their on-spot UPI QR code upon satisfactory completion of work.
              </div>
            )}

            {/* Test Mode Note */}
            <div className="flex items-center gap-2 p-2.5 bg-zinc-50 rounded-xl text-[11px] text-zinc-600 border border-zinc-200">
              <Lock className="w-3.5 h-3.5 text-lime-600 flex-shrink-0" />
              <span>
                <strong>Test Sandbox Mode:</strong> Real card/UPI funds are not charged. Simulates payment confirmation.
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="flex-1 py-3 px-4 rounded-xl border border-zinc-300 text-xs font-bold text-black hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePayNow}
                disabled={isProcessing}
                className="flex-1 py-3 px-4 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-black shadow-lg shadow-lime-400/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:scale-[1.02]"
              >
                {isProcessing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Pay ₹{amount}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
