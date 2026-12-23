import { useState } from 'react';
import {
  ArrowLeft,
  Users,
  TrendingUp,
  FileText,
  Receipt,
  CreditCard,
  AlertCircle,
  DollarSign,
  Clock,
  Search
} from 'lucide-react';

interface ARAPHubProps {
  onNavigate?: (screen: string) => void;
}

interface ReportCard {
  id: string;
  screen: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  category: 'AR' | 'AP';
  metrics?: {
    label: string;
    value: string;
    trend?: 'up' | 'down';
  };
}

export default function ARAPHub({ onNavigate }: ARAPHubProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const reports: ReportCard[] = [
    // Accounts Receivable
    {
      id: 'customer-aging',
      screen: 'customer-aging',
      title: 'Customer Aging',
      description: 'AR aging analysis by customer with aging buckets (0-30, 31-60, 61-90, 90+)',
      icon: Clock,
      color: 'text-blue-600',
      category: 'AR',
      metrics: {
        label: 'Total AR',
        value: '₹12,45,600',
        trend: 'up'
      }
    },
    {
      id: 'customer-statements',
      screen: 'customer-statements',
      title: 'Customer Statements',
      description: 'Ledger-style customer statements with running balance and allocations',
      icon: FileText,
      color: 'text-green-600',
      category: 'AR',
      metrics: {
        label: 'Active Customers',
        value: '89'
      }
    },
    {
      id: 'outstanding-invoices',
      screen: 'outstanding-invoices',
      title: 'Outstanding Invoices',
      description: 'All open and partially paid invoices with aging and payment tracking',
      icon: AlertCircle,
      color: 'text-orange-600',
      category: 'AR',
      metrics: {
        label: 'Outstanding',
        value: '₹8,45,200',
        trend: 'up'
      }
    },
    {
      id: 'receipt-register',
      screen: 'receipts',
      title: 'Receipt Register',
      description: 'All receipt vouchers with allocation status and payment modes',
      icon: Receipt,
      color: 'text-purple-600',
      category: 'AR',
      metrics: {
        label: 'This Month',
        value: '₹15,60,400'
      }
    },
    // Accounts Payable
    {
      id: 'vendor-aging',
      screen: 'vendor-aging',
      title: 'Vendor Aging',
      description: 'AP aging analysis by vendor with payment terms and due dates',
      icon: Clock,
      color: 'text-red-600',
      category: 'AP',
      metrics: {
        label: 'Total AP',
        value: '₹6,78,900',
        trend: 'down'
      }
    },
    {
      id: 'vendor-statements',
      screen: 'vendor-statements',
      title: 'Vendor Statements',
      description: 'Ledger-style vendor statements with bill tracking and payments',
      icon: FileText,
      color: 'text-indigo-600',
      category: 'AP',
      metrics: {
        label: 'Active Vendors',
        value: '45'
      }
    },
    {
      id: 'outstanding-bills',
      screen: 'outstanding-bills',
      title: 'Outstanding Bills',
      description: 'All unpaid and partially paid vendor bills with aging',
      icon: AlertCircle,
      color: 'text-yellow-600',
      category: 'AP',
      metrics: {
        label: 'Outstanding',
        value: '₹4,56,700',
        trend: 'down'
      }
    },
    {
      id: 'payment-register',
      screen: 'payments',
      title: 'Payment Register',
      description: 'All payment vouchers with allocation status and cheque tracking',
      icon: CreditCard,
      color: 'text-pink-600',
      category: 'AP',
      metrics: {
        label: 'This Month',
        value: '₹9,34,500'
      }
    }
  ];

  const filteredReports = reports.filter(
    (report) =>
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const arReports = filteredReports.filter((r) => r.category === 'AR');
  const apReports = filteredReports.filter((r) => r.category === 'AP');

  const summaryMetrics = [
    {
      label: 'Total Receivables',
      value: '₹12,45,600',
      subtext: '89 customers',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      icon: TrendingUp
    },
    {
      label: 'Overdue AR',
      value: '₹3,45,200',
      subtext: '28% of total',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      icon: AlertCircle
    },
    {
      label: 'Total Payables',
      value: '₹6,78,900',
      subtext: '45 vendors',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      icon: TrendingUp
    },
    {
      label: 'Overdue AP',
      value: '₹1,23,400',
      subtext: '18% of total',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      icon: AlertCircle
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">AR / AP Reports</h1>
            <p className="text-xs text-gray-500">Accounts Receivable & Accounts Payable</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative max-sm:w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-2">AR/AP Management</h2>
            <p className="text-gray-600">
              Comprehensive accounts receivable and payable reports with aging analysis, statements, and
              outstanding tracking. Real-time allocation and payment management.
            </p>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {summaryMetrics.map((metric, idx) => (
              <div
                key={idx}
                className={`${metric.bgColor} border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between mb-3">
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
                <div className={`text-xl sm:text-2xl font-bold mb-1 ${metric.color}`}>{metric.value}</div>
                <div className="text-xs text-gray-600 mb-0.5">{metric.label}</div>
                <div className="text-xs text-gray-500">{metric.subtext}</div>
              </div>
            ))}
          </div>

          {/* Accounts Receivable Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-black">Accounts Receivable (AR)</h3>
                <p className="text-xs text-gray-500">Customer aging, statements, and outstanding invoices</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {arReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => onNavigate?.(report.screen)}
                  className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#F59E0B] transition-all text-left group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        report.color === 'text-blue-600'
                          ? 'bg-blue-50'
                          : report.color === 'text-green-600'
                          ? 'bg-green-50'
                          : report.color === 'text-orange-600'
                          ? 'bg-orange-50'
                          : 'bg-purple-50'
                      }`}
                    >
                      <report.icon className={`w-6 h-6 ${report.color}`} />
                    </div>
                    <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h4 className="text-sm font-bold text-black mb-2">{report.title}</h4>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed min-h-[36px]">{report.description}</p>

                  {report.metrics && (
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-500">{report.metrics.label}</div>
                        <div className={`text-sm font-bold ${report.color}`}>{report.metrics.value}</div>
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Accounts Payable Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-black">Accounts Payable (AP)</h3>
                <p className="text-xs text-gray-500">Vendor aging, statements, and outstanding bills</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {apReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => onNavigate?.(report.screen)}
                  className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#F59E0B] transition-all text-left group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        report.color === 'text-red-600'
                          ? 'bg-red-50'
                          : report.color === 'text-indigo-600'
                          ? 'bg-indigo-50'
                          : report.color === 'text-yellow-600'
                          ? 'bg-yellow-50'
                          : 'bg-pink-50'
                      }`}
                    >
                      <report.icon className={`w-6 h-6 ${report.color}`} />
                    </div>
                    <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h4 className="text-sm font-bold text-black mb-2">{report.title}</h4>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed min-h-[36px]">{report.description}</p>

                  {report.metrics && (
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-500">{report.metrics.label}</div>
                        <div className={`text-sm font-bold ${report.color}`}>{report.metrics.value}</div>
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-sm font-bold text-black mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button className="px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-[#F59E0B] transition-colors text-left">
                <div className="text-xs font-medium text-gray-900">Send Statements</div>
                <div className="text-xs text-gray-500 mt-0.5">Email/WhatsApp</div>
              </button>
              <button className="px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-[#F59E0B] transition-colors text-left">
                <div className="text-xs font-medium text-gray-900">Follow-up Queue</div>
                <div className="text-xs text-gray-500 mt-0.5">Overdue AR</div>
              </button>
              <button className="px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-[#F59E0B] transition-colors text-left">
                <div className="text-xs font-medium text-gray-900">Credit Alerts</div>
                <div className="text-xs text-gray-500 mt-0.5">Limit breaches</div>
              </button>
              <button className="px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-[#F59E0B] transition-colors text-left">
                <div className="text-xs font-medium text-gray-900">Payment Schedule</div>
                <div className="text-xs text-gray-500 mt-0.5">Upcoming AP</div>
              </button>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-8 text-xs text-gray-500 text-center">
            <p>All amounts shown are as of Jan 9, 2026 • Posted transactions only</p>
          </div>
        </div>
      </div>
    </div>
  );
}
