import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  Building2,
  ChevronDown,
  ChevronRight,
  Eye,
  AlertCircle,
  CheckCircle2,
  Filter,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface TrialBalanceProps {
  onNavigate?: (screen: string) => void;
}

interface TBAccount {
  id: string;
  code: string;
  name: string;
  group: 'Assets' | 'Liabilities' | 'Equity' | 'Revenue' | 'Expenses';
  openingDr: number;
  openingCr: number;
  periodDr: number;
  periodCr: number;
  closingDr: number;
  closingCr: number;
}

const mockAccounts: TBAccount[] = [
  // Assets
  { id: '1', code: '1001', name: 'Cash in Hand', group: 'Assets', openingDr: 50000, openingCr: 0, periodDr: 850000, periodCr: 720000, closingDr: 180000, closingCr: 0 },
  { id: '2', code: '1002', name: 'Bank Account - Emirates NBD', group: 'Assets', openingDr: 2500000, openingCr: 0, periodDr: 12500000, periodCr: 11800000, closingDr: 3200000, closingCr: 0 },
  { id: '3', code: '1101', name: 'Accounts Receivable', group: 'Assets', openingDr: 850000, openingCr: 0, periodDr: 3500000, periodCr: 3200000, closingDr: 1150000, closingCr: 0 },
  { id: '4', code: '1201', name: 'Inventory - Raw Materials', group: 'Assets', openingDr: 450000, openingCr: 0, periodDr: 2800000, periodCr: 2650000, closingDr: 600000, closingCr: 0 },
  { id: '5', code: '1301', name: 'Furniture & Fixtures', group: 'Assets', openingDr: 350000, openingCr: 0, periodDr: 0, periodCr: 0, closingDr: 350000, closingCr: 0 },
  { id: '6', code: '1302', name: 'Kitchen Equipment', group: 'Assets', openingDr: 1200000, openingCr: 0, periodDr: 150000, periodCr: 0, closingDr: 1350000, closingCr: 0 },
  { id: '7', code: '1401', name: 'Prepaid Rent', group: 'Assets', openingDr: 180000, openingCr: 0, periodDr: 540000, periodCr: 450000, closingDr: 270000, closingCr: 0 },
  
  // Liabilities
  { id: '8', code: '2001', name: 'Accounts Payable', group: 'Liabilities', openingDr: 0, openingCr: 650000, periodDr: 2800000, periodCr: 3100000, closingDr: 0, closingCr: 950000 },
  { id: '9', code: '2002', name: 'VAT Payable', group: 'Liabilities', openingDr: 0, openingCr: 125000, periodDr: 185000, periodCr: 245000, closingDr: 0, closingCr: 185000 },
  { id: '10', code: '2101', name: 'Staff Salaries Payable', group: 'Liabilities', openingDr: 0, openingCr: 450000, periodDr: 5400000, periodCr: 5500000, closingDr: 0, closingCr: 550000 },
  { id: '11', code: '2201', name: 'Bank Loan - ADCB', group: 'Liabilities', openingDr: 0, openingCr: 2500000, periodDr: 150000, periodCr: 0, closingDr: 0, closingCr: 2350000 },
  
  // Equity
  { id: '12', code: '3001', name: 'Share Capital', group: 'Equity', openingDr: 0, openingCr: 5000000, periodDr: 0, periodCr: 0, closingDr: 0, closingCr: 5000000 },
  { id: '13', code: '3002', name: 'Retained Earnings', group: 'Equity', openingDr: 0, openingCr: 1855000, periodDr: 0, periodCr: 0, closingDr: 0, closingCr: 1855000 },
  
  // Revenue
  { id: '14', code: '4001', name: 'Food Sales', group: 'Revenue', openingDr: 0, openingCr: 0, periodDr: 0, periodCr: 8500000, closingDr: 0, closingCr: 8500000 },
  { id: '15', code: '4002', name: 'Beverage Sales', group: 'Revenue', openingDr: 0, openingCr: 0, periodDr: 0, periodCr: 3200000, closingDr: 0, closingCr: 3200000 },
  { id: '16', code: '4003', name: 'Delivery Revenue', group: 'Revenue', openingDr: 0, openingCr: 0, periodDr: 0, periodCr: 1800000, closingDr: 0, closingCr: 1800000 },
  
  // Expenses
  { id: '17', code: '5001', name: 'Cost of Goods Sold - Food', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 2550000, periodCr: 0, closingDr: 2550000, closingCr: 0 },
  { id: '18', code: '5002', name: 'Cost of Goods Sold - Beverage', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 800000, periodCr: 0, closingDr: 800000, closingCr: 0 },
  { id: '19', code: '6001', name: 'Staff Salaries', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 5400000, periodCr: 0, closingDr: 5400000, closingCr: 0 },
  { id: '20', code: '6002', name: 'Rent Expense', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 1620000, periodCr: 0, closingDr: 1620000, closingCr: 0 },
  { id: '21', code: '6003', name: 'Utilities Expense', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 385000, periodCr: 0, closingDr: 385000, closingCr: 0 },
  { id: '22', code: '6004', name: 'Marketing Expense', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 450000, periodCr: 0, closingDr: 450000, closingCr: 0 },
  { id: '23', code: '6005', name: 'Maintenance & Repairs', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 285000, periodCr: 0, closingDr: 285000, closingCr: 0 },
  { id: '24', code: '7001', name: 'Bank Charges', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 25000, periodCr: 0, closingDr: 25000, closingCr: 0 },
  { id: '25', code: '7002', name: 'Depreciation Expense', group: 'Expenses', openingDr: 0, openingCr: 0, periodDr: 75000, periodCr: 0, closingDr: 75000, closingCr: 0 }
];

