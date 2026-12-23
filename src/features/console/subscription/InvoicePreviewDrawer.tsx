import { X, Download, Mail } from 'lucide-react';

interface InvoicePreviewDrawerProps {
  invoiceId: string;
  onClose: () => void;
}

export default function InvoicePreviewDrawer({ invoiceId, onClose }: InvoicePreviewDrawerProps) {
  const invoice = {
    id: invoiceId,
    invoiceNo: 'INV-2025-0012',
    date: '2024-12-01',
    dueDate: '2024-12-15',
    status: 'Paid',
    amount: 2499,
    paymentMethod: 'Credit Card (•••• 4242)',
    items: [
      { description: 'DashDine Pro - Annual Subscription', quantity: 1, unitPrice: 2499, amount: 2499 }
    ],
    subtotal: 2499,
    tax: 124.95,
    total: 2623.95
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right InvoicePreview */}
      <div className="relative bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold mb-1">Invoice Preview</h2>
              <p className="text-sm text-dd-muted">Invoice #{invoice.invoiceNo}</p>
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
          {/* Card/InvoiceMeta */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-dd-muted mb-1">Invoice Date</div>
                <div className="text-sm text-dd-text font-medium">{invoice.date}</div>
              </div>
              <div>
                <div className="text-xs text-dd-muted mb-1">Due Date</div>
                <div className="text-sm text-dd-text font-medium">{invoice.dueDate}</div>
              </div>
              <div>
                <div className="text-xs text-dd-muted mb-1">Status</div>
                <span className="inline-block px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                  {invoice.status}
                </span>
              </div>
              <div>
                <div className="text-xs text-dd-muted mb-1">Amount</div>
                <div className="text-sm text-dd-text font-medium">AED {invoice.total.toFixed(2)}</div>
              </div>
              <div className="col-span-2">
                <div className="text-xs text-dd-muted mb-1">Payment Method</div>
                <div className="text-sm text-dd-text font-medium">{invoice.paymentMethod}</div>
              </div>
            </div>
          </div>

          {/* Card/InvoiceCanvas */}
          <div className="bg-white rounded-2xl border-2 border-dd-border overflow-hidden">
            {/* Preview/A4Page */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
              {/* Doc/Header */}
              <div className="flex items-start justify-between mb-8 pb-6 border-b-2 border-dd-border">
                <div>
                  <div className="w-12 h-12 bg-dd-saffron/10 rounded-xl mb-3 flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🍽️</span>
                  </div>
                  <h1 className="text-2xl text-dd-text font-bold mb-1">DashDine</h1>
                  <p className="text-sm text-dd-muted">F&B Management Platform</p>
                </div>
                <div className="text-right">
                  <h2 className="text-2xl sm:text-3xl text-dd-text font-bold mb-2">INVOICE</h2>
                  <p className="text-sm text-dd-muted mb-1">Invoice #: {invoice.invoiceNo}</p>
                  <p className="text-sm text-dd-muted">Date: {invoice.date}</p>
                </div>
              </div>

              {/* Doc/Body */}
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xs text-dd-muted uppercase mb-2">From</h3>
                  <div className="text-sm text-dd-text">
                    <p className="font-medium mb-1">DashDine Technologies</p>
                    <p>Business Bay, Dubai</p>
                    <p>United Arab Emirates</p>
                    <p className="mt-2">TRN: 100000000000000</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xs text-dd-muted uppercase mb-2">Bill To</h3>
                  <div className="text-sm text-dd-text">
                    <p className="font-medium mb-1">Main Branch</p>
                    <p>Dubai Marina, Dubai</p>
                    <p>United Arab Emirates</p>
                    <p className="mt-2">TRN: 100123456700003</p>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="mb-8 overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr className="bg-gray-50 border-y border-dd-border">
                      <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase">Description</th>
                      <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Qty</th>
                      <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Unit Price</th>
                      <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map((item, idx) => (
                      <tr key={idx} className="border-b border-dd-border">
                        <td className="px-4 py-4 text-sm text-dd-text">{item.description}</td>
                        <td className="px-4 py-4 text-sm text-dd-text text-right">{item.quantity}</td>
                        <td className="px-4 py-4 text-sm text-dd-text text-right">AED {item.unitPrice.toFixed(2)}</td>
                        <td className="px-4 py-4 text-sm text-dd-text text-right font-medium">AED {item.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Doc/Totals */}
              <div className="flex justify-end mb-8">
                <div className="w-80 max-w-[calc(100vw-2rem)]">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-dd-muted">Subtotal:</span>
                      <span className="text-dd-text">AED {invoice.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-dd-muted">VAT (5%):</span>
                      <span className="text-dd-text">AED {invoice.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t-2 border-dd-border">
                      <span className="text-dd-text font-bold text-lg">Total:</span>
                      <span className="text-dd-text font-bold text-lg">AED {invoice.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Doc/Footer */}
              <div className="pt-6 border-t border-dd-border">
                <div className="bg-dd-success/5 border border-dd-success/20 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                    <span className="text-sm text-dd-text font-medium">Payment Status: {invoice.status}</span>
                  </div>
                  <p className="text-xs text-dd-muted mt-1">
                    Payment received on {invoice.date} via {invoice.paymentMethod}
                  </p>
                </div>
                <div className="text-center text-xs text-dd-muted">
                  <p>Thank you for your business!</p>
                  <p className="mt-1">For questions about this invoice, contact billing@dashdine.ae</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Actions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="grid grid-cols-3 gap-3">
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                <Mail className="w-4 h-4" />
                Email Invoice
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                Request Proforma
              </button>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
