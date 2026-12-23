import { useState } from 'react';
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  DollarSign,
  Package,
  Filter,
  Eye,
  ChevronDown,
  ChevronRight,
  Percent,
  Store,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CategoryRevenueDetailsDrawer } from './CategoryRevenueDetailsDrawer';

interface CategoryRevenueProps {
  onNavigate?: (screen: string) => void;
}

interface CategoryData {
  categoryId: string;
  categoryName: string;
  categoryType: 'Food' | 'Beverage' | 'Other';
  revenue: number;
  quantity: number;
  avgPrice: number;
  previousMonth: {
    revenue: number;
    quantity: number;
  };
  outlets: {
    outletName: string;
    revenue: number;
    quantity: number;
  }[];
  topItems: {
    itemName: string;
    revenue: number;
    quantity: number;
  }[];
}

const mockCategoryData: CategoryData[] = [
  {
    categoryId: 'CAT-001',
    categoryName: 'Main Course',
    categoryType: 'Food',
    revenue: 485000,
    quantity: 8750,
    avgPrice: 55.43,
    previousMonth: {
      revenue: 452000,
      quantity: 8200
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 125000, quantity: 2250 },
      { outletName: 'Marina Mall', revenue: 145000, quantity: 2600 },
      { outletName: 'Airport Terminal', revenue: 145000, quantity: 2650 },
      { outletName: 'Mall of Emirates', revenue: 70000, quantity: 1250 }
    ],
    topItems: [
      { itemName: 'Grilled Salmon', revenue: 95000, quantity: 1450 },
      { itemName: 'Beef Tenderloin', revenue: 88000, quantity: 1250 },
      { itemName: 'Chicken Alfredo', revenue: 72000, quantity: 1800 }
    ]
  },
  {
    categoryId: 'CAT-002',
    categoryName: 'Appetizers',
    categoryType: 'Food',
    revenue: 245000,
    quantity: 12500,
    avgPrice: 19.60,
    previousMonth: {
      revenue: 235000,
      quantity: 12000
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 65000, quantity: 3300 },
      { outletName: 'Marina Mall', revenue: 72000, quantity: 3700 },
      { outletName: 'Airport Terminal', revenue: 78000, quantity: 4000 },
      { outletName: 'Mall of Emirates', revenue: 30000, quantity: 1500 }
    ],
    topItems: [
      { itemName: 'Caesar Salad', revenue: 58000, quantity: 2900 },
      { itemName: 'Soup of the Day', revenue: 42000, quantity: 2800 },
      { itemName: 'Bruschetta', revenue: 38000, quantity: 1900 }
    ]
  },
  {
    categoryId: 'CAT-003',
    categoryName: 'Desserts',
    categoryType: 'Food',
    revenue: 165000,
    quantity: 9800,
    avgPrice: 16.84,
    previousMonth: {
      revenue: 158000,
      quantity: 9400
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 42000, quantity: 2500 },
      { outletName: 'Marina Mall', revenue: 48000, quantity: 2850 },
      { outletName: 'Airport Terminal', revenue: 52000, quantity: 3100 },
      { outletName: 'Mall of Emirates', revenue: 23000, quantity: 1350 }
    ],
    topItems: [
      { itemName: 'Chocolate Lava Cake', revenue: 45000, quantity: 2250 },
      { itemName: 'Tiramisu', revenue: 38000, quantity: 1900 },
      { itemName: 'Cheesecake', revenue: 32000, quantity: 1600 }
    ]
  },
  {
    categoryId: 'CAT-004',
    categoryName: 'Hot Beverages',
    categoryType: 'Beverage',
    revenue: 185000,
    quantity: 28500,
    avgPrice: 6.49,
    previousMonth: {
      revenue: 178000,
      quantity: 27500
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 48000, quantity: 7400 },
      { outletName: 'Marina Mall', revenue: 55000, quantity: 8500 },
      { outletName: 'Airport Terminal', revenue: 62000, quantity: 9500 },
      { outletName: 'Mall of Emirates', revenue: 20000, quantity: 3100 }
    ],
    topItems: [
      { itemName: 'Cappuccino', revenue: 72000, quantity: 9000 },
      { itemName: 'Latte', revenue: 65000, quantity: 8100 },
      { itemName: 'Espresso', revenue: 28000, quantity: 5600 }
    ]
  },
  {
    categoryId: 'CAT-005',
    categoryName: 'Cold Beverages',
    categoryType: 'Beverage',
    revenue: 145000,
    quantity: 18200,
    avgPrice: 7.97,
    previousMonth: {
      revenue: 138000,
      quantity: 17400
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 38000, quantity: 4800 },
      { outletName: 'Marina Mall', revenue: 42000, quantity: 5300 },
      { outletName: 'Airport Terminal', revenue: 48000, quantity: 6000 },
      { outletName: 'Mall of Emirates', revenue: 17000, quantity: 2100 }
    ],
    topItems: [
      { itemName: 'Fresh Juice', revenue: 58000, quantity: 5800 },
      { itemName: 'Iced Coffee', revenue: 45000, quantity: 5000 },
      { itemName: 'Soft Drinks', revenue: 28000, quantity: 5600 }
    ]
  },
  {
    categoryId: 'CAT-006',
    categoryName: 'Alcoholic Beverages',
    categoryType: 'Beverage',
    revenue: 225000,
    quantity: 8500,
    avgPrice: 26.47,
    previousMonth: {
      revenue: 212000,
      quantity: 8000
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 58000, quantity: 2200 },
      { outletName: 'Marina Mall', revenue: 68000, quantity: 2550 },
      { outletName: 'Airport Terminal', revenue: 75000, quantity: 2850 },
      { outletName: 'Mall of Emirates', revenue: 24000, quantity: 900 }
    ],
    topItems: [
      { itemName: 'House Wine', revenue: 85000, quantity: 2800 },
      { itemName: 'Premium Beer', revenue: 72000, quantity: 3200 },
      { itemName: 'Cocktails', revenue: 52000, quantity: 1600 }
    ]
  },
  {
    categoryId: 'CAT-007',
    categoryName: 'Breakfast Items',
    categoryType: 'Food',
    revenue: 128000,
    quantity: 6400,
    avgPrice: 20.00,
    previousMonth: {
      revenue: 122000,
      quantity: 6100
    },
    outlets: [
      { outletName: 'Downtown Branch', revenue: 35000, quantity: 1750 },
      { outletName: 'Marina Mall', revenue: 38000, quantity: 1900 },
      { outletName: 'Airport Terminal', revenue: 42000, quantity: 2100 },
      { outletName: 'Mall of Emirates', revenue: 13000, quantity: 650 }
    ],
    topItems: [
      { itemName: 'Full Breakfast', revenue: 45000, quantity: 1800 },
      { itemName: 'Pancakes', revenue: 38000, quantity: 1900 },
      { itemName: 'Omelette', revenue: 28000, quantity: 1400 }
    ]
  }
];

