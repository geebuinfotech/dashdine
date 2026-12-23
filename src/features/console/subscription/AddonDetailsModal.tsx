import { useState } from 'react';
import { X, Check, TrendingUp } from 'lucide-react';

interface AddonDetailsModalProps {
  addonId: string;
  onClose: () => void;
  onCheckout: () => void;
}

export default function AddonDetailsModal({ addonId, onClose, onCheckout }: AddonDetailsModalProps) {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [priceMetric, setPriceMetric] = useState('per-outlet');

  const addon = {
    id: 'insightx',
    name: 'InsightX',
    category: 'BI',
    description: 'Comprehensive business intelligence and analytics platform for F&B operations. Get deep insights into sales trends, food cost analysis, staff performance, and customer behavior.',
    monthlyPrice: 49,
    annualPrice: 499,
    features: [
      'Real-time sales dashboards',
      'Food cost percentage tracking',
      'Staff performance metrics',
      'Customer behavior analytics',
      'Menu item popularity reports',
      'Peak hours analysis',
      'Comparative outlet reports',
      'Export to Excel/PDF',
      'Custom report builder',
      'Automated email reports'
    ],
    requirements: [
      'ServePOS active subscription',
      'StockIQ recommended for cost analysis',
      'Minimum 30 days of transaction data'
    ]
  };

  const getPrice = () => {
    const basePrice = billingCycle === 'monthly' ? addon.monthlyPrice : addon.annualPrice;
    return basePrice;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddonDetails */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">{addon.name} — Details</h2>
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
          {/* Card/Hero */}
          <div className="bg-gradient-to-br from-dd-saffron/10 to-dd-info/10 border border-dd-saffron/20 rounded-xl p-4 sm:p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="w-12 h-12 bg-dd-saffron/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-dd-saffron" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl text-dd-text font-bold">{addon.name}</h3>
                  <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                    {addon.category}
                  </span>
                </div>
                <p className="text-dd-text">{addon.description}</p>
              </div>
            </div>
          </div>

          {/* Card/Pricing */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Pricing</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Billing Cycle</label>
                <select
                  value={billingCycle}
                  onChange={(e) => setBillingCycle(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="monthly">Monthly</option>
                  <option value="annual">Annual (Save 17%)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Price Metric</label>
                <select
                  value={priceMetric}
                  onChange={(e) => setPriceMetric(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="per-outlet">Per Outlet</option>
                  <option value="per-terminal">Per Terminal</option>
                  <option value="per-org">Per Organization</option>
                </select>
              </div>
            </div>
            <div className="p-4 bg-dd-saffron/5 border border-dd-saffron/20 rounded-xl">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl text-dd-text font-bold">AED {getPrice()}</span>
                <span className="text-dd-muted">
                  / {priceMetric.replace('per-', '')} / {billingCycle === 'monthly' ? 'month' : 'year'}
                </span>
              </div>
              <p className="text-xs text-dd-muted mt-2">
                Prorated for current billing period. Activates immediately.
              </p>
            </div>
          </div>

          {/* Card/Features */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">What you get</h3>
            <div className="grid grid-cols-2 gap-3">
              {addon.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-dd-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-dd-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Requirements */}
          <div className="bg-dd-warning/5 border border-dd-warning/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-3">Requirements</h3>
            <ul className="space-y-2">
              {addon.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-dd-text">
                  <div className="w-1.5 h-1.5 rounded-full bg-dd-warning mt-1.5 flex-shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card/Activation */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-2">Activation</h3>
            <p className="text-sm text-dd-text">
              This module activates immediately after payment. You'll receive setup instructions via email, 
              and the InsightX dashboard will appear in your main navigation within 5 minutes.
            </p>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Add to Cart
          </button>
          <button
            onClick={onCheckout}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
