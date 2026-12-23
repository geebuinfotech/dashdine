import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  DollarSign,
  Users,
  TrendingUp,
  Settings,
  Filter,
  Play,
  Edit,
  Copy,
  MoreVertical,
  Mail,
  AlertCircle,
  BarChart3,
  FileSpreadsheet,
  Receipt,
  Package
} from 'lucide-react';

interface ExportsProps {
  onNavigate: (screen: string) => void;
}

interface ExportPack {
  id: string;
  name: string;
  description: string;
  components: number;
  icon: any;
  color: string;
}

interface ExportHistory {
  id: string;
  time: string;
  name: string;
  type: string;
  outlet: string;
  period: string;
  formats: string[];
  status: 'queued' | 'generated' | 'failed';
  generatedBy: string;
  downloadUrl?: string;
}

interface Schedule {
  id: string;
  name: string;
  frequency: string;
  nextRun: string;
  lastRun: string;
  recipients: number;
  status: 'active' | 'paused' | 'failed';
}

export default function Exports({ onNavigate }: ExportsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  // Mock data
  const exportPacks: ExportPack[] = [
    {
      id: 'daily-finance',
      name: 'Daily Finance Pack',
      description: 'Sales Register + VAT + Payment Mode + Returns/CN + Receipts',
      components: 5,
      icon: DollarSign,
      color: 'blue'
    },
    {
      id: 'vat-pack',
      name: 'VAT Pack',
      description: 'VAT Register + Tax Summary + Credit Notes + Returns VAT',
      components: 4,
      icon: Receipt,
      color: 'green'
    },
    {
      id: 'ar-pack',
      name: 'AR Pack',
      description: 'Customer aging + statements + receipts allocation + credit',
      components: 4,
      icon: Users,
      color: 'purple'
    },
    {
      id: 'outlet-close',
      name: 'Outlet Close Pack',
      description: 'X/Z report + cash variance + void/discount approvals',
      components: 3,
      icon: BarChart3,
      color: 'orange'
    },
    {
      id: 'accounting',
      name: 'Accounting Pack',
      description: 'Journal export + LedgerOne + Invoice/Payment CSV',
      components: 3,
      icon: FileSpreadsheet,
      color: 'red'
    }
  ];

  const recentExports: ExportHistory[] = [
    {
      id: '1',
      time: '2025-01-07 14:35',
      name: 'Daily Finance Pack',
      type: 'Pack',
      outlet: 'Main Branch',
      period: '2025-01-07',
      formats: ['Excel', 'PDF'],
      status: 'generated',
      generatedBy: 'Admin',
      downloadUrl: '#'
    },
    {
      id: '2',
      time: '2025-01-07 14:30',
      name: 'VAT Register',
      type: 'Register',
      outlet: 'All Outlets',
      period: '2025-01-01 to 2025-01-07',
      formats: ['Excel'],
      status: 'generated',
      generatedBy: 'Sarah Ahmed',
      downloadUrl: '#'
    },
    {
      id: '3',
      time: '2025-01-07 14:25',
      name: 'Customer Aging',
      type: 'Register',
      outlet: 'Main Branch',
      period: '2025-01-07',
      formats: ['PDF'],
      status: 'failed',
      generatedBy: 'Mohammed Ali'
    },
    {
      id: '4',
      time: '2025-01-07 14:20',
      name: 'Sales Register (Line-wise)',
      type: 'Register',
      outlet: 'Main Branch',
      period: '2025-01-06',
      formats: ['CSV'],
      status: 'generated',
      generatedBy: 'Admin',
      downloadUrl: '#'
    }
  ];

  const schedules: Schedule[] = [
    {
      id: '1',
      name: 'Daily VAT Summary',
      frequency: 'Daily at 11:00 PM',
      nextRun: '2025-01-07 23:00',
      lastRun: '2025-01-06 23:00',
      recipients: 2,
      status: 'active'
    },
    {
      id: '2',
      name: 'Weekly AR Aging',
      frequency: 'Every Monday 9:00 AM',
      nextRun: '2025-01-13 09:00',
      lastRun: '2025-01-06 09:00',
      recipients: 3,
      status: 'active'
    },
    {
      id: '3',
      name: 'Month-End Close Pack',
      frequency: 'Last day of month 11:59 PM',
      nextRun: '2025-01-31 23:59',
      lastRun: '2024-12-31 23:59',
      recipients: 5,
      status: 'active'
    }
  ];

  // KPI calculations
  const exportsToday = 24;
  const scheduledActive = 8;
  const failedExports = 2;
  const vatExportsLastMonth = 31;
  const accountingExports = 12;
  const avgExportTime = '2.3s';

  const getStatusBadge = (status: ExportHistory['status']) => {
    const styles = {
      'queued': 'bg-blue-100 text-blue-700',
      'generated': 'bg-green-100 text-green-700',
      'failed': 'bg-red-100 text-red-700'
    };

    const icons = {
      'queued': Clock,
      'generated': CheckCircle,
      'failed': XCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Exports</h1>
            <p className="text-sm text-gray-500 mt-1">Export packs, registers & accounting</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-64 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <select
              value={selectedOutlet}
              onChange={(e) => setSelectedOutlet(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Outlets</option>
              <option value="main">Main Branch</option>
              <option value="branch2">Branch 2</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
              <option value="custom">Custom Range</option>
            </select>

            <button
              onClick={() => onNavigate('export-builder')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Export Pack
            </button>

            <button
              onClick={() => onNavigate('schedule-manager')}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Schedules
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Settings">
              <Settings className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Download className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{exportsToday}</div>
            <div className="text-xs text-gray-500 mt-1">Exports Today</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-green-600">{scheduledActive}</div>
            <div className="text-xs text-gray-500 mt-1">Scheduled Active</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-600">{failedExports}</div>
            <div className="text-xs text-gray-500 mt-1">Failed Exports</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Receipt className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-600">{vatExportsLastMonth}</div>
            <div className="text-xs text-gray-500 mt-1">VAT Exports (Last Month)</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <FileSpreadsheet className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-600">{accountingExports}</div>
            <div className="text-xs text-gray-500 mt-1">Accounting Exports</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-600">{avgExportTime}</div>
            <div className="text-xs text-gray-500 mt-1">Avg Export Time</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Quick Export Packs */}
          <div className="xl:col-span-7">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Quick Export Packs</h3>
                <button
                  onClick={() => onNavigate('export-library')}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                >
                  View All →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exportPacks.map((pack) => {
                  const Icon = pack.icon;
                  return (
                    <div
                      key={pack.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-[#F59E0B]/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-lg ${
                          pack.color === 'blue' ? 'bg-blue-100' :
                          pack.color === 'green' ? 'bg-green-100' :
                          pack.color === 'purple' ? 'bg-purple-100' :
                          pack.color === 'orange' ? 'bg-orange-100' :
                          'bg-red-100'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            pack.color === 'blue' ? 'text-blue-600' :
                            pack.color === 'green' ? 'text-green-600' :
                            pack.color === 'purple' ? 'text-purple-600' :
                            pack.color === 'orange' ? 'text-orange-600' :
                            'text-red-600'
                          }`} />
                        </div>
                        <span className="px-2 py-0.5 bg-white border border-gray-200 text-xs text-gray-600 rounded whitespace-nowrap">
                          {pack.components} components
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-black mb-1">{pack.name}</h4>
                      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{pack.description}</p>

                      <div className="flex items-center gap-2 max-sm:flex-wrap">
                        <button
                          onClick={() => onNavigate('export-builder')}
                          className="flex-1 px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                          <Play className="w-3 h-3" />
                          Run
                        </button>
                        <button
                          onClick={() => onNavigate('export-builder')}
                          className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-lg hover:border-gray-300 transition-colors whitespace-nowrap"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent Exports */}
          <div className="xl:col-span-5">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Recent Exports</h3>
                <button
                  onClick={() => onNavigate('export-history')}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                >
                  View All →
                </button>
              </div>

              <div className="space-y-2">
                {recentExports.map((exp) => (
                  <div key={exp.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-black mb-0.5">{exp.name}</div>
                        <div className="text-xs text-gray-500">{exp.time} • {exp.generatedBy}</div>
                      </div>
                      {getStatusBadge(exp.status)}
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="text-gray-600">
                        {exp.outlet} • {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        {exp.formats.map((format) => (
                          <span key={format} className="px-2 py-0.5 bg-white border border-gray-200 text-gray-700 rounded text-[10px] whitespace-nowrap">
                            {format}
                          </span>
                        ))}
                      </div>
                    </div>

                    {exp.status === 'generated' && exp.downloadUrl && (
                      <button className="w-full mt-2 px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded hover:border-gray-300 transition-colors flex items-center justify-center gap-2">
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Export Library Preview */}
          <div className="xl:col-span-7">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Export Templates</h3>
                <button
                  onClick={() => onNavigate('export-library')}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                >
                  Browse Library →
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Sales Register', type: 'Register', runs: 156 },
                  { name: 'VAT Summary', type: 'Register', runs: 124 },
                  { name: 'Customer Aging', type: 'Register', runs: 89 },
                  { name: 'Returns Register', type: 'Register', runs: 67 },
                  { name: 'Receipts Register', type: 'Register', runs: 45 },
                  { name: 'LedgerOne Export', type: 'Accounting', runs: 31 }
                ].map((template, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-black">{template.name}</div>
                        <div className="text-[10px] text-gray-500">{template.type}</div>
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-500 mb-2">{template.runs} runs</div>
                    <button
                      onClick={() => onNavigate('export-builder')}
                      className="w-full px-2 py-1 bg-white border border-gray-200 text-gray-700 text-[10px] font-medium rounded hover:border-gray-300 transition-colors"
                    >
                      Run
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Schedules Snapshot */}
          <div className="xl:col-span-5">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Scheduled Exports</h3>
                <button
                  onClick={() => onNavigate('schedule-manager')}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                >
                  Manage →
                </button>
              </div>

              <div className="space-y-2">
                {schedules.map((schedule) => (
                  <div key={schedule.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-black mb-0.5">{schedule.name}</div>
                        <div className="text-xs text-gray-500">{schedule.frequency}</div>
                      </div>
                      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        schedule.status === 'active' ? 'bg-green-100 text-green-700' :
                        schedule.status === 'paused' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {schedule.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="flex items-center justify-between">
                        <span>Next Run</span>
                        <span className="font-medium text-black">{schedule.nextRun}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Last Run</span>
                        <span className="text-gray-500">{schedule.lastRun}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Recipients</span>
                        <span className="text-gray-500">{schedule.recipients}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
