import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  LayoutGrid,
  FileSpreadsheet,
  BarChart3,
  Calendar,
  DollarSign,
  Target,
  Clock,
  Building2,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NewBudgetVersionDrawer } from './NewBudgetVersionDrawer';

interface BudgetingHomeProps {
  onNavigate: (screen: string) => void;
}

interface BudgetVersion {
  id: string;
  name: string;
  fiscalYear: string;
  period: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Active';
  totalBudget: number;
  createdBy: string;
  createdDate: string;
  approvedBy?: string;
  approvedDate?: string;
}

const mockBudgetVersions: BudgetVersion[] = [
  {
    id: 'BV-2025-01',
    name: 'FY 2025-26 Annual Budget',
    fiscalYear: '2025-26',
    period: 'Apr 2025 - Mar 2026',
    status: 'Active',
    totalBudget: 34500000,
    createdBy: 'Finance Manager',
    createdDate: '2025-03-15',
    approvedBy: 'CFO',
    approvedDate: '2025-03-25'
  },
  {
    id: 'BV-2025-Q2',
    name: 'Q2 Budget Revision',
    fiscalYear: '2025-26',
    period: 'Jul 2025 - Sep 2025',
    status: 'Pending Approval',
    totalBudget: 8750000,
    createdBy: 'Budget Analyst',
    createdDate: '2025-06-10'
  },
  {
    id: 'BV-2024-01',
    name: 'FY 2024-25 Annual Budget',
    fiscalYear: '2024-25',
    period: 'Apr 2024 - Mar 2025',
    status: 'Approved',
    totalBudget: 32000000,
    createdBy: 'Finance Manager',
    createdDate: '2024-03-10',
    approvedBy: 'CFO',
    approvedDate: '2024-03-20'
  }
];

