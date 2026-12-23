import { X } from 'lucide-react';
import { useState } from 'react';

interface NewAttributeModalProps {
  onClose: () => void;
  onSave: (attribute: any) => void;
}

export default function NewAttributeModal({ onClose, onSave }: NewAttributeModalProps) {
  const [attributeName, setAttributeName] = useState('');
  const [localName, setLocalName] = useState('');
  const [type, setType] = useState<'dropdown' | 'color' | 'image' | 'text'>('dropdown');
  const [reusableInLibrary, setReusableInLibrary] = useState(true);
  const [allowMultiSelect, setAllowMultiSelect] = useState(false);
  const [useInSKU, setUseInSKU] = useState(true);
  const [useInVariantName, setUseInVariantName] = useState(true);

  const handleSave = () => {
    if (!attributeName.trim()) return;

    const newAttribute = {
      name: attributeName,
      localName,
      type,
      reusableInLibrary,
      allowMultiSelect,
      useInSKU,
      useInVariantName,
      values: []
    };

    onSave(newAttribute);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">New Attribute</h2>
            <p className="text-sm text-dd-muted mt-1">Create a new product attribute</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {/* Basics */}
          <div className="bg-gray-50 rounded-xl border border-dd-border p-5 mb-6">
            <h3 className="text-dd-text font-semibold mb-4">Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-dd-text font-medium mb-2">Attribute Name *</label>
                <input
                  type="text"
                  value={attributeName}
                  onChange={(e) => setAttributeName(e.target.value)}
                  placeholder="e.g., Size"
                  className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-dd-text font-medium mb-2">Local Name</label>
                <input
                  type="text"
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-dd-text font-medium mb-2">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="dropdown">Dropdown</option>
                  <option value="color">Color Swatch</option>
                  <option value="image">Image Swatch</option>
                  <option value="text">Text</option>
                </select>
              </div>
            </div>
          </div>

          {/* Usage Rules */}
          <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
            <h3 className="text-dd-text font-semibold mb-4">Usage Rules</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors">
                <div>
                  <div className="text-sm text-dd-text font-medium">Reusable in Library</div>
                  <div className="text-xs text-dd-muted">Save to library for reuse across items</div>
                </div>
                <input
                  type="checkbox"
                  checked={reusableInLibrary}
                  onChange={(e) => setReusableInLibrary(e.target.checked)}
                  className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors">
                <div>
                  <div className="text-sm text-dd-text font-medium">Allow Multi-Select</div>
                  <div className="text-xs text-dd-muted">Enable selecting multiple values</div>
                </div>
                <input
                  type="checkbox"
                  checked={allowMultiSelect}
                  onChange={(e) => setAllowMultiSelect(e.target.checked)}
                  className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors">
                <div>
                  <div className="text-sm text-dd-text font-medium">Use in SKU</div>
                  <div className="text-xs text-dd-muted">Include in SKU generation</div>
                </div>
                <input
                  type="checkbox"
                  checked={useInSKU}
                  onChange={(e) => setUseInSKU(e.target.checked)}
                  className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors">
                <div>
                  <div className="text-sm text-dd-text font-medium">Use in Variant Name</div>
                  <div className="text-xs text-dd-muted">Include in variant name generation</div>
                </div>
                <input
                  type="checkbox"
                  checked={useInVariantName}
                  onChange={(e) => setUseInVariantName(e.target.checked)}
                  className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 border-t border-dd-border flex justify-end gap-3 bg-gray-50 max-2xl:flex-wrap">
          <button onClick={onClose} className="px-5 py-2.5 text-dd-text hover:bg-white border border-dd-border rounded-lg transition-colors font-medium whitespace-nowrap">
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!attributeName.trim()}
            className={`whitespace-nowrap px-5 py-2.5 rounded-lg transition-colors font-medium ${attributeName.trim() ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover' : 'bg-gray-200 text-dd-muted cursor-not-allowed'}`}
          >
            Create Attribute
          </button>
        </div>
      </div>
    </div>
  );
}
