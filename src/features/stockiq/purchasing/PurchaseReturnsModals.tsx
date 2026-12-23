import {
  X,
  Upload,
  Camera,
  Trash2,
  Download,
  Send,
  CheckCircle,
  FileText,
  Mail,
  Printer,
  Clock,
  AlertCircle,
  Building2,
  DollarSign,
  Package,
  FileCheck
} from 'lucide-react';

// RMA Modal Component
export function RMAModal({ isOpen, onClose, rmaData }: {
  isOpen: boolean;
  onClose: () => void;
  rmaData: {
    rmaNo: string;
    returnNo: string;
    vendorName: string;
    returnDate: string;
    expiryDate: string;
    netAmount: number;
  };
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-white/20 rounded-lg">
              <FileCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">RMA Generated</h2>
              <p className="text-sm text-amber-100">Return Merchandise Authorization</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* RMA Document */}
          <div className="border border-gray-200 rounded-lg p-4 sm:p-6 bg-white">
            <div className="text-center mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-amber-600">{rmaData.rmaNo}</h3>
              <p className="text-sm text-gray-600 mt-1">Return Merchandise Authorization Number</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-xs font-bold text-gray-600 mb-1">RETURN NO</div>
                <div className="text-lg font-bold text-black">{rmaData.returnNo}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-xs font-bold text-gray-600 mb-1">VENDOR</div>
                <div className="text-lg font-bold text-black">{rmaData.vendorName}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-xs font-bold text-gray-600 mb-1">RETURN DATE</div>
                <div className="text-lg font-bold text-black">{rmaData.returnDate}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-xs font-bold text-gray-600 mb-1">VALID UNTIL</div>
                <div className="text-lg font-bold text-red-600">{rmaData.expiryDate}</div>
              </div>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-amber-900">Total Return Amount</div>
                  <div className="text-xs text-amber-700 mt-1">Subject to inspection and approval</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-amber-600">
                  AED {rmaData.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-blue-900">Authorization Terms:</p>
                  <ul className="text-xs text-blue-800 mt-2 space-y-1 ml-4">
                    <li>• This RMA is valid for 30 days from issue date</li>
                    <li>• All returned items must reference this RMA number</li>
                    <li>• Items must be in original condition with proper packaging</li>
                    <li>• Inspection will be conducted upon receipt</li>
                    <li>• Credit/refund subject to quality verification</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-xs text-gray-600">
                <strong>DashDine StockIQ</strong> - Purchase Return Management<br/>
                Generated on: {new Date().toLocaleString()}<br/>
                This is a system-generated authorization document
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex items-center gap-3 max-sm:flex-wrap">
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Send className="w-4 h-4" />
              Email to Vendor
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Printer className="w-4 h-4" />
              Print RMA
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Photo Upload Modal Component
export function PhotoUploadModal({ isOpen, onClose, itemName, onUpload }: {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  onUpload: (files: File[]) => void;
}) {
  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onUpload(files);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-xl gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <Camera className="w-5 h-5 text-white" />
            <div>
              <h2 className="text-xl font-bold text-white">Upload Photos</h2>
              <p className="text-sm text-blue-100">{itemName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 lg:p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="photo-upload"
            />
            <label htmlFor="photo-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-semibold text-gray-700 mb-2">
                Drop photos here or click to upload
              </p>
              <p className="text-sm text-gray-500">
                Supports: JPG, PNG, HEIC (Max 10MB per file)
              </p>
            </label>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1 text-xs text-blue-800 min-w-0">
                <strong>Photo Guidelines:</strong>
                <ul className="mt-1 space-y-1 ml-4">
                  <li>• Capture clear images showing the defect or issue</li>
                  <li>• Include product labels and batch numbers if visible</li>
                  <li>• Take multiple angles for quality issues</li>
                  <li>• Photos strengthen return authorization</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 max-sm:flex-wrap">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors whitespace-nowrap">
              Upload Photos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Email Template Modal Component
export function EmailTemplateModal({ isOpen, onClose, templateType, recipientEmail, onSend }: {
  isOpen: boolean;
  onClose: () => void;
  templateType: 'approval_request' | 'rma_generated' | 'return_approved' | 'debit_note';
  recipientEmail: string;
  onSend: (subject: string, body: string) => void;
}) {
  if (!isOpen) return null;

  const templates = {
    approval_request: {
      subject: 'Purchase Return Approval Required - RTN-2025-0004',
      body: `Dear Approver,

A new purchase return has been submitted and requires your approval.

Return Details:
- Return No: RTN-2025-0004
- Vendor: Fresh Farms Suppliers LLC
- Return Amount: AED 2,450.00
- Reason: Quality Issues

Please review and approve/reject in the DashDine system.

View Return: [Link]

Best regards,
DashDine StockIQ System`
    },
    rma_generated: {
      subject: 'RMA Generated - Return Authorization for RTN-2025-0004',
      body: `Dear Vendor,

This email confirms that a Return Merchandise Authorization (RMA) has been generated for your reference.

RMA Details:
- RMA Number: RMA-2025-0004
- Return No: RTN-2025-0004
- Return Amount: AED 2,450.00
- Valid Until: [Date]

Instructions:
1. Please reference RMA number on all return shipments
2. Items must be returned within 30 days
3. Ensure proper packaging to prevent damage
4. Include copy of this RMA with shipment

For questions, please contact our procurement team.

Best regards,
DashDine Procurement Team`
    },
    return_approved: {
      subject: 'Purchase Return Approved - RTN-2025-0004',
      body: `Dear Vendor,

Your purchase return has been approved and processed.

Return Details:
- Return No: RTN-2025-0004
- RMA Number: RMA-2025-0004
- Approved Amount: AED 2,450.00
- Debit Note: DN-2025-0004

Next Steps:
- Please arrange pickup/shipment of returned goods
- Debit note attached for your records
- Credit will be applied to your account

Thank you for your cooperation.

Best regards,
DashDine Procurement Team`
    },
    debit_note: {
      subject: 'Debit Note - DN-2025-0004',
      body: `Dear Vendor,

Please find attached Debit Note for the approved purchase return.

Debit Note Details:
- Debit Note No: DN-2025-0004
- Return No: RTN-2025-0004
- Amount: AED 2,450.00
- Date: [Date]

This debit note has been applied to your account balance.

If you have any questions, please contact our accounts team.

Best regards,
DashDine Accounts Payable`
    }
  };

  const template = templates[templateType];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <Mail className="w-5 h-5 text-white" />
            <div>
              <h2 className="text-xl font-bold text-white">Send Email Notification</h2>
              <p className="text-sm text-green-100">To: {recipientEmail}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">
                Subject
              </label>
              <input
                type="text"
                defaultValue={template.subject}
                className="w-full px-4 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">
                Message
              </label>
              <textarea
                defaultValue={template.body}
                rows={14}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none bg-white font-mono"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-800">
                  This email will be sent to the vendor's registered email address. Attachments (RMA/Debit Note PDFs) will be included automatically.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 max-sm:flex-wrap">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onSend(template.subject, template.body);
                onClose();
              }}
              className="flex-1 px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Debit Note Generator Modal Component
export function DebitNoteModal({ isOpen, onClose, debitNoteData }: {
  isOpen: boolean;
  onClose: () => void;
  debitNoteData: {
    debitNoteNo: string;
    returnNo: string;
    rmaNo: string;
    date: string;
    vendorName: string;
    vendorCode: string;
    vendorAddress: string;
    items: Array<{
      itemName: string;
      quantity: number;
      uom: string;
      unitCost: number;
      amount: number;
    }>;
    subtotal: number;
    restockingFee: number;
    shippingCost: number;
    totalAmount: number;
  };
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-white" />
            <div>
              <h2 className="text-xl font-bold text-white">Debit Note</h2>
              <p className="text-sm text-blue-100">{debitNoteData.debitNoteNo}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(90vh-80px)] bg-gray-50">
          {/* Debit Note Document */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-black mb-2">DEBIT NOTE</h1>
                <div className="text-sm text-gray-600">
                  <p className="font-bold">DashDine F&B Solutions</p>
                  <p>123 Business District</p>
                  <p>Dubai, UAE</p>
                  <p>TRN: 1234567890001</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg px-4 py-2 mb-3">
                  <p className="text-xs font-bold text-blue-700">DEBIT NOTE NO</p>
                  <p className="text-xl font-bold text-blue-900">{debitNoteData.debitNoteNo}</p>
                </div>
                <p className="text-sm text-gray-600">
                  <strong>Date:</strong> {debitNoteData.date}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Return No:</strong> {debitNoteData.returnNo}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>RMA No:</strong> {debitNoteData.rmaNo}
                </p>
              </div>
            </div>

            {/* Vendor Details */}
            <div className="mb-8 bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-bold text-gray-600 mb-2">VENDOR DETAILS</p>
              <p className="text-lg font-bold text-black">{debitNoteData.vendorName}</p>
              <p className="text-sm text-gray-600">{debitNoteData.vendorCode}</p>
              <p className="text-sm text-gray-600">{debitNoteData.vendorAddress}</p>
            </div>

            {/* Items Table */}
            <table className="w-full mb-6 min-w-[575px]">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">#</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Description</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Qty</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Unit Price</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {debitNoteData.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-sm text-gray-600">{idx + 1}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-black">{item.itemName}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      {item.quantity} {item.uom}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      AED {item.unitCost.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-semibold text-black">
                      AED {item.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-80 space-y-2 max-w-[calc(100vw-2rem)]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold text-black">
                    AED {debitNoteData.subtotal.toFixed(2)}
                  </span>
                </div>
                {debitNoteData.restockingFee > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Less: Restocking Fee:</span>
                    <span className="font-semibold text-red-600">
                      -AED {debitNoteData.restockingFee.toFixed(2)}
                    </span>
                  </div>
                )}
                {debitNoteData.shippingCost > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Less: Shipping Cost:</span>
                    <span className="font-semibold text-red-600">
                      -AED {debitNoteData.shippingCost.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t-2 border-gray-300 flex items-center justify-between">
                  <span className="text-base font-bold text-gray-900">Total Debit Amount:</span>
                  <span className="text-xl sm:text-2xl font-bold text-blue-600">
                    AED {debitNoteData.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-xs font-bold text-blue-900 mb-2">NOTES:</p>
              <p className="text-xs text-blue-800">
                This debit note has been issued for goods returned as per Return No. {debitNoteData.returnNo} and RMA No. {debitNoteData.rmaNo}. 
                The amount will be adjusted against your payable balance. Please update your records accordingly.
              </p>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">APPROVED BY</p>
                  <div className="border-b-2 border-gray-300 pb-1 mb-1" style={{ width: '200px' }}></div>
                  <p className="text-xs text-gray-600">Signature & Date</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">RECEIVED BY (VENDOR)</p>
                  <div className="border-b-2 border-gray-300 pb-1 mb-1" style={{ width: '200px' }}></div>
                  <p className="text-xs text-gray-600">Signature & Date</p>
                </div>
              </div>

              <div className="mt-6 text-center text-xs text-gray-500">
                <p>This is a computer-generated document. No signature required.</p>
                <p className="mt-1">Generated by DashDine StockIQ - Purchase Return Management System</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex items-center gap-3 max-sm:flex-wrap">
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Send className="w-4 h-4" />
              Email to Vendor
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}