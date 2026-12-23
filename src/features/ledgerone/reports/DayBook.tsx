import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  Search,
  Filter,
  Eye,
  FileText,
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface DayBookProps {
  onNavigate?: (screen: string) => void;
}

interface DayBookEntry {
  id: string;
  time: string;
  voucherNo: string;
  voucherType: 'Receipt' | 'Payment' | 'Journal' | 'Contra';
  account: string;
  description: string;
  debit: number;
  credit: number;
  user: string;
}

const mockDayBookEntries: DayBookEntry[] = [
  {
    id: '1',
    time: '09:15 AM',
    voucherNo: 'RV-2025-049',
    voucherType: 'Receipt',
    account: 'Cash in Hand',
    description: 'Morning cash sales - Outlet 1',
    debit: 45000,
    credit: 0,
    user: 'Ahmed Hassan'
  },
  {
    id: '2',
    time: '09:30 AM',
    voucherNo: 'PV-2025-127',
    voucherType: 'Payment',
    account: 'Accounts Payable',
    description: 'Payment to supplier - Fresh Vegetables',
    debit: 0,
    credit: 12500,
    user: 'Sarah Ahmed'
  },
  {
    id: '3',
    time: '10:00 AM',
    voucherNo: 'JV-2025-085',
    voucherType: 'Journal',
    account: 'COGS - Food',
    description: 'Stock consumption for the day',
    debit: 18000,
    credit: 0,
    user: 'Mohammed Ali'
  },
  {
    id: '4',
    time: '11:15 AM',
    voucherNo: 'RV-2025-050',
    voucherType: 'Receipt',
    account: 'Bank - Emirates NBD',
    description: 'Customer payment received - Invoice #INV-2025-123',
    debit: 85000,
    credit: 0,
    user: 'Fatima Rashid'
  },
  {
    id: '5',
    time: '11:45 AM',
    voucherNo: 'PV-2025-128',
    voucherType: 'Payment',
    account: 'Utilities Expense',
    description: 'DEWA bill payment',
    debit: 0,
    credit: 8500,
    user: 'Omar Khalid'
  },
  {
    id: '6',
    time: '12:30 PM',
    voucherNo: 'RV-2025-051',
    voucherType: 'Receipt',
    account: 'Cash in Hand',
    description: 'Lunch rush sales',
    debit: 125000,
    credit: 0,
    user: 'Ahmed Hassan'
  },
  {
    id: '7',
    time: '02:00 PM',
    voucherNo: 'CV-2025-020',
    voucherType: 'Contra',
    account: 'Bank - Emirates NBD',
    description: 'Cash deposit to bank',
    debit: 100000,
    credit: 0,
    user: 'Sarah Ahmed'
  },
  {
    id: '8',
    time: '03:15 PM',
    voucherNo: 'PV-2025-129',
    voucherType: 'Payment',
    account: 'Marketing Expense',
    description: 'Social media advertising - January',
    debit: 0,
    credit: 15000,
    user: 'Fatima Rashid'
  },
  {
    id: '9',
    time: '04:30 PM',
    voucherNo: 'RV-2025-052',
    voucherType: 'Receipt',
    account: 'Cash in Hand',
    description: 'Afternoon sales',
    debit: 38000,
    credit: 0,
    user: 'Ahmed Hassan'
  },
  {
    id: '10',
    time: '06:00 PM',
    voucherNo: 'JV-2025-086',
    voucherType: 'Journal',
    account: 'Depreciation Expense',
    description: 'Monthly depreciation entry',
    debit: 6250,
    credit: 0,
    user: 'Mohammed Ali'
  },
  {
    id: '11',
    time: '07:45 PM',
    voucherNo: 'RV-2025-053',
    voucherType: 'Receipt',
    account: 'Cash in Hand',
    description: 'Dinner sales',
    debit: 92000,
    credit: 0,
    user: 'Ahmed Hassan'
  },
  {
    id: '12',
    time: '08:30 PM',
    voucherNo: 'PV-2025-130',
    voucherType: 'Payment',
    account: 'Maintenance Expense',
    description: 'AC repair - Outlet 2',
    debit: 0,
    credit: 4500,
    user: 'Omar Khalid'
  }
];

