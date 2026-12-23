import { X } from 'lucide-react';
import { useState } from 'react';

interface AddAttributeValueModalProps {
  attribute: any;
  onClose: () => void;
  onSave: (value: any) => void;
}

export default function AddAttributeValueModal({ attribute, onClose, onSave }: AddAttributeValueModalProps) {
  const [valueName, setValueName] = useState('');
  const [valueCode, setValueCode] = useState('');
  const [sortOrder, setSortOrder] = useState(attribute.values.length + 1);

  const handleSave = () => {
    if (!valueName.trim()) return;

    const newValue = {
      name: valueName,
      code: valueCode || valueName.substring(0, 3).toUpperCase(),
      sort: sortOrder,
      isDefault: false,
      active: true,
      useInVariantName: true,
      useInSKU: true
    };

    onSave(newValue);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Add {attribute.name} Value</h2>
            <p className="text-sm text-dd-muted mt-1">Define a new value for this attribute</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-dd-text font-medium mb-2">Value Name *</label>
            <input
              type="text"
              value={valueName}
              onChange={(e) => setValueName(e.target.value)}
              placeholder="e.g., Large"
              className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
          <div>
            <label className="block text-dd-text font-medium mb-2">Value Code</label>
            <input
              type="text"
              value={valueCode}
              onChange={(e) => setValueCode(e.target.value)}
              placeholder="e.g., L"
              className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
          <div>
            <label className="block text-dd-text font-medium mb-2">Sort Order</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-dd-border flex justify-end gap-3 bg-gray-50 max-2xl:flex-wrap">
          <button onClick={onClose} className="px-5 py-2.5 text-dd-text hover:bg-white border border-dd-border rounded-lg transition-colors font-medium whitespace-nowrap">
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!valueName.trim()}
            className={`whitespace-nowrap px-5 py-2.5 rounded-lg transition-colors font-medium ${valueName.trim() ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover' : 'bg-gray-200 text-dd-muted cursor-not-allowed'}`}
          >
            Add Value
          </button>
        </div>
      </div>
    </div>
  );
}
