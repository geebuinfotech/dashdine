import { useState } from 'react';
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  DollarSign,
  Package,
  BarChart3,
  Filter,
  Eye,
  FileText,
  Store,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { WastageDetailsDrawer } from './WastageDetailsDrawer';

interface WastageReportProps {
  onNavigate?: (screen: string) => void;
}

interface WastageEntry {
  id: string;
  date: string;
  outlet: string;
  category: string;
  itemName: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  totalCost: number;
  reason: 'Expired' | 'Spoilage' | 'Over-Production' | 'Damaged' | 'Staff Error' | 'Other';
  reportedBy: string;
  notes?: string;
}

const mockWastageData: WastageEntry[] = [
  {
    id: 'WST-001',
    date: '2025-01-25',
    outlet: 'Downtown Branch',
    category: 'Vegetables',
    itemName: 'Fresh Tomatoes',
    quantity: 5,
    unit: 'kg',
    costPerUnit: 12.50,
    totalCost: 62.50,
    reason: 'Spoilage',
    reportedBy: 'Chef Ahmed',
    notes: 'Not stored properly in cold storage'
  },
  {
    id: 'WST-002',
    date: '2025-01-25',
    outlet: 'Marina Mall',
    category: 'Dairy',
    itemName: 'Fresh Milk',
    quantity: 8,
    unit: 'ltr',
    costPerUnit: 8.00,
    totalCost: 64.00,
    reason: 'Expired',
    reportedBy: 'Staff Sarah',
    notes: 'Past expiry date'
  },
  {
    id: 'WST-003',
    date: '2025-01-24',
    outlet: 'Airport Terminal',
    category: 'Bakery',
    itemName: 'Croissants',
    quantity: 25,
    unit: 'pcs',
    costPerUnit: 3.50,
    totalCost: 87.50,
    reason: 'Over-Production',
    reportedBy: 'Baker Mohammed',
    notes: 'Overestimated demand for morning shift'
  },
  {
    id: 'WST-004',
    date: '2025-01-24',
    outlet: 'Downtown Branch',
    category: 'Meat',
    itemName: 'Chicken Breast',
    quantity: 3,
    unit: 'kg',
    costPerUnit: 35.00,
    totalCost: 105.00,
    reason: 'Spoilage',
    reportedBy: 'Chef Ahmed',
    notes: 'Power outage affected refrigeration'
  },
  {
    id: 'WST-005',
    date: '2025-01-23',
    outlet: 'Mall of Emirates',
    category: 'Vegetables',
    itemName: 'Lettuce',
    quantity: 4,
    unit: 'kg',
    costPerUnit: 15.00,
    totalCost: 60.00,
    reason: 'Damaged',
    reportedBy: 'Staff Omar',
    notes: 'Delivery damaged'
  },
  {
    id: 'WST-006',
    date: '2025-01-23',
    outlet: 'Marina Mall',
    category: 'Prepared Food',
    itemName: 'Caesar Salad',
    quantity: 8,
    unit: 'portions',
    costPerUnit: 12.00,
    totalCost: 96.00,
    reason: 'Over-Production',
    reportedBy: 'Chef Fatima',
    notes: 'Lunch service was slower than expected'
  },
  {
    id: 'WST-007',
    date: '2025-01-22',
    outlet: 'Airport Terminal',
    category: 'Seafood',
    itemName: 'Salmon Fillet',
    quantity: 2,
    unit: 'kg',
    costPerUnit: 85.00,
    totalCost: 170.00,
    reason: 'Expired',
    reportedBy: 'Chef Ali',
    notes: 'Not used before expiry'
  },
  {
    id: 'WST-008',
    date: '2025-01-22',
    outlet: 'Downtown Branch',
    category: 'Beverages',
    itemName: 'Fresh Juice',
    quantity: 12,
    unit: 'ltr',
    costPerUnit: 8.50,
    totalCost: 102.00,
    reason: 'Over-Production',
    reportedBy: 'Staff Layla',
    notes: 'Made too much for breakfast service'
  },
  {
    id: 'WST-009',
    date: '2025-01-21',
    outlet: 'Marina Mall',
    category: 'Desserts',
    itemName: 'Chocolate Cake',
    quantity: 3,
    unit: 'whole',
    costPerUnit: 45.00,
    totalCost: 135.00,
    reason: 'Damaged',
    reportedBy: 'Pastry Chef Noor',
    notes: 'Dropped during transport'
  },
  {
    id: 'WST-010',
    date: '2025-01-21',
    outlet: 'Mall of Emirates',
    category: 'Meat',
    itemName: 'Beef Tenderloin',
    quantity: 2,
    unit: 'kg',
    costPerUnit: 120.00,
    totalCost: 240.00,
    reason: 'Staff Error',
    reportedBy: 'Chef Rashid',
    notes: 'Incorrect cooking temperature'
  },
  {
    id: 'WST-011',
    date: '2025-01-20',
    outlet: 'Airport Terminal',
    category: 'Vegetables',
    itemName: 'Mixed Peppers',
    quantity: 6,
    unit: 'kg',
    costPerUnit: 18.00,
    totalCost: 108.00,
    reason: 'Spoilage',
    reportedBy: 'Staff Khalid',
    notes: 'Found moldy in storage'
  },
  {
    id: 'WST-012',
    date: '2025-01-20',
    outlet: 'Downtown Branch',
    category: 'Dairy',
    itemName: 'Cheese',
    quantity: 2,
    unit: 'kg',
    costPerUnit: 45.00,
    totalCost: 90.00,
    reason: 'Expired',
    reportedBy: 'Chef Ahmed',
    notes: 'Found expired during stock check'
  }
];

