import { useState } from 'react';
import { X } from 'lucide-react';

interface ReceiptPrintPreviewDrawerProps {
  onClose: () => void;
}

export default function ReceiptPrintPreviewDrawer({ onClose }: ReceiptPrintPreviewDrawerProps) {
  const [documentType, setDocumentType] = useState('Receipt');
  const [paperSize, setPaperSize] = useState('80mm');
  const [sampleDataset, setSampleDataset] = useState('Order #123');
  const [bilingual, setBilingual] = useState(false);
  const [showQR, setShowQR] = useState(true);
  const [showTaxBreakdown, setShowTaxBreakdown] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right PrintPreview */}
      <div className="relative bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold mb-1">Print Preview</h2>
              <p className="text-sm text-dd-muted">
                Preview using sample data (draft template).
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Document Type</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option>Receipt</option>
                  <option>Invoice</option>
                  <option>Refund</option>
                  <option>Cash Drop</option>
                  <option>Advance</option>
                  <option>Statement</option>
                  <option>X Report</option>
                  <option>Z Report</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option>80mm</option>
                  <option>58mm</option>
                  <option>A4</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Sample Dataset</label>
                <select
                  value={sampleDataset}
                  onChange={(e) => setSampleDataset(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option>Order #123</option>
                  <option>Cash Drop #22</option>
                  <option>Z Report 2025-12-29</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={bilingual}
                  onChange={(e) => setBilingual(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Bilingual</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showQR}
                  onChange={(e) => setShowQR(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show QR</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showTaxBreakdown}
                  onChange={(e) => setShowTaxBreakdown(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show Tax Breakdown</span>
              </label>
            </div>
          </div>

          {/* Card/PreviewCanvas */}
          <div className="bg-white rounded-2xl border-2 border-dd-border overflow-hidden">
            {/* Preview/Canvas */}
            <div 
              className="bg-white p-4 sm:p-6 font-mono text-xs mx-auto" 
              style={{ 
                width: paperSize === '80mm' ? '300px' : paperSize === '58mm' ? '220px' : '100%',
                maxWidth: paperSize === 'A4' ? '800px' : undefined
              }}
            >
              {/* Doc/Header */}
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

              {/* Doc/Meta */}
              <div className="space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Invoice No:</span>
                  <span>DI-28-042</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>28-Dec-2024 14:35</span>
                </div>
                <div className="flex justify-between">
                  <span>Cashier:</span>
                  <span>Amal R.</span>
                </div>
                <div className="flex justify-between">
                  <span>Table:</span>
                  <span>T12</span>
                </div>
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Doc/Body - Items */}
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

              {/* Doc/Totals */}
              <div className="space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>89.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Service (10%):</span>
                  <span>8.90</span>
                </div>
                {showTaxBreakdown && (
                  <>
                    <div className="flex justify-between">
                      <span>VAT (5%):</span>
                      <span>4.90</span>
                    </div>
                  </>
                )}
                <div className="border-t border-dd-border my-2 pt-2 flex justify-between font-bold text-base">
                  <span>TOTAL:</span>
                  <span>AED 102.80</span>
                </div>
              </div>

              <div className="border-t border-dashed border-dd-border my-3" />

              {/* Payments */}
              <div className="mb-4">
                <div className="flex justify-between">
                  <span>Cash:</span>
                  <span>AED 150.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Change:</span>
                  <span>AED 47.20</span>
                </div>
              </div>

              {/* QR Code */}
              {showQR && (
                <>
                  <div className="border-t border-dashed border-dd-border my-4" />
                  <div className="flex justify-center mb-4">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-xs text-dd-muted">QR Code</span>
                    </div>
                  </div>
                </>
              )}

              <div className="border-t border-dashed border-dd-border my-4" />

              {/* Doc/Footer */}
              <div className="text-center">
                <p className="text-dd-muted mb-3">Thank you for dining with us!</p>
                {bilingual && (
                  <p className="text-dd-muted mb-3">شكراً لزيارتكم</p>
                )}
                <p className="text-xs text-dd-muted mt-1">Visit us again soon</p>
                <p className="text-xs text-dd-muted">dashdine.ae</p>
              </div>
            </div>
          </div>

          {/* Card/FitChecks */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Fit Checks</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-dd-success" />
                </div>
                <span className="text-dd-text">Header fits {paperSize}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-dd-success" />
                </div>
                <span className="text-dd-text">All sections render correctly</span>
              </div>
              {showQR && (
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">QR code size appropriate</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Export PDF
          </button>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
            Print Test
          </button>
        </div>
      </div>
    </div>
  );
}
