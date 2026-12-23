import { useState } from 'react';
import {
  Save,
  Send,
  Download,
  Upload,
  Copy,
  TrendingUp,
  ChevronRight,
  ChevronDown,
  Edit3,
  DollarSign,
  Percent,
  Calendar,
  Building2,
  Plus,
  Filter,
  Search,
  MoreVertical,
  Lock,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BudgetLineEditorDrawer } from './BudgetLineEditorDrawer';

interface BudgetPlannerProps {
  onNavigate: (screen: string) => void;
}

interface BudgetLine {
  id: string;
  costCenter: string;
  outlet: string;
  category: string;
  budgetMethod: 'Fixed' | '% Sales' | 'Per Order' | 'Manual';
  annual: number;
  months: number[];
}

const mockBudgetLines: BudgetLine[] = [
  {
    id: 'BL-001',
    costCenter: 'Operations',
    outlet: 'Downtown Branch',
    category: 'Rent & Lease',
    budgetMethod: 'Fixed',
    annual: 540000,
    months: [45000, 45000, 45000, 45000, 45000, 45000, 45000, 45000, 45000, 45000, 45000, 45000]
  },
  {
    id: 'BL-002',
    costCenter: 'Operations',
    outlet: 'Downtown Branch',
    category: 'Utilities (DEWA)',
    budgetMethod: 'Fixed',
    annual: 102000,
    months: [8500, 8500, 8500, 8500, 8500, 8500, 8500, 8500, 8500, 8500, 8500, 8500]
  },
  {
    id: 'BL-003',
    costCenter: 'Operations',
    outlet: 'Downtown Branch',
    category: 'Maintenance',
    budgetMethod: 'Manual',
    annual: 48000,
    months: [4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000]
  },
  {
    id: 'BL-004',
    costCenter: 'HR',
    outlet: 'Downtown Branch',
    category: 'Staff Salaries',
    budgetMethod: 'Fixed',
    annual: 1500000,
    months: [125000, 125000, 125000, 125000, 125000, 125000, 125000, 125000, 125000, 125000, 125000, 125000]
  },
  {
    id: 'BL-005',
    costCenter: 'HR',
    outlet: 'Downtown Branch',
    category: 'Staff Training',
    budgetMethod: 'Manual',
    annual: 36000,
    months: [3000, 3000, 3000, 3000, 3000, 3000, 3000, 3000, 3000, 3000, 3000, 3000]
  },
  {
    id: 'BL-006',
    costCenter: 'Marketing',
    outlet: 'Downtown Branch',
    category: 'Digital Marketing',
    budgetMethod: '% Sales',
    annual: 180000,
    months: [15000, 15000, 15000, 15000, 15000, 15000, 15000, 15000, 15000, 15000, 15000, 15000]
  },
  {
    id: 'BL-007',
    costCenter: 'Marketing',
    outlet: 'Downtown Branch',
    category: 'Events & Promotions',
    budgetMethod: 'Manual',
    annual: 120000,
    months: [10000, 10000, 10000, 10000, 10000, 10000, 10000, 10000, 10000, 10000, 10000, 10000]
  },
  {
    id: 'BL-008',
    costCenter: 'Operations',
    outlet: 'Marina Mall',
    category: 'Rent & Lease',
    budgetMethod: 'Fixed',
    annual: 780000,
    months: [65000, 65000, 65000, 65000, 65000, 65000, 65000, 65000, 65000, 65000, 65000, 65000]
  },
  {
    id: 'BL-009',
    costCenter: 'Operations',
    outlet: 'Marina Mall',
    category: 'Utilities (DEWA)',
    budgetMethod: 'Fixed',
    annual: 156000,
    months: [13000, 13000, 13000, 13000, 13000, 13000, 13000, 13000, 13000, 13000, 13000, 13000]
  },
  {
    id: 'BL-010',
    costCenter: 'HR',
    outlet: 'Marina Mall',
    category: 'Staff Salaries',
    budgetMethod: 'Fixed',
    annual: 1800000,
    months: [150000, 150000, 150000, 150000, 150000, 150000, 150000, 150000, 150000, 150000, 150000, 150000]
  }
];