export default function DayBook({ onNavigate }: DayBookProps) {
  const [selectedDate, setSelectedDate] = useState('2025-01-26');
  const [voucherTypeFilter, setVoucherTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = mockDayBookEntries.filter(entry => {
    const matchesType = voucherTypeFilter === 'all' || entry.voucherType === voucherTypeFilter;
    const matchesSearch = 
      entry.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.voucherNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.account.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const totalDebit = filteredEntries.reduce((sum, entry) => sum + entry.debit, 0);
  const totalCredit = filteredEntries.reduce((sum, entry) => sum + entry.credit, 0);
  const netMovement = totalDebit - totalCredit;

  const voucherTypeColors = {
    'Receipt': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Payment': 'bg-red-50 text-red-700 border-red-200',
    'Journal': 'bg-blue-50 text-blue-700 border-blue-200',
    'Contra': 'bg-purple-50 text-purple-700 border-purple-200'
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Day Book</h1>
            <p className="text-sm text-gray-500 mt-1">
              Chronological record of all daily transactions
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
            <label className="block text-xs text-gray-500 mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-2">Voucher Type</label>
            <select
              value={voucherTypeFilter}
              onChange={(e) => setVoucherTypeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            >
              <option value="all">All Types</option>
              <option value="Receipt">Receipt</option>
              <option value="Payment">Payment</option>
              <option value="Journal">Journal</option>
              <option value="Contra">Contra</option>
            </select>
          </div>
          <div className="sm:col-span-full xl:col-span-3">
            <label className="block text-xs text-gray-500 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by voucher, account, or description..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Total Entries</div>
            <div className="text-lg font-bold text-gray-900">{filteredEntries.length}</div>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Total Debit</div>
            <div className="text-lg font-bold text-emerald-900">
              AED {totalDebit.toLocaleString()}
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-3">
            <div className="text-xs text-red-700 mb-1">Total Credit</div>
            <div className="text-lg font-bold text-red-900">
              AED {totalCredit.toLocaleString()}
            </div>
          </div>
          <div className={`rounded-lg p-3 ${
            netMovement >= 0 ? 'bg-blue-50' : 'bg-amber-50'
          }`}>
            <div className={`text-xs mb-1 ${
              netMovement >= 0 ? 'text-blue-700' : 'text-amber-700'
            }`}>
              Net Movement
            </div>
            <div className={`text-lg font-bold ${
              netMovement >= 0 ? 'text-blue-900' : 'text-amber-900'
            }`}>
              AED {Math.abs(netMovement).toLocaleString()}
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="text-xs text-purple-700 mb-1">Balance Status</div>
            <Badge className={`${
              totalDebit === totalCredit
                ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                : 'bg-amber-100 text-amber-700 border-amber-300'
            } border`}>
              {totalDebit === totalCredit ? 'Balanced' : 'Unbalanced'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Time</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Voucher No</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Type</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Account</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Description</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Debit</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Credit</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">User</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.map((entry) => (
                  <tr key={entry.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600">{entry.time}</td>
                    <td className="p-4">
                      <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
                        {entry.voucherNo}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={`border text-xs ${voucherTypeColors[entry.voucherType]}`}>
                        {entry.voucherType}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm font-medium text-gray-900">{entry.account}</td>
                    <td className="p-4 text-sm text-gray-700">{entry.description}</td>
                    <td className="p-4 text-right text-sm font-medium text-emerald-700">
                      {entry.debit > 0 ? entry.debit.toLocaleString() : '-'}
                    </td>
                    <td className="p-4 text-right text-sm font-medium text-red-700">
                      {entry.credit > 0 ? entry.credit.toLocaleString() : '-'}
                    </td>
                    <td className="p-4 text-sm text-gray-600">{entry.user}</td>
                    <td className="p-4">
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <Eye className="size-4 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))}

                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-blue-50 font-semibold">
                  <td colSpan={5} className="p-4 text-blue-900">TOTAL</td>
                  <td className="p-4 text-right text-emerald-900">
                    AED {totalDebit.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-red-900">
                    AED {totalCredit.toLocaleString()}
                  </td>
                  <td colSpan={2}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12">
              <FileText className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No transactions found</p>
              <p className="text-sm text-gray-400 mt-1">
                No entries match your selected filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
