import { useState } from 'react';
import {
  Search,
  Plus,
  Filter,
  CheckCircle2,
  Clock,
  Building2,
  XCircle,
  AlertTriangle,
  Download,
  Calendar,
  User,
  DollarSign,
  Eye,
  MoreVertical,
  Upload,
  Printer,
  FileText,
  TrendingUp,
  CreditCard,
  Ban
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
import { AddReceivedChequeModal } from './AddReceivedChequeModal';
import { ReceivedChequeDetailsDrawer } from './ReceivedChequeDetailsDrawer';
import { DepositChequesModal } from './DepositChequesModal';
import { PDCCalendarView } from './PDCCalendarView';

interface ReceivedCheque {
  id: string;
  chequeNo: string;
  chequeDate: string;
  customerType: 'Customer' | 'Vendor' | 'Employee' | 'Other';
  customerId: string;
  customerName: string;
  amount: number;
  currency: string;
  bankName: string;
  bankBranch?: string;
  receivedDate: string;
  receivedVia: 'Cash Sale' | 'Invoice Payment' | 'Advance' | 'Other';
  invoiceNo?: string;
  depositBankId?: string;
  depositBankName?: string;
  depositDate?: string;
  depositReferenceNo?: string;
  clearanceDate?: string;
  status: 'In Hand' | 'Deposited' | 'Cleared' | 'Bounced' | 'Cancelled' | 'Returned';
  isPDC: boolean;
  maturityDate?: string;
  daysToMaturity?: number;
  remarks?: string;
  bouncedReason?: string;
  bouncedCharges?: number;
}

const mockReceivedCheques: ReceivedCheque[] = [
  {
    id: 'RC-001',
    chequeNo: '543210',
    chequeDate: '2025-02-15',
    customerType: 'Customer',
    customerId: 'CUST-001',
    customerName: 'Al Majid Trading LLC',
    amount: 45000,
    currency: 'AED',
    bankName: 'Emirates NBD',
    bankBranch: 'Dubai Mall Branch',
    receivedDate: '2025-01-20',
    receivedVia: 'Invoice Payment',
    invoiceNo: 'INV-2024-1234',
    status: 'In Hand',
    isPDC: true,
    maturityDate: '2025-02-15',
    daysToMaturity: 22,
    remarks: 'PDC for invoice settlement'
  },
  {
    id: 'RC-002',
    chequeNo: '789456',
    chequeDate: '2025-01-25',
    customerType: 'Customer',
    customerId: 'CUST-002',
    customerName: 'Gulf Food Industries',
    amount: 28500,
    currency: 'AED',
    bankName: 'Abu Dhabi Commercial Bank',
    bankBranch: 'Marina Branch',
    receivedDate: '2025-01-24',
    receivedVia: 'Cash Sale',
    depositBankId: 'BA-001',
    depositBankName: 'Emirates NBD - Operating Account',
    depositDate: '2025-01-24',
    depositReferenceNo: 'DEP-2025-001',
    status: 'Deposited',
    isPDC: false
  },
  {
    id: 'RC-003',
    chequeNo: '112233',
    chequeDate: '2025-01-15',
    customerType: 'Customer',
    customerId: 'CUST-003',
    customerName: 'Marina Restaurants Group',
    amount: 67800,
    currency: 'AED',
    bankName: 'Mashreq Bank',
    receivedDate: '2025-01-10',
    receivedVia: 'Invoice Payment',
    invoiceNo: 'INV-2024-1198',
    depositBankId: 'BA-001',
    depositBankName: 'Emirates NBD - Operating Account',
    depositDate: '2025-01-15',
    depositReferenceNo: 'DEP-2025-002',
    clearanceDate: '2025-01-17',
    status: 'Cleared',
    isPDC: false
  },
  {
    id: 'RC-004',
    chequeNo: '998877',
    chequeDate: '2025-03-01',
    customerType: 'Customer',
    customerId: 'CUST-004',
    customerName: 'Royal Hospitality LLC',
    amount: 125000,
    currency: 'AED',
    bankName: 'Emirates Islamic Bank',
    receivedDate: '2025-01-15',
    receivedVia: 'Advance',
    status: 'In Hand',
    isPDC: true,
    maturityDate: '2025-03-01',
    daysToMaturity: 36,
    remarks: 'Advance payment for catering contract'
  },
  {
    id: 'RC-005',
    chequeNo: '445566',
    chequeDate: '2025-01-20',
    customerType: 'Customer',
    customerId: 'CUST-005',
    customerName: 'Downtown Cafes',
    amount: 15600,
    currency: 'AED',
    bankName: 'ADCB',
    receivedDate: '2025-01-18',
    receivedVia: 'Invoice Payment',
    invoiceNo: 'INV-2024-1289',
    depositBankId: 'BA-001',
    depositBankName: 'Emirates NBD - Operating Account',
    depositDate: '2025-01-20',
    depositReferenceNo: 'DEP-2025-003',
    status: 'Bounced',
    isPDC: false,
    bouncedReason: 'Insufficient Funds',
    bouncedCharges: 250
  },
  {
    id: 'RC-006',
    chequeNo: '667788',
    chequeDate: '2025-01-28',
    customerType: 'Customer',
    customerId: 'CUST-006',
    customerName: 'Golden Plaza Restaurant',
    amount: 32400,
    currency: 'AED',
    bankName: 'RAK Bank',
    receivedDate: '2025-01-22',
    receivedVia: 'Cash Sale',
    status: 'In Hand',
    isPDC: false
  },
  {
    id: 'RC-007',
    chequeNo: '334455',
    chequeDate: '2025-02-28',
    customerType: 'Customer',
    customerId: 'CUST-007',
    customerName: 'Jumeirah Hotels',
    amount: 89500,
    currency: 'AED',
    bankName: 'First Abu Dhabi Bank',
    receivedDate: '2025-01-20',
    receivedVia: 'Invoice Payment',
    invoiceNo: 'INV-2024-1267',
    status: 'In Hand',
    isPDC: true,
    maturityDate: '2025-02-28',
    daysToMaturity: 35
  }
];

export default function ReceivedPDC() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all'); // all, pdc, regular
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCheque, setSelectedCheque] = useState<ReceivedCheque | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [selectedCheques, setSelectedCheques] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  // Filter cheques
  const filteredCheques = mockReceivedCheques.filter(cheque => {
    const matchesSearch = 
      cheque.chequeNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cheque.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cheque.bankName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cheque.invoiceNo?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || cheque.status === statusFilter;
    const matchesType = 
      typeFilter === 'all' ||
      (typeFilter === 'pdc' && cheque.isPDC) ||
      (typeFilter === 'regular' && !cheque.isPDC);

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate stats
  const stats = {
    totalCheques: mockReceivedCheques.length,
    inHand: mockReceivedCheques.filter(c => c.status === 'In Hand').length,
    deposited: mockReceivedCheques.filter(c => c.status === 'Deposited').length,
    cleared: mockReceivedCheques.filter(c => c.status === 'Cleared').length,
    bounced: mockReceivedCheques.filter(c => c.status === 'Bounced').length,
    pdcCount: mockReceivedCheques.filter(c => c.isPDC && c.status === 'In Hand').length,
    totalAmount: mockReceivedCheques.reduce((sum, c) => sum + c.amount, 0),
    inHandAmount: mockReceivedCheques.filter(c => c.status === 'In Hand').reduce((sum, c) => sum + c.amount, 0),
    clearedAmount: mockReceivedCheques.filter(c => c.status === 'Cleared').reduce((sum, c) => sum + c.amount, 0)
  };

  const handleViewDetails = (cheque: ReceivedCheque) => {
    setSelectedCheque(cheque);
    setShowDetailsDrawer(true);
  };

  const handleToggleSelect = (chequeId: string) => {
    setSelectedCheques(prev =>
      prev.includes(chequeId)
        ? prev.filter(id => id !== chequeId)
        : [...prev, chequeId]
    );
  };

  const handleBulkDeposit = () => {
    if (selectedCheques.length > 0) {
      setShowDepositModal(true);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Received Cheques / PDC</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage received cheques and post-dated cheques from customers
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1 max-2xl:flex-wrap">
              <button
                onClick={() => setViewMode('list')}
                className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded ${
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <FileText className="size-4 inline mr-1" />
                List
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium rounded ${
                  viewMode === 'calendar'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <Calendar className="size-4 inline mr-1" />
                Calendar
              </button>
            </div>
            {selectedCheques.length > 0 && (
              <Button
                onClick={handleBulkDeposit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Upload className="size-4 mr-2" />
                Deposit {selectedCheques.length} Cheque(s)
              </Button>
            )}
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
            >
              <Plus className="size-4 mr-2" />
              Add Received Cheque
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <FileText className="size-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{stats.totalCheques}</div>
            <div className="text-xs text-blue-700">Total Cheques</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <Clock className="size-5 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{stats.inHand}</div>
            <div className="text-xs text-amber-700">In Hand</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <Upload className="size-5 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">{stats.deposited}</div>
            <div className="text-xs text-purple-700">Deposited</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{stats.cleared}</div>
            <div className="text-xs text-emerald-700">Cleared</div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="size-5 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-900">{stats.bounced}</div>
            <div className="text-xs text-red-700">Bounced</div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 border border-indigo-200">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="size-5 text-indigo-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-indigo-900">{stats.pdcCount}</div>
            <div className="text-xs text-indigo-700">PDC Pending</div>
          </div>
        </div>

        {/* Amount Summary */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Total Value</div>
            <div className="text-lg font-bold text-gray-900">
              AED {stats.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">In Hand Value</div>
            <div className="text-lg font-bold text-amber-600">
              AED {stats.inHandAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="bg-white border rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Cleared Value</div>
            <div className="text-lg font-bold text-emerald-600">
              AED {stats.clearedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <>
          {/* Filters & Search */}
          <div className="bg-white border-b px-4 sm:px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative min-w-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by cheque no, customer, bank, or invoice..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="all">All Types</option>
                <option value="pdc">PDC Only</option>
                <option value="regular">Regular Only</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="all">All Status</option>
                <option value="In Hand">In Hand</option>
                <option value="Deposited">Deposited</option>
                <option value="Cleared">Cleared</option>
                <option value="Bounced">Bounced</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <Button variant="outline" size="sm">
                <Filter className="size-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Cheques Table */}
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
                            setSelectedCheques(
                              filteredCheques
                                .filter(c => c.status === 'In Hand')
                                .map(c => c.id)
                            );
                          } else {
                            setSelectedCheques([]);
                          }
                        }}
                      />
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Cheque Details
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Customer
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Bank
                    </th>
                    <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                      Amount
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Received Date
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Maturity/Deposit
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
                  {filteredCheques.map((cheque) => (
                    <ReceivedChequeRow
                      key={cheque.id}
                      cheque={cheque}
                      isSelected={selectedCheques.includes(cheque.id)}
                      onToggleSelect={handleToggleSelect}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </tbody>
              </table>

              {filteredCheques.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="size-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No cheques found</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Try adjusting your filters or add a new received cheque
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <PDCCalendarView cheques={mockReceivedCheques} />
      )}

      {/* Add Received Cheque Modal */}
      {showAddModal && (
        <AddReceivedChequeModal onClose={() => setShowAddModal(false)} />
      )}

      {/* Cheque Details Drawer */}
      {showDetailsDrawer && selectedCheque && (
        <ReceivedChequeDetailsDrawer
          cheque={selectedCheque}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedCheque(null);
          }}
        />
      )}

      {/* Deposit Cheques Modal */}
      {showDepositModal && (
        <DepositChequesModal
          selectedChequeIds={selectedCheques}
          cheques={mockReceivedCheques}
          onClose={() => {
            setShowDepositModal(false);
            setSelectedCheques([]);
          }}
        />
      )}
    </div>
  );
}

function ReceivedChequeRow({
  cheque,
  isSelected,
  onToggleSelect,
  onViewDetails
}: {
  cheque: ReceivedCheque;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (cheque: ReceivedCheque) => void;
}) {
  const statusConfig = {
    'In Hand': {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: Clock
    },
    'Deposited': {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
      icon: Upload
    },
    'Cleared': {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: CheckCircle2
    },
    'Bounced': {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      icon: XCircle
    },
    'Cancelled': {
      bg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-200',
      icon: Ban
    },
    'Returned': {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      icon: AlertTriangle
    }
  };

  const config = statusConfig[cheque.status];
  const StatusIcon = config.icon;

  const isPDCDueSoon = cheque.isPDC && cheque.daysToMaturity && cheque.daysToMaturity <= 7;

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        {cheque.status === 'In Hand' && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(cheque.id)}
            className="rounded border-gray-300"
          />
        )}
      </td>

      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <CreditCard className="size-5 text-blue-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">#{cheque.chequeNo}</span>
              {cheque.isPDC && (
                <Badge className="bg-indigo-50 text-indigo-700 text-xs">PDC</Badge>
              )}
            </div>
            <div className="text-xs text-gray-500">
              Date: {cheque.chequeDate}
            </div>
          </div>
        </div>
      </td>

      <td className="p-4">
        <div>
          <div className="font-medium text-sm text-gray-900">
            {cheque.customerName}
          </div>
          <div className="text-xs text-gray-500">
            {cheque.receivedVia}
            {cheque.invoiceNo && ` • ${cheque.invoiceNo}`}
          </div>
        </div>
      </td>

      <td className="p-4">
        <div>
          <div className="font-medium text-sm text-gray-900">{cheque.bankName}</div>
          {cheque.bankBranch && (
            <div className="text-xs text-gray-500">{cheque.bankBranch}</div>
          )}
        </div>
      </td>

      <td className="p-4 text-right">
        <div className="font-semibold text-gray-900">
          {cheque.currency} {cheque.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{cheque.receivedDate}</div>
      </td>

      <td className="p-4">
        {cheque.isPDC ? (
          <div>
            <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
              <Calendar className="size-4" />
              {cheque.maturityDate}
            </div>
            <div className={`text-xs ${isPDCDueSoon ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
              {cheque.daysToMaturity} days to mature
            </div>
          </div>
        ) : cheque.depositDate ? (
          <div>
            <div className="text-sm text-gray-900">{cheque.depositDate}</div>
            <div className="text-xs text-gray-500">{cheque.depositReferenceNo}</div>
          </div>
        ) : (
          <span className="text-sm text-gray-400">-</span>
        )}
      </td>

      <td className="p-4">
        <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
          <StatusIcon className="size-3 mr-1" />
          {cheque.status}
        </Badge>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(cheque)}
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
              {cheque.status === 'In Hand' && (
                <>
                  <DropdownMenuItem>
                    <Upload className="size-4 mr-2" />
                    Deposit to Bank
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-600">
                    <Ban className="size-4 mr-2" />
                    Mark as Cancelled
                  </DropdownMenuItem>
                </>
              )}
              {cheque.status === 'Deposited' && (
                <>
                  <DropdownMenuItem>
                    <CheckCircle2 className="size-4 mr-2" />
                    Mark as Cleared
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    <XCircle className="size-4 mr-2" />
                    Mark as Bounced
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuItem>
                <Printer className="size-4 mr-2" />
                Print Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="size-4 mr-2" />
                Export
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}