import { useState } from 'react';
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  BarChart3,
  Percent,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Eye,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FoodCostDetailsDrawer } from './FoodCostDetailsDrawer';

interface FoodCostSummaryProps {
  onNavigate?: (screen: string) => void;
}

interface FoodCostData {
  categoryId: string;
  categoryName: string;
  type: 'Food' | 'Beverage';
  revenue: number;
  cogs: number;
  cogsPercent: number;
  targetPercent: number;
  variance: number;
  status: 'Good' | 'Warning' | 'Critical';
  previousMonth: {
    cogs: number;
    cogsPercent: number;
  };
  outlets: {
    outletName: string;
    revenue: number;
    cogs: number;
    cogsPercent: number;
  }[];
}

const mockFoodCostData: FoodCostData[] = [
  {
    categoryId: 'FC-001',
    categoryName: 'Main Course',
    type: 'Food',
    revenue: 485000,
    cogs: 145500,
    cogsPercent: 30.0,
    targetPercent: 32.0,
    variance: -2.0,
    status: 'Good',
    previousMonth: {
      cogs: 143200,
      cogsPercent: 31.7
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 125000, cogs: 37500, cogsPercent: 30.0 },
      { outletName: 'Marina Mall', revenue: 145000, cogs: 43500, cogsPercent: 30.0 },
      { outletName: 'Airport Terminal', revenue: 145000, cogs: 43500, cogsPercent: 30.0 },
      { outletName: 'Mall of Emirates', revenue: 70000, cogs: 21000, cogsPercent: 30.0 }
    ]
  },
  {
    categoryId: 'FC-002',
    categoryName: 'Appetizers',
    type: 'Food',
    revenue: 245000,
    cogs: 73500,
    cogsPercent: 30.0,
    targetPercent: 28.0,
    variance: 2.0,
    status: 'Warning',
    previousMonth: {
      cogs: 70500,
      cogsPercent: 30.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 65000, cogs: 19500, cogsPercent: 30.0 },
      { outletName: 'Marina Mall', revenue: 72000, cogs: 21600, cogsPercent: 30.0 },
      { outletName: 'Airport Terminal', revenue: 78000, cogs: 23400, cogsPercent: 30.0 },
      { outletName: 'Mall of Emirates', revenue: 30000, cogs: 9000, cogsPercent: 30.0 }
    ]
  },
  {
    categoryId: 'FC-003',
    categoryName: 'Desserts',
    type: 'Food',
    revenue: 165000,
    cogs: 33000,
    cogsPercent: 20.0,
    targetPercent: 22.0,
    variance: -2.0,
    status: 'Good',
    previousMonth: {
      cogs: 31600,
      cogsPercent: 20.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 42000, cogs: 8400, cogsPercent: 20.0 },
      { outletName: 'Marina Mall', revenue: 48000, cogs: 9600, cogsPercent: 20.0 },
      { outletName: 'Airport Terminal', revenue: 52000, cogs: 10400, cogsPercent: 20.0 },
      { outletName: 'Mall of Emirates', revenue: 23000, cogs: 4600, cogsPercent: 20.0 }
    ]
  },
  {
    categoryId: 'FC-004',
    categoryName: 'Breakfast Items',
    type: 'Food',
    revenue: 128000,
    cogs: 44800,
    cogsPercent: 35.0,
    targetPercent: 30.0,
    variance: 5.0,
    status: 'Critical',
    previousMonth: {
      cogs: 42700,
      cogsPercent: 35.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 35000, cogs: 12250, cogsPercent: 35.0 },
      { outletName: 'Marina Mall', revenue: 38000, cogs: 13300, cogsPercent: 35.0 },
      { outletName: 'Airport Terminal', revenue: 42000, cogs: 14700, cogsPercent: 35.0 },
      { outletName: 'Mall of Emirates', revenue: 13000, cogs: 4550, cogsPercent: 35.0 }
    ]
  },
  {
    categoryId: 'FC-005',
    categoryName: 'Hot Beverages',
    type: 'Beverage',
    revenue: 185000,
    cogs: 46250,
    cogsPercent: 25.0,
    targetPercent: 25.0,
    variance: 0.0,
    status: 'Good',
    previousMonth: {
      cogs: 44500,
      cogsPercent: 25.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 48000, cogs: 12000, cogsPercent: 25.0 },
      { outletName: 'Marina Mall', revenue: 55000, cogs: 13750, cogsPercent: 25.0 },
      { outletName: 'Airport Terminal', revenue: 62000, cogs: 15500, cogsPercent: 25.0 },
      { outletName: 'Mall of Emirates', revenue: 20000, cogs: 5000, cogsPercent: 25.0 }
    ]
  },
  {
    categoryId: 'FC-006',
    categoryName: 'Cold Beverages',
    type: 'Beverage',
    revenue: 145000,
    cogs: 29000,
    cogsPercent: 20.0,
    targetPercent: 22.0,
    variance: -2.0,
    status: 'Good',
    previousMonth: {
      cogs: 27600,
      cogsPercent: 20.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 38000, cogs: 7600, cogsPercent: 20.0 },
      { outletName: 'Marina Mall', revenue: 42000, cogs: 8400, cogsPercent: 20.0 },
      { outletName: 'Airport Terminal', revenue: 48000, cogs: 9600, cogsPercent: 20.0 },
      { outletName: 'Mall of Emirates', revenue: 17000, cogs: 3400, cogsPercent: 20.0 }
    ]
  },
  {
    categoryId: 'FC-007',
    categoryName: 'Alcoholic Beverages',
    type: 'Beverage',
    revenue: 225000,
    cogs: 56250,
    cogsPercent: 25.0,
    targetPercent: 28.0,
    variance: -3.0,
    status: 'Good',
    previousMonth: {
      cogs: 53000,
      cogsPercent: 25.0
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 58000, cogs: 14500, cogsPercent: 25.0 },
      { outletName: 'Marina Mall', revenue: 68000, cogs: 17000, cogsPercent: 25.0 },
      { outletName: 'Airport Terminal', revenue: 75000, cogs: 18750, cogsPercent: 25.0 },
      { outletName: 'Mall of Emirates', revenue: 24000, cogs: 6000, cogsPercent: 25.0 }
    ]
  }
];