export default function WastageReport({ onNavigate }: WastageReportProps) {
  const [period, setPeriod] = useState('2025-01');
  const [outletFilter, setOutletFilter] = useState<string>('all');
  const [reasonFilter, setReasonFilter] = useState<string>('all');
  const [selectedEntry, setSelectedEntry] = useState<WastageEntry | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);

  // Filter data
  const filteredData = mockWastageData.filter(entry => {
    const matchesOutlet = outletFilter === 'all' || entry.outlet === outletFilter;
    const matchesReason = reasonFilter === 'all' || entry.reason === reasonFilter;
    return matchesOutlet && matchesReason;
  });

  // Calculate totals
  const totalWastage = filteredData.reduce((sum, entry) => sum + entry.totalCost, 0);
  const totalQuantity = filteredData.length;

  // Group by reason
  const wastageByReason = filteredData.reduce((acc, entry) => {
    acc[entry.reason] = (acc[entry.reason] || 0) + entry.totalCost;
    return acc;
  }, {} as Record<string, number>);

  // Group by outlet
  const wastageByOutlet = filteredData.reduce((acc, entry) => {
    acc[entry.outlet] = (acc[entry.outlet] || 0) + entry.totalCost;
    return acc;
  }, {} as Record<string, number>);

  // Group by category
  const wastageByCategory = filteredData.reduce((acc, entry) => {
    acc[entry.category] = (acc[entry.category] || 0) + entry.totalCost;
    return acc;
  }, {} as Record<string, number>);

  const handleViewDetails = (entry: WastageEntry) => {
    setSelectedEntry(entry);
    setShowDetailsDrawer(true);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Wastage Expense Report</h1>
            <p className="text-sm text-gray-500 mt-1">
              Track and analyze food wastage across outlets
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

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-3 border border-red-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-red-700 font-medium">Total Wastage</span>
              <AlertTriangle className="size-4 text-red-600" />
            </div>
            <div className="text-xl font-bold text-red-900">
              AED {totalWastage.toLocaleString()}
            </div>
            <div className="text-xs text-red-700 mt-1">
              {totalQuantity} incidents
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3 border border-orange-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-orange-700 font-medium">Spoilage</span>
              <Trash2 className="size-4 text-orange-600" />
            </div>
            <div className="text-xl font-bold text-orange-900">
              AED {(wastageByReason['Spoilage'] || 0).toLocaleString()}
            </div>
            <div className="text-xs text-orange-700 mt-1">
              {((wastageByReason['Spoilage'] || 0) / totalWastage * 100).toFixed(1)}% of total
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-3 border border-amber-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-amber-700 font-medium">Over-Production</span>
              <Package className="size-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-amber-900">
              AED {(wastageByReason['Over-Production'] || 0).toLocaleString()}
            </div>
            <div className="text-xs text-amber-700 mt-1">
              {((wastageByReason['Over-Production'] || 0) / totalWastage * 100).toFixed(1)}% of total
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-3 border border-gray-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-700 font-medium">Avg Per Day</span>
              <DollarSign className="size-4 text-gray-600" />
            </div>
            <div className="text-xl font-bold text-gray-900">
              AED {(totalWastage / 30).toFixed(0)}
            </div>
            <div className="text-xs text-gray-700 mt-1">
              30-day average
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Stats - By Category */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(wastageByCategory).sort(([,a], [,b]) => b - a).slice(0, 6).map(([category, amount]) => (
            <div key={category} className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-xs text-blue-700 font-medium mb-1">{category}</div>
              <div className="text-lg font-bold text-blue-900">
                AED {amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            All Entries ({filteredData.length})
          </Button>
          
          <select
            value={outletFilter}
            onChange={(e) => setOutletFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Outlets</option>
            <option value="Downtown Branch">Downtown Branch</option>
            <option value="Marina Mall">Marina Mall</option>
            <option value="Airport Terminal">Airport Terminal</option>
            <option value="Mall of Emirates">Mall of Emirates</option>
          </select>

          <select
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Reasons</option>
            <option value="Spoilage">Spoilage</option>
            <option value="Expired">Expired</option>
            <option value="Over-Production">Over-Production</option>
            <option value="Damaged">Damaged</option>
            <option value="Staff Error">Staff Error</option>
            <option value="Other">Other</option>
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
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Date
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Outlet
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Category
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Item
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Quantity
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Cost/Unit
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Total Cost
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Reason
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Reported By
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((entry) => (
                  <WastageRow
                    key={entry.id}
                    entry={entry}
                    onViewDetails={() => handleViewDetails(entry)}
                  />
                ))}
                
                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-gray-50 font-semibold">
                  <td className="p-4" colSpan={6}>TOTAL WASTAGE</td>
                  <td className="p-4 text-right text-sm text-red-700">
                    AED {totalWastage.toLocaleString()}
                  </td>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <Package className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No wastage entries found</p>
              <p className="text-sm text-gray-400 mt-1">
                No entries match your selected filters
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Details Drawer */}
      {showDetailsDrawer && selectedEntry && (
        <WastageDetailsDrawer
          entry={selectedEntry}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedEntry(null);
          }}
        />
      )}
    </div>
  );
}

