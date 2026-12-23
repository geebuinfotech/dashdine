import { useState } from 'react';
import { X, ShoppingBag, Hash, Clock } from 'lucide-react';

interface AggregatorSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (aggregator: AggregatorDetails) => void;
}

export interface AggregatorDetails {
  name: string;
  orderId: string;
  pickupTime: string;
  priceMultiplier: number;
  logo?: string;
}

export default function AggregatorSelectionModal({ isOpen, onClose, onSelect }: AggregatorSelectionModalProps) {
  const [selectedAggregator, setSelectedAggregator] = useState('');
  const [orderId, setOrderId] = useState('');
  const [pickupTime, setPickupTime] = useState('');

  if (!isOpen) return null;

  // Mock aggregators with pricing multipliers
  const aggregators = [
    { 
      id: 'talabat',
      name: 'Talabat', 
      priceMultiplier: 1.15,
      color: 'bg-orange-500',
      description: '+15% pricing'
    },
    { 
      id: 'careem',
      name: 'Careem', 
      priceMultiplier: 1.12,
      color: 'bg-green-600',
      description: '+12% pricing'
    },
    { 
      id: 'zomato',
      name: 'Zomato', 
      priceMultiplier: 1.18,
      color: 'bg-red-500',
      description: '+18% pricing'
    },
    { 
      id: 'deliveroo',
      name: 'Deliveroo', 
      priceMultiplier: 1.20,
      color: 'bg-teal-500',
      description: '+20% pricing'
    },
    { 
      id: 'noon',
      name: 'Noon Food', 
      priceMultiplier: 1.10,
      color: 'bg-yellow-500',
      description: '+10% pricing'
    },
    { 
      id: 'uber',
      name: 'Uber Eats', 
      priceMultiplier: 1.17,
      color: 'bg-black',
      description: '+17% pricing'
    }
  ];

  const handleSubmit = () => {
    if (!selectedAggregator || !orderId || !pickupTime) {
      alert('Please fill in all fields');
      return;
    }

    const aggregator = aggregators.find(a => a.id === selectedAggregator);
    if (aggregator) {
      onSelect({
        name: aggregator.name,
        orderId,
        pickupTime,
        priceMultiplier: aggregator.priceMultiplier
      });
      // Reset form
      setSelectedAggregator('');
      setOrderId('');
      setPickupTime('');
    }
  };

  // Generate time slots (current time + 15 min intervals for next 2 hours)
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    for (let i = 0; i < 8; i++) {
      const time = new Date(now.getTime() + (i * 15 * 60000));
      const hours = time.getHours().toString().padStart(2, '0');
      const minutes = time.getMinutes().toString().padStart(2, '0');
      slots.push(`${hours}:${minutes}`);
    }
    return slots;
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-white border-b border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-dd-text mb-1 flex items-center gap-2">
              <ShoppingBag className="w-7 h-7" />
              Online Aggregator Order
            </h2>
            <p className="text-dd-muted">Select aggregator and enter order details</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-dd-muted" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Aggregator Selection */}
          <div>
            <h3 className="text-sm font-semibold text-dd-text mb-3">Select Aggregator</h3>
            <div className="grid grid-cols-3 gap-3">
              {aggregators.map((aggregator) => {
                const isSelected = selectedAggregator === aggregator.id;
                return (
                  <button
                    key={aggregator.id}
                    onClick={() => setSelectedAggregator(aggregator.id)}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? 'border-dd-saffron bg-dd-saffron/5 shadow-lg'
                        : 'border-dd-border bg-white hover:border-dd-saffron/50 hover:shadow'
                    }`}
                    style={{ minHeight: '56px' }}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-12 h-12 ${aggregator.color} rounded-xl flex items-center justify-center`}>
                        <ShoppingBag className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-dd-text">{aggregator.name}</div>
                        <div className="text-xs text-dd-muted">{aggregator.description}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Details Form */}
          {selectedAggregator && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 sm:p-6 space-y-4">
              <h3 className="text-sm font-semibold text-dd-text mb-3">Order Details</h3>

              {/* Aggregator Order ID */}
              <div>
                <label className="block text-sm font-medium text-dd-text mb-2 flex items-center gap-2">
                  <Hash className="w-4 h-4 text-blue-600" />
                  Aggregator Order ID
                  <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g., TLB-2024-12345"
                  className="w-full px-4 py-3 bg-white border-2 border-blue-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron focus:border-transparent"
                  style={{ minHeight: '52px' }}
                />
              </div>

              {/* Pickup Time */}
              <div>
                <label className="block text-sm font-medium text-dd-text mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  Estimated Pickup Time
                  <span className="text-red-600">*</span>
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-blue-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron focus:border-transparent"
                  style={{ minHeight: '52px' }}
                >
                  <option value="">Select pickup time</option>
                  {generateTimeSlots().map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              {/* Pricing Info */}
              <div className="bg-white border border-blue-300 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-dd-muted">Pricing Multiplier</div>
                    <div className="text-sm font-semibold text-dd-text">
                      {aggregators.find(a => a.id === selectedAggregator)?.name} Rates
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl sm:text-2xl font-bold text-dd-navy">
                      {((aggregators.find(a => a.id === selectedAggregator)?.priceMultiplier || 1) * 100 - 100).toFixed(0)}%
                    </div>
                    <div className="text-xs text-green-600">markup applied</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors font-semibold whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedAggregator || !orderId || !pickupTime}
            className="px-8 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Continue to Order
          </button>
        </div>
      </div>
    </div>
  );
}
