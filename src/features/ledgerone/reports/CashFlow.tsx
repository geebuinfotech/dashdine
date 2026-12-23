import { useState } from 'react';
import {
  Download,
  Printer,
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CashFlowProps {
  onNavigate?: (screen: string) => void;
}

interface CashFlowLine {
  id: string;
  name: string;
  amount: number;
  type: 'header' | 'line' | 'subtotal';
}

const mockCashFlowData = {
  operating: [
    { id: 'op-header', name: 'CASH FLOW FROM OPERATING ACTIVITIES', amount: 0, type: 'header' as const },
    { id: 'net-profit', name: 'Net Profit', amount: 1910000, type: 'line' as const },
    { id: 'depreciation', name: 'Add: Depreciation', amount: 75000, type: 'line' as const },
    { id: 'receivables', name: 'Less: Increase in Receivables', amount: -100000, type: 'line' as const },
    { id: 'inventory', name: 'Less: Increase in Inventory', amount: -50000, type: 'line' as const },
    { id: 'prepaid', name: 'Add: Decrease in Prepaid Expenses', amount: 80000, type: 'line' as const },
    { id: 'payables', name: 'Add: Increase in Payables', amount: 100000, type: 'line' as const },
    { id: 'vat', name: 'Add: Increase in VAT Payable', amount: 35000, type: 'line' as const },
    { id: 'salaries-payable', name: 'Less: Decrease in Salaries Payable', amount: -50000, type: 'line' as const },
    { id: 'op-total', name: 'Net Cash from Operating Activities', amount: 2000000, type: 'subtotal' as const }
  ],
  investing: [
    { id: 'inv-header', name: 'CASH FLOW FROM INVESTING ACTIVITIES', amount: 0, type: 'header' as const },
    { id: 'equipment', name: 'Purchase of Equipment', amount: -150000, type: 'line' as const },
    { id: 'inv-total', name: 'Net Cash from Investing Activities', amount: -150000, type: 'subtotal' as const }
  ],
  financing: [
    { id: 'fin-header', name: 'CASH FLOW FROM FINANCING ACTIVITIES', amount: 0, type: 'header' as const },
    { id: 'loan-repay', name: 'Loan Repayment', amount: -150000, type: 'line' as const },
    { id: 'fin-total', name: 'Net Cash from Financing Activities', amount: -150000, type: 'subtotal' as const }
  ]
};

export default function CashFlow({ onNavigate }: CashFlowProps) {
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');

  const netOperating = mockCashFlowData.operating.find(l => l.id === 'op-total')?.amount || 0;
  const netInvesting = mockCashFlowData.investing.find(l => l.id === 'inv-total')?.amount || 0;
  const netFinancing = mockCashFlowData.financing.find(l => l.id === 'fin-total')?.amount || 0;

  const netCashFlow = netOperating + netInvesting + netFinancing;
  const openingCash = 2550000;
  const closingCash = openingCash + netCashFlow;

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Cash Flow Statement</h1>
            <p className="text-sm text-gray-500 mt-1">
              Track cash movements - operating, investing, and financing activities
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
        </div>
      </div>

      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Operating</div>
            <div className="text-xl font-bold text-emerald-900">
              AED {(netOperating / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="text-xs text-red-700 mb-1">Investing</div>
            <div className="text-xl font-bold text-red-900">
              AED {(netInvesting / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="text-xs text-amber-700 mb-1">Financing</div>
            <div className="text-xl font-bold text-amber-900">
              AED {(netFinancing / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Net Cash Flow</div>
            <div className="text-xl font-bold text-blue-900">
              AED {(netCashFlow / 1000000).toFixed(2)}M
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Particulars</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Amount (AED)</th>
                </tr>
              </thead>
              <tbody>
                {/* Operating Activities */}
                {mockCashFlowData.operating.map((line) => (
                  <CashFlowRow key={line.id} line={line} />
                ))}

                <tr className="h-4"><td colSpan={2}></td></tr>

                {/* Investing Activities */}
                {mockCashFlowData.investing.map((line) => (
                  <CashFlowRow key={line.id} line={line} />
                ))}

                <tr className="h-4"><td colSpan={2}></td></tr>

                {/* Financing Activities */}
                {mockCashFlowData.financing.map((line) => (
                  <CashFlowRow key={line.id} line={line} />
                ))}

                <tr className="h-4"><td colSpan={2}></td></tr>

                {/* Net Increase */}
                <tr className="bg-purple-50 border-t border-b border-gray-300">
                  <td className="p-4 font-semibold text-purple-900">NET INCREASE IN CASH</td>
                  <td className="p-4 text-right font-semibold text-purple-900">
                    {netCashFlow.toLocaleString()}
                  </td>
                </tr>

                {/* Opening & Closing */}
                <tr className="border-b">
                  <td className="p-4 text-sm text-gray-700">Add: Opening Cash Balance</td>
                  <td className="p-4 text-right text-sm text-gray-900">{openingCash.toLocaleString()}</td>
                </tr>
                <tr className="bg-blue-100 border-t-2 border-b-2 border-gray-400">
                  <td className="p-4 font-bold text-blue-900">CLOSING CASH BALANCE</td>
                  <td className="p-4 text-right font-bold text-blue-900 text-lg">
                    {closingCash.toLocaleString()}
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

function CashFlowRow({ line }: { line: CashFlowLine }) {
  const getRowStyle = () => {
    switch (line.type) {
      case 'header':
        return 'bg-blue-50 font-semibold';
      case 'subtotal':
        return 'bg-emerald-50 font-semibold border-t border-b border-gray-300';
      default:
        return '';
    }
  };

  if (line.type === 'header') {
    return (
      <tr className={`border-b ${getRowStyle()}`}>
        <td className="p-4 text-sm text-blue-900" colSpan={2}>{line.name}</td>
      </tr>
    );
  }

  return (
    <tr className={`border-b hover:bg-gray-50 ${getRowStyle()}`}>
      <td className={`p-4 text-sm ${line.type === 'subtotal' ? 'text-emerald-900' : 'text-gray-700 pl-12'}`}>
        {line.name}
      </td>
      <td className={`p-4 text-right text-sm ${
        line.type === 'subtotal' ? 'font-semibold text-emerald-900' : 
        line.amount >= 0 ? 'text-gray-900' : 'text-red-700'
      }`}>
        {line.amount.toLocaleString()}
      </td>
    </tr>
  );
}
