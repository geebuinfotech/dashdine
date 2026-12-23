import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Columns,
  Calendar,
  Building2,
  Search,
  ChevronDown,
  ChevronRight,
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  ExternalLink,
  Paperclip,
  X,
  TrendingUp,
  TrendingDown,
  Activity,
  Star,
  CreditCard,
  DollarSign
} from 'lucide-react';

interface RegisterViewProps {
  registerType:
    | 'sales'
    | 'receipts'
    | 'payments'
    | 'journal'
    | 'contra'
    | 'returns'
    | 'credit-notes'
    | 'bank-charges';
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

type DateRangeType = 'Today' | 'Yesterday' | 'This Week' | 'This Month' | 'Custom';
type PostingStatusType = 'Posted' | 'Draft' | 'Failed' | 'All';

interface RegisterEntry {
  id: string;
  date: string;
  time: string;
  docType: string;
  docNo: string;
  party: string;
  narration: string;
  reference: string;
  debit: number;
  credit: number;
  outlet: string;
  postedStatus: 'Posted' | 'Draft' | 'Failed';
  // Type-specific fields
  paymentMode?: 'Cash' | 'Bank' | 'Card' | 'Cheque' | 'Credit';
  taxCode?: string;
  netAmount?: number;
  vatAmount?: number;
  totalAmount?: number;
  paymentStatus?: 'Paid' | 'Partial' | 'Unpaid';
  allocatedAmount?: number;
  unallocatedAmount?: number;
  accountFrom?: string;
  accountTo?: string;
  chequeNo?: string;
  chequeStatus?: 'Issued' | 'Cleared' | 'Bounced' | 'Cancelled';
  templateUsed?: string;
  approvedBy?: string;
  totalLines?: number;
  backdated?: boolean;
  contraType?: 'Cash to Bank' | 'Bank to Bank' | 'Bank to Cash';
  brsMatched?: boolean;
}

interface KPITile {
  id: string;
  label: string;
  value: string | number;
  icon: any;
  color: string;
}

export default function RegisterView({ registerType, onNavigate, onBack }: RegisterViewProps) {
  const [dateRange, setDateRange] = useState<DateRangeType>('This Month');
  const [outlet, setOutlet] = useState('All Outlets');
  const [postingStatus, setPostingStatus] = useState<PostingStatusType>('Posted');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  // Register-specific state
  const [paymentModeFilter, setPaymentModeFilter] = useState('All');
  const [taxCodeFilter, setTaxCodeFilter] = useState('All');
  const [allocationFilter, setAllocationFilter] = useState('All');
  const [contraTypeFilter, setContraTypeFilter] = useState('All');

  const getRegisterTitle = () => {
    switch (registerType) {
      case 'sales':
        return 'Sales Register';
      case 'receipts':
        return 'Receipts Register';
      case 'payments':
        return 'Payments Register';
      case 'journal':
        return 'Journal Register (JV)';
      case 'contra':
        return 'Contra Register';
      case 'returns':
        return 'Returns Register';
      case 'credit-notes':
        return 'Credit Notes Register';
      case 'bank-charges':
        return 'Bank Charges / Adjustments';
      default:
        return 'Register';
    }
  };

  const getRegisterSubtitle = () => {
    switch (registerType) {
      case 'sales':
        return 'Sales invoices from BillPro & POS';
      case 'receipts':
        return 'All receipt vouchers';
      case 'payments':
        return 'All payment vouchers';
      case 'journal':
        return 'All journal vouchers';
      case 'contra':
        return 'Cash ↔ Bank transfers';
      default:
        return 'Transaction register';
    }
  };

  // Mock KPIs - customized per register type
  const getKPIs = (): KPITile[] => {
    switch (registerType) {
      case 'sales':
        return [
          { id: 'total', label: 'Total Invoices', value: 156, icon: FileText, color: 'text-gray-600' },
          { id: 'net', label: 'Net Sales', value: '₹6,45,800', icon: TrendingUp, color: 'text-green-600' },
          { id: 'vat', label: 'Total VAT', value: '₹32,290', icon: FileText, color: 'text-blue-600' },
          { id: 'gross', label: 'Gross Sales', value: '₹6,78,090', icon: DollarSign, color: 'text-green-600' },
          { id: 'cash', label: 'Cash Sales', value: 89, icon: DollarSign, color: 'text-purple-600' },
          { id: 'credit', label: 'Credit Sales', value: 67, icon: CreditCard, color: 'text-orange-600' }
        ];
      case 'receipts':
        return [
          { id: 'total', label: 'Total Receipts', value: 89, icon: FileText, color: 'text-gray-600' },
          { id: 'amount', label: 'Total Amount', value: '₹8,45,600', icon: TrendingUp, color: 'text-green-600' },
          { id: 'cash', label: 'Cash Receipts', value: '₹3,25,000', icon: DollarSign, color: 'text-blue-600' },
          { id: 'bank', label: 'Bank Receipts', value: '₹5,20,600', icon: CreditCard, color: 'text-purple-600' },
          { id: 'allocated', label: 'Allocated', value: '₹7,45,000', icon: CheckCircle2, color: 'text-green-600' },
          { id: 'unallocated', label: 'Unallocated', value: '₹1,00,600', icon: Clock, color: 'text-orange-600' }
        ];
      case 'payments':
        return [
          { id: 'total', label: 'Total Payments', value: 67, icon: FileText, color: 'text-gray-600' },
          { id: 'amount', label: 'Total Amount', value: '₹4,56,800', icon: TrendingDown, color: 'text-red-600' },
          { id: 'cash', label: 'Cash Payments', value: '₹1,25,000', icon: DollarSign, color: 'text-blue-600' },
          { id: 'bank', label: 'Bank Payments', value: '₹3,31,800', icon: CreditCard, color: 'text-purple-600' },
          { id: 'allocated', label: 'Allocated', value: '₹4,00,000', icon: CheckCircle2, color: 'text-green-600' },
          { id: 'unallocated', label: 'Unallocated', value: '₹56,800', icon: Clock, color: 'text-orange-600' }
        ];
      case 'journal':
        return [
          { id: 'total', label: 'Total JVs', value: 34, icon: FileText, color: 'text-gray-600' },
          { id: 'debits', label: 'Total Debits', value: '₹2,45,000', icon: TrendingUp, color: 'text-green-600' },
          { id: 'credits', label: 'Total Credits', value: '₹2,45,000', icon: TrendingDown, color: 'text-red-600' },
          { id: 'template', label: 'Template-based', value: 28, icon: FileText, color: 'text-blue-600' },
          { id: 'manual', label: 'Manual', value: 6, icon: FileText, color: 'text-gray-600' },
          { id: 'backdated', label: 'Backdated', value: 2, icon: Clock, color: 'text-orange-600' }
        ];
      case 'contra':
        return [
          { id: 'total', label: 'Total Contras', value: 23, icon: FileText, color: 'text-gray-600' },
          { id: 'amount', label: 'Total Amount', value: '₹5,60,000', icon: Activity, color: 'text-blue-600' },
          { id: 'cash-bank', label: 'Cash → Bank', value: 15, icon: TrendingUp, color: 'text-green-600' },
          { id: 'bank-bank', label: 'Bank → Bank', value: 6, icon: Activity, color: 'text-purple-600' },
          { id: 'bank-cash', label: 'Bank → Cash', value: 2, icon: TrendingDown, color: 'text-orange-600' },
          { id: 'matched', label: 'BRS Matched', value: 19, icon: CheckCircle2, color: 'text-green-600' }
        ];
      default:
        return [
          { id: 'total', label: 'Total Entries', value: 0, icon: FileText, color: 'text-gray-600' },
          { id: 'debits', label: 'Total Debits', value: '₹0', icon: TrendingUp, color: 'text-green-600' },
          { id: 'credits', label: 'Total Credits', value: '₹0', icon: TrendingDown, color: 'text-red-600' },
          { id: 'cash', label: 'Cash', value: 0, icon: DollarSign, color: 'text-blue-600' },
          { id: 'bank', label: 'Bank', value: 0, icon: CreditCard, color: 'text-purple-600' },
          { id: 'pending', label: 'Pending', value: 0, icon: Clock, color: 'text-orange-600' }
        ];
    }
  };

  // Mock entries - different per register type
  const getMockEntries = (): RegisterEntry[] => {
    switch (registerType) {
      case 'sales':
        return [
          {
            id: 'sale-1',
            date: '2026-01-09',
            time: '14:30',
            docType: 'Invoice',
            docNo: 'INV-2024-890',
            party: 'TechCorp Pvt Ltd',
            narration: 'Corporate catering - Jan 8',
            reference: 'PO-TC-4567',
            debit: 45000,
            credit: 0,
            outlet: 'City Center',
            postedStatus: 'Posted',
            paymentMode: 'Credit',
            taxCode: 'VAT5',
            netAmount: 42857,
            vatAmount: 2143,
            totalAmount: 45000,
            paymentStatus: 'Unpaid'
          },
          {
            id: 'sale-2',
            date: '2026-01-09',
            time: '12:15',
            docType: 'Invoice',
            docNo: 'INV-2024-889',
            party: 'Walk-in Customer',
            narration: 'POS sale - Till 1',
            reference: 'TILL-1-090126-045',
            debit: 8500,
            credit: 0,
            outlet: 'Main Kitchen',
            postedStatus: 'Posted',
            paymentMode: 'Cash',
            taxCode: 'VAT5',
            netAmount: 8095,
            vatAmount: 405,
            totalAmount: 8500,
            paymentStatus: 'Paid'
          }
        ];
      case 'receipts':
        return [
          {
            id: 'receipt-1',
            date: '2026-01-09',
            time: '14:30',
            docType: 'Receipt',
            docNo: 'RV-2024-156',
            party: 'Zomato Settlement',
            narration: 'Weekly settlement received',
            reference: 'ZOMATO-W52',
            debit: 125000,
            credit: 0,
            outlet: 'Main Kitchen',
            postedStatus: 'Posted',
            paymentMode: 'Bank',
            accountTo: 'HDFC Bank - Current',
            allocatedAmount: 125000,
            unallocatedAmount: 0
          },
          {
            id: 'receipt-2',
            date: '2026-01-09',
            time: '11:20',
            docType: 'Receipt',
            docNo: 'RV-2024-155',
            party: 'TechCorp Pvt Ltd',
            narration: 'Payment against INV-2024-850',
            reference: 'CHQ-456789',
            debit: 35000,
            credit: 0,
            outlet: 'HQ',
            postedStatus: 'Posted',
            paymentMode: 'Cheque',
            accountTo: 'HDFC Bank - Current',
            allocatedAmount: 35000,
            unallocatedAmount: 0,
            chequeNo: 'CHQ-456789',
            chequeStatus: 'Cleared'
          }
        ];
      case 'payments':
        return [
          {
            id: 'payment-1',
            date: '2026-01-09',
            time: '13:15',
            docType: 'Payment',
            docNo: 'PV-2024-089',
            party: 'Fresh Foods Pvt Ltd',
            narration: 'Payment for vegetables & fruits',
            reference: 'INV-FF-1234',
            debit: 0,
            credit: 95000,
            outlet: 'Main Kitchen',
            postedStatus: 'Posted',
            paymentMode: 'Bank',
            accountFrom: 'HDFC Bank - Current',
            allocatedAmount: 95000,
            unallocatedAmount: 0
          },
          {
            id: 'payment-2',
            date: '2026-01-09',
            time: '09:20',
            docType: 'Payment',
            docNo: 'PV-2024-090',
            party: 'Staff Salary - Raj Kumar',
            narration: 'Salary payment - January 2026',
            reference: 'SAL-JAN-26-001',
            debit: 0,
            credit: 35000,
            outlet: 'HQ',
            postedStatus: 'Draft',
            paymentMode: 'Bank',
            accountFrom: 'HDFC Bank - Current',
            allocatedAmount: 0,
            unallocatedAmount: 35000
          }
        ];
      case 'journal':
        return [
          {
            id: 'jv-1',
            date: '2026-01-09',
            time: '12:00',
            docType: 'JV',
            docNo: 'JV-2024-034',
            party: 'N/A',
            narration: 'Monthly depreciation - Jan 2026',
            reference: 'DEP-JAN-26',
            debit: 15000,
            credit: 15000,
            outlet: 'HQ',
            postedStatus: 'Posted',
            templateUsed: 'Monthly Depreciation',
            approvedBy: 'Priya Shah',
            totalLines: 2,
            backdated: false
          }
        ];
      case 'contra':
        return [
          {
            id: 'contra-1',
            date: '2026-01-09',
            time: '11:30',
            docType: 'Contra',
            docNo: 'CV-2024-012',
            party: 'N/A',
            narration: 'Cash deposit to bank',
            reference: 'DEP-SLIP-5678',
            debit: 50000,
            credit: 50000,
            outlet: 'City Center',
            postedStatus: 'Posted',
            contraType: 'Cash to Bank',
            accountFrom: 'Cash on Hand - City Center',
            accountTo: 'HDFC Bank - Current',
            brsMatched: true
          }
        ];
      default:
        return [];
    }
  };

  const kpis = getKPIs();
  const entries = getMockEntries();

  const formatCurrency = (value: number) => {
    if (value === 0) return '-';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const toggleRowExpansion = (entryId: string) => {
    setExpandedRows((prev) =>
      prev.includes(entryId) ? prev.filter((id) => id !== entryId) : [...prev, entryId]
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Posted':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
            <CheckCircle2 className="w-3 h-3" />
            Posted
          </span>
        );
      case 'Draft':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded whitespace-nowrap">
            <Clock className="w-3 h-3" />
            Draft
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
            <XCircle className="w-3 h-3" />
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  const renderTypeSpecificFilters = () => {
    switch (registerType) {
      case 'sales':
        return (
          <>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Payment Mode</label>
              <select
                value={paymentModeFilter}
                onChange={(e) => setPaymentModeFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              >
                <option value="All">All Modes</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Bank">Bank</option>
                <option value="Credit">Credit</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Tax Code</label>
              <select
                value={taxCodeFilter}
                onChange={(e) => setTaxCodeFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              >
                <option value="All">All Tax Codes</option>
                <option value="VAT5">VAT @5%</option>
                <option value="VAT0">VAT @0%</option>
                <option value="OOS">Out of Scope</option>
              </select>
            </div>
          </>
        );
      case 'receipts':
      case 'payments':
        return (
          <>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Payment Mode</label>
              <select
                value={paymentModeFilter}
                onChange={(e) => setPaymentModeFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              >
                <option value="All">All Modes</option>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Allocation</label>
              <select
                value={allocationFilter}
                onChange={(e) => setAllocationFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              >
                <option value="All">All</option>
                <option value="Allocated">Fully Allocated</option>
                <option value="Partial">Partially Allocated</option>
                <option value="Unallocated">Unallocated</option>
              </select>
            </div>
          </>
        );
      case 'contra':
        return (
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Contra Type</label>
            <select
              value={contraTypeFilter}
              onChange={(e) => setContraTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Types</option>
              <option value="Cash to Bank">Cash → Bank</option>
              <option value="Bank to Bank">Bank → Bank</option>
              <option value="Bank to Cash">Bank → Cash</option>
            </select>
          </div>
        );
      default:
        return null;
    }
  };

  const renderTypeSpecificColumns = (entry: RegisterEntry) => {
    switch (registerType) {
      case 'sales':
        return (
          <>
            <td className="px-4 py-3 text-right text-sm text-gray-700">{formatCurrency(entry.netAmount || 0)}</td>
            <td className="px-4 py-3 text-right text-sm text-gray-700">{formatCurrency(entry.vatAmount || 0)}</td>
            <td className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
              {formatCurrency(entry.totalAmount || 0)}
            </td>
            <td className="px-4 py-3">
              <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                entry.paymentMode === 'Cash' ? 'bg-green-100 text-green-700' :
                entry.paymentMode === 'Card' ? 'bg-blue-100 text-blue-700' :
                entry.paymentMode === 'Bank' ? 'bg-purple-100 text-purple-700' :
                'bg-orange-100 text-orange-700'
              }`}>
                {entry.paymentMode}
              </span>
            </td>
          </>
        );
      case 'receipts':
      case 'payments':
        return (
          <>
            <td className="px-4 py-3 text-sm text-gray-700">{entry.accountTo || entry.accountFrom}</td>
            <td className="px-4 py-3 text-right text-sm text-green-600">
              {formatCurrency(entry.allocatedAmount || 0)}
            </td>
            <td className="px-4 py-3 text-right text-sm text-orange-600">
              {formatCurrency(entry.unallocatedAmount || 0)}
            </td>
            {entry.chequeNo && (
              <td className="px-4 py-3 text-sm text-gray-700">
                {entry.chequeNo}
                {entry.chequeStatus && (
                  <span className={`whitespace-nowrap ml-2 px-2 py-0.5 text-xs rounded ${
                    entry.chequeStatus === 'Cleared' ? 'bg-green-100 text-green-700' :
                    entry.chequeStatus === 'Issued' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {entry.chequeStatus}
                  </span>
                )}
              </td>
            )}
          </>
        );
      case 'journal':
        return (
          <>
            <td className="px-4 py-3 text-sm text-gray-700">{entry.templateUsed || 'Manual'}</td>
            <td className="px-4 py-3 text-sm text-gray-700">{entry.approvedBy || '-'}</td>
            <td className="px-4 py-3 text-center text-sm text-gray-700">{entry.totalLines || 0}</td>
            {entry.backdated && (
              <td className="px-4 py-3">
                <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
                  Backdated
                </span>
              </td>
            )}
          </>
        );
      case 'contra':
        return (
          <>
            <td className="px-4 py-3 text-sm text-gray-700">{entry.accountFrom}</td>
            <td className="px-4 py-3 text-sm text-gray-700">{entry.accountTo}</td>
            <td className="px-4 py-3">
              {entry.brsMatched ? (
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                  Matched
                </span>
              ) : (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap">
                  Pending
                </span>
              )}
            </td>
          </>
        );
      default:
        return null;
    }
  };

  const renderTableHeaders = () => {
    const baseHeaders = (
      <>
        <th className="w-10 px-4 py-3"></th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Date & Time
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Doc No
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Party
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Narration
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Reference
        </th>
      </>
    );

    const typeSpecificHeaders = () => {
      switch (registerType) {
        case 'sales':
          return (
            <>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Net Amount
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                VAT
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Total
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Mode
              </th>
            </>
          );
        case 'receipts':
        case 'payments':
          return (
            <>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {registerType === 'receipts' ? 'Received Into' : 'Paid From'}
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                Allocated
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-orange-700 uppercase tracking-wider">
                Unallocated
              </th>
            </>
          );
        case 'journal':
          return (
            <>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Template
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Approved By
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Lines
              </th>
            </>
          );
        case 'contra':
          return (
            <>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                From Account
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                To Account
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                BRS Status
              </th>
            </>
          );
        default:
          return (
            <>
              <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                Debit
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-red-700 uppercase tracking-wider">
                Credit
              </th>
            </>
          );
      }
    };

    return (
      <>
        {baseHeaders}
        {typeSpecificHeaders()}
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Outlet
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Status
        </th>
        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Actions
        </th>
      </>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => (onBack ? onBack() : onNavigate?.('day-book'))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">{getRegisterTitle()}</h1>
            <p className="text-xs text-gray-500">{getRegisterSubtitle()}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Date Range Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRangeType)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="Today">Today</option>
              <option value="Yesterday">Yesterday</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="Custom">Custom Range</option>
            </select>
          </div>

          {/* Outlet Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Building2 className="w-4 h-4 text-gray-600" />
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
              <option value="Airport">Airport Branch</option>
            </select>
          </div>

          {/* Export Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Export</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30">
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export PDF
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export Excel
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export CSV
              </button>
            </div>
          </div>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Printer className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Star className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Columns className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* KPI Strip - Row 1 */}
      <div className="grid grid-cols-6 lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </div>
            <div className={`text-xl font-bold mb-1 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-600 leading-tight">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Filters Bar - Row 2 */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
          {/* Posted Status */}
          <div className="xl:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Include</label>
            <select
              value={postingStatus}
              onChange={(e) => setPostingStatus(e.target.value as PostingStatusType)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="Posted">Posted only</option>
              <option value="All">All entries</option>
              <option value="Draft">Drafts only</option>
              <option value="Failed">Failed only</option>
            </select>
          </div>

          {/* Type-specific filters */}
          {renderTypeSpecificFilters()}

          {/* Search */}
          <div className="xl:col-span-4">
            <label className="block text-xs font-medium text-gray-600 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Doc no, narration, reference..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Register Table - Row 3 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>{renderTableHeaders()}</tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleRowExpansion(entry.id)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <ChevronRight
                            className={`w-4 h-4 text-gray-600 transition-transform ${
                              expandedRows.includes(entry.id) ? 'rotate-90' : ''
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">{entry.date}</div>
                        <div className="text-xs text-gray-500">{entry.time}</div>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-sm font-medium text-[#F59E0B] hover:text-[#D97706] hover:underline">
                          {entry.docNo}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">{entry.party}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{entry.narration}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">{entry.reference}</td>
                      {renderTypeSpecificColumns(entry)}
                      <td className="px-4 py-3 text-sm text-gray-700">{entry.outlet}</td>
                      <td className="px-4 py-3">{getStatusBadge(entry.postedStatus)}</td>
                      <td className="px-4 py-3 text-center">
                        <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing {entries.length} entries for {dateRange} • {outlet}
            </span>
            <span>Generated on: Jan 9, 2026 14:45 • Posted entries only</span>
          </div>
        </div>
      </div>
    </div>
  );
}
