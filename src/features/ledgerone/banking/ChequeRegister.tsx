import { useState } from 'react';
import {
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingDown
} from 'lucide-react';

interface ChequeRegisterProps {
  onNavigate: (screen: string) => void;
}

interface ChequeEntry {
  id: string;
  chequeNo: string;
  direction: 'Issued' | 'Received';
  bankAccount: string;
  payeePayor: string;
  chequeDate: string;
  dueDate: string;
  amount: number;
  linkedVoucher: string;
  status: 'Draft' | 'Printed' | 'Issued' | 'Deposited' | 'Cleared' | 'Bounced' | 'Cancelled';
  isPDC: boolean;
  printCount: number;
}

export default function ChequeRegister({ onNavigate }: ChequeRegisterProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCheque, setSelectedCheque] = useState<ChequeEntry | null>(null);

  const mockCheques: ChequeEntry[] = [
    {
      id: '1',
      chequeNo: 'CHQ-001235',
      direction: 'Issued',
      bankAccount: 'BNK-001 Emirates NBD',
      payeePayor: 'Al Manara Suppliers',
      chequeDate: '2025-01-08',
      dueDate: '2025-01-08',
      amount: 45000,
      linkedVoucher: 'PV-MB-2025-0012',
      status: 'Printed',
      isPDC: false,
      printCount: 1
    },
    {
      id: '2',
      chequeNo: 'CHQ-001234',
      direction: 'Issued',
      bankAccount: 'BNK-001 Emirates NBD',
      payeePayor: 'Gulf Distributors',
      chequeDate: '2025-01-07',
      dueDate: '2025-01-07',
      amount: 35000,
      linkedVoucher: 'PV-MB-2025-0011',
      status: 'Cleared',
      isPDC: false,
      printCount: 1
    },
    {
      id: '3',
      chequeNo: 'PDC-2025-001',
      direction: 'Received',
      bankAccount: 'BNK-001 Emirates NBD',
      payeePayor: 'Dubai Hotels Group',
      chequeDate: '2025-01-10',
      dueDate: '2025-01-10',
      amount: 125000,
      linkedVoucher: 'RV-MB-2025-0015',
      status: 'Deposited',
      isPDC: true,
      printCount: 0
    },
    {
      id: '4',
      chequeNo: 'CHQ-789456',
      direction: 'Received',
      bankAccount: 'BNK-002 ADCB',
      payeePayor: 'Marina Hotels',
      chequeDate: '2025-01-05',
      dueDate: '2025-01-05',
      amount: 85000,
      linkedVoucher: 'RV-MM-2025-0008',
      status: 'Cleared',
      isPDC: false,
      printCount: 0
    },
    {
      id: '5',
      chequeNo: 'PDC-2024-156',
      direction: 'Received',
      bankAccount: 'BNK-001 Emirates NBD',
      payeePayor: 'JBR Restaurants',
      chequeDate: '2024-12-28',
      dueDate: '2025-01-05',
      amount: 42000,
      linkedVoucher: 'RV-JBR-2024-0089',
      status: 'Bounced',
      isPDC: true,
      printCount: 0
    }
  ];

  const getDirectionBadge = (direction: string) => {
    return direction === 'Issued' ? (
      <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
        Issued
      </span>
    ) : (
      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">
        Received
      </span>
    );
  };

  const getStatusBadge = (status: ChequeEntry['status']) => {
    const styles = {
      'Draft': 'bg-gray-100 text-gray-700',
      'Printed': 'bg-yellow-100 text-yellow-700',
      'Issued': 'bg-blue-100 text-blue-700',
      'Deposited': 'bg-purple-100 text-purple-700',
      'Cleared': 'bg-green-100 text-green-700',
      'Bounced': 'bg-red-100 text-red-700',
      'Cancelled': 'bg-gray-100 text-gray-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Cheque Register</h1>
              <p className="text-sm text-gray-500">Complete cheque ledger - issued & received</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cheque No / Payee / Voucher / Amount..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                Columns
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                Saved Views
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1 - Filters Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Bank Accounts</option>
            <option>BNK-001 - Emirates NBD</option>
            <option>BNK-002 - ADCB</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Direction: All</option>
            <option>Issued</option>
            <option>Received</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Status: All</option>
            <option>Draft</option>
            <option>Printed</option>
            <option>Issued</option>
            <option>Deposited</option>
            <option>Cleared</option>
            <option>Bounced</option>
            <option>Cancelled</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>PDC: All</option>
            <option>PDC Only</option>
            <option>Non-PDC</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Due Date: All</option>
            <option>Due Today</option>
            <option>Due This Week</option>
            <option>Overdue</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has Reprint</span>
          </label>
        </div>
      </div>

      {/* Row 2 - Register Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Cheque No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Direction</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Bank Account</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Payee / Payer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Cheque Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Due Date</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Voucher</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Printed</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockCheques.map((cheque) => (
                  <tr
                    key={cheque.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedCheque(cheque)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-medium text-black">{cheque.chequeNo}</span>
                        {cheque.isPDC && (
                          <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded whitespace-nowrap">
                            PDC
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getDirectionBadge(cheque.direction)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{cheque.bankAccount}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{cheque.payeePayor}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{cheque.chequeDate}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{cheque.dueDate}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-black">
                        {cheque.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-blue-600">{cheque.linkedVoucher}</span>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(cheque.status)}
                    </td>
                    <td className="px-4 py-3">
                      {cheque.printCount > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                          <CheckCircle2 className="w-3 h-3" />
                          {cheque.printCount}x
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedCheque(cheque)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {cheque.direction === 'Issued' && cheque.status !== 'Cancelled' && (
                          <button
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Print"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                        )}
                        {(cheque.status === 'Issued' || cheque.status === 'Deposited') && (
                          <button
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                            title="Mark Cleared"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer - Cheque Detail */}
      {selectedCheque && (
        <div className="fixed right-0 top-0 bottom-0 w-[520px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Cheque Details</h3>
              <button
                onClick={() => setSelectedCheque(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <XCircle className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Summary Card */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-medium text-black">{selectedCheque.chequeNo}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedCheque.bankAccount}</div>
                  </div>
                  <div className="space-y-1">
                    {getDirectionBadge(selectedCheque.direction)}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{selectedCheque.direction === 'Issued' ? 'Payee:' : 'Payer:'}</span>
                    <span className="text-black">{selectedCheque.payeePayor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cheque Date:</span>
                    <span className="text-black">{selectedCheque.chequeDate}</span>
                  </div>
                  {selectedCheque.isPDC && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Due Date (PDC):</span>
                      <span className="text-purple-700 font-medium">{selectedCheque.dueDate}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-gray-300">
                    <span className="text-gray-600">Amount:</span>
                    <span className="text-lg font-bold text-black">
                      {selectedCheque.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Card */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-sm font-bold text-blue-900 mb-3">Current Status</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blue-700">Status:</span>
                    {getStatusBadge(selectedCheque.status)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blue-700">Print Count:</span>
                    <span className="text-xs text-blue-900">{selectedCheque.printCount}x</span>
                  </div>
                </div>
              </div>

              {/* Voucher Link */}
              <div className="p-4 bg-white border border-gray-200 rounded-lg">
                <div className="text-sm font-bold text-black mb-3">Linked Voucher</div>
                <button className="flex items-center justify-between w-full p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                  <span className="text-sm font-mono text-blue-900">{selectedCheque.linkedVoucher}</span>
                  <Eye className="w-4 h-4 text-blue-700" />
                </button>
              </div>

              {/* Print History */}
              {selectedCheque.printCount > 0 && (
                <div className="p-4 bg-white border border-gray-200 rounded-lg">
                  <div className="text-sm font-bold text-black mb-3">Print History</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded">
                      <span className="text-gray-700">Print #1</span>
                      <span className="text-gray-500">2025-01-07 10:30 by Sarah Khan</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Status Timeline */}
              <div className="p-4 bg-white border border-gray-200 rounded-lg">
                <div className="text-sm font-bold text-black mb-3">Status Timeline</div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-1.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-black">{selectedCheque.status}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Current</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gray-300 rounded-full mt-1.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-600">Created</div>
                      <div className="text-xs text-gray-500 mt-0.5">2025-01-07 09:15</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                {selectedCheque.direction === 'Issued' && selectedCheque.status !== 'Cancelled' && (
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                    <Printer className="w-4 h-4" />
                    {selectedCheque.printCount > 0 ? 'Reprint Cheque' : 'Print Cheque'}
                  </button>
                )}
                {(selectedCheque.status === 'Issued' || selectedCheque.status === 'Deposited') && (
                  <>
                    <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                      Mark as Cleared
                    </button>
                    <button className="w-full px-4 py-2 bg-white border border-red-200 text-red-700 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors">
                      Mark as Bounced
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
