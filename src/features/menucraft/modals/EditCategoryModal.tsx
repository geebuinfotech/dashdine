import { X, Check } from 'lucide-react';
import { useState } from 'react';

interface EditCategoryModalProps {
  category?: {
    id: string;
    name: string;
    localName?: string;
    visibility: {
      pos: boolean;
      qr: boolean;
      delivery: boolean;
      aggregator: boolean;
    };
    enableSchedule: boolean;
  };
  onClose: () => void;
  onSave: (categoryData: any) => void;
}

export default function EditCategoryModal({ category, onClose, onSave }: EditCategoryModalProps) {
  const [categoryName, setCategoryName] = useState(category?.name || '');
  const [localName, setLocalName] = useState(category?.localName || '');
  const [visibility, setVisibility] = useState(category?.visibility || {
    pos: true,
    qr: true,
    delivery: true,
    aggregator: false
  });
  const [enableSchedule, setEnableSchedule] = useState(category?.enableSchedule || false);

  const handleSubmit = () => {
    const categoryData = {
      name: categoryName,
      localName,
      visibility,
      enableSchedule
    };
    onSave(categoryData);
    onClose();
  };

  const isValid = categoryName.trim() !== '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-start justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Category Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Card/Basics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-text font-medium mb-2">
                  Category Name <span className="text-dd-danger">*</span>
                </label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="e.g., Starters, Mains, Beverages"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-text font-medium mb-2">
                  Local Name <span className="text-dd-muted">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  placeholder="e.g., المقبلات, الأطباق الرئيسية"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/Visibility */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Visibility</h3>
            <p className="text-sm text-dd-muted mb-4">Control where this category appears</p>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={visibility.pos}
                    onChange={(e) => setVisibility({ ...visibility, pos: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Show on POS</div>
                    <div className="text-xs text-dd-muted">ServePOS terminals</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={visibility.qr}
                    onChange={(e) => setVisibility({ ...visibility, qr: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Show on QR Menu</div>
                    <div className="text-xs text-dd-muted">Digital QR ordering</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={visibility.delivery}
                    onChange={(e) => setVisibility({ ...visibility, delivery: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Show on Delivery</div>
                    <div className="text-xs text-dd-muted">Direct delivery orders</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={visibility.aggregator}
                    onChange={(e) => setVisibility({ ...visibility, aggregator: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Show on Aggregator</div>
                    <div className="text-xs text-dd-muted">Talabat, Deliveroo, Zomato</div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Card/Schedule */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
              <div className="min-w-0">
                <h3 className="text-dd-text font-semibold">Schedule</h3>
                <p className="text-sm text-dd-muted">Control when this category is available</p>
              </div>
              <button
                onClick={() => setEnableSchedule(!enableSchedule)}
                className={`flex-shrink-0 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enableSchedule ? 'bg-dd-saffron' : 'bg-gray-300'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  enableSchedule ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>

            {enableSchedule && (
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

                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Date Range (Optional)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-dd-muted mb-1">Start Date</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1">End Date</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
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
            onClick={handleSubmit}
            disabled={!isValid}
            className={`whitespace-nowrap flex-1 px-8 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              isValid
                ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Save Category
          </button>
        </div>
      </div>
    </div>
  );
}
