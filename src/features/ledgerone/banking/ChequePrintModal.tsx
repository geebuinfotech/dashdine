import { useState } from 'react';
import { XCircle, Printer, AlertCircle, Lock } from 'lucide-react';

interface ChequePrintModalProps {
  chequeData: {
    chequeNo: string;
    payee: string;
    amount: number;
    linkedVoucher: string;
    printCount: number;
  };
  onClose: () => void;
  onPrint: (data: any) => void;
}

export default function ChequePrintModal({ chequeData, onClose, onPrint }: ChequePrintModalProps) {
  const [formData, setFormData] = useState({
    printer: 'HP LaserJet Pro',
    chequeBook: 'ENBD-Book-2026-A',
    chequeNo: chequeData.chequeNo,
    payee: chequeData.payee,
    amount: chequeData.amount,
    date: new Date().toISOString().split('T')[0],
    copies: 1
  });

  const [reprintData, setReprintData] = useState({
    managerPIN: '',
    reason: '',
    watermark: true,
    notes: ''
  });

  const [showPINEntry, setShowPINEntry] = useState(false);
  const [pinError, setPinError] = useState('');

  const isReprint = chequeData.printCount > 0;

  const handlePrint = () => {
    if (isReprint) {
      setShowPINEntry(true);
    } else {
      onPrint(formData);
    }
  };

  const handleReprintConfirm = () => {
    // Validate PIN
    if (reprintData.managerPIN !== '1234') { // Mock validation
      setPinError('Invalid Manager PIN');
      return;
    }

    if (!reprintData.reason) {
      setPinError('Reprint reason is required');
      return;
    }

    onPrint({
      ...formData,
      reprint: {
        ...reprintData,
        approvedAt: new Date().toISOString()
      }
    });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative w-[600px] bg-white rounded-lg shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto max-w-[calc(100vw-2rem)]">
        {!showPINEntry ? (
          <>
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-black">Print Cheque</h2>
                  <p className="text-sm text-gray-500 mt-1">Configure print settings</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <XCircle className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {isReprint && (
                <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-orange-900">Reprint Warning</div>
                    <div className="text-xs text-orange-700 mt-1">
                      This cheque has been printed {chequeData.printCount} time{chequeData.printCount > 1 ? 's' : ''}. 
                      Manager approval required.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Printer *
                  </label>
                  <select
                    value={formData.printer}
                    onChange={(e) => setFormData({ ...formData, printer: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option>HP LaserJet Pro</option>
                    <option>Canon PIXMA</option>
                    <option>Epson WorkForce</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cheque Book *
                  </label>
                  <select
                    value={formData.chequeBook}
                    onChange={(e) => setFormData({ ...formData, chequeBook: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option>ENBD-Book-2026-A</option>
                    <option>ADCB-Book-2026-B</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cheque No *
                  </label>
                  <input
                    type="text"
                    value={formData.chequeNo}
                    readOnly
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-mono text-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payee (Locked)
                </label>
                <input
                  type="text"
                  value={formData.payee}
                  readOnly
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (Locked)
                </label>
                <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-lg font-bold text-blue-900">
                    {formData.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                  </div>
                  <div className="text-xs text-blue-700 mt-1">
                    Forty-Five Thousand Dirhams Only
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Copies
                </label>
                <input
                  type="number"
                  min="1"
                  max="1"
                  value={formData.copies}
                  onChange={(e) => setFormData({ ...formData, copies: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Linked Voucher:</div>
                <div className="text-sm font-mono text-black">{chequeData.linkedVoucher}</div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                {isReprint ? 'Request Reprint' : 'Print'}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Manager PIN Entry for Reprint */}
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-black">Manager Approval Required</h2>
                    <p className="text-sm text-gray-500 mt-1">Reprint authorization</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPINEntry(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <XCircle className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-red-900">Security Control</div>
                    <div className="text-xs text-red-700 mt-1">
                      Cheque {formData.chequeNo} has been printed {chequeData.printCount} time{chequeData.printCount > 1 ? 's' : ''}. 
                      Manager PIN and reason required for reprint.
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Manager PIN *
                </label>
                <input
                  type="password"
                  value={reprintData.managerPIN}
                  onChange={(e) => {
                    setReprintData({ ...reprintData, managerPIN: e.target.value });
                    setPinError('');
                  }}
                  placeholder="Enter manager PIN"
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
                {pinError && (
                  <div className="text-xs text-red-600 mt-1">{pinError}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reprint Reason *
                </label>
                <select
                  value={reprintData.reason}
                  onChange={(e) => {
                    setReprintData({ ...reprintData, reason: e.target.value });
                    setPinError('');
                  }}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="">Select reason...</option>
                  <option value="damaged">Damaged During Printing</option>
                  <option value="lost">Cheque Lost</option>
                  <option value="error">Printing Error</option>
                  <option value="other">Other (see notes)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={reprintData.notes}
                  onChange={(e) => setReprintData({ ...reprintData, notes: e.target.value })}
                  rows={3}
                  placeholder="Additional details about reprint reason..."
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <input
                  type="checkbox"
                  checked={reprintData.watermark}
                  onChange={(e) => setReprintData({ ...reprintData, watermark: e.target.checked })}
                  className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                />
                <div>
                  <div className="text-sm font-medium text-purple-900">Apply "REPRINT" Watermark</div>
                  <div className="text-xs text-purple-700 mt-0.5">Recommended for security tracking</div>
                </div>
              </label>
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={() => setShowPINEntry(false)}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Back
              </button>
              <button
                onClick={handleReprintConfirm}
                className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                Approve & Reprint
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
