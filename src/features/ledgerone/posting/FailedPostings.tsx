import { useState } from 'react';
import {
  Search,
  Filter,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Trash2,
  Eye,
  Download,
  Settings,
  TrendingUp,
  Calendar,
  DollarSign,
  FileText,
  CheckCircle2,
  Archive,
  Send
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
import { FailedPostingDetailsDrawer } from './FailedPostingDetailsDrawer';
import { BulkRetryModal } from './BulkRetryModal';
import { ErrorAnalyticsModal } from './ErrorAnalyticsModal';

interface FailedPosting {
  id: string;
  transactionNo: string;
  transactionDate: string;
  source: 'ServePOS' | 'BillPro' | 'WaiterGo' | 'StockIQ' | 'Manual';
  type: 'Sale' | 'Return' | 'Payment' | 'Expense' | 'Inventory' | 'Other';
  outlet: string;
  amount: number;
  currency: string;
  errorCode: string;
  errorCategory: 'Account Not Found' | 'Validation Error' | 'System Error' | 'Mapping Error' | 'Duplicate Entry' | 'Other';
  errorMessage: string;
  retryCount: number;
  lastAttemptDate: string;
  failedDate: string;
  mappedAccount?: string;
  assignedTo?: string;
  resolution?: 'Pending' | 'In Progress' | 'Resolved' | 'Archived';
  notes?: string;
}

const mockFailedPostings: FailedPosting[] = [
  {
    id: 'FAIL-001',
    transactionNo: 'POS-2025-0142',
    transactionDate: '2025-01-25 11:20:00',
    source: 'ServePOS',
    type: 'Return',
    outlet: 'Downtown Branch',
    amount: -450.00,
    currency: 'AED',
    errorCode: 'ACC_404',
    errorCategory: 'Account Not Found',
    errorMessage: 'GL Account not found: 4050 - Sales Returns. Please create account in Chart of Accounts.',
    retryCount: 3,
    lastAttemptDate: '2025-01-25 14:30:00',
    failedDate: '2025-01-25 11:25:00',
    mappedAccount: '4050 - Sales Returns',
    assignedTo: 'Finance Manager',
    resolution: 'In Progress'
  },
  {
    id: 'FAIL-002',
    transactionNo: 'POS-2025-0159',
    transactionDate: '2025-01-25 15:10:00',
    source: 'ServePOS',
    type: 'Sale',
    outlet: 'Marina Mall',
    amount: 4320.75,
    currency: 'AED',
    errorCode: 'SYS_TIMEOUT',
    errorCategory: 'System Error',
    errorMessage: 'Timeout connecting to accounting server. Network connection lost.',
    retryCount: 2,
    lastAttemptDate: '2025-01-25 15:45:00',
    failedDate: '2025-01-25 15:10:30',
    mappedAccount: '4000 - Sales Revenue',
    resolution: 'Pending'
  },
  {
    id: 'FAIL-003',
    transactionNo: 'STOCK-2025-0033',
    transactionDate: '2025-01-24 09:00:00',
    source: 'StockIQ',
    type: 'Inventory',
    outlet: 'Central Kitchen',
    amount: 8950.00,
    currency: 'AED',
    errorCode: 'MAP_404',
    errorCategory: 'Mapping Error',
    errorMessage: 'No mapping rule found for transaction type: Stock Adjustment - Raw Materials',
    retryCount: 1,
    lastAttemptDate: '2025-01-24 10:00:00',
    failedDate: '2025-01-24 09:15:00',
    assignedTo: 'System Admin',
    resolution: 'In Progress',
    notes: 'Need to create mapping rule for raw materials stock adjustments'
  },
  {
    id: 'FAIL-004',
    transactionNo: 'BILL-2025-0087',
    transactionDate: '2025-01-23 14:30:00',
    source: 'BillPro',
    type: 'Payment',
    outlet: 'Downtown Branch',
    amount: 12500.00,
    currency: 'AED',
    errorCode: 'VAL_001',
    errorCategory: 'Validation Error',
    errorMessage: 'Debit and Credit amounts do not balance. Total Debit: 12500.00, Total Credit: 12000.00',
    retryCount: 0,
    lastAttemptDate: '2025-01-23 14:30:15',
    failedDate: '2025-01-23 14:30:15',
    mappedAccount: '2010 - Accounts Payable',
    resolution: 'Pending'
  },
  {
    id: 'FAIL-005',
    transactionNo: 'POS-2025-0098',
    transactionDate: '2025-01-22 18:45:00',
    source: 'WaiterGo',
    type: 'Sale',
    outlet: 'Airport Terminal',
    amount: 2340.50,
    currency: 'AED',
    errorCode: 'DUP_001',
    errorCategory: 'Duplicate Entry',
    errorMessage: 'Duplicate journal entry detected. Transaction POS-2025-0098 already posted in JE-2025-0456',
    retryCount: 0,
    lastAttemptDate: '2025-01-22 18:45:20',
    failedDate: '2025-01-22 18:45:20',
    mappedAccount: '4000 - Sales Revenue',
    resolution: 'Pending'
  },
  {
    id: 'FAIL-006',
    transactionNo: 'POS-2025-0134',
    transactionDate: '2025-01-21 12:15:00',
    source: 'ServePOS',
    type: 'Sale',
    outlet: 'Marina Mall',
    amount: 1890.00,
    currency: 'AED',
    errorCode: 'ACC_INACTIVE',
    errorCategory: 'Validation Error',
    errorMessage: 'Cannot post to inactive account: 4010 - Food Sales (Status: Inactive)',
    retryCount: 1,
    lastAttemptDate: '2025-01-21 13:00:00',
    failedDate: '2025-01-21 12:15:45',
    mappedAccount: '4010 - Food Sales',
    assignedTo: 'Finance Manager',
    resolution: 'Resolved',
    notes: 'Account reactivated. Ready for retry.'
  }
];

export default function FailedPostings() {
  const [searchQuery, setSearchQuery] = useState('');
  const [errorCategoryFilter, setErrorCategoryFilter] = useState<string>('all');
  const [resolutionFilter, setResolutionFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [selectedPosting, setSelectedPosting] = useState<FailedPosting | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [showBulkRetryModal, setShowBulkRetryModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [selectedPostings, setSelectedPostings] = useState<string[]>([]);

  // Filter postings
  const filteredPostings = mockFailedPostings.filter(posting => {
    const matchesSearch = 
      posting.transactionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      posting.errorMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      posting.outlet.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = errorCategoryFilter === 'all' || posting.errorCategory === errorCategoryFilter;
    const matchesResolution = resolutionFilter === 'all' || posting.resolution === resolutionFilter;
    const matchesSource = sourceFilter === 'all' || posting.source === sourceFilter;

    return matchesSearch && matchesCategory && matchesResolution && matchesSource;
  });

  // Calculate stats
  const stats = {
    total: mockFailedPostings.length,
    pending: mockFailedPostings.filter(p => p.resolution === 'Pending').length,
    inProgress: mockFailedPostings.filter(p => p.resolution === 'In Progress').length,
    resolved: mockFailedPostings.filter(p => p.resolution === 'Resolved').length,
    archived: mockFailedPostings.filter(p => p.resolution === 'Archived').length,
    accountNotFound: mockFailedPostings.filter(p => p.errorCategory === 'Account Not Found').length,
    mappingError: mockFailedPostings.filter(p => p.errorCategory === 'Mapping Error').length,
    systemError: mockFailedPostings.filter(p => p.errorCategory === 'System Error').length,
    totalAmount: mockFailedPostings.reduce((sum, p) => sum + Math.abs(p.amount), 0)
  };

  const handleViewDetails = (posting: FailedPosting) => {
    setSelectedPosting(posting);
    setShowDetailsDrawer(true);
  };

  const handleToggleSelect = (postingId: string) => {
    setSelectedPostings(prev =>
      prev.includes(postingId)
        ? prev.filter(id => id !== postingId)
        : [...prev, postingId]
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Failed Postings</h1>
            <p className="text-sm text-gray-500 mt-1">
              Investigate and resolve failed transaction postings
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAnalyticsModal(true)}
            >
              <TrendingUp className="size-4 mr-2" />
              Error Analytics
            </Button>
            {selectedPostings.length > 0 && (
              <Button
                onClick={() => setShowBulkRetryModal(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <RotateCcw className="size-4 mr-2" />
                Retry {selectedPostings.length} Selected
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="size-5 text-red-600" />
              <span className="text-xs text-red-700 font-medium">Total Failed</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-900">{stats.total}</div>
            <div className="text-xs text-red-700 mt-1">
              AED {stats.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="size-5 text-amber-600" />
              <span className="text-xs text-amber-700 font-medium">Pending</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{stats.pending}</div>
            <div className="text-xs text-amber-700 mt-1">Needs attention</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Settings className="size-5 text-blue-600" />
              <span className="text-xs text-blue-700 font-medium">In Progress</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{stats.inProgress}</div>
            <div className="text-xs text-blue-700 mt-1">Being resolved</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
              <span className="text-xs text-emerald-700 font-medium">Resolved</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{stats.resolved}</div>
            <div className="text-xs text-emerald-700 mt-1">Ready for retry</div>
          </div>
        </div>

        {/* Error Category Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white border rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500">Account Not Found</div>
                <div className="text-xl font-bold text-gray-900">{stats.accountNotFound}</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                <FileText className="size-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500">Mapping Errors</div>
                <div className="text-xl font-bold text-gray-900">{stats.mappingError}</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center">
                <Settings className="size-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500">System Errors</div>
                <div className="text-xl font-bold text-gray-900">{stats.systemError}</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center">
                <AlertTriangle className="size-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by transaction, error message, or outlet..."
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
            <option value="StockIQ">StockIQ</option>
            <option value="Manual">Manual</option>
          </select>

          <select
            value={errorCategoryFilter}
            onChange={(e) => setErrorCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Error Types</option>
            <option value="Account Not Found">Account Not Found</option>
            <option value="Mapping Error">Mapping Error</option>
            <option value="System Error">System Error</option>
            <option value="Validation Error">Validation Error</option>
            <option value="Duplicate Entry">Duplicate Entry</option>
          </select>

          <select
            value={resolutionFilter}
            onChange={(e) => setResolutionFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Archived">Archived</option>
          </select>

          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Table */}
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
                        setSelectedPostings(filteredPostings.map(p => p.id));
                      } else {
                        setSelectedPostings([]);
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
                  Error Category
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Error Message
                </th>
                <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                  Amount
                </th>
                <th className="text-center p-4 text-xs font-semibold text-gray-600 uppercase">
                  Retries
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Resolution
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPostings.map((posting) => (
                <FailedPostingRow
                  key={posting.id}
                  posting={posting}
                  isSelected={selectedPostings.includes(posting.id)}
                  onToggleSelect={handleToggleSelect}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </tbody>
          </table>

          {filteredPostings.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle2 className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No failed postings found</p>
              <p className="text-sm text-gray-400 mt-1">
                All transactions posted successfully or no matches found
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modals & Drawers */}
      {showDetailsDrawer && selectedPosting && (
        <FailedPostingDetailsDrawer
          posting={selectedPosting}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedPosting(null);
          }}
        />
      )}

      {showBulkRetryModal && (
        <BulkRetryModal
          selectedPostingIds={selectedPostings}
          postings={mockFailedPostings}
          onClose={() => {
            setShowBulkRetryModal(false);
            setSelectedPostings([]);
          }}
        />
      )}

      {showAnalyticsModal && (
        <ErrorAnalyticsModal
          postings={mockFailedPostings}
          onClose={() => setShowAnalyticsModal(false)}
        />
      )}
    </div>
  );
}

function FailedPostingRow({
  posting,
  isSelected,
  onToggleSelect,
  onViewDetails
}: {
  posting: FailedPosting;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (posting: FailedPosting) => void;
}) {
  const categoryColors = {
    'Account Not Found': 'bg-red-50 text-red-700 border-red-200',
    'Validation Error': 'bg-orange-50 text-orange-700 border-orange-200',
    'System Error': 'bg-purple-50 text-purple-700 border-purple-200',
    'Mapping Error': 'bg-amber-50 text-amber-700 border-amber-200',
    'Duplicate Entry': 'bg-blue-50 text-blue-700 border-blue-200',
    'Other': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  const resolutionColors = {
    'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
    'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
    'Resolved': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Archived': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  const sourceColors = {
    'ServePOS': 'bg-blue-50 text-blue-700',
    'BillPro': 'bg-purple-50 text-purple-700',
    'WaiterGo': 'bg-emerald-50 text-emerald-700',
    'StockIQ': 'bg-orange-50 text-orange-700',
    'Manual': 'bg-gray-50 text-gray-700'
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(posting.id)}
          className="rounded border-gray-300"
        />
      </td>

      <td className="p-4">
        <div>
          <div className="font-semibold text-sm text-gray-900">{posting.transactionNo}</div>
          <div className="text-xs text-gray-500">{posting.transactionDate}</div>
          <div className="text-xs text-gray-500 mt-0.5">{posting.outlet}</div>
        </div>
      </td>

      <td className="p-4">
        <Badge className={`${sourceColors[posting.source]} text-xs`}>
          {posting.source}
        </Badge>
      </td>

      <td className="p-4">
        <Badge className={`border ${categoryColors[posting.errorCategory]}`}>
          {posting.errorCategory}
        </Badge>
      </td>

      <td className="p-4 max-w-xs">
        <div className="text-sm text-gray-900 truncate" title={posting.errorMessage}>
          {posting.errorMessage}
        </div>
        <div className="text-xs text-gray-500 mt-1">Code: {posting.errorCode}</div>
      </td>

      <td className="p-4 text-right">
        <div className="font-semibold text-gray-900">
          {posting.currency} {Math.abs(posting.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
      </td>

      <td className="p-4 text-center">
        <Badge className={`${posting.retryCount >= 3 ? 'bg-red-50 text-red-700' : 'bg-gray-50 text-gray-700'}`}>
          {posting.retryCount}x
        </Badge>
      </td>

      <td className="p-4">
        <Badge className={`border ${resolutionColors[posting.resolution || 'Pending']}`}>
          {posting.resolution || 'Pending'}
        </Badge>
        {posting.assignedTo && (
          <div className="text-xs text-gray-500 mt-1">{posting.assignedTo}</div>
        )}
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(posting)}
          >
            <Eye className="size-4 mr-1" />
            Details
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Settings className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {posting.resolution === 'Resolved' && (
                <DropdownMenuItem>
                  <Send className="size-4 mr-2" />
                  Retry Now
                </DropdownMenuItem>
              )}
              <DropdownMenuItem>
                <FileText className="size-4 mr-2" />
                View Source Transaction
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Archive className="size-4 mr-2" />
                Archive
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="size-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
