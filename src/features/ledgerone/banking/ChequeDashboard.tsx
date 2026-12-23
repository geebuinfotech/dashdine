import { useState } from 'react';
import {
  FileText,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Printer,
  Settings,
  Eye
} from 'lucide-react';

interface ChequeDashboardProps {
  onNavigate: (screen: string) => void;
}

interface UpcomingCheque {
  id: string;
  chequeNo: string;
  direction: 'Issued' | 'Received';
  payeePayor: string;
  amount: number;
  dueDate: string;
  status: string;
}

interface Exception {
  id: string;
  type: 'missing_book' | 'conflict' | 'bounced' | 'reprint_pending';
  severity: 'high' | 'medium' | 'low';
  message: string;
  count?: number;
}

export default function ChequeDashboard({ onNavigate }: ChequeDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('2025-01');
  const [selectedAccount, setSelectedAccount] = useState('all');

  const stats = {
    issuedPending: 8,
    issuedDue7Days: 3,
    issuedCleared: 24,
    receivedPDCDue: 5,
    bounced: 1,
    reprintsToday: 2
  };

  const upcomingCheques: UpcomingCheque[] = [
    {
      id: '1',
      chequeNo: 'CHQ-001235',
      direction: 'Issued',
      payeePayor: 'Al Manara Suppliers',
      amount: 45000,
      dueDate: '2025-01-08',
      status: 'Pending'
    },
    {
      id: '2',
      chequeNo: 'CHQ-001236',
      direction: 'Issued',
      payeePayor: 'Emirates Catering',
      amount: 28500,
      dueDate: '2025-01-09',
      status: 'Pending'
    },
    {
      id: '3',
      chequeNo: 'PDC-2025-001',
      direction: 'Received',
      payeePayor: 'Dubai Hotels Group',
      amount: 125000,
      dueDate: '2025-01-10',
      status: 'PDC'
    },
    {
      id: '4',
      chequeNo: 'CHQ-001237',
      direction: 'Issued',
      payeePayor: 'ABC Maintenance',
      amount: 12000,
      dueDate: '2025-01-12',
      status: 'Pending'
    }
  ];

  const exceptions: Exception[] = [
    {
      id: '1',
      type: 'bounced',
      severity: 'high',
      message: 'Received cheque bounced - PDC-2024-156',
      count: 1
    },
    {
      id: '2',
      type: 'reprint_pending',
      severity: 'medium',
      message: 'Reprint requests pending manager approval',
      count: 2
    },
    {
      id: '3',
      type: 'conflict',
      severity: 'medium',
      message: 'Cheque number conflict detected in Book ADCB-A',
      count: 1
    }
  ];

  const recentIssued = [
    { chequeNo: 'CHQ-001234', payee: 'Gulf Distributors', amount: 35000, date: '2025-01-07', status: 'Printed' },
    { chequeNo: 'CHQ-001233', payee: 'Tech Solutions', amount: 18500, date: '2025-01-06', status: 'Cleared' }
  ];

  const recentReceived = [
    { chequeNo: 'PDC-2025-003', payer: 'Marina Hotels', amount: 85000, dueDate: '2025-01-15', status: 'PDC' },
    { chequeNo: 'CHQ-789456', payer: 'JBR Restaurants', amount: 42000, dueDate: '2025-01-08', status: 'Deposited' }
  ];

  const getDirectionBadge = (direction: string) => {
    return direction === 'Issued' ? (
      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded whitespace-nowrap">Issued</span>
    ) : (
      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">Received</span>
    );
  };

  const getSeverityBadge = (severity: string) => {
    const styles = {
      high: 'bg-red-100 text-red-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-gray-100 text-gray-700'
    };
    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[severity as keyof typeof styles]}`}>
        {severity.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Cheques</h1>
              <p className="text-sm text-gray-500">Manage cheque books, issuance, and PDC tracking</p>
            </div>

            {/* Center */}
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <select
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="all">All Bank Accounts</option>
                <option>BNK-001 - Emirates NBD</option>
                <option>BNK-002 - ADCB</option>
              </select>

              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Period: January 2025</option>
                <option>Period: December 2024</option>
              </select>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => onNavigate('cheque-designer')}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Settings className="w-4 h-4" />
                Designer
              </button>
              <button
                onClick={() => onNavigate('cheque-print-queue')}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Print Queue
              </button>
              <button
                onClick={() => onNavigate('payment-create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                New Cheque
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1 - KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.issuedPending}</div>
              <div className="text-xs text-gray-500">Issued: Pending</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.issuedDue7Days}</div>
              <div className="text-xs text-gray-500">Issued: Due 7 Days</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.issuedCleared}</div>
              <div className="text-xs text-gray-500">Issued: Cleared</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600">{stats.receivedPDCDue}</div>
              <div className="text-xs text-gray-500">Received PDC: Due</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.bounced}</div>
              <div className="text-xs text-gray-500">Bounced (Total)</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-purple-600">{stats.reprintsToday}</div>
              <div className="text-xs text-gray-500">Reprints Today</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Two Cards */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full">
          {/* Upcoming Due */}
          <div className="xl:col-span-7 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-blue-50">
              <h3 className="text-sm font-bold text-blue-900">Upcoming Due (Next 7 Days)</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {upcomingCheques.map((cheque) => (
                  <div key={cheque.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#F59E0B] transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getDirectionBadge(cheque.direction)}
                        <span className="text-sm font-mono font-medium text-black">{cheque.chequeNo}</span>
                      </div>
                      <span className="text-sm font-bold text-black">
                        {cheque.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs max-sm:flex-wrap gap-y-2">
                      <span className="text-gray-700">{cheque.payeePayor}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">Due:</span>
                        <span className="text-black">{cheque.dueDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 border-t border-gray-200">
              <button
                onClick={() => onNavigate('cheque-register')}
                className="text-sm text-[#F59E0B] hover:text-[#D97706] font-medium"
              >
                View Full Register →
              </button>
            </div>
          </div>

          {/* Exceptions & Alerts */}
          <div className="xl:col-span-5 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-red-50">
              <h3 className="text-sm font-bold text-red-900">Exceptions & Alerts</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {exceptions.map((exception) => (
                  <div key={exception.id} className="p-4 border border-red-200 rounded-lg bg-red-50">
                    <div className="flex items-start justify-between mb-2">
                      {getSeverityBadge(exception.severity)}
                      {exception.count && (
                        <span className="text-xs font-medium text-red-900">
                          {exception.count} item{exception.count > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-red-900">{exception.message}</div>
                    <button className="mt-2 text-xs text-red-700 hover:text-red-900 font-medium">
                      Resolve →
                    </button>
                  </div>
                ))}

                {exceptions.length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-500">No exceptions</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 - Register Shortcuts */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-6">
          {/* Issued Cheques Mini */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-orange-50">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-bold text-orange-900">Recent Issued Cheques</h3>
                <button
                  onClick={() => onNavigate('issued-cheques')}
                  className="text-xs text-orange-700 hover:text-orange-900 font-medium"
                >
                  View All →
                </button>
              </div>
            </div>

            <div className="overflow-x-auto"><table className="w-full min-w-[560px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Cheque No</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Payee</th>
                  <th className="px-4 py-2 text-right text-xs font-medium text-gray-600">Amount</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentIssued.map((cheque, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm font-mono text-black">{cheque.chequeNo}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{cheque.payee}</td>
                    <td className="px-4 py-2 text-sm text-right text-black">
                      {cheque.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                    </td>
                    <td className="px-4 py-2">
                      <span className={`whitespace-nowrap px-2 py-0.5 text-xs rounded ${
                        cheque.status === 'Cleared' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cheque.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>

          {/* Received PDC Mini */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-blue-50">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-bold text-blue-900">Recent Received / PDC</h3>
                <button
                  onClick={() => onNavigate('received-pdc')}
                  className="text-xs text-blue-700 hover:text-blue-900 font-medium"
                >
                  View All →
                </button>
              </div>
            </div>

            <div className="overflow-x-auto"><table className="w-full min-w-[560px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Cheque No</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Payer</th>
                  <th className="px-4 py-2 text-right text-xs font-medium text-gray-600">Amount</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentReceived.map((cheque, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm font-mono text-black">{cheque.chequeNo}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{cheque.payer}</td>
                    <td className="px-4 py-2 text-sm text-right text-black">
                      {cheque.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                    </td>
                    <td className="px-4 py-2">
                      <span className={`whitespace-nowrap px-2 py-0.5 text-xs rounded ${
                        cheque.status === 'PDC' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cheque.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
        </div>
      </div>
    </div>
  );
}
