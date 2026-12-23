import { useState } from 'react';
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Store,
  BarChart3,
  Eye,
  ChevronDown,
  ChevronRight,
  Filter,
  RefreshCw,
  Percent,
  Settings,
  FileText,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { OutletPLDetailsDrawer } from './OutletPLDetailsDrawer';
import { OutletComparisonModal } from './OutletComparisonModal';

interface OutletPLProps {
  onNavigate?: (screen: string) => void;
}

interface OutletData {
  outletId: string;
  outletName: string;
  location: string;
  manager: string;
  revenue: {
    food: number;
    beverage: number;
    other: number;
    total: number;
  };
  cogs: {
    food: number;
    beverage: number;
    other: number;
    total: number;
  };
  expenses: {
    salaries: number;
    rent: number;
    utilities: number;
    marketing: number;
    maintenance: number;
    other: number;
    total: number;
  };
  grossProfit: number;
  grossMargin: number;
  ebitda: number;
  ebitdaMargin: number;
  netProfit: number;
  netMargin: number;
  previousMonth?: {
    revenue: number;
    netProfit: number;
  };
}

const mockOutletData: OutletData[] = [
  {
    outletId: 'OUT-001',
    outletName: 'Downtown Branch',
    location: 'Dubai Downtown',
    manager: 'Ahmed Hassan',
    revenue: {
      food: 285000,
      beverage: 125000,
      other: 15000,
      total: 425000
    },
    cogs: {
      food: 85500,
      beverage: 31250,
      other: 4500,
      total: 121250
    },
    expenses: {
      salaries: 95000,
      rent: 45000,
      utilities: 12000,
      marketing: 8500,
      maintenance: 6500,
      other: 12000,
      total: 179000
    },
    grossProfit: 303750,
    grossMargin: 71.47,
    ebitda: 124750,
    ebitdaMargin: 29.35,
    netProfit: 124750,
    netMargin: 29.35,
    previousMonth: {
      revenue: 398000,
      netProfit: 115000
    }
  },
  {
    outletId: 'OUT-002',
    outletName: 'Marina Mall',
    location: 'Dubai Marina',
    manager: 'Sarah Ahmed',
    revenue: {
      food: 325000,
      beverage: 145000,
      other: 18000,
      total: 488000
    },
    cogs: {
      food: 97500,
      beverage: 36250,
      other: 5400,
      total: 139150
    },
    expenses: {
      salaries: 105000,
      rent: 65000,
      utilities: 15000,
      marketing: 12000,
      maintenance: 8000,
      other: 14000,
      total: 219000
    },
    grossProfit: 348850,
    grossMargin: 71.49,
    ebitda: 129850,
    ebitdaMargin: 26.61,
    netProfit: 129850,
    netMargin: 26.61,
    previousMonth: {
      revenue: 465000,
      netProfit: 118000
    }
  },
  {
    outletId: 'OUT-003',
    outletName: 'Airport Terminal',
    location: 'Dubai International Airport',
    manager: 'Mohammed Ali',
    revenue: {
      food: 395000,
      beverage: 185000,
      other: 25000,
      total: 605000
    },
    cogs: {
      food: 118500,
      beverage: 46250,
      other: 7500,
      total: 172250
    },
    expenses: {
      salaries: 125000,
      rent: 95000,
      utilities: 18000,
      marketing: 10000,
      maintenance: 9500,
      other: 16500,
      total: 274000
    },
    grossProfit: 432750,
    grossMargin: 71.53,
    ebitda: 158750,
    ebitdaMargin: 26.24,
    netProfit: 158750,
    netMargin: 26.24,
    previousMonth: {
      revenue: 578000,
      netProfit: 145000
    }
  },
  {
    outletId: 'OUT-004',
    outletName: 'Mall of Emirates',
    location: 'Al Barsha',
    manager: 'Fatima Rashid',
    revenue: {
      food: 298000,
      beverage: 132000,
      other: 16000,
      total: 446000
    },
    cogs: {
      food: 89400,
      beverage: 33000,
      other: 4800,
      total: 127200
    },
    expenses: {
      salaries: 98000,
      rent: 58000,
      utilities: 13500,
      marketing: 11000,
      maintenance: 7500,
      other: 13500,
      total: 201500
    },
    grossProfit: 318800,
    grossMargin: 71.48,
    ebitda: 117300,
    ebitdaMargin: 26.30,
    netProfit: 117300,
    netMargin: 26.30,
    previousMonth: {
      revenue: 428000,
      netProfit: 108000
    }
  },
  {
    outletId: 'OUT-005',
    outletName: 'Business Bay',
    location: 'Business Bay',
    manager: 'Omar Khalid',
    revenue: {
      food: 215000,
      beverage: 95000,
      other: 12000,
      total: 322000
    },
    cogs: {
      food: 64500,
      beverage: 23750,
      other: 3600,
      total: 91850
    },
    expenses: {
      salaries: 82000,
      rent: 42000,
      utilities: 10500,
      marketing: 7500,
      maintenance: 5500,
      other: 10500,
      total: 158000
    },
    grossProfit: 230150,
    grossMargin: 71.47,
    ebitda: 72150,
    ebitdaMargin: 22.41,
    netProfit: 72150,
    netMargin: 22.41,
    previousMonth: {
      revenue: 305000,
      netProfit: 65000
    }
  }
];

