import { useState } from 'react';
import {
  FileText,
  TrendingUp,
  Scale,
  DollarSign,
  BookOpen,
  Calendar,
  Download,
  Printer,
  Mail,
  Clock,
  Building2,
  Filter,
  BarChart3,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ReportsHubProps {
  onNavigate: (screen: string) => void;
}

interface Report {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  screen: string;
  category: 'Financial Statements' | 'Registers' | 'Analysis';
  frequency: string;
  lastGenerated?: string;
}

const reports: Report[] = [
  {
    id: 'trial-balance',
    name: 'Trial Balance',
    description: 'Verify debit and credit balances for all accounts',
    icon: Scale,
    color: 'from-blue-500 to-blue-600',
    screen: 'trial-balance',
    category: 'Financial Statements',
    frequency: 'Monthly',
    lastGenerated: '2025-01-25'
  },
  {
    id: 'profit-loss',
    name: 'Profit & Loss',
    description: 'Income statement showing revenue, expenses, and net profit',
    icon: TrendingUp,
    color: 'from-emerald-500 to-emerald-600',
    screen: 'profit-and-loss',
    category: 'Financial Statements',
    frequency: 'Monthly',
    lastGenerated: '2025-01-25'
  },
  {
    id: 'balance-sheet',
    name: 'Balance Sheet',
    description: 'Statement of financial position - assets, liabilities, equity',
    icon: FileText,
    color: 'from-purple-500 to-purple-600',
    screen: 'balance-sheet',
    category: 'Financial Statements',
    frequency: 'Monthly',
    lastGenerated: '2025-01-25'
  },
  {
    id: 'cash-flow',
    name: 'Cash Flow Statement',
    description: 'Track cash movements - operating, investing, financing',
    icon: DollarSign,
    color: 'from-amber-500 to-amber-600',
    screen: 'cash-flow',
    category: 'Financial Statements',
    frequency: 'Monthly',
    lastGenerated: '2025-01-25'
  },
  {
    id: 'general-ledger',
    name: 'General Ledger',
    description: 'Detailed transaction listing for all accounts',
    icon: BookOpen,
    color: 'from-indigo-500 to-indigo-600',
    screen: 'general-ledger',
    category: 'Registers',
    frequency: 'Daily',
    lastGenerated: '2025-01-26'
  },
  {
    id: 'day-book',
    name: 'Day Book',
    description: 'Chronological record of all daily transactions',
    icon: Calendar,
    color: 'from-teal-500 to-teal-600',
    screen: 'day-book',
    category: 'Registers',
    frequency: 'Daily',
    lastGenerated: '2025-01-26'
  }
];

export default function ReportsHub({ onNavigate }: ReportsHubProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredReports = reports.filter(report =>
    categoryFilter === 'all' || report.category === categoryFilter
  );

  const categories = ['all', 'Financial Statements', 'Registers', 'Analysis'];

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Financial Reports</h1>
            <p className="text-sm text-gray-500 mt-1">
              Generate and view comprehensive financial reports
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Clock className="size-4 mr-2" />
              Schedule Reports
            </Button>
            <Button variant="outline" size="sm">
              <Mail className="size-4 mr-2" />
              Email Reports
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-blue-700 mb-1">Total Reports</div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{reports.length}</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <div className="text-xs text-emerald-700 mb-1">Generated Today</div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">12</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="text-xs text-purple-700 mb-1">Scheduled</div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">8</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="text-xs text-amber-700 mb-1">Favorites</div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">4</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <Filter className="size-5 text-gray-400" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                categoryFilter === category
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Reports' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Reports Grid */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <div
                  key={report.id}
                  className="bg-white rounded-xl border hover:shadow-lg hover:border-[#F59E0B] transition-all group cursor-pointer"
                  onClick={() => onNavigate(report.screen)}
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center`}>
                        <Icon className="size-7 text-white" />
                      </div>
                      <Badge className="bg-gray-100 text-gray-700 border border-gray-200">
                        {report.frequency}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-[#F59E0B] transition-colors">
                      {report.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {report.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-xs text-gray-500">
                        Last: {report.lastGenerated || 'Never'}
                      </div>
                      <ArrowRight className="size-5 text-gray-400 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white rounded-xl border p-4 sm:p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Download className="size-5 text-blue-600 mb-2" />
                <div className="font-medium text-gray-900 text-sm">Download All</div>
                <div className="text-xs text-gray-500 mt-1">Export all reports</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Printer className="size-5 text-purple-600 mb-2" />
                <div className="font-medium text-gray-900 text-sm">Print Reports</div>
                <div className="text-xs text-gray-500 mt-1">Print selected</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Mail className="size-5 text-emerald-600 mb-2" />
                <div className="font-medium text-gray-900 text-sm">Email Package</div>
                <div className="text-xs text-gray-500 mt-1">Send via email</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <BarChart3 className="size-5 text-amber-600 mb-2" />
                <div className="font-medium text-gray-900 text-sm">Analytics</div>
                <div className="text-xs text-gray-500 mt-1">View insights</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
