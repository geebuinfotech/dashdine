import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  TrendingUp,
  TrendingDown,
  Building2,
  Percent,
  Eye,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProfitAndLossProps {
  onNavigate?: (screen: string) => void;
}

interface PLLine {
  id: string;
  name: string;
  type: 'revenue' | 'cogs' | 'expense' | 'subtotal' | 'total';
  amount: number;
  previousAmount?: number;
  children?: PLLine[];
}

const mockPLData: PLLine[] = [
  {
    id: 'revenue',
    name: 'REVENUE',
    type: 'revenue',
    amount: 13500000,
    previousAmount: 12800000,
    children: [
      { id: 'food-sales', name: 'Food Sales', type: 'revenue', amount: 8500000, previousAmount: 8100000 },
      { id: 'beverage-sales', name: 'Beverage Sales', type: 'revenue', amount: 3200000, previousAmount: 3000000 },
      { id: 'delivery', name: 'Delivery Revenue', type: 'revenue', amount: 1800000, previousAmount: 1700000 }
    ]
  },
  {
    id: 'cogs',
    name: 'COST OF GOODS SOLD',
    type: 'cogs',
    amount: 3350000,
    previousAmount: 3200000,
    children: [
      { id: 'food-cost', name: 'Cost of Goods Sold - Food', type: 'cogs', amount: 2550000, previousAmount: 2430000 },
      { id: 'beverage-cost', name: 'Cost of Goods Sold - Beverage', type: 'cogs', amount: 800000, previousAmount: 770000 }
    ]
  },
  {
    id: 'gross-profit',
    name: 'GROSS PROFIT',
    type: 'subtotal',
    amount: 10150000,
    previousAmount: 9600000
  },
  {
    id: 'operating-expenses',
    name: 'OPERATING EXPENSES',
    type: 'expense',
    amount: 8215000,
    previousAmount: 7850000,
    children: [
      { id: 'salaries', name: 'Staff Salaries', type: 'expense', amount: 5400000, previousAmount: 5200000 },
      { id: 'rent', name: 'Rent Expense', type: 'expense', amount: 1620000, previousAmount: 1620000 },
      { id: 'utilities', name: 'Utilities Expense', type: 'expense', amount: 385000, previousAmount: 360000 },
      { id: 'marketing', name: 'Marketing Expense', type: 'expense', amount: 450000, previousAmount: 380000 },
      { id: 'maintenance', name: 'Maintenance & Repairs', type: 'expense', amount: 285000, previousAmount: 220000 },
      { id: 'depreciation', name: 'Depreciation Expense', type: 'expense', amount: 75000, previousAmount: 70000 }
    ]
  },
  {
    id: 'ebitda',
    name: 'EBITDA',
    type: 'subtotal',
    amount: 1935000,
    previousAmount: 1750000
  },
  {
    id: 'other-expenses',
    name: 'OTHER EXPENSES',
    type: 'expense',
    amount: 25000,
    previousAmount: 22000,
    children: [
      { id: 'bank-charges', name: 'Bank Charges', type: 'expense', amount: 25000, previousAmount: 22000 }
    ]
  },
  {
    id: 'net-profit',
    name: 'NET PROFIT',
    type: 'total',
    amount: 1910000,
    previousAmount: 1728000
  }
];

