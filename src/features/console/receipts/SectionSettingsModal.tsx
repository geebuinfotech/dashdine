import { useState } from 'react';
import { X, Search } from 'lucide-react';

interface SectionSettingsModalProps {
  sectionId: string;
  onClose: () => void;
}

export default function SectionSettingsModal({ sectionId, onClose }: SectionSettingsModalProps) {
  const [sectionEnabled, setSectionEnabled] = useState(true);
  const [layoutStyle, setLayoutStyle] = useState('Standard');
  const [showDividers, setShowDividers] = useState(true);
  const [showRowNumbers, setShowRowNumbers] = useState(false);
  const [tokenSearch, setTokenSearch] = useState('');

  const sectionTitles: { [key: string]: string } = {
    'header': 'Header',
    'outlet-details': 'Outlet Details',
    'invoice-meta': 'Invoice Meta',
    'customer-details': 'Customer Details',
    'items-table': 'Items Table',
    'totals-taxes': 'Totals & Taxes',
    'payments': 'Payments',
    'loyalty': 'Loyalty',
    'footer': 'Footer',
    'qr-barcode': 'QR Code & Barcode'
  };

  const fields = [
    { id: 'item-name', label: 'Item Name', enabled: true },
    { id: 'sku', label: 'SKU', enabled: false },
    { id: 'modifiers', label: 'Modifiers', enabled: true },
    { id: 'notes', label: 'Notes', enabled: true },
    { id: 'qty', label: 'Qty', enabled: true },
    { id: 'price', label: 'Price', enabled: true },
    { id: 'tax', label: 'Tax', enabled: true }
  ];

  const tokens = [
    '{OUTLET_NAME}',
    '{INVOICE_NO}',
    '{TABLE_NO}',
    '{TOTAL}',
    '{DATE}',
    '{TIME}',
    '{CASHIER}',
    '{CUSTOMER_NAME}',
    '{PHONE}',
    '{EMAIL}',
    '{TRN}',
    '{SUBTOTAL}'
  ];

  const filteredTokens = tokens.filter(token =>
    token.toLowerCase().includes(tokenSearch.toLowerCase())
  );

  const handleSave = () => {
    console.log('Saving section settings for:', sectionId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal SectionSettings */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">
              Section Settings — {sectionTitles[sectionId] || 'Section'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
          {/* Left/ConfigPanel */}
          <div className="flex-none xl:flex-1 p-4 sm:p-6 space-y-4 xl:overflow-y-auto min-w-0">
            {/* Card/Visibility */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Visibility</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Section Enabled</span>
                  <input
                    type="checkbox"
                    checked={sectionEnabled}
                    onChange={(e) => setSectionEnabled(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Show When (Service Modes)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Dine-In</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Takeaway</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Delivery</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Online</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Show When (Payment Types)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Cash</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Card</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Wallet</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Credit</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Card/Layout */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Layout</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Layout Style</label>
                  <select
                    value={layoutStyle}
                    onChange={(e) => setLayoutStyle(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="Compact">Compact</option>
                    <option value="Standard">Standard</option>
                    <option value="Detailed">Detailed</option>
                  </select>
                </div>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Show Dividers</span>
                  <input
                    type="checkbox"
                    checked={showDividers}
                    onChange={(e) => setShowDividers(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Show Row Numbers</span>
                  <input
                    type="checkbox"
                    checked={showRowNumbers}
                    onChange={(e) => setShowRowNumbers(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            </div>

            {/* Card/Fields */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Fields</h3>
              <div className="space-y-2">
                {fields.map((field) => (
                  <label key={field.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <span className="text-sm text-dd-text">{field.label}</span>
                    <input
                      type="checkbox"
                      defaultChecked={field.enabled}
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Card/Tokens */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Insert Tokens</h3>
              <div className="mb-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                  <input
                    type="text"
                    value={tokenSearch}
                    onChange={(e) => setTokenSearch(e.target.value)}
                    placeholder="Search tokens..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {filteredTokens.map((token) => (
                  <button
                    key={token}
                    className="px-3 py-1.5 bg-dd-info/10 text-dd-info rounded-lg text-xs font-mono hover:bg-dd-info/20 transition-colors whitespace-nowrap"
                    onClick={() => navigator.clipboard.writeText(token)}
                  >
                    {token}
                  </button>
                ))}
              </div>
              <p className="text-xs text-dd-muted mt-3">
                Tap to insert into custom text lines.
              </p>
            </div>
          </div>

          {/* Right/SectionPreviewMini */}
          <div className="w-full xl:w-80 bg-gray-50 border-t xl:border-t-0 xl:border-l border-dd-border p-4 sm:p-6 overflow-y-auto flex-shrink-0">
            <h3 className="text-dd-text font-medium mb-4">Preview</h3>
            
            {/* Preview/SectionMock */}
            <div className="bg-white rounded-xl border border-dd-border p-4 font-mono text-xs">
              {sectionId === 'items-table' && (
                <div className="space-y-2">
                  <div className={`${showDividers ? 'border-b border-dashed border-dd-border pb-2' : ''}`}>
                    <div className="flex justify-between font-medium">
                      <span>{showRowNumbers && '1. '}Margherita Pizza</span>
                      <span>45.00</span>
                    </div>
                    <div className="text-dd-muted text-xs ml-3">Extra cheese</div>
                  </div>
                  <div className={`${showDividers ? 'border-b border-dashed border-dd-border pb-2' : ''}`}>
                    <div className="flex justify-between">
                      <span>{showRowNumbers && '2. '}2x Coke</span>
                      <span>16.00</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <span>{showRowNumbers && '3. '}Caesar Salad</span>
                      <span>28.00</span>
                    </div>
                  </div>
                </div>
              )}
              {sectionId === 'header' && (
                <div className="text-center space-y-1">
                  <div className="w-16 h-16 bg-dd-saffron/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🍽️</span>
                  </div>
                  <div className="font-bold text-base">Main Branch</div>
                  <div className="text-dd-muted">Building 23, Marina Plaza</div>
                </div>
              )}
              {sectionId === 'totals-taxes' && (
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>89.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service (10%):</span>
                    <span>8.90</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (5%):</span>
                    <span>4.90</span>
                  </div>
                  <div className="flex justify-between font-bold pt-1 border-t border-dd-border">
                    <span>TOTAL:</span>
                    <span>AED 102.80</span>
                  </div>
                </div>
              )}
              {!['items-table', 'header', 'totals-taxes'].includes(sectionId) && (
                <div className="text-center text-dd-muted py-8">
                  Section preview
                </div>
              )}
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
            onClick={() => { console.log('Resetting to default...'); }}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Reset to Default
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Save Section
          </button>
        </div>
      </div>
    </div>
  );
}
