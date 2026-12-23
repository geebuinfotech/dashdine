import { useState } from 'react';
import { X, Trash2, CreditCard, Building2 } from 'lucide-react';

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState('saved-card');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [autoRenew, setAutoRenew] = useState(true);

  const cartItems = [
    {
      id: '1',
      name: 'InsightX Module',
      description: 'BI & Analytics',
      price: 49,
      cycle: 'monthly'
    },
    {
      id: '2',
      name: 'Plan Upgrade: Pro → Enterprise',
      description: 'Effective immediately',
      price: 250,
      cycle: 'one-time'
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const discount = 0;
  const tax = subtotal * 0.05; // 5% VAT
  const totalToday = subtotal - discount + tax;
  const recurringTotal = 49; // Recurring monthly

  const handlePayment = () => {
    console.log('Processing payment...');
    // Show success and close
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal Checkout */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl mx-4 overflow-y-auto xl:overflow-hidden max-h-[90vh] flex flex-col xl:flex-row">
        {/* Left/Cart */}
        <div className="flex-none xl:flex-1 flex flex-col min-w-0">
          <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
            <h2 className="text-xl text-dd-text font-semibold">Checkout</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {/* Card/CartItems */}
            <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-dd-border">
                <h3 className="text-dd-text font-medium">Cart Items</h3>
              </div>
              <div className="divide-y divide-dd-border">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-dd-text font-medium mb-1">{item.name}</h4>
                        <p className="text-xs text-dd-muted mb-2">{item.description}</p>
                        <div className="flex items-center gap-2">
                          <select
                            defaultValue={item.cycle}
                            className="px-2 py-1 bg-white border border-dd-border rounded-lg text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          >
                            <option value="monthly">Monthly</option>
                            <option value="annual">Annual</option>
                            <option value="one-time">One-time</option>
                          </select>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg text-dd-text font-bold mb-1">AED {item.price}</div>
                        <button className="p-1 hover:bg-dd-danger/10 rounded transition-colors">
                          <Trash2 className="w-4 h-4 text-dd-danger" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/Proration */}
            <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
              <h3 className="text-dd-text font-medium mb-2">Proration</h3>
              <p className="text-sm text-dd-muted">
                Proration based on 12 remaining days in current billing period. 
                You'll be credited AED 125 towards this purchase.
              </p>
            </div>

            {/* Card/Totals */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dd-muted">Subtotal</span>
                  <span className="text-dd-text">AED {subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-dd-muted">Discount</span>
                    <span className="text-dd-success">-AED {discount}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dd-muted">VAT (5%)</span>
                  <span className="text-dd-text">AED {tax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-dd-border">
                  <span className="text-dd-text font-medium">Total Today</span>
                  <span className="text-xl sm:text-2xl text-dd-text font-bold">AED {totalToday.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                  <span className="text-dd-muted text-sm">Recurring (monthly)</span>
                  <span className="text-dd-text font-medium">AED {recurringTotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right/Payment */}
        <div className="w-full xl:w-[400px] bg-gray-50 border-t xl:border-t-0 xl:border-l border-dd-border flex flex-col flex-shrink-0">
          <div className="px-4 sm:px-6 py-5 border-b border-dd-border bg-white">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors ml-auto block"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {/* Card/PaymentMethod */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Payment Method</h3>
              <div className="space-y-3">
                <label
                  className={`flex items-start gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'saved-card'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="saved-card"
                    checked={paymentMethod === 'saved-card'}
                    onChange={() => setPaymentMethod('saved-card')}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard className="w-4 h-4 text-dd-muted" />
                      <span className="text-sm text-dd-text font-medium">Saved Card</span>
                    </div>
                    <p className="text-xs text-dd-muted">•••• •••• •••• 4242</p>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'new-card'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="new-card"
                    checked={paymentMethod === 'new-card'}
                    onChange={() => setPaymentMethod('new-card')}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-dd-muted" />
                      <span className="text-sm text-dd-text font-medium">New Card</span>
                    </div>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'bank-transfer'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank-transfer"
                    checked={paymentMethod === 'bank-transfer'}
                    onChange={() => setPaymentMethod('bank-transfer')}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-dd-muted" />
                      <span className="text-sm text-dd-text font-medium">Bank Transfer</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Card/NewCardForm */}
            {paymentMethod === 'new-card' && (
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Card Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Name on Card</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Card/BillingDetails */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Billing Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Company Name</label>
                  <input
                    type="text"
                    defaultValue="Main Branch"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">TRN / VAT Number</label>
                  <input
                    type="text"
                    placeholder="100123456700003"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Billing Email</label>
                  <input
                    type="email"
                    defaultValue="billing@mainbranch.ae"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>

            {/* Card/Consent */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <div className="space-y-3">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">
                    I agree to the <a href="#" className="text-dd-saffron hover:underline">Terms of Service</a> and{' '}
                    <a href="#" className="text-dd-saffron hover:underline">Privacy Policy</a>
                  </span>
                </label>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRenew}
                    onChange={(e) => setAutoRenew(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">
                    Enable auto-renewal for recurring subscriptions
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Footer/Actions */}
          <div className="p-4 sm:p-6 bg-white border-t border-dd-border space-y-2">
            <button
              onClick={handlePayment}
              disabled={!agreeTerms}
              className={`w-full px-6 py-3 rounded-xl font-medium transition-colors ${
                agreeTerms
                  ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Pay & Activate — AED {totalToday.toFixed(2)}
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 text-dd-muted hover:text-dd-text transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