export default function ProfitAndLoss({ onNavigate }: ProfitAndLossProps) {
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');
  const [outlet, setOutlet] = useState<string>('all');
  const [showComparison, setShowComparison] = useState(true);
  const [expandedLines, setExpandedLines] = useState<Set<string>>(
    new Set(['revenue', 'cogs', 'operating-expenses', 'other-expenses'])
  );

  const revenue = mockPLData.find(l => l.id === 'revenue')?.amount || 0;
  const grossProfit = mockPLData.find(l => l.id === 'gross-profit')?.amount || 0;
  const ebitda = mockPLData.find(l => l.id === 'ebitda')?.amount || 0;
  const netProfit = mockPLData.find(l => l.id === 'net-profit')?.amount || 0;

  const grossMargin = (grossProfit / revenue) * 100;
  const ebitdaMargin = (ebitda / revenue) * 100;
  const netMargin = (netProfit / revenue) * 100;

  const prevRevenue = mockPLData.find(l => l.id === 'revenue')?.previousAmount || 0;
  const prevNetProfit = mockPLData.find(l => l.id === 'net-profit')?.previousAmount || 0;
  
  const revenueGrowth = ((revenue - prevRevenue) / prevRevenue) * 100;
  const profitGrowth = ((netProfit - prevNetProfit) / prevNetProfit) * 100;

  const toggleLine = (id: string) => {
    const newExpanded = new Set(expandedLines);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedLines(newExpanded);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Profit & Loss Statement</h1>
            <p className="text-sm text-gray-500 mt-1">
              Income statement showing revenue, expenses, and net profit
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
                  checked={showComparison}
                  onChange={(e) => setShowComparison(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span>Show Previous Period</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Revenue</div>
            <div className="text-xl font-bold text-blue-900">
              AED {(revenue / 1000000).toFixed(2)}M
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              {revenueGrowth >= 0 ? (
                <TrendingUp className="size-3 text-emerald-600" />
              ) : (
                <TrendingDown className="size-3 text-red-600" />
              )}
              <span className={revenueGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Gross Profit</div>
            <div className="text-xl font-bold text-emerald-900">
              AED {(grossProfit / 1000000).toFixed(2)}M
            </div>
            <div className="text-xs text-emerald-700 mt-1">{grossMargin.toFixed(1)}% margin</div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="text-xs text-purple-700 mb-1">EBITDA</div>
            <div className="text-xl font-bold text-purple-900">
              AED {(ebitda / 1000000).toFixed(2)}M
            </div>
            <div className="text-xs text-purple-700 mt-1">{ebitdaMargin.toFixed(1)}% margin</div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="text-xs text-amber-700 mb-1">Net Profit</div>
            <div className="text-xl font-bold text-amber-900">
              AED {(netProfit / 1000000).toFixed(2)}M
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              {profitGrowth >= 0 ? (
                <TrendingUp className="size-3 text-emerald-600" />
              ) : (
                <TrendingDown className="size-3 text-red-600" />
              )}
              <span className={profitGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                {profitGrowth >= 0 ? '+' : ''}{profitGrowth.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Net Margin</div>
            <div className="text-xl font-bold text-blue-900">{netMargin.toFixed(1)}%</div>
            <div className="text-xs text-blue-700 mt-1">of revenue</div>
          </div>
        </div>
      </div>

      {/* P&L Statement */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Account
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Amount (AED)
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    % of Revenue
                  </th>
                  {showComparison && (
                    <>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                        Previous Period
                      </th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                        Change %
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {mockPLData.map((line) => (
                  <PLLineRow
                    key={line.id}
                    line={line}
                    revenue={revenue}
                    showComparison={showComparison}
                    isExpanded={expandedLines.has(line.id)}
                    onToggle={() => line.children && toggleLine(line.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function PLLineRow({
  line,
  revenue,
  showComparison,
  isExpanded,
  onToggle,
  indent = 0
}: {
  line: PLLine;
  revenue: number;
  showComparison: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
  indent?: number;
}) {
  const percentOfRevenue = (Math.abs(line.amount) / revenue) * 100;
  const change = line.previousAmount
    ? ((line.amount - line.previousAmount) / line.previousAmount) * 100
    : 0;

  const getRowStyle = () => {
    switch (line.type) {
      case 'revenue':
        return 'bg-blue-50 font-semibold';
      case 'cogs':
        return 'bg-orange-50 font-semibold';
      case 'expense':
        return 'bg-purple-50 font-semibold';
      case 'subtotal':
        return 'bg-emerald-50 font-semibold border-t border-b border-gray-300';
      case 'total':
        return 'bg-blue-100 font-bold border-t-2 border-b-2 border-gray-400';
      default:
        return '';
    }
  };

  const getAmountColor = () => {
    switch (line.type) {
      case 'revenue':
        return 'text-blue-900';
      case 'subtotal':
        return 'text-emerald-900';
      case 'total':
        return 'text-blue-900';
      default:
        return 'text-gray-900';
    }
  };

  return (
    <>
      <tr className={`border-b hover:bg-gray-50 ${getRowStyle()}`}>
        <td className="p-4">
          {line.children && line.children.length > 0 && (
            <button onClick={onToggle} className="p-1">
              {isExpanded ? (
                <ChevronDown className="size-4 text-gray-600" />
              ) : (
                <ChevronRight className="size-4 text-gray-600" />
              )}
            </button>
          )}
        </td>
        <td className="p-4" style={{ paddingLeft: `${16 + indent * 24}px` }}>
          <div className={`text-sm ${line.type === 'total' || line.type === 'subtotal' ? 'font-semibold' : ''}`}>
            {line.name}
          </div>
        </td>
        <td className={`p-4 text-right text-sm ${getAmountColor()}`}>
          {line.amount.toLocaleString()}
        </td>
        <td className="p-4 text-right text-sm text-gray-600">
          {line.type !== 'total' && line.type !== 'subtotal' && (
            <>{percentOfRevenue.toFixed(1)}%</>
          )}
        </td>
        {showComparison && (
          <>
            <td className="p-4 text-right text-sm text-gray-600">
              {line.previousAmount?.toLocaleString() || '-'}
            </td>
            <td className="p-4 text-right text-sm">
              {line.previousAmount && (
                <span className={change >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                  {change >= 0 ? '+' : ''}{change.toFixed(1)}%
                </span>
              )}
            </td>
          </>
        )}
      </tr>

      {/* Child Rows */}
      {isExpanded &&
        line.children?.map((child) => (
          <tr key={child.id} className="border-b hover:bg-gray-50">
            <td className="p-3"></td>
            <td className="p-3 pl-12 text-sm text-gray-700">{child.name}</td>
            <td className="p-3 text-right text-sm text-gray-900">
              {child.amount.toLocaleString()}
            </td>
            <td className="p-3 text-right text-sm text-gray-600">
              {((Math.abs(child.amount) / revenue) * 100).toFixed(1)}%
            </td>
            {showComparison && (
              <>
                <td className="p-3 text-right text-sm text-gray-600">
                  {child.previousAmount?.toLocaleString() || '-'}
                </td>
                <td className="p-3 text-right text-sm">
                  {child.previousAmount && (
                    <span
                      className={
                        ((child.amount - child.previousAmount) / child.previousAmount) * 100 >= 0
                          ? 'text-emerald-600'
                          : 'text-red-600'
                      }
                    >
                      {((child.amount - child.previousAmount) / child.previousAmount) * 100 >= 0
                        ? '+'
                        : ''}
                      {(((child.amount - child.previousAmount) / child.previousAmount) * 100).toFixed(1)}%
                    </span>
                  )}
                </td>
              </>
            )}
          </tr>
        ))}
    </>
  );
}