export default function BudgetPlanner({ onNavigate }: BudgetPlannerProps) {
  const [viewMode, setViewMode] = useState<'cost-center' | 'outlet'>('outlet');
  const [selectedOutlet, setSelectedOutlet] = useState<string>('all');
  const [selectedCostCenter, setSelectedCostCenter] = useState<string>('all');
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [selectedLine, setSelectedLine] = useState<BudgetLine | null>(null);
  const [showEditorDrawer, setShowEditorDrawer] = useState(false);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Filter data
  const filteredData = mockBudgetLines.filter(line => {
    const matchesOutlet = selectedOutlet === 'all' || line.outlet === selectedOutlet;
    const matchesCostCenter = selectedCostCenter === 'all' || line.costCenter === selectedCostCenter;
    return matchesOutlet && matchesCostCenter;
  });

  // Group data
  const groupedData = filteredData.reduce((acc, line) => {
    const key = viewMode === 'outlet' ? line.outlet : line.costCenter;
    if (!acc[key]) acc[key] = [];
    acc[key].push(line);
    return acc;
  }, {} as Record<string, BudgetLine[]>);

  // Calculate totals
  const totalBudget = filteredData.reduce((sum, line) => sum + line.annual, 0);
  const monthlyTotals = months.map((_, idx) =>
    filteredData.reduce((sum, line) => sum + line.months[idx], 0)
  );

  const toggleGroup = (group: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(group)) {
      newExpanded.delete(group);
    } else {
      newExpanded.add(group);
    }
    setExpandedGroups(newExpanded);
  };

  const handleEditLine = (line: BudgetLine) => {
    setSelectedLine(line);
    setShowEditorDrawer(true);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Budget Planner</h1>
            <p className="text-sm text-gray-500 mt-1">
              FY 2025-26 Annual Budget • Draft
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Upload className="size-4 mr-2" />
              Import Excel
            </Button>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Save className="size-4 mr-2" />
              Save Draft
            </Button>
            <Button>
              <Send className="size-4 mr-2" />
              Submit for Approval
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Total Annual Budget</div>
            <div className="text-xl font-bold text-blue-900">
              AED {(totalBudget / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Monthly Average</div>
            <div className="text-xl font-bold text-emerald-900">
              AED {(totalBudget / 12 / 1000).toFixed(0)}K
            </div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="text-xs text-purple-700 mb-1">Budget Lines</div>
            <div className="text-xl font-bold text-purple-900">
              {filteredData.length}
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="text-xs text-amber-700 mb-1">Status</div>
            <Badge className="bg-amber-100 text-amber-700 border border-amber-300">
              Draft
            </Badge>
          </div>
        </div>
      </div>

      {/* Filters & Controls */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg max-2xl:flex-wrap">
            <span className="text-sm text-gray-600">View by:</span>
            <button
              onClick={() => setViewMode('outlet')}
              className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
                viewMode === 'outlet'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Outlet
            </button>
            <button
              onClick={() => setViewMode('cost-center')}
              className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
                viewMode === 'cost-center'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Cost Center
            </button>
          </div>

          <select
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Outlets</option>
            <option value="Downtown Branch">Downtown Branch</option>
            <option value="Marina Mall">Marina Mall</option>
            <option value="Airport Terminal">Airport Terminal</option>
          </select>

          <select
            value={selectedCostCenter}
            onChange={(e) => setSelectedCostCenter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
          >
            <option value="all">All Cost Centers</option>
            <option value="Operations">Operations</option>
            <option value="HR">HR</option>
            <option value="Marketing">Marketing</option>
          </select>

          <Button variant="outline" size="sm" className="ml-auto">
            <Plus className="size-4 mr-2" />
            Add Budget Line
          </Button>
        </div>
      </div>

      {/* Budget Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="sticky top-0 bg-gray-50 border-b z-10">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase min-w-[200px]">
                    Category
                  </th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                    Method
                  </th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                    Annual
                  </th>
                  {months.map((month) => (
                    <th key={month} className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                      {month}
                    </th>
                  ))}
                  <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12"></th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(groupedData).map(([group, lines]) => (
                  <BudgetGroup
                    key={group}
                    groupName={group}
                    lines={lines}
                    isExpanded={expandedGroups.has(group)}
                    onToggle={() => toggleGroup(group)}
                    onEditLine={handleEditLine}
                    viewMode={viewMode}
                  />
                ))}

                {/* Totals Row */}
                <tr className="border-t-2 border-gray-300 bg-blue-50 font-semibold">
                  <td className="p-4" colSpan={3}>TOTAL BUDGET</td>
                  <td className="p-4 text-right text-sm text-blue-900">
                    AED {totalBudget.toLocaleString()}
                  </td>
                  {monthlyTotals.map((total, idx) => (
                    <td key={idx} className="p-4 text-right text-sm text-blue-900">
                      {total.toLocaleString()}
                    </td>
                  ))}
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Editor Drawer */}
      {showEditorDrawer && selectedLine && (
        <BudgetLineEditorDrawer
          line={selectedLine}
          onClose={() => {
            setShowEditorDrawer(false);
            setSelectedLine(null);
          }}
          onSave={(updatedLine) => {
            console.log('Saving budget line:', updatedLine);
            setShowEditorDrawer(false);
            setSelectedLine(null);
          }}
        />
      )}
    </div>
  );
}

function BudgetGroup({
  groupName,
  lines,
  isExpanded,
  onToggle,
  onEditLine,
  viewMode
}: {
  groupName: string;
  lines: BudgetLine[];
  isExpanded: boolean;
  onToggle: () => void;
  onEditLine: (line: BudgetLine) => void;
  viewMode: string;
}) {
  const groupTotal = lines.reduce((sum, line) => sum + line.annual, 0);
  const monthlyGroupTotals = Array(12).fill(0).map((_, idx) =>
    lines.reduce((sum, line) => sum + line.months[idx], 0)
  );

  const methodColors = {
    'Fixed': 'bg-blue-50 text-blue-700 border-blue-200',
    '% Sales': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Per Order': 'bg-purple-50 text-purple-700 border-purple-200',
    'Manual': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return (
    <>
      {/* Group Header */}
      <tr className="bg-gray-100 border-b cursor-pointer hover:bg-gray-150" onClick={onToggle}>
        <td className="p-4">
          <button className="p-1 hover:bg-gray-200 rounded">
            {isExpanded ? (
              <ChevronDown className="size-4 text-gray-600" />
            ) : (
              <ChevronRight className="size-4 text-gray-600" />
            )}
          </button>
        </td>
        <td className="p-4">
          <div className="font-semibold text-gray-900 flex items-center gap-2">
            {viewMode === 'outlet' ? <Building2 className="size-4" /> : <DollarSign className="size-4" />}
            {groupName}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">{lines.length} budget lines</div>
        </td>
        <td className="p-4"></td>
        <td className="p-4 text-right font-semibold text-gray-900">
          AED {groupTotal.toLocaleString()}
        </td>
        {monthlyGroupTotals.map((total, idx) => (
          <td key={idx} className="p-4 text-right text-sm text-gray-700">
            {total.toLocaleString()}
          </td>
        ))}
        <td></td>
      </tr>

      {/* Group Lines */}
      {isExpanded && lines.map((line) => (
        <tr key={line.id} className="border-b hover:bg-gray-50">
          <td className="p-4"></td>
          <td className="p-4">
            <div className="text-sm text-gray-900">{line.category}</div>
            <div className="text-xs text-gray-500 mt-0.5">
              {viewMode === 'outlet' ? line.costCenter : line.outlet}
            </div>
          </td>
          <td className="p-4">
            <Badge className={`border text-xs ${methodColors[line.budgetMethod]}`}>
              {line.budgetMethod}
            </Badge>
          </td>
          <td className="p-4 text-right font-medium text-gray-900">
            AED {line.annual.toLocaleString()}
          </td>
          {line.months.map((amount, idx) => (
            <td key={idx} className="p-4 text-right text-sm text-gray-700">
              {amount.toLocaleString()}
            </td>
          ))}
          <td className="p-4">
            <button
              onClick={() => onEditLine(line)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <Edit3 className="size-4 text-gray-600" />
            </button>
          </td>
        </tr>
      ))}
    </>
  );
}