function WastageRow({
  entry,
  onViewDetails
}: {
  entry: WastageEntry;
  onViewDetails: () => void;
}) {
  const reasonColors = {
    'Spoilage': 'bg-orange-50 text-orange-700 border-orange-200',
    'Expired': 'bg-red-50 text-red-700 border-red-200',
    'Over-Production': 'bg-amber-50 text-amber-700 border-amber-200',
    'Damaged': 'bg-purple-50 text-purple-700 border-purple-200',
    'Staff Error': 'bg-blue-50 text-blue-700 border-blue-200',
    'Other': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <div className="text-sm text-gray-900">{entry.date}</div>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Store className="size-4 text-gray-400" />
          <span className="text-sm text-gray-900">{entry.outlet}</span>
        </div>
      </td>

      <td className="p-4">
        <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
          {entry.category}
        </Badge>
      </td>

      <td className="p-4">
        <div className="font-medium text-sm text-gray-900">{entry.itemName}</div>
      </td>

      <td className="p-4 text-right">
        <div className="text-sm text-gray-900">
          {entry.quantity} {entry.unit}
        </div>
      </td>

      <td className="p-4 text-right">
        <div className="text-sm text-gray-900">
          AED {entry.costPerUnit.toFixed(2)}
        </div>
      </td>

      <td className="p-4 text-right">
        <div className="font-semibold text-sm text-red-700">
          AED {entry.totalCost.toFixed(2)}
        </div>
      </td>

      <td className="p-4">
        <Badge className={`border ${reasonColors[entry.reason]}`}>
          {entry.reason}
        </Badge>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-700">{entry.reportedBy}</div>
      </td>

      <td className="p-4">
        <Button variant="outline" size="sm" onClick={onViewDetails}>
          <Eye className="size-4 mr-1" />
          View
        </Button>
      </td>
    </tr>
  );
}
