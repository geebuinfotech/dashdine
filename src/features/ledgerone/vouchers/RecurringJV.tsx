import { useState } from 'react';
import {
  Plus,
  Search,
  Play,
  Pause,
  Edit,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Repeat
} from 'lucide-react';

interface RecurringSchedule {
  id: string;
  name: string;
  templateName: string;
  frequency: string;
  nextRunDate: string;
  amountRule: 'Fixed' | 'Variable';
  fixedAmount?: number;
  outlet: string;
  costCenter?: string;
  status: 'Active' | 'Paused' | 'Completed';
  lastRunResult?: 'Success' | 'Failed';
  lastRunDate?: string;
  autoSubmit: boolean;
  autoPost: boolean;
}

export default function RecurringJV() {
  const [searchTerm, setSearchTerm] = useState('');

  const schedules: RecurringSchedule[] = [
    {
      id: '1',
      name: 'Monthly Rent - Main Branch',
      templateName: 'Monthly Rent - Main Branch',
      frequency: 'Monthly (1st)',
      nextRunDate: '2025-02-01',
      amountRule: 'Fixed',
      fixedAmount: 15000,
      outlet: 'Main Branch',
      costCenter: 'CC-ADM',
      status: 'Active',
      lastRunResult: 'Success',
      lastRunDate: '2025-01-01',
      autoSubmit: true,
      autoPost: false
    },
    {
      id: '2',
      name: 'Depreciation - All Equipment',
      templateName: 'Depreciation - Kitchen Equipment',
      frequency: 'Monthly (Last day)',
      nextRunDate: '2025-01-31',
      amountRule: 'Fixed',
      fixedAmount: 5200,
      outlet: 'All Outlets',
      costCenter: 'CC-KIT',
      status: 'Active',
      lastRunResult: 'Success',
      lastRunDate: '2024-12-31',
      autoSubmit: true,
      autoPost: true
    },
    {
      id: '3',
      name: 'Salary Accrual',
      templateName: 'Salary Accrual',
      frequency: 'Monthly (25th)',
      nextRunDate: '2025-01-25',
      amountRule: 'Variable',
      outlet: 'All Outlets',
      costCenter: 'CC-ADM',
      status: 'Active',
      lastRunResult: 'Success',
      lastRunDate: '2024-12-25',
      autoSubmit: false,
      autoPost: false
    },
    {
      id: '4',
      name: 'Insurance Premium',
      templateName: 'Insurance Expense',
      frequency: 'Monthly (15th)',
      nextRunDate: '2025-01-15',
      amountRule: 'Fixed',
      fixedAmount: 3500,
      outlet: 'Main Branch',
      status: 'Paused',
      autoSubmit: true,
      autoPost: false
    }
  ];

  const kpiData = {
    active: schedules.filter(s => s.status === 'Active').length,
    upcoming: 3,
    failed: 0,
    postedThisMonth: 2
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Recurring Journal Vouchers</h1>
            <p className="text-sm text-gray-500 mt-1">Automate recurring journal entries</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search schedules..."
                className="pl-10 pr-4 py-2 w-full sm:w-80 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Plus className="w-4 h-4" />
              New Schedule
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-green-600">{kpiData.active}</div>
            <div className="text-xs text-gray-500 mt-1">Active Schedules</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{kpiData.upcoming}</div>
            <div className="text-xs text-gray-500 mt-1">Upcoming (7 days)</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-red-600">{kpiData.failed}</div>
            <div className="text-xs text-gray-500 mt-1">Failed Runs</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-purple-600">{kpiData.postedThisMonth}</div>
            <div className="text-xs text-gray-500 mt-1">Posted This Month</div>
          </div>
        </div>
      </div>

      {/* Schedules Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full min-w-[920px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Schedule Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Frequency</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Next Run</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Amount Rule</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Last Run</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {schedules.map((schedule) => (
                <tr key={schedule.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-black flex items-center gap-2">
                        <Repeat className="w-4 h-4 text-purple-500" />
                        {schedule.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">Template: {schedule.templateName}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-700">{schedule.frequency}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-black">{schedule.nextRunDate}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        schedule.amountRule === 'Fixed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {schedule.amountRule}
                      </span>
                      {schedule.fixedAmount && (
                        <div className="text-xs text-gray-600 mt-1">
                          AED {schedule.fixedAmount.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-700">{schedule.outlet}</div>
                    {schedule.costCenter && (
                      <div className="text-xs text-gray-500 font-mono">{schedule.costCenter}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                      schedule.status === 'Active' ? 'bg-green-100 text-green-700' :
                      schedule.status === 'Paused' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {schedule.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {schedule.lastRunResult && (
                      <div>
                        <div className="flex items-center gap-1">
                          {schedule.lastRunResult === 'Success' ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-3 h-3 text-red-600" />
                          )}
                          <span className={`text-xs font-medium ${
                            schedule.lastRunResult === 'Success' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {schedule.lastRunResult}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">{schedule.lastRunDate}</div>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                        title="Run Now"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded transition-colors"
                        title={schedule.status === 'Active' ? 'Pause' : 'Resume'}
                      >
                        <Pause className="w-4 h-4" />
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
  );
}