export default function TrialBalance({ onNavigate }: TrialBalanceProps) {
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');
  const [outlet, setOutlet] = useState<string>('all');
  const [showZeroBalances, setShowZeroBalances] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(['Assets', 'Liabilities', 'Equity', 'Revenue', 'Expenses'])
  );

  // Group accounts
  const groupedAccounts = mockAccounts.reduce((acc, account) => {
    if (!acc[account.group]) acc[account.group] = [];
    acc[account.group].push(account);
    return acc;
  }, {} as Record<string, TBAccount[]>);

  // Calculate group totals
  const calculateGroupTotals = (group: string) => {
    const accounts = groupedAccounts[group] || [];
    return accounts.reduce(
      (totals, acc) => ({
        openingDr: totals.openingDr + acc.openingDr,
        openingCr: totals.openingCr + acc.openingCr,
        periodDr: totals.periodDr + acc.periodDr,
        periodCr: totals.periodCr + acc.periodCr,
        closingDr: totals.closingDr + acc.closingDr,
        closingCr: totals.closingCr + acc.closingCr
      }),
      { openingDr: 0, openingCr: 0, periodDr: 0, periodCr: 0, closingDr: 0, closingCr: 0 }
    );
  };

  // Calculate grand totals
  const grandTotals = mockAccounts.reduce(
    (totals, acc) => ({
      openingDr: totals.openingDr + acc.openingDr,
      openingCr: totals.openingCr + acc.openingCr,
      periodDr: totals.periodDr + acc.periodDr,
      periodCr: totals.periodCr + acc.periodCr,
      closingDr: totals.closingDr + acc.closingDr,
      closingCr: totals.closingCr + acc.closingCr
    }),
    { openingDr: 0, openingCr: 0, periodDr: 0, periodCr: 0, closingDr: 0, closingCr: 0 }
  );

  const isBalanced = Math.abs(grandTotals.closingDr - grandTotals.closingCr) < 0.01;

  const toggleGroup = (group: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(group)) {
      newExpanded.delete(group);
    } else {
      newExpanded.add(group);
    }
    setExpandedGroups(newExpanded);
  };

  const groups = ['Assets', 'Liabilities', 'Equity', 'Revenue', 'Expenses'];

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Trial Balance</h1>
            <p className="text-sm text-gray-500 mt-1">
              Verify debit and credit balances across all accounts
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Printer className="size-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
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
          <div>
            <label className="block text-xs text-gray-500 mb-2">Outlet</label>
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            >
              <option value="all">All Outlets</option>
              <option value="downtown">Downtown Branch</option>
              <option value="marina">Marina Mall</option>
              <option value="airport">Airport Terminal</option>
            </select>
          </div>
          <div className="sm:col-span-full xl:col-span-2">
            <label className="block text-xs text-gray-500 mb-2">Options</label>
            <div className="flex items-center gap-4 h-[42px]">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showZeroBalances}
                  onChange={(e) => setShowZeroBalances(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span>Show Zero Balances</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Balance Status */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              {isBalanced ? (
                <>
                  <CheckCircle2 className="size-5 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-900">Trial Balance is Balanced</span>
                </>
              ) : (
                <>
                  <AlertCircle className="size-5 text-red-600" />
                  <span className="text-sm font-medium text-red-900">Trial Balance is Out of Balance</span>
                </>
              )}
            </div>
            <div className="text-sm text-gray-600">
              Total Accounts: <span className="font-semibold text-gray-900">{mockAccounts.length}</span>
            </div>
          </div>

          {!isBalanced && (
            <Badge className="bg-red-50 text-red-700 border border-red-200">
              Difference: AED {Math.abs(grandTotals.closingDr - grandTotals.closingCr).toLocaleString()}
            </Badge>
          )}
        </div>
      </div>

      {/* Trial Balance Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-24">Code</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Account Name</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase" colSpan={2}>
                    Opening Balance
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase" colSpan={2}>
                    Period Movement
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase" colSpan={2}>
                    Closing Balance
                  </th>
                </tr>
                <tr className="bg-gray-100">
                  <th colSpan={3}></th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Debit</th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Credit</th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Debit</th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Credit</th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Debit</th>
                  <th className="text-right p-2 text-xs font-semibold text-gray-600">Credit</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => {
                  const accounts = groupedAccounts[group] || [];
                  const groupTotals = calculateGroupTotals(group);
                  const isExpanded = expandedGroups.has(group);

                  return (
                    <>
                      {/* Group Header */}
                      <tr
                        key={group}
                        className="bg-blue-50 border-b cursor-pointer hover:bg-blue-100 transition-colors"
                        onClick={() => toggleGroup(group)}
                      >
                        <td className="p-4">
                          <button className="p-1">
                            {isExpanded ? (
                              <ChevronDown className="size-4 text-blue-600" />
                            ) : (
                              <ChevronRight className="size-4 text-blue-600" />
                            )}
                          </button>
                        </td>
                        <td colSpan={2} className="p-4">
                          <div className="font-semibold text-blue-900">{group}</div>
                          <div className="text-xs text-blue-700 mt-0.5">{accounts.length} accounts</div>
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.openingDr.toLocaleString()}
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.openingCr.toLocaleString()}
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.periodDr.toLocaleString()}
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.periodCr.toLocaleString()}
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.closingDr.toLocaleString()}
                        </td>
                        <td className="p-4 text-right text-sm font-semibold text-blue-900">
                          {groupTotals.closingCr.toLocaleString()}
                        </td>
                      </tr>

                      {/* Group Accounts */}
                      {isExpanded &&
                        accounts.map((account) => (
                          <tr key={account.id} className="border-b hover:bg-gray-50">
                            <td className="p-4"></td>
                            <td className="p-4 text-sm text-gray-600">{account.code}</td>
                            <td className="p-4 text-sm text-gray-900">{account.name}</td>
                            <td className="p-4 text-right text-sm text-gray-900">
                              {account.openingDr > 0 ? account.openingDr.toLocaleString() : '-'}
                            </td>
                            <td className="p-4 text-right text-sm text-gray-900">
                              {account.openingCr > 0 ? account.openingCr.toLocaleString() : '-'}
                            </td>
                            <td className="p-4 text-right text-sm text-gray-900">
                              {account.periodDr > 0 ? account.periodDr.toLocaleString() : '-'}
                            </td>
                            <td className="p-4 text-right text-sm text-gray-900">
                              {account.periodCr > 0 ? account.periodCr.toLocaleString() : '-'}
                            </td>
                            <td className="p-4 text-right text-sm font-medium text-gray-900">
                              {account.closingDr > 0 ? account.closingDr.toLocaleString() : '-'}
                            </td>
                            <td className="p-4 text-right text-sm font-medium text-gray-900">
                              {account.closingCr > 0 ? account.closingCr.toLocaleString() : '-'}
                            </td>
                          </tr>
                        ))}
                    </>
                  );
                })}

                {/* Grand Total */}
                <tr className="border-t-2 border-gray-300 bg-blue-100 font-semibold">
                  <td colSpan={3} className="p-4 text-blue-900">GRAND TOTAL</td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.openingDr.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.openingCr.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.periodDr.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.periodCr.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.closingDr.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-blue-900">
                    {grandTotals.closingCr.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
