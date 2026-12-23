import { useState } from 'react';
import { X } from 'lucide-react';

interface TaxesChargesReceiptDrawerProps {
  onClose: () => void;
}

export default function TaxesChargesReceiptDrawer({ onClose }: TaxesChargesReceiptDrawerProps) {
  const [orderType, setOrderType] = useState('dinein');
  const [paperSize, setPaperSize] = useState('80mm');
  const [pricesIncludeTax, setPricesIncludeTax] = useState(true);
  const [showServiceCharge, setShowServiceCharge] = useState(true);
  const [showTaxBreakdown, setShowTaxBreakdown] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right ReceiptPreview */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold mb-1">Receipt Preview</h2>
              <p className="text-sm text-dd-muted">
                Preview using selected profile (draft settings).
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-6 flex-1 overflow-y-auto">
          {/* Card/PreviewControls */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Sample Order Type</label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="dinein">Dine-In</option>
                  <option value="takeaway">Takeaway</option>
                  <option value="delivery">Delivery</option>
                  <option value="online">Online</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="80mm">80mm</option>
                  <option value="58mm">58mm</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={pricesIncludeTax}
                  onChange={(e) => setPricesIncludeTax(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Prices include tax</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showServiceCharge}
                  onChange={(e) => setShowServiceCharge(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show service charge</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showTaxBreakdown}
                  onChange={(e) => setShowTaxBreakdown(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show tax breakdown</span>
              </label>
            </div>
          </div>

          {/* Card/ReceiptPaper */}
          <div className="bg-white rounded-2xl border-2 border-dd-border overflow-hidden">
            {/* Receipt/Canvas */}
            <div className="bg-white p-4 sm:p-6 font-mono text-xs" style={{ width: paperSize === '80mm' ? '300px' : '220px', margin: '0 auto' }}>
              {/* Receipt/Header */}
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-dd-saffron/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-xl sm:text-2xl">🍽️</span>
                </div>
                <div className="font-bold text-base mb-2">Main Branch</div>
                <div className="text-dd-muted">Building 23, Marina Plaza</div>
                <div className="text-dd-muted">Dubai Marina, Dubai</div>
                <div className="text-dd-muted">United Arab Emirates</div>
                <div className="text-dd-muted mt-2">Tel: +971 4 123 4567</div>
                <div className="text-dd-muted mt-1">TRN: 100123456700003</div>
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Receipt/Meta */}
              <div className="space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Invoice No:</span>
                  <span>{orderType === 'dinein' ? 'DI-28-042' : orderType === 'takeaway' ? 'TA-28-015' : orderType === 'delivery' ? 'DL-28-008' : 'ON-28-023'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>28-Dec-2024 14:35</span>
                </div>
                <div className="flex justify-between">
                  <span>Cashier:</span>
                  <span>Amal R.</span>
                </div>
                {orderType === 'dinein' && (
                  <div className="flex justify-between">
                    <span>Table:</span>
                    <span>T12</span>
                  </div>
                )}
                {orderType === 'takeaway' && (
                  <div className="flex justify-between">
                    <span>Token:</span>
                    <span>TA-28-015</span>
                  </div>
                )}
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Receipt/Items */}
              <div className="space-y-2 mb-4">
                <div>
                  <div className="flex justify-between font-medium">
                    <span>1x Margherita Pizza</span>
                    <span>45.00</span>
                  </div>
                  <div className="text-dd-muted ml-3 text-xs">
                    Extra cheese, No olives
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>2x Coke</span>
                  <span>16.00</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Caesar Salad</span>
                  <span>28.00</span>
                </div>
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Receipt/Totals */}
              <div className="space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>89.00</span>
                </div>
                {showServiceCharge && (
                  <div className="flex justify-between">
                    <span>Service (10%):</span>
                    <span>8.90</span>
                  </div>
                )}
                {showTaxBreakdown && (
                  <div className="flex justify-between">
                    <span>VAT (5%):</span>
                    <span>{showServiceCharge ? '4.90' : '4.45'}</span>
                  </div>
                )}
                <div className="border-t border-dd-border my-2 pt-2 flex justify-between font-bold text-base">
                  <span>TOTAL:</span>
                  <span>AED {showServiceCharge ? '102.80' : '93.45'}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Receipt/Payments */}
              <div className="mb-4">
                <div className="flex justify-between">
                  <span>Cash:</span>
                  <span>AED 150.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Change:</span>
                  <span>AED {showServiceCharge ? '47.20' : '56.55'}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-dd-border my-4" />

              {/* Receipt/Footer */}
              <div className="text-center">
                {pricesIncludeTax && (
                  <p className="text-dd-muted mb-3 text-xs">Prices inclusive of VAT</p>
                )}
                <p className="text-dd-muted mb-3">Thank you for dining with us!</p>
                <p className="text-xs text-dd-muted mt-1">Visit us again soon</p>
                <p className="text-xs text-dd-muted">dashdine.ae</p>
              </div>
            </div>
          </div>

          {/* Card/TaxBreakdown */}
          {showTaxBreakdown && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Tax Breakdown</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <span className="text-sm text-dd-text font-medium block">VAT 5%</span>
                    <span className="text-xs text-dd-muted">On subtotal {showServiceCharge && '+ service charge'}</span>
                  </div>
                  <span className="text-sm text-dd-text font-medium">
                    AED {showServiceCharge ? '4.90' : '4.45'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg opacity-50">
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Municipality 7%</span>
                    <span className="text-xs text-dd-muted">Inactive</span>
                  </div>
                  <span className="text-sm text-dd-text font-medium">AED 0.00</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-dd-border">
                  <span className="text-sm text-dd-text font-medium">Total Tax</span>
                  <span className="text-sm text-dd-text font-medium">
                    AED {showServiceCharge ? '4.90' : '4.45'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
            Print Test
          </button>
        </div>
      </div>
    </div>
  );
}
