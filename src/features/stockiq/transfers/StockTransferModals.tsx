import {
  X,
  Printer,
  Download,
  Send,
  FileText,
  Package,
  MapPin,
  ArrowRightLeft,
  CheckCircle,
  Building2,
  Calendar,
  User,
  Boxes,
  DollarSign,
  AlertCircle
} from 'lucide-react';

// Transfer Voucher Modal Component
export function TransferVoucherModal({ isOpen, onClose, voucherData }: {
  isOpen: boolean;
  onClose: () => void;
  voucherData: {
    transferNo: string;
    date: string;
    sourceLocation: string;
    sourceLocationCode: string;
    destinationLocation: string;
    destinationLocationCode: string;
    transferType: string;
    priority: string;
    items: Array<{
      itemName: string;
      itemCode: string;
      batchNo: string;
      quantity: number;
      uom: string;
      unitCost: number;
      totalCost: number;
    }>;
    totalItems: number;
    totalValue: number;
    createdBy: string;
    approvedBy?: string;
    transferReason: string;
    notes?: string;
  };
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-white" />
            <div>
              <h2 className="text-xl font-bold text-white">Stock Transfer Voucher</h2>
              <p className="text-sm text-purple-100">{voucherData.transferNo}</p>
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
          {/* Transfer Voucher Document */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-black mb-2">STOCK TRANSFER</h1>
                <div className="text-sm text-gray-600">
                  <p className="font-bold">DashDine F&B Solutions</p>
                  <p>Inventory Management System</p>
                  <p>StockIQ Module</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-purple-50 border-2 border-purple-200 rounded-lg px-4 py-2 mb-3">
                  <p className="text-xs font-bold text-purple-700">TRANSFER NO</p>
                  <p className="text-xl font-bold text-purple-900">{voucherData.transferNo}</p>
                </div>
                <p className="text-sm text-gray-600">
                  <strong>Date:</strong> {voucherData.date}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Priority:</strong> <span className="font-bold text-purple-600">{voucherData.priority}</span>
                </p>
              </div>
            </div>

            {/* Transfer Route */}
            <div className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-5">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <p className="text-xs font-bold text-gray-600 uppercase">From (Source)</p>
                  </div>
                  <p className="text-lg font-bold text-black">{voucherData.sourceLocation}</p>
                  <p className="text-sm text-gray-600">{voucherData.sourceLocationCode}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-green-600" />
                    <p className="text-xs font-bold text-gray-600 uppercase">To (Destination)</p>
                  </div>
                  <p className="text-lg font-bold text-black">{voucherData.destinationLocation}</p>
                  <p className="text-sm text-gray-600">{voucherData.destinationLocationCode}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-purple-200">
                <p className="text-xs font-bold text-gray-600 mb-1">TRANSFER TYPE</p>
                <p className="text-sm font-bold text-purple-900">{voucherData.transferType}</p>
              </div>
            </div>

            {/* Transfer Reason */}
            {voucherData.transferReason && (
              <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-xs font-bold text-blue-900 mb-2">TRANSFER REASON</p>
                <p className="text-sm text-blue-800">{voucherData.transferReason}</p>
              </div>
            )}

            {/* Items Table */}
            <table className="w-full mb-6 min-w-[690px]">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">#</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Item Description</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Batch No</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Qty</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Unit Cost</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Total Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {voucherData.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-sm text-gray-600">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-semibold text-black">{item.itemName}</div>
                      <div className="text-xs text-gray-500">{item.itemCode}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.batchNo}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      {item.quantity} {item.uom}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      AED {item.unitCost.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-semibold text-black">
                      AED {item.totalCost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-80 space-y-2 max-w-[calc(100vw-2rem)]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Items:</span>
                  <span className="font-semibold text-black">{voucherData.totalItems}</span>
                </div>
                <div className="pt-2 border-t-2 border-gray-300 flex items-center justify-between">
                  <span className="text-base font-bold text-gray-900">Total Transfer Value:</span>
                  <span className="text-xl sm:text-2xl font-bold text-purple-600">
                    AED {voucherData.totalValue.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {voucherData.notes && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-xs font-bold text-blue-900 mb-2">TRANSFER NOTES:</p>
                <p className="text-xs text-blue-800">{voucherData.notes}</p>
              </div>
            )}

            {/* Signatures */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">PREPARED BY</p>
                  <p className="text-sm font-bold text-black mb-4">{voucherData.createdBy}</p>
                  <div className="border-b-2 border-gray-300 pb-1 mb-1"></div>
                  <p className="text-xs text-gray-600">Signature & Date</p>
                </div>
                {voucherData.approvedBy && (
                  <div>
                    <p className="text-xs font-bold text-gray-600 mb-2">APPROVED BY</p>
                    <p className="text-sm font-bold text-black mb-4">{voucherData.approvedBy}</p>
                    <div className="border-b-2 border-gray-300 pb-1 mb-1"></div>
                    <p className="text-xs text-gray-600">Signature & Date</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">RECEIVED BY</p>
                  <p className="text-sm text-gray-400 mb-4">(To be signed at destination)</p>
                  <div className="border-b-2 border-gray-300 pb-1 mb-1"></div>
                  <p className="text-xs text-gray-600">Signature & Date</p>
                </div>
              </div>

              <div className="mt-6 text-center text-xs text-gray-500">
                <p>This is a system-generated document from DashDine StockIQ</p>
                <p className="mt-1">Inventory Management System - Stock Transfer Module</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex items-center gap-3 max-sm:flex-wrap">
            <button className="flex-1 px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Send className="w-4 h-4" />
              Email to Receiver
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

// Email Notification Modal Component
export function EmailNotificationModal({ isOpen, onClose, emailType, recipientLocation, onSend }: {
  isOpen: boolean;
  onClose: () => void;
  emailType: 'approval_request' | 'transfer_approved' | 'in_transit' | 'ready_to_receive';
  recipientLocation: string;
  onSend: (subject: string, body: string) => void;
}) {
  if (!isOpen) return null;

  const templates = {
    approval_request: {
      subject: 'Stock Transfer Approval Required - STR-2025-0005',
      body: `Dear Approver,

A new stock transfer has been submitted and requires your approval.

Transfer Details:
- Transfer No: STR-2025-0005
- From: Central Warehouse - Dubai
- To: ${recipientLocation}
- Total Items: 12
- Total Value: AED 8,450.00

Please review and approve/reject in the DashDine StockIQ system.

View Transfer: [Link]

Best regards,
DashDine StockIQ System`
    },
    transfer_approved: {
      subject: 'Stock Transfer Approved - STR-2025-0005',
      body: `Dear Team,

The stock transfer has been approved and is ready for shipment.

Transfer Details:
- Transfer No: STR-2025-0005
- From: Central Warehouse - Dubai
- To: ${recipientLocation}
- Expected Delivery: [Date]

Please prepare the items for shipment and update the status to "In Transit" once dispatched.

View Transfer Voucher: [Link]

Best regards,
DashDine StockIQ System`
    },
    in_transit: {
      subject: 'Stock Transfer In Transit - STR-2025-0005',
      body: `Dear ${recipientLocation} Team,

Stock transfer is now in transit and should arrive shortly.

Transfer Details:
- Transfer No: STR-2025-0005
- From: Central Warehouse - Dubai
- Expected Arrival: [Date]
- Total Items: 12

Please prepare to receive and inspect the items upon arrival.

View Transfer Details: [Link]

Best regards,
DashDine StockIQ System`
    },
    ready_to_receive: {
      subject: 'Stock Transfer Ready for Receiving - STR-2025-0005',
      body: `Dear ${recipientLocation} Team,

Stock transfer has arrived and is ready for receiving.

Transfer Details:
- Transfer No: STR-2025-0005
- From: Central Warehouse - Dubai
- Total Items: 12
- Total Value: AED 8,450.00

Please:
1. Inspect all items against the transfer voucher
2. Record any variances or damages
3. Complete the receiving process in StockIQ

View Transfer & Start Receiving: [Link]

Best regards,
DashDine StockIQ System`
    }
  };

  const template = templates[emailType];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <Send className="w-5 h-5 text-white" />
            <div>
              <h2 className="text-xl font-bold text-white">Send Email Notification</h2>
              <p className="text-sm text-green-100">To: {recipientLocation}</p>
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
                  This email will be sent to the location manager and relevant team members. Transfer voucher will be attached automatically.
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

// Export all modals as a single component
export function StockTransferModals() {
  return null;
}
