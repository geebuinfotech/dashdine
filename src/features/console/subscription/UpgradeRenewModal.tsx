import { useState } from 'react';
import { X, Check } from 'lucide-react';

interface UpgradeRenewModalProps {
  onClose: () => void;
  onCheckout: () => void;
}

export default function UpgradeRenewModal({ onClose, onCheckout }: UpgradeRenewModalProps) {
  const [billingCycle, setBillingCycle] = useState('annual');
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      monthlyPrice: 'AED 149',
      annualPrice: 'AED 1,499',
      includes: ['1 Terminal', 'ServePOS', 'Basic Reports', 'Email Support']
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 'AED 249',
      annualPrice: 'AED 2,499',
      includes: ['5 Terminals', 'ServePOS + KitchView + StockIQ', 'Advanced Reports', 'Priority Support', 'Multi-outlet ready']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: 'AED 499',
      annualPrice: 'AED 4,999',
      includes: ['Unlimited Terminals', 'All Modules', 'Custom BI Dashboards', 'Dedicated Support', 'Multi-branch', 'API Access']
    }
  ];

  const currentPlan = plans.find(p => p.id === 'pro');
  const selectedPlanData = plans.find(p => p.id === selectedPlan);

  const calculateEstimate = () => {
    const price = billingCycle === 'monthly' ? 249 : 2499;
    const proration = -125; // Example proration
    const total = price + proration;
    return { price, proration, total, recurring: price };
  };

  const estimate = calculateEstimate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal UpgradeRenew */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Renew / Upgrade Subscription</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Card/CurrentPlan */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-dd-text font-medium mb-1">Current Plan</h3>
                <div className="text-xl sm:text-2xl text-dd-text font-bold mb-1">{currentPlan?.name}</div>
                <div className="text-sm text-dd-muted">Expires: Dec 31, 2024</div>
              </div>
              <span className="px-3 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                Active
              </span>
            </div>
          </div>

          {/* Card/ChooseCycle */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Billing Cycle</h3>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`relative flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  billingCycle === 'monthly'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/50'
                }`}
              >
                <input
                  type="radio"
                  name="billingCycle"
                  value="monthly"
                  checked={billingCycle === 'monthly'}
                  onChange={() => setBillingCycle('monthly')}
                  className="sr-only"
                />
                <div className="text-center">
                  <div className="text-sm text-dd-text font-medium">Monthly</div>
                  <div className="text-xs text-dd-muted">Pay as you go</div>
                </div>
              </label>
              <label
                className={`relative flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  billingCycle === 'annual'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/50'
                }`}
              >
                <input
                  type="radio"
                  name="billingCycle"
                  value="annual"
                  checked={billingCycle === 'annual'}
                  onChange={() => setBillingCycle('annual')}
                  className="sr-only"
                />
                <div className="text-center">
                  <div className="text-sm text-dd-text font-medium">Annual</div>
                  <div className="text-xs text-dd-success">Save 17%</div>
                </div>
                {billingCycle === 'annual' && (
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-dd-success text-white rounded-full text-xs font-medium">
                    Recommended
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Card/PlanOptions */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Choose Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedPlan === plan.id
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <h4 className="text-lg text-dd-text font-bold mb-2">{plan.name}</h4>
                  <div className="text-xl sm:text-2xl text-dd-text font-bold mb-1">
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                  </div>
                  <div className="text-xs text-dd-muted mb-4">
                    per {billingCycle === 'monthly' ? 'month' : 'year'}
                  </div>
                  <ul className="space-y-2">
                    {plan.includes.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-dd-text">
                        <Check className="w-3 h-3 text-dd-success flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Estimate */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-3">Estimate</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-dd-muted">Proration (12 days remaining)</span>
                <span className="text-dd-text">-AED {Math.abs(estimate.proration)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dd-text font-medium">Total Today</span>
                <span className="text-dd-text font-bold text-lg">AED {estimate.total}</span>
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-dd-info/20">
                <span className="text-dd-muted">Recurring ({billingCycle})</span>
                <span className="text-dd-text">AED {estimate.recurring}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={onCheckout}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
