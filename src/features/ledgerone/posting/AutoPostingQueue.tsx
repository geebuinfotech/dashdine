import { useState } from 'react';
import {
  Search,
  Filter,
  RefreshCw,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Eye,
  Settings,
  Download,
  TrendingUp,
  Activity,
  Zap,
  MoreVertical,
  FileText,
  DollarSign,
  Calendar,
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TransactionDetailsDrawer } from '../reports/TransactionDetailsDrawer';
import { AutoPostingRulesModal } from './AutoPostingRulesModal';
import { BatchProcessModal } from './BatchProcessModal';

interface QueueTransaction {
  id: string;
  transactionNo: string;
  transactionDate: string;
  source: 'ServePOS' | 'BillPro' | 'WaiterGo' | 'Manual';
  type: 'Sale' | 'Return' | 'Payment' | 'Expense' | 'Other';
  outlet: string;
  amount: number;
  currency: string;
  status: 'Pending' | 'Processing' | 'Posted' | 'Failed' | 'On Hold' | 'Retry';
  priority: 'High' | 'Normal' | 'Low';
  retryCount: number;
  lastAttempt?: string;
  errorMessage?: string;
  mappedAccount?: string;
  journalEntryNo?: string;
  queuedAt: string;
  postedAt?: string;
}

const mockQueueTransactions: QueueTransaction[] = [
  {
    id: 'TXN-001',
    transactionNo: 'POS-2025-0156',
    transactionDate: '2025-01-25 14:30:00',
    source: 'ServePOS',
    type: 'Sale',
    outlet: 'Downtown Branch',
    amount: 2450.00,
    currency: 'AED',
    status: 'Pending',
    priority: 'Normal',
    retryCount: 0,
    mappedAccount: '4000 - Sales Revenue',
    queuedAt: '2025-01-25 14:30:15'
  },
  {
    id: 'TXN-002',
    transactionNo: 'POS-2025-0157',
    transactionDate: '2025-01-25 14:35:00',
    source: 'ServePOS',
    type: 'Sale',
    outlet: 'Marina Mall',
    amount: 1890.50,
    currency: 'AED',
    status: 'Processing',
    priority: 'Normal',
    retryCount: 0,
    mappedAccount: '4000 - Sales Revenue',
    queuedAt: '2025-01-25 14:35:12'
  },
  {
    id: 'TXN-003',
    transactionNo: 'POS-2025-0148',
    transactionDate: '2025-01-25 12:15:00',
    source: 'WaiterGo',
    type: 'Sale',
    outlet: 'Airport Terminal',
    amount: 3250.00,
    currency: 'AED',
    status: 'Posted',
    priority: 'Normal',
    retryCount: 0,
    mappedAccount: '4000 - Sales Revenue',
    journalEntryNo: 'JE-2025-0089',
    queuedAt: '2025-01-25 12:15:20',
    postedAt: '2025-01-25 12:15:45'
  },
  {
    id: 'TXN-004',
    transactionNo: 'POS-2025-0142',
    transactionDate: '2025-01-25 11:20:00',
    source: 'ServePOS',
    type: 'Return',
    outlet: 'Downtown Branch',
    amount: -450.00,
    currency: 'AED',
    status: 'Failed',
    priority: 'High',
    retryCount: 2,
    lastAttempt: '2025-01-25 11:25:00',
    errorMessage: 'GL Account not found: 4050 - Sales Returns',
    mappedAccount: '4050 - Sales Returns',
    queuedAt: '2025-01-25 11:20:30'
  },
  {
    id: 'TXN-005',
    transactionNo: 'BILL-2025-0033',
    transactionDate: '2025-01-25 10:00:00',
    source: 'BillPro',
    type: 'Payment',
    outlet: 'Downtown Branch',
    amount: 5600.00,
    currency: 'AED',
    status: 'On Hold',
    priority: 'Normal',
    retryCount: 0,
    mappedAccount: '1010 - Cash',
    queuedAt: '2025-01-25 10:00:45'
  },
  {
    id: 'TXN-006',
    transactionNo: 'POS-2025-0159',
    transactionDate: '2025-01-25 15:10:00',
    source: 'ServePOS',
    type: 'Sale',
    outlet: 'Marina Mall',
    amount: 4320.75,
    currency: 'AED',
    status: 'Retry',
    priority: 'High',
    retryCount: 1,
    lastAttempt: '2025-01-25 15:10:30',
    errorMessage: 'Timeout connecting to accounting server',
    mappedAccount: '4000 - Sales Revenue',
    queuedAt: '2025-01-25 15:10:20'
  }
];