export default function CategoryRevenue({ onNavigate }: CategoryRevenueProps) {
  const [period, setPeriod] = useState('2025-01');
  const [categoryTypeFilter, setCategoryTypeFilter] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryData | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  // Filter categories
  const filteredCategories = mockCategoryData.filter(cat => 
    categoryTypeFilter === 'all' || cat.categoryType === categoryTypeFilter
  );

  // Calculate totals
  const totals = filteredCategories.reduce((acc, cat) => ({
    revenue: acc.revenue + cat.revenue,
    quantity: acc.quantity + cat.quantity,
    prevRevenue: acc.prevRevenue + cat.previousMonth.revenue
  }), { revenue: 0, quantity: 0, prevRevenue: 0 });

  const revenueGrowth = ((totals.revenue - totals.prevRevenue) / totals.prevRevenue) * 100;

  // Group by type
  const foodRevenue = mockCategoryData.filter(c => c.categoryType === 'Food').reduce((sum, c) => sum + c.revenue, 0);
  const beverageRevenue = mockCategoryData.filter(c => c.categoryType === 'Beverage').reduce((sum, c) => sum + c.revenue, 0);
  const otherRevenue = mockCategoryData.filter(c => c.categoryType === 'Other').reduce((sum, c) => sum + c.revenue, 0);

  const handleViewDetails = (category: CategoryData) => {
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
            <h1 className="text-2xl font-semibold text-gray-900">Category-wise Revenue</h1>
            <p className="text-sm text-gray-500 mt-1">
              Revenue analysis by product categories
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
        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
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
                {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}% vs prev
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3 border border-emerald-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-emerald-700 font-medium">Food Revenue</span>
              <Package className="size-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-900">
              AED {foodRevenue.toLocaleString()}
            </div>
            <div className="text-xs text-emerald-700 mt-1">
              {((foodRevenue / totals.revenue) * 100).toFixed(1)}% of total
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-purple-700 font-medium">Beverage Revenue</span>
              <PieChart className="size-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-purple-900">
              AED {beverageRevenue.toLocaleString()}
            </div>
            <div className="text-xs text-purple-700 mt-1">
              {((beverageRevenue / totals.revenue) * 100).toFixed(1)}% of total
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-3 border border-amber-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-amber-700 font-medium">Qty Sold</span>
              <BarChart3 className="size-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-amber-900">
              {totals.quantity.toLocaleString()}
            </div>
            <div className="text-xs text-amber-700 mt-1">
              Avg: AED {(totals.revenue / totals.quantity).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            All Categories ({filteredCategories.length})
          </Button>
          
          <select
            value={categoryTypeFilter}
            onChange={(e) => setCategoryTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Types</option>
            <option value="Food">Food</option>
            <option value="Beverage">Beverage</option>
            <option value="Other">Other</option>
          </select>

          <div className="ml-auto">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300" defaultChecked />
              <span>Show Trends</span>
            </label>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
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
                    Qty Sold
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Avg Price
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    % of Total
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
                {filteredCategories.map((category) => (
                  <CategoryRow
                    key={category.categoryId}
                    category={category}
                    totalRevenue={totals.revenue}
                    isExpanded={expandedRows.includes(category.categoryId)}
                    onToggleExpand={() => toggleRowExpansion(category.categoryId)}
                    onViewDetails={() => handleViewDetails(category)}
                  />
                ))}
                
                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-gray-50 font-semibold">
                  <td className="p-4" colSpan={3}>TOTAL</td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {totals.revenue.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    {totals.quantity.toLocaleString()}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">
                    AED {(totals.revenue / totals.quantity).toFixed(2)}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-900">100.0%</td>
                  <td colSpan={2}></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Details Drawer */}
      {showDetailsDrawer && selectedCategory && (
        <CategoryRevenueDetailsDrawer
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

function CategoryRow({
  category,
  totalRevenue,
  isExpanded,
  onToggleExpand,
  onViewDetails
}: {
  category: CategoryData;
  totalRevenue: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onViewDetails: () => void;
}) {
  const revenueGrowth = ((category.revenue - category.previousMonth.revenue) / category.previousMonth.revenue) * 100;
  const qtyGrowth = ((category.quantity - category.previousMonth.quantity) / category.previousMonth.quantity) * 100;
  const percentOfTotal = (category.revenue / totalRevenue) * 100;

  const typeColors = {
    'Food': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Beverage': 'bg-purple-50 text-purple-700 border-purple-200',
    'Other': 'bg-gray-50 text-gray-700 border-gray-200'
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
            {category.categoryName}
          </div>
        </td>

        <td className="p-4">
          <Badge className={`border ${typeColors[category.categoryType]}`}>
            {category.categoryType}
          </Badge>
        </td>

        <td className="p-4 text-right">
          <div className="font-semibold text-sm text-gray-900">
            AED {category.revenue.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-900">
            {category.quantity.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {qtyGrowth >= 0 ? '+' : ''}{qtyGrowth.toFixed(1)}%
          </div>
        </td>

        <td className="p-4 text-right">
          <div className="text-sm text-gray-900">
            AED {category.avgPrice.toFixed(2)}
          </div>
        </td>

        <td className="p-4 text-right">
          <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
            {percentOfTotal.toFixed(1)}%
          </Badge>
        </td>

        <td className="p-4">
          <div className="flex items-center gap-1">
            {revenueGrowth > 0 ? (
              <ArrowUpRight className="size-4 text-emerald-600" />
            ) : revenueGrowth < 0 ? (
              <ArrowDownRight className="size-4 text-red-600" />
            ) : null}
            <span className={`text-xs font-medium ${
              revenueGrowth > 0 ? 'text-emerald-600' : revenueGrowth < 0 ? 'text-red-600' : 'text-gray-500'
            }`}>
              {revenueGrowth > 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
            </span>
          </div>
        </td>

        <td className="p-4">
          <Button variant="outline" size="sm" onClick={onViewDetails}>
            <Eye className="size-4 mr-1" />
            Details
          </Button>
        </td>
      </tr>

      {/* Expanded Details */}
      {isExpanded && (
        <>
          {/* Top Items */}
          <tr className="bg-blue-50 border-b">
            <td className="p-3 pl-12" colSpan={9}>
              <span className="text-xs font-semibold text-blue-900">Top Selling Items</span>
            </td>
          </tr>
          {category.topItems.map((item, idx) => (
            <tr key={idx} className="bg-blue-50/50 border-b">
              <td className="p-2 pl-16" colSpan={2}>
                <span className="text-xs text-gray-700">{item.itemName}</span>
              </td>
              <td className="p-2"></td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {item.revenue.toLocaleString()}
              </td>
              <td className="p-2 text-right text-xs text-gray-900">
                {item.quantity.toLocaleString()}
              </td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {(item.revenue / item.quantity).toFixed(2)}
              </td>
              <td colSpan={3}></td>
            </tr>
          ))}

          {/* Outlet Breakdown */}
          <tr className="bg-purple-50 border-b">
            <td className="p-3 pl-12" colSpan={9}>
              <span className="text-xs font-semibold text-purple-900">Revenue by Outlet</span>
            </td>
          </tr>
          {category.outlets.map((outlet, idx) => (
            <tr key={idx} className="bg-purple-50/50 border-b">
              <td className="p-2 pl-16" colSpan={2}>
                <div className="flex items-center gap-2">
                  <Store className="size-3 text-gray-500" />
                  <span className="text-xs text-gray-700">{outlet.outletName}</span>
                </div>
              </td>
              <td className="p-2"></td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {outlet.revenue.toLocaleString()}
              </td>
              <td className="p-2 text-right text-xs text-gray-900">
                {outlet.quantity.toLocaleString()}
              </td>
              <td className="p-2 text-right text-xs text-gray-900">
                AED {(outlet.revenue / outlet.quantity).toFixed(2)}
              </td>
              <td className="p-2 text-right text-xs text-purple-700">
                {((outlet.revenue / category.revenue) * 100).toFixed(1)}%
              </td>
              <td colSpan={2}></td>
            </tr>
          ))}
        </>
      )}
    </>
  );
}
