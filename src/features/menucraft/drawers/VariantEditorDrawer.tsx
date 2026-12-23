import { X } from 'lucide-react';
import { useState } from 'react';

export default function VariantEditorDrawer({ variant, attributes, onClose, onSave }: any) {
  const [price, setPrice] = useState(variant.price || 0);
  const [sku, setSku] = useState(variant.sku || '');

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl animate-slide-in-right overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Edit Variant</h2>
            <p className="text-sm text-dd-muted mt-1">{variant.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
            <h3 className="text-dd-text font-semibold mb-4">Identity</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-dd-text font-medium mb-2">SKU</label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
            <h3 className="text-dd-text font-semibold mb-4">Pricing</h3>
            <div>
              <label className="block text-dd-text font-medium mb-2">Base Price (AED)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                step="0.50"
                className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 px-4 sm:px-6 py-4 border-t border-dd-border flex justify-end gap-3 max-2xl:flex-wrap">
          <button onClick={onClose} className="px-5 py-2.5 text-dd-text hover:bg-white border border-dd-border rounded-lg transition-colors font-medium whitespace-nowrap">
            Cancel
          </button>
          <button 
            onClick={() => onSave({ ...variant, price, sku })}
            className="px-5 py-2.5 bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover rounded-lg transition-colors font-medium whitespace-nowrap"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