export default function BudgetingHome({ onNavigate }: BudgetingHomeProps) {
  const [showNewVersionDrawer, setShowNewVersionDrawer] = useState(false);
  const [selectedFY, setSelectedFY] = useState('2025-26');

  // Calculate KPIs for active budget
  const activeBudget = mockBudgetVersions.find(b => b.status === 'Active');
  const totalBudget = activeBudget?.totalBudget || 0;
  const totalActuals = 28750000; // Mock actual spend
  const variance = totalBudget - totalActuals;
  const variancePercent = (variance / totalBudget) * 100;

  const kpiData = {
    totalBudget,
    totalActuals,
    varianceAmount: variance,
    variancePercent,
    overBudgetCategories: 5,
    pendingApprovals: 2,
    utilizationRate: (totalActuals / totalBudget) * 100
  };

  const navigationCards = [
    {
      id: 'budget-planner',
      title: 'Budget Planner',
      description: 'Create and manage budgets by outlet, cost center, and expense category',
      icon: FileSpreadsheet,
      color: 'from-blue-500 to-blue-600',
      screen: 'budget-planner',
      stat: `${mockBudgetVersions.length} versions`
    },
    {
      id: 'variance-dashboard',
      title: 'Variance Dashboard',
      description: 'Track budget vs actual performance with detailed variance analysis',
      icon: BarChart3,
      color: 'from-emerald-500 to-emerald-600',
      screen: 'variance-dashboard',
      stat: `${variancePercent.toFixed(1)}% variance`
    },
    {
      id: 'expense-categories',
      title: 'Expense Category Master',
      description: 'Define expense categories, GL mapping, and budget calculation methods',
      icon: LayoutGrid,
      color: 'from-purple-500 to-purple-600',
      screen: 'expense-category-master',
      stat: '24 categories'
    },
    {
      id: 'budget-approvals',
      title: 'Budget Approvals',
      description: 'Review and approve budget submissions with maker-checker workflow',
      icon: CheckCircle,
      color: 'from-amber-500 to-amber-600',
      screen: 'budget-approvals',
      stat: `${kpiData.pendingApprovals} pending`
    }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Budgeting</h1>
            <p className="text-sm text-gray-500 mt-1">
              Expense Budget Planning & Variance Tracking
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <select
              value={selectedFY}
              onChange={(e) => setSelectedFY(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
            >
              <option value="2025-26">FY 2025-26</option>
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
            </select>
            <Button onClick={() => setShowNewVersionDrawer(true)}>
              <Plus className="size-4 mr-2" />
              New Budget Version
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-blue-700 font-medium">Total Budget</span>
              <DollarSign className="size-4 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">
              AED {(kpiData.totalBudget / 1000000).toFixed(1)}M
            </div>
            <div className="text-xs text-blue-700 mt-1">FY {selectedFY}</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-purple-700 font-medium">Actual Spend</span>
              <TrendingUp className="size-4 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">
              AED {(kpiData.totalActuals / 1000000).toFixed(1)}M
            </div>
            <div className="text-xs text-purple-700 mt-1">
              {kpiData.utilizationRate.toFixed(1)}% utilized
            </div>
          </div>

          <div className={`bg-gradient-to-br rounded-lg p-4 border ${
            variance >= 0 
              ? 'from-emerald-50 to-emerald-100 border-emerald-200'
              : 'from-red-50 to-red-100 border-red-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-medium ${variance >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                Variance
              </span>
              {variance >= 0 ? (
                <TrendingDown className="size-4 text-emerald-600" />
              ) : (
                <TrendingUp className="size-4 text-red-600" />
              )}
            </div>
            <div className={`text-xl sm:text-2xl font-bold ${variance >= 0 ? 'text-emerald-900' : 'text-red-900'}`}>
              AED {Math.abs(variance / 1000000).toFixed(1)}M
            </div>
            <div className={`text-xs mt-1 ${variance >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
              {Math.abs(variancePercent).toFixed(1)}% {variance >= 0 ? 'under' : 'over'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-amber-700 font-medium">Pending Approvals</span>
              <Clock className="size-4 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">
              {kpiData.pendingApprovals}
            </div>
            <div className="text-xs text-amber-700 mt-1">budgets awaiting</div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-red-700 font-medium">Over Budget</span>
              <AlertCircle className="size-4 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-900">
              {kpiData.overBudgetCategories}
            </div>
            <div className="text-xs text-red-700 mt-1">categories</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {navigationCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  onClick={() => onNavigate(card.screen)}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-[#F59E0B] transition-all group text-left"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-[#F59E0B] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {card.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{card.stat}</span>
                    <ArrowRight className="size-4 text-gray-400 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Budget Versions */}
          <div className="bg-white rounded-xl border">
            <div className="p-5 border-b">
              <h2 className="font-semibold text-gray-900">Budget Versions</h2>
              <p className="text-sm text-gray-500 mt-1">
                Manage and track different budget versions
              </p>
            </div>

            <div className="divide-y">
              {mockBudgetVersions.map((version) => (
                <div
                  key={version.id}
                  className="p-5 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onNavigate('budget-planner')}
                >
                  <div className="flex items-center justify-between max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                        <FileSpreadsheet className="size-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{version.name}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar className="size-3" />
                            {version.period}
                          </span>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <DollarSign className="size-3" />
                            AED {(version.totalBudget / 1000000).toFixed(1)}M
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 max-sm:flex-wrap">
                      <div className="text-right mr-4">
                        <div className="text-xs text-gray-500">Created by</div>
                        <div className="text-sm text-gray-900">{version.createdBy}</div>
                        <div className="text-xs text-gray-400">{version.createdDate}</div>
                      </div>

                      <Badge className={`${
                        version.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : version.status === 'Approved'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : version.status === 'Pending Approval'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-gray-50 text-gray-700 border-gray-200'
                      } border font-medium`}>
                        {version.status}
                      </Badge>

                      <ArrowRight className="size-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats by Department */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Top Budget Categories</h3>
              <div className="space-y-3">
                {[
                  { name: 'Staff Salaries', budget: 15000000, percent: 43.5 },
                  { name: 'Rent & Lease', budget: 6500000, percent: 18.8 },
                  { name: 'Marketing', budget: 3200000, percent: 9.3 },
                  { name: 'Utilities', budget: 2800000, percent: 8.1 }
                ].map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{cat.name}</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        AED {(cat.budget / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-xs text-gray-500">{cat.percent}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Budget by Outlet</h3>
              <div className="space-y-3">
                {[
                  { name: 'Downtown Branch', budget: 9200000 },
                  { name: 'Marina Mall', budget: 8500000 },
                  { name: 'Airport Terminal', budget: 10800000 },
                  { name: 'Mall of Emirates', budget: 6000000 }
                ].map((outlet) => (
                  <div key={outlet.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Building2 className="size-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{outlet.name}</span>
                    </div>
                    <div className="text-sm font-semibold text-gray-900">
                      AED {(outlet.budget / 1000000).toFixed(1)}M
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Budget Utilization</h3>
              <div className="space-y-4">
                {[
                  { month: 'January', utilization: 92 },
                  { month: 'February', utilization: 87 },
                  { month: 'March', utilization: 95 },
                  { month: 'April', utilization: 78 }
                ].map((month) => (
                  <div key={month.month}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">{month.month}</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {month.utilization}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          month.utilization > 90 
                            ? 'bg-red-500'
                            : month.utilization > 80
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${month.utilization}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Budget Version Drawer */}
      {showNewVersionDrawer && (
        <NewBudgetVersionDrawer
          onClose={() => setShowNewVersionDrawer(false)}
          onCreate={(data) => {
            console.log('Creating new budget version:', data);
            setShowNewVersionDrawer(false);
            onNavigate('budget-planner');
          }}
        />
      )}
    </div>
  );
}
