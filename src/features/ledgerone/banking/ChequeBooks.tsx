import { useState } from 'react';
import {
  Search,
  Plus,
  Filter,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Eye,
  MoreVertical,
  FileText,
  Ban,
  AlertTriangle,
  Download,
  Upload,
  Printer,
  ChevronRight,
  Calendar,
  Building2,
  Hash,
  Activity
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
import { AddChequeBookModal } from './AddChequeBookModal';
import { ChequeBookDetailsDrawer } from './ChequeBookDetailsDrawer';

interface ChequeBook {
  id: string;
  bookNumber: string;
  bankAccountId: string;
  bankAccountName: string;
  bankName: string;
  accountNumber: string;
  startChequeNo: number;
  endChequeNo: number;
  totalLeaves: number;
  usedLeaves: number;
  damagedLeaves: number;
  cancelledLeaves: number;
  remainingLeaves: number;
  status: 'Active' | 'Exhausted' | 'Cancelled' | 'Inactive';
  issueDate: string;
  registeredOn: string;
  seriesPrefix?: string;
  lastUsedChequeNo?: number;
  lastUsedDate?: string;
  notes?: string;
}

const mockChequeBooks: ChequeBook[] = [
  {
    id: 'CHQ-001',
    bookNumber: 'CB-2024-001',
    bankAccountId: 'BA-001',
    bankAccountName: 'Emirates NBD - Operating Account',
    bankName: 'Emirates NBD',
    accountNumber: '1234567890',
    startChequeNo: 100001,
    endChequeNo: 100050,
    totalLeaves: 50,
    usedLeaves: 23,
    damagedLeaves: 1,
    cancelledLeaves: 2,
    remainingLeaves: 24,
    status: 'Active',
    issueDate: '2024-01-15',
    registeredOn: '2024-01-15',
    seriesPrefix: 'ENBD',
    lastUsedChequeNo: 100023,
    lastUsedDate: '2024-12-20',
    notes: 'Primary operating account cheque book'
  },
  {
    id: 'CHQ-002',
    bookNumber: 'CB-2024-002',
    bankAccountId: 'BA-002',
    bankAccountName: 'ADCB - Payroll Account',
    bankName: 'Abu Dhabi Commercial Bank',
    accountNumber: '9876543210',
    startChequeNo: 200001,
    endChequeNo: 200025,
    totalLeaves: 25,
    usedLeaves: 8,
    damagedLeaves: 0,
    cancelledLeaves: 0,
    remainingLeaves: 17,
    status: 'Active',
    issueDate: '2024-03-01',
    registeredOn: '2024-03-01',
    seriesPrefix: 'ADCB',
    lastUsedChequeNo: 200008,
    lastUsedDate: '2024-12-15'
  },
  {
    id: 'CHQ-003',
    bookNumber: 'CB-2023-005',
    bankAccountId: 'BA-001',
    bankAccountName: 'Emirates NBD - Operating Account',
    bankName: 'Emirates NBD',
    accountNumber: '1234567890',
    startChequeNo: 99901,
    endChequeNo: 99950,
    totalLeaves: 50,
    usedLeaves: 50,
    damagedLeaves: 0,
    cancelledLeaves: 0,
    remainingLeaves: 0,
    status: 'Exhausted',
    issueDate: '2023-10-01',
    registeredOn: '2023-10-01',
    seriesPrefix: 'ENBD',
    lastUsedChequeNo: 99950,
    lastUsedDate: '2024-01-10'
  },
  {
    id: 'CHQ-004',
    bookNumber: 'CB-2024-003',
    bankAccountId: 'BA-003',
    bankAccountName: 'Mashreq Bank - Vendor Payments',
    bankName: 'Mashreq Bank',
    accountNumber: '5551234567',
    startChequeNo: 300001,
    endChequeNo: 300100,
    totalLeaves: 100,
    usedLeaves: 0,
    damagedLeaves: 0,
    cancelledLeaves: 100,
    remainingLeaves: 0,
    status: 'Cancelled',
    issueDate: '2024-06-01',
    registeredOn: '2024-06-01',
    seriesPrefix: 'MASH',
    notes: 'Cancelled due to account closure'
  }
];

export default function ChequeBooks() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [bankFilter, setBankFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState<ChequeBook | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);

  // Filter cheque books
  const filteredBooks = mockChequeBooks.filter(book => {
    const matchesSearch = 
      book.bookNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.bankAccountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.bankName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.startChequeNo.toString().includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
    const matchesBank = bankFilter === 'all' || book.bankAccountId === bankFilter;

    return matchesSearch && matchesStatus && matchesBank;
  });

  // Calculate stats
  const stats = {
    totalBooks: mockChequeBooks.length,
    activeBooks: mockChequeBooks.filter(b => b.status === 'Active').length,
    totalLeaves: mockChequeBooks.reduce((sum, b) => sum + b.totalLeaves, 0),
    remainingLeaves: mockChequeBooks.filter(b => b.status === 'Active').reduce((sum, b) => sum + b.remainingLeaves, 0),
    usedLeaves: mockChequeBooks.reduce((sum, b) => sum + b.usedLeaves, 0)
  };

  const handleViewDetails = (book: ChequeBook) => {
    setSelectedBook(book);
    setShowDetailsDrawer(true);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Cheque Books</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage physical cheque books and track leaf usage
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
            >
              <Plus className="size-4 mr-2" />
              Add Cheque Book
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="size-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{stats.totalBooks}</div>
            <div className="text-xs text-blue-700">Total Books</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{stats.activeBooks}</div>
            <div className="text-xs text-emerald-700">Active Books</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <FileText className="size-5 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">{stats.totalLeaves}</div>
            <div className="text-xs text-purple-700">Total Leaves</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <Activity className="size-5 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{stats.remainingLeaves}</div>
            <div className="text-xs text-amber-700">Remaining Leaves</div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <Hash className="size-5 text-gray-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">{stats.usedLeaves}</div>
            <div className="text-xs text-gray-700">Used Leaves</div>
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
              placeholder="Search by book number, bank, account, or cheque number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Exhausted">Exhausted</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={bankFilter}
            onChange={(e) => setBankFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Bank Accounts</option>
            <option value="BA-001">Emirates NBD - Operating</option>
            <option value="BA-002">ADCB - Payroll</option>
            <option value="BA-003">Mashreq - Vendor Payments</option>
          </select>

          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Cheque Books Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <table className="w-full min-w-[920px]">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Book Number
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Bank Account
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Cheque Range
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Total Leaves
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Usage
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Last Used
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
              {filteredBooks.map((book) => (
                <ChequeBookRow
                  key={book.id}
                  book={book}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </tbody>
          </table>

          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No cheque books found</p>
              <p className="text-sm text-gray-400 mt-1">
                Try adjusting your filters or add a new cheque book
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Cheque Book Modal */}
      {showAddModal && (
        <AddChequeBookModal onClose={() => setShowAddModal(false)} />
      )}

      {/* Cheque Book Details Drawer */}
      {showDetailsDrawer && selectedBook && (
        <ChequeBookDetailsDrawer
          book={selectedBook}
          onClose={() => {
            setShowDetailsDrawer(false);
            setSelectedBook(null);
          }}
        />
      )}
    </div>
  );
}

function ChequeBookRow({
  book,
  onViewDetails
}: {
  book: ChequeBook;
  onViewDetails: (book: ChequeBook) => void;
}) {
  const statusConfig = {
    Active: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: CheckCircle2
    },
    Exhausted: {
      bg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-200',
      icon: AlertCircle
    },
    Cancelled: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      icon: Ban
    },
    Inactive: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: AlertTriangle
    }
  };

  const config = statusConfig[book.status];
  const StatusIcon = config.icon;

  const usagePercentage = (book.usedLeaves / book.totalLeaves) * 100;

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <BookOpen className="size-5 text-blue-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{book.bookNumber}</div>
            <div className="text-xs text-gray-500">
              {book.seriesPrefix && `Series: ${book.seriesPrefix}`}
            </div>
          </div>
        </div>
      </td>

      <td className="p-4">
        <div>
          <div className="font-medium text-sm text-gray-900">
            {book.bankAccountName}
          </div>
          <div className="text-xs text-gray-500">
            {book.bankName} • {book.accountNumber}
          </div>
        </div>
      </td>

      <td className="p-4">
        <div>
          <div className="font-medium text-sm text-gray-900">
            {book.startChequeNo.toLocaleString()} - {book.endChequeNo.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">
            Range of {book.totalLeaves} cheques
          </div>
        </div>
      </td>

      <td className="p-4">
        <div className="text-sm font-semibold text-gray-900">
          {book.totalLeaves}
        </div>
      </td>

      <td className="p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden min-w-0">
              <div
                className={`h-full ${
                  usagePercentage >= 90
                    ? 'bg-red-500'
                    : usagePercentage >= 70
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${usagePercentage}%` }}
              />
            </div>
            <span className="text-xs font-medium text-gray-600 min-w-[3rem] text-right">
              {usagePercentage.toFixed(0)}%
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              Used: {book.usedLeaves}
            </span>
            {book.damagedLeaves > 0 && (
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                Damaged: {book.damagedLeaves}
              </span>
            )}
            {book.cancelledLeaves > 0 && (
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                Cancelled: {book.cancelledLeaves}
              </span>
            )}
          </div>
        </div>
      </td>

      <td className="p-4">
        {book.lastUsedChequeNo ? (
          <div>
            <div className="text-sm font-medium text-gray-900">
              #{book.lastUsedChequeNo.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">{book.lastUsedDate}</div>
          </div>
        ) : (
          <div className="text-xs text-gray-400">Not used yet</div>
        )}
      </td>

      <td className="p-4">
        <Badge
          className={`${config.bg} ${config.text} border ${config.border}`}
        >
          <StatusIcon className="size-3 mr-1" />
          {book.status}
        </Badge>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(book)}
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
              <DropdownMenuItem>
                <Printer className="size-4 mr-2" />
                Print Register
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="size-4 mr-2" />
                Export Details
              </DropdownMenuItem>
              {book.status === 'Active' && (
                <>
                  <DropdownMenuItem className="text-amber-600">
                    <AlertTriangle className="size-4 mr-2" />
                    Mark as Inactive
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    <Ban className="size-4 mr-2" />
                    Cancel Book
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