export default function FoodCostSummary({ onNavigate }: FoodCostSummaryProps) {
  const [period, setPeriod] = useState('2025-01');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<FoodCostData | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  // Filter data
  const filteredData = mockFoodCostData.filter(item => {
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesType && matchesStatus;
  });

  // Calculate totals
  const totals = filteredData.reduce((acc, item) => ({
    revenue: acc.revenue + item.revenue,
    cogs: acc.cogs + item.cogs,
    prevCogs: acc.prevCogs + item.previousMonth.cogs
  }), { revenue: 0, cogs: 0, prevCogs: 0 });

  const totalCogsPercent = (totals.cogs / totals.revenue) * 100;
  const prevCogsPercent = (totals.prevCogs / (totals.revenue * 0.95)) * 100; // Approximate prev revenue
  const cogsGrowth = ((totals.cogs - totals.prevCogs) / totals.prevCogs) * 100;

  // Count by status
  const statusCounts = {
    good: filteredData.filter(i => i.status === 'Good').length,
    warning: filteredData.filter(i => i.status === 'Warning').length,
    critical: filteredData.filter(i => i.status === 'Critical').length
  };

  const handleViewDetails = (category: FoodCostData) => {
    setSelectedCategory(category);
    setShowDetailsDrawer(true);
  };

  const toggleRowExpansion = (categoryId: string) => {
    setExpandedRows(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Food Cost / COGS Summary</h1>
            <p className="text-sm text-gray-500 mt-1">
              Cost of Goods Sold analysis by category
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <BarChart3 className="size-4 mr-2" />
              View Charts
            </Button>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Period & Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white border rounded-lg p-3">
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
              <span className="text-xs text-blue-700 font-medium">Total COGS</span>
              <DollarSign className="size-4 text-blue-600" />
            </div>
            <div className="text-xl font-bold text-blue-900">
              AED {totals.cogs.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              {cogsGrowth >= 0 ? (
                <TrendingUp className="size-3 text-red-600" />
              ) : (
                <TrendingDown className="size-3 text-emerald-600" />
              )}
              <span className={cogsGrowth >= 0 ? 'text-red-600' : 'text-emerald-600'}>
                {cogsGrowth >= 0 ? '+' : ''}{cogsGrowth.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-purple-700 font-medium">COGS %</span>
              <Percent className="size-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-purple-900">
              {totalCogsPercent.toFixed(1)}%
            </div>
            <div className="text-xs text-purple-700 mt-1">
              of revenue
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3 border border-emerald-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-emerald-700 font-medium">On Target</span>
              <CheckCircle2 className="size-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-900">{statusCounts.good}</div>
            <div className="text-xs text-emerald-700 mt-1">categories</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-3 border border-amber-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-amber-700 font-medium">Warning</span>
              <AlertTriangle className="size-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-amber-900">{statusCounts.warning}</div>
            <div className="text-xs text-amber-700 mt-1">categories</div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-3 border border-red-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-red-700 font-medium">Critical</span>
              <AlertTriangle className="size-4 text-red-600" />
            </div>
            <div className="text-xl font-bold text-red-900">{statusCounts.critical}</div>
            <div className="text-xs text-red-700 mt-1">categories</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            All Categories ({filteredData.length})
          </Button>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Types</option>
            <option value="Food">Food</option>
            <option value="Beverage">Beverage</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Status</option>
            <option value="Good">Good</option>
            <option value="Warning">Warning</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Category
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Type
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Revenue
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    COGS
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    COGS %
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Target %
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Variance
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Status
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <FoodCostRow
                    key={item.categoryId}
                    item={item}
                    isExpanded={expandedRows.includes(item.categoryId)}
                    onToggleExpand={() => toggleRowExpansion(item.categoryId)}
                    onViewDetails={() => handleViewDetails(item)}
                  />
                ))}
                
                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-gray-50 font-semibold">
                  <td className="p-4" colSpan={3}>TOTAL</td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.revenue.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.cogs.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-purple-700">
                    {totalCogsPercent.toFixed(1)}%
                  </td>
                  <td colSpan={4}></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Details Drawer */}
      {showDetailsDrawer && selectedCategory && (
        <FoodCostDetailsDrawer
          category={selectedCategory}
          period={period}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedCategory(null);
          }}
        />
      )}
    </div>
  );
}

