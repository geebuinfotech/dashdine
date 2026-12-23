import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  Search,
  Filter,
  Eye,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface GeneralLedgerProps {
  onNavigate?: (screen: string) => void;
}

interface GLTransaction {
  id: string;
  date: string;
  voucherNo: string;
  voucherType: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

const mockGLTransactions: GLTransaction[] = [
  {
    id: '1',
    date: '2025-01-01',
    voucherNo: 'JV-2025-001',
    voucherType: 'Journal Voucher',
    description: 'Opening Balance',
    debit: 2500000,
    credit: 0,
    balance: 2500000
  },
  {
    id: '2',
    date: '2025-01-05',
    voucherNo: 'RV-2025-045',
    voucherType: 'Receipt Voucher',
    description: 'Cash received from customer - Invoice #INV-2024-1234',
    debit: 450000,
    credit: 0,
    balance: 2950000
  },
  {
    id: '3',
    date: '2025-01-08',
    voucherNo: 'PV-2025-123',
    voucherType: 'Payment Voucher',
    description: 'Payment to supplier - Purchase Order #PO-2024-890',
    debit: 0,
    credit: 385000,
    balance: 2565000
  },
  {
    id: '4',
    date: '2025-01-10',
    voucherNo: 'RV-2025-046',
    voucherType: 'Receipt Voucher',
    description: 'Cash sales - Daily settlement',
    debit: 125000,
    credit: 0,
    balance: 2690000
  },
  {
    id: '5',
    date: '2025-01-12',
    voucherNo: 'PV-2025-124',
    voucherType: 'Payment Voucher',
    description: 'Staff salary payment - January 2025',
    debit: 0,
    credit: 450000,
    balance: 2240000
  },
  {
    id: '6',
    date: '2025-01-15',
    voucherNo: 'RV-2025-047',
    voucherType: 'Receipt Voucher',
    description: 'Collection from corporate client',
    debit: 850000,
    credit: 0,
    balance: 3090000
  },
  {
    id: '7',
    date: '2025-01-18',
    voucherNo: 'PV-2025-125',
    voucherType: 'Payment Voucher',
    description: 'Rent payment - January 2025',
    debit: 0,
    credit: 135000,
    balance: 2955000
  },
  {
    id: '8',
    date: '2025-01-20',
    voucherNo: 'CV-2025-015',
    voucherType: 'Contra Voucher',
    description: 'Cash deposit to bank',
    debit: 0,
    credit: 500000,
    balance: 2455000
  },
  {
    id: '9',
    date: '2025-01-22',
    voucherNo: 'RV-2025-048',
    voucherType: 'Receipt Voucher',
    description: 'Cash sales - Weekend',
    debit: 285000,
    credit: 0,
    balance: 2740000
  },
  {
    id: '10',
    date: '2025-01-25',
    voucherNo: 'PV-2025-126',
    voucherType: 'Payment Voucher',
    description: 'Utility bill payment - DEWA',
    debit: 0,
    credit: 32000,
    balance: 2708000
  },
  {
    id: '11',
    date: '2025-01-28',
    voucherNo: 'RV-2025-049',
    voucherType: 'Receipt Voucher',
    description: 'Customer payment received',
    debit: 492000,
    credit: 0,
    balance: 3200000
  }
];

export default function GeneralLedger({ onNavigate }: GeneralLedgerProps) {
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');
  const [selectedAccount, setSelectedAccount] = useState('1002');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = mockGLTransactions.filter(txn =>
    txn.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    txn.voucherNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openingBalance = mockGLTransactions[0]?.balance || 0;
  const closingBalance = mockGLTransactions[mockGLTransactions.length - 1]?.balance || 0;
  
  const totalDebit = mockGLTransactions.reduce((sum, txn) => sum + txn.debit, 0);
  const totalCredit = mockGLTransactions.reduce((sum, txn) => sum + txn.credit, 0);

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">General Ledger</h1>
            <p className="text-sm text-gray-500 mt-1">
              Detailed transaction listing for all accounts
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Printer className="size-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-2">Account</label>
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            >
              <option value="1001">1001 - Cash in Hand</option>
              <option value="1002">1002 - Bank Account - Emirates NBD</option>
              <option value="1101">1101 - Accounts Receivable</option>
              <option value="2001">2001 - Accounts Payable</option>
              <option value="5001">5001 - COGS - Food</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-2">From Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-2">To Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            />
          </div>
          <div className="sm:col-span-full xl:col-span-2">
            <label className="block text-xs text-gray-500 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by voucher or description..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 max-2xl:flex-wrap">
            <div>
              <span className="text-xs text-gray-500">Opening Balance:</span>
              <span className="text-sm font-semibold text-gray-900 ml-2">
                AED {openingBalance.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-xs text-gray-500">Total Debit:</span>
              <span className="text-sm font-semibold text-emerald-700 ml-2">
                AED {totalDebit.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-xs text-gray-500">Total Credit:</span>
              <span className="text-sm font-semibold text-red-700 ml-2">
                AED {totalCredit.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-xs text-gray-500">Closing Balance:</span>
              <span className="text-sm font-semibold text-blue-700 ml-2">
                AED {closingBalance.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            {filteredTransactions.length} transactions
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Voucher No</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Type</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Description</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Debit</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Credit</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Balance</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-900">{txn.date}</td>
                    <td className="p-4">
                      <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
                        {txn.voucherNo}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{txn.voucherType}</td>
                    <td className="p-4 text-sm text-gray-700">{txn.description}</td>
                    <td className="p-4 text-right text-sm font-medium text-emerald-700">
                      {txn.debit > 0 ? txn.debit.toLocaleString() : '-'}
                    </td>
                    <td className="p-4 text-right text-sm font-medium text-red-700">
                      {txn.credit > 0 ? txn.credit.toLocaleString() : '-'}
                    </td>
                    <td className="p-4 text-right text-sm font-semibold text-gray-900">
                      {txn.balance.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <Eye className="size-4 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
