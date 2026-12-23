import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BalanceSheetProps {
  onNavigate?: (screen: string) => void;
}

interface BSLine {
  id: string;
  name: string;
  type: 'header' | 'line' | 'subtotal' | 'total';
  amount: number;
  previousAmount?: number;
  children?: BSLine[];
}

const mockBSData = {
  assets: [
    {
      id: 'current-assets',
      name: 'CURRENT ASSETS',
      type: 'header' as const,
      amount: 5200000,
      previousAmount: 4850000,
      children: [
        { id: 'cash', name: 'Cash & Cash Equivalents', type: 'line' as const, amount: 3380000, previousAmount: 3100000 },
        { id: 'receivables', name: 'Accounts Receivable', type: 'line' as const, amount: 1150000, previousAmount: 1050000 },
        { id: 'inventory', name: 'Inventory', type: 'line' as const, amount: 600000, previousAmount: 550000 },
        { id: 'prepaid', name: 'Prepaid Expenses', type: 'line' as const, amount: 70000, previousAmount: 150000 }
      ]
    },
    {
      id: 'fixed-assets',
      name: 'FIXED ASSETS',
      type: 'header' as const,
      amount: 1700000,
      previousAmount: 1550000,
      children: [
        { id: 'equipment', name: 'Kitchen Equipment', type: 'line' as const, amount: 1350000, previousAmount: 1200000 },
        { id: 'furniture', name: 'Furniture & Fixtures', type: 'line' as const, amount: 350000, previousAmount: 350000 }
      ]
    },
    {
      id: 'total-assets',
      name: 'TOTAL ASSETS',
      type: 'total' as const,
      amount: 6900000,
      previousAmount: 6400000
    }
  ],
  liabilities: [
    {
      id: 'current-liabilities',
      name: 'CURRENT LIABILITIES',
      type: 'header' as const,
      amount: 1685000,
      previousAmount: 1600000,
      children: [
        { id: 'payables', name: 'Accounts Payable', type: 'line' as const, amount: 950000, previousAmount: 850000 },
        { id: 'vat', name: 'VAT Payable', type: 'line' as const, amount: 185000, previousAmount: 150000 },
        { id: 'salaries-payable', name: 'Salaries Payable', type: 'line' as const, amount: 550000, previousAmount: 600000 }
      ]
    },
    {
      id: 'long-term-liabilities',
      name: 'LONG-TERM LIABILITIES',
      type: 'header' as const,
      amount: 2350000,
      previousAmount: 2500000,
      children: [
        { id: 'loan', name: 'Bank Loan', type: 'line' as const, amount: 2350000, previousAmount: 2500000 }
      ]
    },
    {
      id: 'total-liabilities',
      name: 'TOTAL LIABILITIES',
      type: 'subtotal' as const,
      amount: 4035000,
      previousAmount: 4100000
    }
  ],
  equity: [
    {
      id: 'equity-section',
      name: 'EQUITY',
      type: 'header' as const,
      amount: 2865000,
      previousAmount: 2300000,
      children: [
        { id: 'capital', name: 'Share Capital', type: 'line' as const, amount: 5000000, previousAmount: 5000000 },
        { id: 'retained', name: 'Retained Earnings', type: 'line' as const, amount: -2135000, previousAmount: -2700000 }
      ]
    },
    {
      id: 'total-equity',
      name: 'TOTAL EQUITY',
      type: 'subtotal' as const,
      amount: 2865000,
      previousAmount: 2300000
    },
    {
      id: 'total-liabilities-equity',
      name: 'TOTAL LIABILITIES & EQUITY',
      type: 'total' as const,
      amount: 6900000,
      previousAmount: 6400000
    }
  ]
};