function FoodCostRow({
  item,
  isExpanded,
  onToggleExpand,
  onViewDetails
}: {
  item: FoodCostData;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onViewDetails: () => void;
}) {
  const statusConfig = {
    'Good': {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: CheckCircle2
    },
    'Warning': {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: AlertTriangle
    },
    'Critical': {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      icon: AlertTriangle
    }
  };

  const config = statusConfig[item.status];
  const StatusIcon = config.icon;

  const typeColors = {
    'Food': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Beverage': 'bg-purple-50 text-purple-700 border-purple-200'
  };

  return (
    <>
      <tr className="border-b hover:bg-gray-50 transition-colors">
        <td className="p-4">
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
        </td>
        
        <td className="p-4">
          <div className="font-semibold text-sm text-gray-900 flex items-center gap-2">
            <Package className="size-4 text-blue-600" />
            {item.categoryName}
          </div>
        </td>

        <td className="p-4">
          <Badge className={`border ${typeColors[item.type]}`}>
            {item.type}
          </Badge>
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-900">
            AED {item.revenue.toLocaleString()}
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-gray-900">
            AED {item.cogs.toLocaleString()}
          </div>
        </td>

        <td className="p-4 text-right">
          <Badge className={`border ${
            item.cogsPercent <= item.targetPercent 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : item.variance <= 3
              ? 'bg-amber-50 text-amber-700 border-amber-200'
              : 'bg-red-50 text-red-700 border-red-200'
          }`}>
            {item.cogsPercent.toFixed(1)}%
          </Badge>
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-600">
            {item.targetPercent.toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className={`text-sm font-medium ${
            item.variance <= 0 ? 'text-emerald-600' : 'text-red-600'
          }`}>
            {item.variance > 0 ? '+' : ''}{item.variance.toFixed(1)}%
          </div>
        </td>

        <td className="p-4">
          <Badge className={`border ${config.bg} ${config.text} ${config.border}`}>
            <StatusIcon className="size-3 mr-1" />
            {item.status}
          </Badge>
        </td>

        <td className="p-4">
          <Button variant="outline" size="sm" onClick={onViewDetails}>
            <Eye className="size-4 mr-1" />
            Details
          </Button>
        </td>
      </tr>

      {/* Expanded Outlet Details */}
      {isExpanded && (
        <>
          <tr className="bg-purple-50 border-b">
            <td className="p-3 pl-12" colSpan={10}>
              <span className="text-xs font-semibold text-purple-900">COGS by Outlet</span>
            </td>
          </tr>
          {item.outlets.map((outlet, idx) => (
            <tr key={idx} className="bg-purple-50/50 border-b">
              <td className="p-2 pl-16" colSpan={2}>
                <span className="text-xs text-gray-700">{outlet.outletName}</span>
              </td>
              <td className="p-2"></td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {outlet.revenue.toLocaleString()}
              </td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {outlet.cogs.toLocaleString()}
              </td>
              <td className="p-2 text-right">
                <Badge className="text-xs bg-purple-100 text-purple-700 border border-purple-300">
                  {outlet.cogsPercent.toFixed(1)}%
                </Badge>
              </td>
              <td colSpan={4}></td>
            </tr>
          ))}
        </>
      )}
    </>
  );
}
