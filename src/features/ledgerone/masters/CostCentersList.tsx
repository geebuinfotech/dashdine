import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  Target,
  TrendingUp,
  Edit,
  BarChart3
} from 'lucide-react';
import CostCenterForm from './CostCenterForm';

interface CostCentersListProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface CostCenter {
  id: string;
  code: string;
  name: string;
  type: 'Operational' | 'Department' | 'Project' | 'Event';
  outletScope: string;
  defaultExpenseAccount?: string;
  status: 'Active' | 'Inactive';
  usedThisMonth: number;
  budgetMonthly?: number;
}

export default function CostCentersList({ onBack, onNavigate }: CostCentersListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<CostCenter | null>(null);
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const kpiData = {
    total: 18,
    active: 16,
    usedThisMonth: 14,
    unused: 4
  };

  const costCenters: CostCenter[] = [
    {
      id: '1',
      code: 'CC-KIT',
      name: 'Kitchen Operations',
      type: 'Operational',
      outletScope: 'All Outlets',
      defaultExpenseAccount: '5100',
      status: 'Active',
      usedThisMonth: 234,
      budgetMonthly: 50000
    },
    {
      id: '2',
      code: 'CC-BAR',
      name: 'Bar & Beverages',
      type: 'Operational',
      outletScope: 'All Outlets',
      defaultExpenseAccount: '5110',
      status: 'Active',
      usedThisMonth: 156,
      budgetMonthly: 30000
    },
    {
      id: '3',
      code: 'CC-DEL',
      name: 'Delivery',
      type: 'Department',
      outletScope: 'All Outlets',
      defaultExpenseAccount: '5200',
      status: 'Active',
      usedThisMonth: 89,
      budgetMonthly: 20000
    },
    {
      id: '4',
      code: 'CC-CAT',
      name: 'Catering Services',
      type: 'Department',
      outletScope: 'Selected Outlets',
      defaultExpenseAccount: '5210',
      status: 'Active',
      usedThisMonth: 45
    },
    {
      id: '5',
      code: 'CC-ADM',
      name: 'Administration',
      type: 'Department',
      outletScope: 'All Outlets',
      defaultExpenseAccount: '5300',
      status: 'Active',
      usedThisMonth: 67,
      budgetMonthly: 25000
    },
    {
      id: '6',
      code: 'CC-MKT',
      name: 'Marketing & Promotions',
      type: 'Department',
      outletScope: 'All Outlets',
      defaultExpenseAccount: '5400',
      status: 'Active',
      usedThisMonth: 34,
      budgetMonthly: 15000
    }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

  if (showCreateForm) {
    return <CostCenterForm onBack={() => setShowCreateForm(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="h-full bg-gray-50 overflow-hidden flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Cost Centers</h1>
              <p className="text-sm text-gray-500">Track expenses by department or project</p>
            </div>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search cost centers..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Cost Center</span>
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total', value: kpiData.total, color: 'purple' },
            { label: 'Active', value: kpiData.active, color: 'green' },
            { label: 'Used This Month', value: kpiData.usedThisMonth, color: 'blue' },
            { label: 'Unused', value: kpiData.unused, color: 'gray' }
          ].map((kpi, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-${kpi.color}-50 rounded-lg flex items-center justify-center`}>
                <Target className={`w-5 h-5 text-${kpi.color}-600`} />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-black">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-4 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Types</option>
            <option>Operational</option>
            <option>Department</option>
            <option>Project</option>
            <option>Event</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Scopes</option>
            <option>Global</option>
            <option>Per Outlet</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Center Code</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Center Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet Scope</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Default Expense</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Used MTD</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Budget</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {costCenters.map((center) => (
                  <tr
                    key={center.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedCenter(center)}
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-gray-600">{center.code}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium text-black">{center.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        center.type === 'Operational' ? 'bg-blue-100 text-blue-700' :
                        center.type === 'Department' ? 'bg-purple-100 text-purple-700' :
                        center.type === 'Project' ? 'bg-green-100 text-green-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {center.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{center.outletScope}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{center.defaultExpenseAccount || '-'}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-black">{center.usedThisMonth}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm text-gray-700">
                        {center.budgetMonthly ? formatCurrency(center.budgetMonthly) : '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        center.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {center.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowCreateForm(true);
                          }}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Usage Report"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer (when center selected) */}
      {selectedCenter && (
        <div className="fixed right-0 top-0 bottom-0 w-96 bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Cost Center Details</h3>
              <button
                onClick={() => setSelectedCenter(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Cost Center Name</div>
                <div className="text-sm font-medium text-black">{selectedCenter.name}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Code</div>
                <div className="text-sm font-mono text-black">{selectedCenter.code}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Type</div>
                <div className="text-sm text-black">{selectedCenter.type}</div>
              </div>

              {selectedCenter.budgetMonthly && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm font-bold text-black mb-3">Budget vs Actual</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Monthly Budget:</span>
                      <span className="font-medium text-black">{formatCurrency(selectedCenter.budgetMonthly)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Used This Month:</span>
                      <span className="font-medium text-black">{selectedCenter.usedThisMonth} txns</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Last Used</div>
                <div className="text-xs text-gray-600">2025-01-07</div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                >
                  Edit Cost Center
                </button>
                <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Usage Report
                </button>
                <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  View Ledger
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