export default function AutoPostingQueue() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [selectedTransaction, setSelectedTransaction] = useState<QueueTransaction | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [autoPostingEnabled, setAutoPostingEnabled] = useState(true);

  // Filter transactions
  const filteredTransactions = mockQueueTransactions.filter(txn => {
    const matchesSearch = 
      txn.transactionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.outlet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.mappedAccount?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || txn.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || txn.source === sourceFilter;

    return matchesSearch && matchesStatus && matchesSource;
  });

  // Calculate stats
  const stats = {
    total: mockQueueTransactions.length,
    pending: mockQueueTransactions.filter(t => t.status === 'Pending').length,
    processing: mockQueueTransactions.filter(t => t.status === 'Processing').length,
    posted: mockQueueTransactions.filter(t => t.status === 'Posted').length,
    failed: mockQueueTransactions.filter(t => t.status === 'Failed').length,
    onHold: mockQueueTransactions.filter(t => t.status === 'On Hold').length,
    retry: mockQueueTransactions.filter(t => t.status === 'Retry').length,
    totalAmount: mockQueueTransactions.reduce((sum, t) => sum + t.amount, 0),
    pendingAmount: mockQueueTransactions.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.amount, 0),
    postedAmount: mockQueueTransactions.filter(t => t.status === 'Posted').reduce((sum, t) => sum + t.amount, 0)
  };

  const handleViewDetails = (txn: QueueTransaction) => {
    setSelectedTransaction(txn);
    setShowDetailsDrawer(true);
  };

  const handleToggleSelect = (txnId: string) => {
    setSelectedTransactions(prev =>
      prev.includes(txnId)
        ? prev.filter(id => id !== txnId)
        : [...prev, txnId]
    );
  };

  const handleBatchProcess = () => {
    if (selectedTransactions.length > 0) {
      setShowBatchModal(true);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Auto-Posting Queue</h1>
            <p className="text-sm text-gray-500 mt-1">
              Automated posting of POS & BillPro transactions to General Ledger
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
              autoPostingEnabled 
                ? 'bg-emerald-50 border-emerald-200' 
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                autoPostingEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
              }`} />
              <span className={`text-sm font-medium ${
                autoPostingEnabled ? 'text-emerald-700' : 'text-gray-600'
              }`}>
                {autoPostingEnabled ? 'Auto-Posting Active' : 'Auto-Posting Paused'}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAutoPostingEnabled(!autoPostingEnabled)}
            >
              {autoPostingEnabled ? (
                <>
                  <Pause className="size-4 mr-2" />
                  Pause Queue
                </>
              ) : (
                <>
                  <Play className="size-4 mr-2" />
                  Resume Queue
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowRulesModal(true)}
            >
              <Settings className="size-4 mr-2" />
              Posting Rules
            </Button>
            {selectedTransactions.length > 0 && (
              <Button
                onClick={handleBatchProcess}
                className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
              >
                <Zap className="size-4 mr-2" />
                Process {selectedTransactions.length} Transaction(s)
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-7 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Activity className="size-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{stats.total}</div>
            <div className="text-xs text-blue-700">Total Queue</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <Clock className="size-5 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{stats.pending}</div>
            <div className="text-xs text-amber-700">Pending</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <RefreshCw className="size-5 text-purple-600 animate-spin" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">{stats.processing}</div>
            <div className="text-xs text-purple-700">Processing</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{stats.posted}</div>
            <div className="text-xs text-emerald-700">Posted</div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="size-5 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-900">{stats.failed}</div>
            <div className="text-xs text-red-700">Failed</div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="size-5 text-orange-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-900">{stats.retry}</div>
            <div className="text-xs text-orange-700">Retry</div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <Pause className="size-5 text-gray-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">{stats.onHold}</div>
            <div className="text-xs text-gray-700">On Hold</div>
          </div>
        </div>

        {/* Amount Summary */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Total Amount in Queue</div>
            <div className="text-lg font-bold text-gray-900">
              AED {stats.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Pending Amount</div>
            <div className="text-lg font-bold text-amber-600">
              AED {stats.pendingAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Posted Amount</div>
            <div className="text-lg font-bold text-emerald-600">
              AED {stats.postedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by transaction no, outlet, or account..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Sources</option>
            <option value="ServePOS">ServePOS</option>
            <option value="BillPro">BillPro</option>
            <option value="WaiterGo">WaiterGo</option>
            <option value="Manual">Manual</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Posted">Posted</option>
            <option value="Failed">Failed</option>
            <option value="Retry">Retry</option>
            <option value="On Hold">On Hold</option>
          </select>

          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            More Filters
          </Button>

          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-4 w-12">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTransactions(
                          filteredTransactions
                            .filter(t => t.status === 'Pending' || t.status === 'Failed' || t.status === 'Retry')
                            .map(t => t.id)
                        );
                      } else {
                        setSelectedTransactions([]);
                      }
                    }}
                  />
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Transaction
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Source
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Outlet
                </th>
                <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                  Amount
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  GL Account
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Queued At
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <QueueTransactionRow
                  key={txn.id}
                  transaction={txn}
                  isSelected={selectedTransactions.includes(txn.id)}
                  onToggleSelect={handleToggleSelect}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </tbody>
          </table>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <Activity className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No transactions in queue</p>
              <p className="text-sm text-gray-400 mt-1">
                Queue is empty or no transactions match your filters
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Transaction Details Drawer */}
      {showDetailsDrawer && selectedTransaction && (
        <TransactionDetailsDrawer
          transaction={selectedTransaction}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedTransaction(null);
          }}
        />
      )}

      {/* Auto-Posting Rules Modal */}
      {showRulesModal && (
        <AutoPostingRulesModal onClose={() => setShowRulesModal(false)} />
      )}

      {/* Batch Process Modal */}
      {showBatchModal && (
        <BatchProcessModal
          selectedTransactionIds={selectedTransactions}
          transactions={mockQueueTransactions}
          onClose={() => {
            setShowBatchModal(false);
            setSelectedTransactions([]);
          }}
        />
      )}
    </div>
  );
}

function QueueTransactionRow({
  transaction,
  isSelected,
  onToggleSelect,
  onViewDetails
}: {
  transaction: QueueTransaction;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (txn: QueueTransaction) => void;
}) {
  const statusConfig = {
    'Pending': {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: Clock
    },
    'Processing': {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
      icon: RefreshCw
    },
    'Posted': {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: CheckCircle2
    },
    'Failed': {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      icon: XCircle
    },
    'On Hold': {
      bg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-200',
      icon: Pause
    },
    'Retry': {
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      border: 'border-orange-200',
      icon: RotateCcw
    }
  };

  const sourceColors = {
    'ServePOS': 'bg-blue-50 text-blue-700',
    'BillPro': 'bg-purple-50 text-purple-700',
    'WaiterGo': 'bg-emerald-50 text-emerald-700',
    'Manual': 'bg-gray-50 text-gray-700'
  };

  const config = statusConfig[transaction.status];
  const StatusIcon = config.icon;

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        {(transaction.status === 'Pending' || transaction.status === 'Failed' || transaction.status === 'Retry') && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(transaction.id)}
            className="rounded border-gray-300"
          />
        )}
      </td>

      <td className="p-4">
        <div>
          <div className="font-semibold text-sm text-gray-900">
            {transaction.transactionNo}
          </div>
          <div className="text-xs text-gray-500">
            {transaction.transactionDate}
          </div>
        </div>
      </td>

      <td className="p-4">
        <Badge className={`${sourceColors[transaction.source]} text-xs`}>
          {transaction.source}
        </Badge>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{transaction.outlet}</div>
      </td>

      <td className="p-4 text-right">
        <div className={`font-semibold ${
          transaction.amount < 0 ? 'text-red-600' : 'text-gray-900'
        }`}>
          {transaction.currency} {Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{transaction.mappedAccount}</div>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{transaction.queuedAt}</div>
      </td>

      <td className="p-4">
        <div className="space-y-1">
          <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
            <StatusIcon className="size-3 mr-1" />
            {transaction.status}
          </Badge>
          {transaction.priority === 'High' && (
            <Badge className="bg-red-50 text-red-700 text-xs ml-1">
              High Priority
            </Badge>
          )}
          {transaction.retryCount > 0 && (
            <div className="text-xs text-orange-600 mt-1">
              Retry: {transaction.retryCount}
            </div>
          )}
        </div>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(transaction)}
          >
            <Eye className="size-4 mr-1" />
            View
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(transaction.status === 'Pending' || transaction.status === 'Retry') && (
                <DropdownMenuItem>
                  <Zap className="size-4 mr-2" />
                  Process Now
                </DropdownMenuItem>
              )}
              {transaction.status === 'Failed' && (
                <DropdownMenuItem>
                  <RotateCcw className="size-4 mr-2" />
                  Retry Posting
                </DropdownMenuItem>
              )}
              {transaction.status === 'Posted' && (
                <DropdownMenuItem>
                  <FileText className="size-4 mr-2" />
                  View Journal Entry
                </DropdownMenuItem>
              )}
              <DropdownMenuItem>
                <Pause className="size-4 mr-2" />
                Put On Hold
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <XCircle className="size-4 mr-2" />
                Remove from Queue
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
