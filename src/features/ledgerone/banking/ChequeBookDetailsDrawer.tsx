import { useState } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Ban,
  AlertTriangle,
  FileText,
  Calendar,
  Hash,
  Building2,
  Eye,
  Download,
  Printer,
  ExternalLink,
  Link as LinkIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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

interface ChequeLeaf {
  chequeNo: number;
  status: 'Available' | 'Used' | 'Damaged' | 'Cancelled';
  usedDate?: string;
  paymentVoucherId?: string;
  payeeType?: string;
  payeeName?: string;
  amount?: number;
  remarks?: string;
}

// Mock data for individual leaves
const generateChequeLeaves = (book: ChequeBook): ChequeLeaf[] => {
  const leaves: ChequeLeaf[] = [];
  
  for (let i = book.startChequeNo; i <= book.endChequeNo; i++) {
    const leafNumber = i - book.startChequeNo;
    
    let status: ChequeLeaf['status'] = 'Available';
    let usedDate: string | undefined;
    let paymentVoucherId: string | undefined;
    let payeeName: string | undefined;
    let amount: number | undefined;
    
    if (leafNumber < book.usedLeaves) {
      status = 'Used';
      usedDate = '2024-12-' + (leafNumber + 1).toString().padStart(2, '0');
      paymentVoucherId = `PV-2024-${(leafNumber + 1).toString().padStart(4, '0')}`;
      payeeName = ['ABC Suppliers', 'XYZ Vendors', 'Employee Salary', 'Rent Payment'][leafNumber % 4];
      amount = 5000 + Math.random() * 45000;
    } else if (leafNumber === book.usedLeaves && book.damagedLeaves > 0) {
      status = 'Damaged';
      usedDate = '2024-12-15';
    } else if (leafNumber === book.usedLeaves + book.damagedLeaves && book.cancelledLeaves > 0) {
      status = 'Cancelled';
      usedDate = '2024-12-16';
    }
    
    leaves.push({
      chequeNo: i,
      status,
      usedDate,
      paymentVoucherId,
      payeeName,
      amount
    });
  }
  
  return leaves;
};