export default function BalanceSheet({ onNavigate }: BalanceSheetProps) {
  const [asOfDate, setAsOfDate] = useState('2025-01-31');
  const [showComparison, setShowComparison] = useState(true);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['current-assets', 'fixed-assets', 'current-liabilities', 'long-term-liabilities', 'equity-section'])
  );

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  const totalAssets = mockBSData.assets.find(a => a.id === 'total-assets')?.amount || 0;
  const totalLiabilities = mockBSData.liabilities.find(l => l.id === 'total-liabilities')?.amount || 0;
  const totalEquity = mockBSData.equity.find(e => e.id === 'total-equity')?.amount || 0;

  const debtToEquity = totalEquity !== 0 ? totalLiabilities / totalEquity : 0;
  const currentAssets = mockBSData.assets.find(a => a.id === 'current-assets')?.amount || 0;
  const currentLiabilities = mockBSData.liabilities.find(l => l.id === 'current-liabilities')?.amount || 0;
  const currentRatio = currentLiabilities !== 0 ? currentAssets / currentLiabilities : 0;

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Balance Sheet</h1>
            <p className="text-sm text-gray-500 mt-1">
              Statement of financial position - assets, liabilities, and equity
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

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-2">As of Date</label>
            <input
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            />
          </div>
          <div className="sm:col-span-full xl:col-span-3">
            <label className="block text-xs text-gray-500 mb-2">Options</label>
            <div className="flex items-center gap-4 h-[42px]">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showComparison}
                  onChange={(e) => setShowComparison(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span>Show Comparison</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Total Assets</div>
            <div className="text-xl font-bold text-blue-900">
              AED {(totalAssets / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="text-xs text-red-700 mb-1">Total Liabilities</div>
            <div className="text-xl font-bold text-red-900">
              AED {(totalLiabilities / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Total Equity</div>
            <div className="text-xl font-bold text-emerald-900">
              AED {(totalEquity / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="text-xs text-purple-700 mb-1">Current Ratio</div>
            <div className="text-xl font-bold text-purple-900">
              {currentRatio.toFixed(2)}:1
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[575px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Account</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Amount (AED)</th>
                  {showComparison && (
                    <>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Previous</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Change %</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {/* Assets */}
                {mockBSData.assets.map((line) => (
                  <BSLineRow
                    key={line.id}
                    line={line}
                    showComparison={showComparison}
                    isExpanded={expandedSections.has(line.id)}
                    onToggle={() => line.children && toggleSection(line.id)}
                  />
                ))}

                <tr className="h-4"><td colSpan={5}></td></tr>

                {/* Liabilities */}
                {mockBSData.liabilities.map((line) => (
                  <BSLineRow
                    key={line.id}
                    line={line}
                    showComparison={showComparison}
                    isExpanded={expandedSections.has(line.id)}
                    onToggle={() => line.children && toggleSection(line.id)}
                  />
                ))}

                <tr className="h-4"><td colSpan={5}></td></tr>

                {/* Equity */}
                {mockBSData.equity.map((line) => (
                  <BSLineRow
                    key={line.id}
                    line={line}
                    showComparison={showComparison}
                    isExpanded={expandedSections.has(line.id)}
                    onToggle={() => line.children && toggleSection(line.id)}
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

function BSLineRow({
  line,
  showComparison,
  isExpanded,
  onToggle
}: {
  line: BSLine;
  showComparison: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}) {
  const change = line.previousAmount
    ? ((line.amount - line.previousAmount) / Math.abs(line.previousAmount)) * 100
    : 0;

  const getRowStyle = () => {
    switch (line.type) {
      case 'header':
        return 'bg-blue-50 font-semibold';
      case 'subtotal':
        return 'bg-emerald-50 font-semibold border-t border-b border-gray-300';
      case 'total':
        return 'bg-blue-100 font-bold border-t-2 border-b-2 border-gray-400';
      default:
        return '';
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
        <td className="p-4 text-sm">{line.name}</td>
        <td className="p-4 text-right text-sm font-medium text-gray-900">
          {line.amount.toLocaleString()}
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

      {isExpanded &&
        line.children?.map((child) => (
          <tr key={child.id} className="border-b hover:bg-gray-50">
            <td className="p-3"></td>
            <td className="p-3 pl-12 text-sm text-gray-700">{child.name}</td>
            <td className="p-3 text-right text-sm text-gray-900">
              {child.amount.toLocaleString()}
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
                        ((child.amount - child.previousAmount) / Math.abs(child.previousAmount)) * 100 >= 0
                          ? 'text-emerald-600'
                          : 'text-red-600'
                      }
                    >
                      {((child.amount - child.previousAmount) / Math.abs(child.previousAmount)) * 100 >= 0 ? '+' : ''}
                      {(((child.amount - child.previousAmount) / Math.abs(child.previousAmount)) * 100).toFixed(1)}%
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
