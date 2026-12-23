import { X, Check, DollarSign, Eye, Settings, Clock } from 'lucide-react';
import { useState } from 'react';

interface BulkEditModalProps {
  selectedItemsCount: number;
  onClose: () => void;
  onApply: (changes: any) => void;
}

export default function BulkEditModal({ selectedItemsCount, onClose, onApply }: BulkEditModalProps) {
  const [activeTab, setActiveTab] = useState<'price' | 'visibility' | 'modifiers' | 'schedule'>('price');

  // Price tab state
  const [priceChangeMode, setPriceChangeMode] = useState<'percent' | 'amount' | 'fixed'>('percent');
  const [priceValue, setPriceValue] = useState('');
  const [roundToNearest, setRoundToNearest] = useState(false);
  const [roundingStep, setRoundingStep] = useState(0.5);
  const [applyToChannels, setApplyToChannels] = useState(false);
  const [channelPricing, setChannelPricing] = useState({
    pos: true,
    qr: true,
    delivery: true,
    aggregator: false
  });

  // Visibility tab state
  const [visibility, setVisibility] = useState({
    pos: true,
    qr: true,
    delivery: true,
    aggregator: false
  });

  // Schedule tab state
  const [applySchedule, setApplySchedule] = useState(false);

  const handleApply = () => {
    const changes: any = {};

    if (activeTab === 'price') {
      changes.price = {
        mode: priceChangeMode,
        value: Number(priceValue),
        roundToNearest,
        roundingStep,
        applyToChannels,
        channels: applyToChannels ? channelPricing : null
      };
    } else if (activeTab === 'visibility') {
      changes.visibility = visibility;
    } else if (activeTab === 'schedule') {
      changes.schedule = {
        enabled: applySchedule
      };
    }

    onApply(changes);
    onClose();
  };

  const isValid = selectedItemsCount > 0 && (
    (activeTab === 'price' && priceValue !== '') ||
    activeTab === 'visibility' ||
    activeTab === 'modifiers' ||
    activeTab === 'schedule'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-start justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold mb-1">Bulk Edit</h2>
            <p className="text-sm text-dd-muted">{selectedItemsCount} items selected</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-dd-border">
          <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('price')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'price'
                  ? 'border-dd-saffron text-dd-saffron'
                  : 'border-transparent text-dd-muted hover:text-dd-text'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              Price
            </button>
            <button
              onClick={() => setActiveTab('visibility')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'visibility'
                  ? 'border-dd-saffron text-dd-saffron'
                  : 'border-transparent text-dd-muted hover:text-dd-text'
              }`}
            >
              <Eye className="w-4 h-4" />
              Visibility
            </button>
            <button
              onClick={() => setActiveTab('modifiers')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'modifiers'
                  ? 'border-dd-saffron text-dd-saffron'
                  : 'border-transparent text-dd-muted hover:text-dd-text'
              }`}
            >
              <Settings className="w-4 h-4" />
              Assign Modifiers
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'schedule'
                  ? 'border-dd-saffron text-dd-saffron'
                  : 'border-transparent text-dd-muted hover:text-dd-text'
              }`}
            >
              <Clock className="w-4 h-4" />
              Schedule
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* Tab/Price */}
          {activeTab === 'price' && (
            <div className="space-y-5">
              {/* Price Change Mode */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-semibold mb-4">Price Change</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">Mode</label>
                    <div className="grid grid-cols-3 gap-3">
                      <label
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          priceChangeMode === 'percent'
                            ? 'border-dd-saffron bg-dd-saffron/5'
                            : 'border-dd-border hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="priceMode"
                          checked={priceChangeMode === 'percent'}
                          onChange={() => setPriceChangeMode('percent')}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <div className="text-sm text-dd-text font-medium">Percentage %</div>
                      </label>

                      <label
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          priceChangeMode === 'amount'
                            ? 'border-dd-saffron bg-dd-saffron/5'
                            : 'border-dd-border hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="priceMode"
                          checked={priceChangeMode === 'amount'}
                          onChange={() => setPriceChangeMode('amount')}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <div className="text-sm text-dd-text font-medium">Amount AED</div>
                      </label>

                      <label
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          priceChangeMode === 'fixed'
                            ? 'border-dd-saffron bg-dd-saffron/5'
                            : 'border-dd-border hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="priceMode"
                          checked={priceChangeMode === 'fixed'}
                          onChange={() => setPriceChangeMode('fixed')}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <div className="text-sm text-dd-text font-medium">Set Fixed</div>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">
                      Value {priceChangeMode === 'percent' && '(%)'} {priceChangeMode !== 'percent' && '(AED)'}
                    </label>
                    <input
                      type="number"
                      value={priceValue}
                      onChange={(e) => setPriceValue(e.target.value)}
                      step={priceChangeMode === 'percent' ? '1' : '0.5'}
                      placeholder={
                        priceChangeMode === 'percent' ? 'e.g., 10 for +10%' :
                        priceChangeMode === 'amount' ? 'e.g., 5 for +AED 5' :
                        'e.g., 25 for AED 25'
                      }
                      className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                    {priceChangeMode !== 'fixed' && (
                      <p className="text-xs text-dd-muted mt-1">
                        Use negative values to decrease (e.g., -10)
                      </p>
                    )}
                  </div>

                  <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                    <div>
                      <div className="text-sm text-dd-text font-medium">Round to nearest</div>
                      <div className="text-xs text-dd-muted">Round final prices to clean values</div>
                    </div>
                    <button
                      onClick={() => setRoundToNearest(!roundToNearest)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        roundToNearest ? 'bg-dd-saffron' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        roundToNearest ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </label>

                  {roundToNearest && (
                    <div className="ml-3">
                      <label className="block text-sm text-dd-text font-medium mb-2">Rounding Step</label>
                      <select
                        value={roundingStep}
                        onChange={(e) => setRoundingStep(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value={0.5}>0.50 AED</option>
                        <option value={1}>1.00 AED</option>
                        <option value={5}>5.00 AED</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* Channel Pricing */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h3 className="text-dd-text font-semibold min-w-0">Apply to Channels</h3>
                  <button
                    onClick={() => setApplyToChannels(!applyToChannels)}
                    className={`flex-shrink-0 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      applyToChannels ? 'bg-dd-saffron' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      applyToChannels ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                {applyToChannels && (
                  <div className="space-y-2 pt-3 border-t border-dd-border">
                    {Object.entries(channelPricing).map(([channel, enabled]) => (
                      <label key={channel} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) => setChannelPricing({ ...channelPricing, [channel]: e.target.checked })}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                        />
                        <span className="text-sm text-dd-text font-medium capitalize">{channel}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab/Visibility */}
          {activeTab === 'visibility' && (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-semibold mb-4">Channel Visibility</h3>
                <p className="text-sm text-dd-muted mb-4">Control where selected items appear</p>
                <div className="space-y-3">
                  {Object.entries(visibility).map(([channel, enabled]) => (
                    <label key={channel} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) => setVisibility({ ...visibility, [channel]: e.target.checked })}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                        />
                        <div>
                          <div className="text-sm text-dd-text font-medium capitalize">
                            Show on {channel === 'pos' ? 'POS' : channel === 'qr' ? 'QR Menu' : channel}
                          </div>
                          <div className="text-xs text-dd-muted">
                            {channel === 'pos' && 'ServePOS terminals'}
                            {channel === 'qr' && 'Digital QR ordering'}
                            {channel === 'delivery' && 'Direct delivery orders'}
                            {channel === 'aggregator' && 'Talabat, Deliveroo, Zomato'}
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab/Modifiers */}
          {activeTab === 'modifiers' && (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-dd-border p-4 text-center py-12">
                <Settings className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
                <h3 className="text-lg text-dd-text font-semibold mb-1">Assign Modifier Groups</h3>
                <p className="text-sm text-dd-muted mb-4">
                  Attach modifier groups to {selectedItemsCount} selected items
                </p>
                <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium whitespace-nowrap">
                  Select Modifier Groups
                </button>
              </div>
            </div>
          )}

          {/* Tab/Schedule */}
          {activeTab === 'schedule' && (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <div className="min-w-0">
                    <h3 className="text-dd-text font-semibold">Apply Schedule</h3>
                    <p className="text-sm text-dd-muted">Control when items are available</p>
                  </div>
                  <button
                    onClick={() => setApplySchedule(!applySchedule)}
                    className={`flex-shrink-0 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      applySchedule ? 'bg-dd-saffron' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      applySchedule ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                {applySchedule && (
                  <div className="space-y-4 pt-3 border-t border-dd-border">
                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Time Windows</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-dd-muted mb-1">From</label>
                          <input
                            type="time"
                            className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            defaultValue="00:00"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-dd-muted mb-1">To</label>
                          <input
                            type="time"
                            className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            defaultValue="23:59"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Active Days</label>
                      <div className="grid grid-cols-7 gap-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                          <button
                            key={day}
                            className="px-2 py-2 bg-dd-saffron/10 text-dd-saffron border-2 border-dd-saffron rounded-lg text-xs font-medium hover:bg-dd-saffron hover:text-white transition-colors whitespace-nowrap"
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal/Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center gap-3 flex-shrink-0 max-sm:flex-wrap">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm text-dd-text hover:bg-gray-100 rounded-lg transition-colors font-medium whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={!isValid}
            className={`whitespace-nowrap flex-1 px-8 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              isValid
                ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Apply to {selectedItemsCount} Items
          </button>
        </div>
      </div>
    </div>
  );
}