export function ChequeBookDetailsDrawer({
  book,
  onClose
}: {
  book: ChequeBook;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const chequeLeaves = generateChequeLeaves(book);
  const filteredLeaves = filterStatus === 'all' 
    ? chequeLeaves 
    : chequeLeaves.filter(leaf => leaf.status === filterStatus);

  const statusConfig = {
    Active: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    Exhausted: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
    Cancelled: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    Inactive: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' }
  };

  const config = statusConfig[book.status];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <BookOpen className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {book.bookNumber}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {book.seriesPrefix && `Series: ${book.seriesPrefix} • `}
                  Registered on {book.registeredOn}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
              {book.status}
            </Badge>
            {book.remainingLeaves <= 5 && book.status === 'Active' && (
              <Badge className="bg-amber-50 text-amber-700 border border-amber-200">
                <AlertTriangle className="size-3 mr-1" />
                Low Stock
              </Badge>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-xs text-gray-500 mb-1">Total Leaves</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">{book.totalLeaves}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-xs text-gray-500 mb-1">Used</div>
              <div className="text-xl sm:text-2xl font-bold text-emerald-600">{book.usedLeaves}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-xs text-gray-500 mb-1">Remaining</div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600">{book.remainingLeaves}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-xs text-gray-500 mb-1">Damaged/Cancelled</div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">
                {book.damagedLeaves + book.cancelledLeaves}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start border-b rounded-none p-0 bg-transparent h-auto">
              <TabsTrigger 
                value="overview" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="leaves" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Cheque Leaves ({book.totalLeaves})
              </TabsTrigger>
              <TabsTrigger 
                value="activity" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Activity Log
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-auto p-6 space-y-6">
              {/* Bank Account Info */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 className="size-5 text-blue-600" />
                  Bank Account Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Account Name</div>
                    <div className="font-medium text-gray-900">{book.bankAccountName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Bank</div>
                    <div className="font-medium text-gray-900">{book.bankName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Account Number</div>
                    <div className="font-medium text-gray-900">{book.accountNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Issue Date</div>
                    <div className="font-medium text-gray-900">{book.issueDate}</div>
                  </div>
                </div>
              </div>

              {/* Cheque Range */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Hash className="size-5 text-blue-600" />
                  Cheque Number Range
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Start Number</div>
                    <div className="text-lg font-bold text-gray-900">
                      #{book.startChequeNo.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">End Number</div>
                    <div className="text-lg font-bold text-gray-900">
                      #{book.endChequeNo.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Last Used</div>
                    <div className="text-lg font-bold text-emerald-600">
                      {book.lastUsedChequeNo ? `#${book.lastUsedChequeNo.toLocaleString()}` : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage Statistics */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="size-5 text-blue-600" />
                  Usage Statistics
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Overall Usage</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {((book.usedLeaves / book.totalLeaves) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                        style={{ width: `${(book.usedLeaves / book.totalLeaves) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-emerald-50 rounded-lg">
                      <div className="text-xl font-bold text-emerald-600">{book.usedLeaves}</div>
                      <div className="text-xs text-emerald-700">Used</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-xl font-bold text-blue-600">{book.remainingLeaves}</div>
                      <div className="text-xs text-blue-700">Available</div>
                    </div>
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-xl font-bold text-amber-600">{book.damagedLeaves}</div>
                      <div className="text-xs text-amber-700">Damaged</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-xl font-bold text-red-600">{book.cancelledLeaves}</div>
                      <div className="text-xs text-red-700">Cancelled</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {book.notes && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <h3 className="font-semibold text-amber-900 mb-2 text-sm">Notes</h3>
                  <p className="text-sm text-amber-800">{book.notes}</p>
                </div>
              )}
            </TabsContent>

            {/* Cheque Leaves Tab */}
            <TabsContent value="leaves" className="flex-1 flex flex-col overflow-hidden">
              <div className="p-4 border-b bg-gray-50">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Leaves ({chequeLeaves.length})</option>
                  <option value="Available">
                    Available ({chequeLeaves.filter(l => l.status === 'Available').length})
                  </option>
                  <option value="Used">
                    Used ({chequeLeaves.filter(l => l.status === 'Used').length})
                  </option>
                  <option value="Damaged">
                    Damaged ({chequeLeaves.filter(l => l.status === 'Damaged').length})
                  </option>
                  <option value="Cancelled">
                    Cancelled ({chequeLeaves.filter(l => l.status === 'Cancelled').length})
                  </option>
                </select>
              </div>

              <div className="flex-1 overflow-auto">
                <table className="w-full min-w-[805px]">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr className="border-b">
                      <th className="text-left p-3 text-xs font-semibold text-gray-600">
                        Cheque No.
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600">
                        Status
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600">
                        Used Date
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600">
                        Payment Voucher
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600">
                        Payee
                      </th>
                      <th className="text-right p-3 text-xs font-semibold text-gray-600">
                        Amount
                      </th>
                      <th className="text-center p-3 text-xs font-semibold text-gray-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeaves.map((leaf) => (
                      <ChequeLeafRow key={leaf.chequeNo} leaf={leaf} />
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Activity Log Tab */}
            <TabsContent value="activity" className="flex-1 overflow-auto p-6">
              <div className="space-y-4">
                <ActivityLogItem
                  icon={CheckCircle2}
                  iconColor="text-emerald-600"
                  iconBg="bg-emerald-50"
                  title="Cheque Book Registered"
                  description="Book was registered in the system"
                  timestamp={book.registeredOn}
                />
                <ActivityLogItem
                  icon={FileText}
                  iconColor="text-blue-600"
                  iconBg="bg-blue-50"
                  title={`${book.usedLeaves} Cheques Used`}
                  description="Leaves have been used for payments"
                  timestamp={book.lastUsedDate || ''}
                />
                {book.damagedLeaves > 0 && (
                  <ActivityLogItem
                    icon={AlertTriangle}
                    iconColor="text-amber-600"
                    iconBg="bg-amber-50"
                    title={`${book.damagedLeaves} Damaged Leaves`}
                    description="Leaves marked as damaged"
                    timestamp="2024-12-15"
                  />
                )}
                {book.cancelledLeaves > 0 && (
                  <ActivityLogItem
                    icon={Ban}
                    iconColor="text-red-600"
                    iconBg="bg-red-50"
                    title={`${book.cancelledLeaves} Cancelled Leaves`}
                    description="Leaves marked as cancelled"
                    timestamp="2024-12-16"
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="size-4 mr-2" />
            Print Register
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function ChequeLeafRow({ leaf }: { leaf: ChequeLeaf }) {
  const statusConfig = {
    Available: { bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle2 },
    Used: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle2 },
    Damaged: { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertTriangle },
    Cancelled: { bg: 'bg-red-50', text: 'text-red-700', icon: Ban }
  };

  const config = statusConfig[leaf.status];
  const StatusIcon = config.icon;

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-3">
        <div className="font-mono font-semibold text-gray-900">
          #{leaf.chequeNo.toLocaleString()}
        </div>
      </td>
      <td className="p-3">
        <Badge className={`${config.bg} ${config.text}`}>
          <StatusIcon className="size-3 mr-1" />
          {leaf.status}
        </Badge>
      </td>
      <td className="p-3">
        <div className="text-sm text-gray-600">
          {leaf.usedDate || '-'}
        </div>
      </td>
      <td className="p-3">
        {leaf.paymentVoucherId ? (
          <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
            {leaf.paymentVoucherId}
            <ExternalLink className="size-3" />
          </button>
        ) : (
          <span className="text-sm text-gray-400">-</span>
        )}
      </td>
      <td className="p-3">
        <div className="text-sm text-gray-900">
          {leaf.payeeName || '-'}
        </div>
      </td>
      <td className="p-3 text-right">
        {leaf.amount ? (
          <div className="text-sm font-semibold text-gray-900">
            AED {leaf.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        ) : (
          <span className="text-sm text-gray-400">-</span>
        )}
      </td>
      <td className="p-3 text-center">
        {leaf.status === 'Used' && (
          <Button variant="ghost" size="sm">
            <Eye className="size-4" />
          </Button>
        )}
      </td>
    </tr>
  );
}

function ActivityLogItem({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  description,
  timestamp
}: {
  icon: any;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  timestamp: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`size-5 ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
        <div className="text-xs text-gray-400 mt-1">{timestamp}</div>
      </div>
    </div>
  );
}