export default function OutletPL({ onNavigate }: OutletPLProps) {
  const [period, setPeriod] = useState('2025-01');
  const [viewMode, setViewMode] = useState<'summary' | 'detailed'>('summary');
  const [selectedOutlet, setSelectedOutlet] = useState<OutletData | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  // Calculate totals
  const totals = mockOutletData.reduce((acc, outlet) => ({
    revenue: acc.revenue + outlet.revenue.total,
    cogs: acc.cogs + outlet.cogs.total,
    grossProfit: acc.grossProfit + outlet.grossProfit,
    expenses: acc.expenses + outlet.expenses.total,
    ebitda: acc.ebitda + outlet.ebitda,
    netProfit: acc.netProfit + outlet.netProfit,
    prevRevenue: acc.prevRevenue + (outlet.previousMonth?.revenue || 0),
    prevProfit: acc.prevProfit + (outlet.previousMonth?.netProfit || 0)
  }), {
    revenue: 0,
    cogs: 0,
    grossProfit: 0,
    expenses: 0,
    ebitda: 0,
    netProfit: 0,
    prevRevenue: 0,
    prevProfit: 0
  });

  const revenueGrowth = ((totals.revenue - totals.prevRevenue) / totals.prevRevenue) * 100;
  const profitGrowth = ((totals.netProfit - totals.prevProfit) / totals.prevProfit) * 100;

  const handleViewDetails = (outlet: OutletData) => {
    setSelectedOutlet(outlet);
    setShowDetailsDrawer(true);
  };

  const toggleRowExpansion = (outletId: string) => {
    setExpandedRows(prev =>
      prev.includes(outletId)
        ? prev.filter(id => id !== outletId)
        : [...prev, outletId]
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Outlet-wise P&L</h1>
            <p className="text-sm text-gray-500 mt-1">
              Profit & Loss statement by outlet/branch
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowComparisonModal(true)}
            >
              <BarChart3 className="size-4 mr-2" />
              Compare Outlets
            </Button>
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as 'summary' | 'detailed')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            >
              <option value="summary">Summary View</option>
              <option value="detailed">Detailed View</option>
            </select>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Period Selector & Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="col-span-1 bg-white border rounded-lg p-3">
            <label className="block text-xs text-gray-500 mb-2">Period</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <input
                type="month"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-blue-700 font-medium">Total Revenue</span>
              <DollarSign className="size-4 text-blue-600" />
            </div>
            <div className="text-xl font-bold text-blue-900">
              AED {totals.revenue.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              {revenueGrowth >= 0 ? (
                <TrendingUp className="size-3 text-emerald-600" />
              ) : (
                <TrendingDown className="size-3 text-red-600" />
              )}
              <span className={revenueGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                {Math.abs(revenueGrowth).toFixed(1)}% vs prev
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3 border border-emerald-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-emerald-700 font-medium">Gross Profit</span>
              <TrendingUp className="size-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-900">
              AED {totals.grossProfit.toLocaleString()}
            </div>
            <div className="text-xs text-emerald-700 mt-1">
              {((totals.grossProfit / totals.revenue) * 100).toFixed(1)}% margin
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-purple-700 font-medium">EBITDA</span>
              <BarChart3 className="size-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-purple-900">
              AED {totals.ebitda.toLocaleString()}
            </div>
            <div className="text-xs text-purple-700 mt-1">
              {((totals.ebitda / totals.revenue) * 100).toFixed(1)}% margin
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-3 border border-amber-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-amber-700 font-medium">Net Profit</span>
              <DollarSign className="size-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-amber-900">
              AED {totals.netProfit.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              {profitGrowth >= 0 ? (
                <TrendingUp className="size-3 text-emerald-600" />
              ) : (
                <TrendingDown className="size-3 text-red-600" />
              )}
              <span className={profitGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                {Math.abs(profitGrowth).toFixed(1)}% vs prev
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            All Outlets ({mockOutletData.length})
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="size-4 mr-2" />
            Refresh Data
          </Button>
          <div className="flex items-center gap-2 ml-auto max-2xl:flex-wrap">
            <span className="text-xs text-gray-500">Show:</span>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300" defaultChecked />
              <span>Revenue</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300" defaultChecked />
              <span>COGS</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300" defaultChecked />
              <span>Expenses</span>
            </label>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Outlet
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Revenue
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    COGS
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Gross Profit
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    GP %
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Expenses
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    EBITDA
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Net Profit
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Net Margin %
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Trend
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockOutletData.map((outlet) => (
                  <OutletPLRow
                    key={outlet.outletId}
                    outlet={outlet}
                    isExpanded={expandedRows.includes(outlet.outletId)}
                    onToggleExpand={() => toggleRowExpansion(outlet.outletId)}
                    onViewDetails={() => handleViewDetails(outlet)}
                    viewMode={viewMode}
                  />
                ))}
                
                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-gray-50 font-semibold">
                  <td className="p-4"></td>
                  <td className="p-4 text-sm text-gray-900">TOTAL</td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.revenue.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.cogs.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-emerald-700">
                    AED {totals.grossProfit.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-emerald-700">
                    {((totals.grossProfit / totals.revenue) * 100).toFixed(1)}%
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.expenses.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-purple-700">
                    AED {totals.ebitda.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-blue-700">
                    AED {totals.netProfit.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-blue-700">
                    {((totals.netProfit / totals.revenue) * 100).toFixed(1)}%
                  </td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Outlet Details Drawer */}
      {showDetailsDrawer && selectedOutlet && (
        <OutletPLDetailsDrawer
          outlet={selectedOutlet}
          period={period}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedOutlet(null);
          }}
        />
      )}

      {/* Comparison Modal */}
      {showComparisonModal && (
        <OutletComparisonModal
          outlets={mockOutletData}
          period={period}
          onClose={() => setShowComparisonModal(false)}
        />
      )}
    </div>
  );
}

function OutletPLRow({
  outlet,
  isExpanded,
  onToggleExpand,
  onViewDetails,
  viewMode
}: {
  outlet: OutletData;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onViewDetails: () => void;
  viewMode: 'summary' | 'detailed';
}) {
  const revenueGrowth = outlet.previousMonth 
    ? ((outlet.revenue.total - outlet.previousMonth.revenue) / outlet.previousMonth.revenue) * 100
    : 0;
  
  const profitGrowth = outlet.previousMonth
    ? ((outlet.netProfit - outlet.previousMonth.netProfit) / outlet.previousMonth.netProfit) * 100
    : 0;

  return (
    <>
      <tr className="border-b hover:bg-gray-50 transition-colors">
        <td className="p-4">
          {viewMode === 'detailed' && (
            <button
              onClick={onToggleExpand}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="size-4 text-gray-600" />
              ) : (
                <ChevronRight className="size-4 text-gray-600" />
              )}
            </button>
          )}
        </td>
        
        <td className="p-4">
          <div>
            <div className="font-semibold text-sm text-gray-900 flex items-center gap-2">
              <Store className="size-4 text-blue-600" />
              {outlet.outletName}
            </div>
            <div className="text-xs text-gray-500 mt-0.5">{outlet.location}</div>
            <div className="text-xs text-gray-400 mt-0.5">Manager: {outlet.manager}</div>
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-gray-900">
            AED {outlet.revenue.total.toLocaleString()}
          </div>
          {outlet.previousMonth && (
            <div className="text-xs text-gray-500 mt-0.5">
              {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
            </div>
          )}
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-900">
            AED {outlet.cogs.total.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {((outlet.cogs.total / outlet.revenue.total) * 100).toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-emerald-700">
            AED {outlet.grossProfit.toLocaleString()}
          </div>
        </td>

        <td className="p-4 text-right">
          <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
            {outlet.grossMargin.toFixed(1)}%
          </Badge>
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-900">
            AED {outlet.expenses.total.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {((outlet.expenses.total / outlet.revenue.total) * 100).toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-purple-700">
            AED {outlet.ebitda.toLocaleString()}
          </div>
          <div className="text-xs text-purple-600 mt-0.5">
            {outlet.ebitdaMargin.toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-blue-700">
            AED {outlet.netProfit.toLocaleString()}
          </div>
        </td>

        <td className="p-4 text-right">
          <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
            {outlet.netMargin.toFixed(1)}%
          </Badge>
        </td>

        <td className="p-4">
          <div className="flex items-center gap-1">
            {profitGrowth > 0 ? (
              <ArrowUpRight className="size-4 text-emerald-600" />
            ) : profitGrowth < 0 ? (
              <ArrowDownRight className="size-4 text-red-600" />
            ) : (
              <Minus className="size-4 text-gray-400" />
            )}
            <span className={`text-xs font-medium ${
              profitGrowth > 0 
                ? 'text-emerald-600' 
                : profitGrowth < 0 
                ? 'text-red-600' 
                : 'text-gray-500'
            }`}>
              {profitGrowth > 0 ? '+' : ''}{profitGrowth.toFixed(1)}%
            </span>
          </div>
        </td>

        <td className="p-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onViewDetails}
          >
            <Eye className="size-4 mr-1" />
            Details
          </Button>
        </td>
      </tr>

      {/* Expanded Details */}
      {isExpanded && viewMode === 'detailed' && (
        <>
          {/* Revenue Breakdown */}
          <tr className="bg-blue-50 border-b">
            <td className="p-3 pl-12" colSpan={2}>
              <span className="text-xs font-semibold text-blue-900">Revenue Breakdown</span>
            </td>
            <td className="p-3 text-right text-xs text-blue-700" colSpan={10}></td>
          </tr>
          <tr className="bg-blue-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Food Sales</span>
            </td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.revenue.food.toLocaleString()}
            </td>
            <td colSpan={9}></td>
          </tr>
          <tr className="bg-blue-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Beverage Sales</span>
            </td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.revenue.beverage.toLocaleString()}
            </td>
            <td colSpan={9}></td>
          </tr>
          <tr className="bg-blue-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Other Revenue</span>
            </td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.revenue.other.toLocaleString()}
            </td>
            <td colSpan={9}></td>
          </tr>

          {/* COGS Breakdown */}
          <tr className="bg-orange-50 border-b">
            <td className="p-3 pl-12" colSpan={2}>
              <span className="text-xs font-semibold text-orange-900">Cost of Goods Sold</span>
            </td>
            <td className="p-3 text-right text-xs text-orange-700" colSpan={10}></td>
          </tr>
          <tr className="bg-orange-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Food Cost</span>
            </td>
            <td colSpan={1}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.cogs.food.toLocaleString()}
            </td>
            <td colSpan={8}></td>
          </tr>
          <tr className="bg-orange-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Beverage Cost</span>
            </td>
            <td colSpan={1}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.cogs.beverage.toLocaleString()}
            </td>
            <td colSpan={8}></td>
          </tr>

          {/* Expenses Breakdown */}
          <tr className="bg-purple-50 border-b">
            <td className="p-3 pl-12" colSpan={2}>
              <span className="text-xs font-semibold text-purple-900">Operating Expenses</span>
            </td>
            <td className="p-3 text-right text-xs text-purple-700" colSpan={10}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Salaries & Wages</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.salaries.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Rent</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.rent.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Utilities</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.utilities.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Marketing</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.marketing.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Maintenance</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.maintenance.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
          <tr className="bg-purple-50/50 border-b">
            <td className="p-2 pl-16" colSpan={2}>
              <span className="text-xs text-gray-700">Other Expenses</span>
            </td>
            <td colSpan={5}></td>
            <td className="p-2 text-right text-xs text-gray-900">
              AED {outlet.expenses.other.toLocaleString()}
            </td>
            <td colSpan={4}></td>
          </tr>
        </>
      )}
    </>
  );
}
