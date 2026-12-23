import { useState } from 'react';
import { 
  ChevronRight,
  Plus,
  Search,
  MoreVertical,
  Trash2,
  Upload,
  CheckCircle,
  AlertTriangle,
  Printer,
  Send,
  FileText,
  X,
  Check,
  DollarSign,
  Edit2,
  ChevronDown,
  Info,
  AlertCircle,
  Download,
  XCircle,
  Calendar,
  Building2,
  User,
  Package,
  Receipt,
  Link2,
  BookOpen,
  Clock,
  RotateCcw,
  Image,
  FileCheck,
  Ban,
  TrendingDown,
  ShieldAlert,
  Truck,
  BadgeAlert,
  Eye,
  MessageSquare,
  Camera,
  Filter
} from 'lucide-react';
import { RMAModal, PhotoUploadModal, EmailTemplateModal, DebitNoteModal } from './PurchaseReturnsModals';

interface PurchaseReturnsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface ReturnLine {
  id: number;
  itemName: string;
  itemCode: string;
  itemType: 'Ingredient' | 'Packaging' | 'Service';
  batchNo: string;
  expiryDate?: string;
  originalQty: number;
  returnQty: number;
  uom: string;
  unitCost: number;
  returnReason: string;
  returnAmount: number;
  restockingFee: number;
  netReturnAmount: number;
  qcNotes: string;
  hasPhoto: boolean;
  photos: Array<{ id: string; url: string; name: string; uploadedAt: string; }>;
}

interface Return {
  id: string;
  returnNo: string;
  rmaNo: string;  // Return Merchandise Authorization Number
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Shipped' | 'Completed' | 'Rejected';
  vendorName: string;
  vendorCode: string;
  vendorEmail: string;
  sourceInvoiceNo: string;
  sourceInvoiceDate: string;
  returnDate: string;
  returnType: 'Full' | 'Partial';
  totalReturnAmount: number;
  restockingFees: number;
  shippingCost: number;
  netAmount: number;
  debitNoteNo?: string;
  createdBy: string;
  approvedBy?: string;
  lineCount: number;
  rmaExpiryDate?: string;  // RMA valid until date
}

const statusColors = {
  'Draft': 'bg-gray-100 text-gray-700 border-gray-300',
  'Pending Approval': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Approved': 'bg-blue-100 text-blue-700 border-blue-300',
  'Shipped': 'bg-purple-100 text-purple-700 border-purple-300',
  'Completed': 'bg-green-100 text-green-700 border-green-300',
  'Rejected': 'bg-red-100 text-red-700 border-red-300'
};

const itemTypeColors = {
  'Ingredient': 'bg-blue-50 text-blue-700 border-blue-200',
  'Packaging': 'bg-purple-50 text-purple-700 border-purple-200',
  'Service': 'bg-gray-50 text-gray-700 border-gray-200'
};

export default function PurchaseReturns({ onBack, onNavigate }: PurchaseReturnsProps) {
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'view'>('list');
  const [selectedReturn, setSelectedReturn] = useState<Return | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({});

  // Modal states
  const [showPhotoUploadModal, setShowPhotoUploadModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showDebitNoteModal, setShowDebitNoteModal] = useState(false);
  const [showRMAModal, setShowRMAModal] = useState(false);
  const [selectedLineForPhoto, setSelectedLineForPhoto] = useState<number | null>(null);
  const [emailTemplate, setEmailTemplate] = useState<'approval_request' | 'rma_generated' | 'return_approved' | 'debit_note'>('rma_generated');

  // Mock returns data
  const [returns, setReturns] = useState<Return[]>([
    {
      id: '1',
      returnNo: 'RTN-2025-0001',
      rmaNo: 'RMA-2025-0001',
      status: 'Completed',
      vendorName: 'Fresh Farms Suppliers LLC',
      vendorCode: 'VND-001',
      vendorEmail: 'support@freshfarms.com',
      sourceInvoiceNo: 'INV-2025-0089',
      sourceInvoiceDate: '2025-01-10',
      returnDate: '2025-01-13',
      returnType: 'Partial',
      totalReturnAmount: 2450.00,
      restockingFees: 122.50,
      shippingCost: 85.00,
      netAmount: 2242.50,
      debitNoteNo: 'DN-2025-0001',
      createdBy: 'Sarah Johnson',
      approvedBy: 'Michael Chen',
      lineCount: 3
    },
    {
      id: '2',
      returnNo: 'RTN-2025-0002',
      rmaNo: 'RMA-2025-0002',
      status: 'Pending Approval',
      vendorName: 'Premium Meats Trading',
      vendorCode: 'VND-011',
      vendorEmail: 'support@premiummeats.com',
      sourceInvoiceNo: 'INV-2025-0091',
      sourceInvoiceDate: '2025-01-12',
      returnDate: '2025-01-14',
      returnType: 'Partial',
      totalReturnAmount: 1680.00,
      restockingFees: 0,
      shippingCost: 65.00,
      netAmount: 1615.00,
      createdBy: 'Ahmed Ali',
      lineCount: 2
    },
    {
      id: '3',
      returnNo: 'RTN-2025-0003',
      rmaNo: 'RMA-2025-0003',
      status: 'Draft',
      vendorName: 'Al Khaleej Packaging',
      vendorCode: 'VND-025',
      vendorEmail: 'support@alkhaleej.com',
      sourceInvoiceNo: 'INV-2025-0094',
      sourceInvoiceDate: '2025-01-14',
      returnDate: '2025-01-15',
      returnType: 'Full',
      totalReturnAmount: 3850.00,
      restockingFees: 0,
      shippingCost: 0,
      netAmount: 3850.00,
      createdBy: 'Sarah Johnson',
      lineCount: 5
    }
  ]);

  // Create/Edit form state
  const [formData, setFormData] = useState({
    vendorCode: '',
    vendorName: '',
    vendorEmail: '',
    sourceInvoiceNo: '',
    sourceInvoiceDate: '',
    returnDate: new Date().toISOString().split('T')[0],
    returnType: 'Partial' as 'Full' | 'Partial',
    shippingCost: 0,
    notes: '',
    internalNotes: ''
  });

  const [lines, setLines] = useState<ReturnLine[]>([
    {
      id: 1,
      itemName: 'Fresh Tomatoes',
      itemCode: 'ITM-001',
      itemType: 'Ingredient',
      batchNo: 'TOM-2025-014',
      expiryDate: '2025-01-20',
      originalQty: 165,
      returnQty: 45,
      uom: 'KG',
      unitCost: 8.00,
      returnReason: 'Quality Issue - Overripe',
      returnAmount: 360.00,
      restockingFee: 0,
      netReturnAmount: 360.00,
      qcNotes: 'Batch received overripe, unacceptable for service',
      hasPhoto: true,
      photos: [
        { id: '1', url: 'https://via.placeholder.com/150', name: 'tomatoes.jpg', uploadedAt: '2025-01-13T10:00:00Z' }
      ]
    },
    {
      id: 2,
      itemName: 'Chicken Breast',
      itemCode: 'ITM-011',
      itemType: 'Ingredient',
      batchNo: 'CHK-2025-089',
      expiryDate: '2025-01-16',
      originalQty: 100,
      returnQty: 25,
      uom: 'KG',
      unitCost: 35.28,
      returnReason: 'Near Expiry',
      returnAmount: 882.00,
      restockingFee: 44.10,
      netReturnAmount: 837.90,
      qcNotes: 'Expiry too close, cannot use in time',
      hasPhoto: false,
      photos: []
    }
  ]);

  const returnReasons = [
    'Quality Issue - Damaged',
    'Quality Issue - Spoiled',
    'Quality Issue - Overripe',
    'Wrong Item Delivered',
    'Over-shipment',
    'Near Expiry',
    'Expired on Arrival',
    'Defective Packaging',
    'Order Cancellation',
    'Not as Specified',
    'Other'
  ];

  const toggleSection = (section: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCreateNew = () => {
    setCurrentView('create');
    setFormData({
      vendorCode: '',
      vendorName: '',
      vendorEmail: '',
      sourceInvoiceNo: '',
      sourceInvoiceDate: '',
      returnDate: new Date().toISOString().split('T')[0],
      returnType: 'Partial',
      shippingCost: 0,
      notes: '',
      internalNotes: ''
    });
    setLines([]);
  };

  const handleViewReturn = (returnData: Return) => {
    setSelectedReturn(returnData);
    setCurrentView('view');
  };

  const handleUpdateReturnQty = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const returnAmount = qty * line.unitCost;
        const restockingFee = line.returnReason.includes('Near Expiry') || line.returnReason.includes('Order Cancellation') ? returnAmount * 0.05 : 0;
        const netReturnAmount = returnAmount - restockingFee;
        return {
          ...line,
          returnQty: qty,
          returnAmount,
          restockingFee,
          netReturnAmount
        };
      }
      return line;
    }));
  };

  const handleUpdateReturnReason = (id: number, reason: string) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const restockingFee = reason.includes('Near Expiry') || reason.includes('Order Cancellation') ? line.returnAmount * 0.05 : 0;
        const netReturnAmount = line.returnAmount - restockingFee;
        return {
          ...line,
          returnReason: reason,
          restockingFee,
          netReturnAmount
        };
      }
      return line;
    }));
  };

  const handleRemoveLine = (id: number) => {
    setLines(lines.filter(line => line.id !== id));
  };

  const handleSaveDraft = () => {
    alert('✅ Purchase Return saved as Draft!\n\nReturn No: RTN-2025-0004\nStatus: Draft\n\nYou can edit and submit for approval later.');
    setCurrentView('list');
  };

  const handleSubmitForApproval = () => {
    if (lines.length === 0) {
      alert('❌ Cannot submit - No items to return');
      return;
    }
    alert('✅ Purchase Return submitted for approval!\n\nReturn No: RTN-2025-0004\nStatus: Pending Approval\n\nApprover will be notified.');
    setCurrentView('list');
  };

  const handleApprove = () => {
    alert('✅ Purchase Return Approved!\n\nStatus: Approved\nDebit Note: DN-2025-0004 generated\n\n📊 Accounting Impact:\n• DR: Accounts Payable (Vendor)\n• CR: Inventory\n• CR: Restocking Fee Revenue (if any)\n\nInventory adjusted and vendor balance reduced.');
  };

  const handleReject = () => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      alert(`❌ Purchase Return Rejected\n\nReason: ${reason}\n\nCreator will be notified.`);
    }
  };

  // Calculations
  const totalReturnAmount = lines.reduce((sum, line) => sum + line.returnAmount, 0);
  const totalRestockingFees = lines.reduce((sum, line) => sum + line.restockingFee, 0);
  const netReturnAmount = totalReturnAmount - totalRestockingFees - formData.shippingCost;

  const filteredReturns = returns.filter(ret => {
    const matchesSearch = ret.returnNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ret.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ret.sourceInvoiceNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ret.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // LIST VIEW
  if (currentView === 'list') {
    return (
      <div className="h-full overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-4 sm:px-6 py-4">
            <div className="flex items-center gap-3 mb-4 max-sm:flex-wrap">
              <button 
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600 rotate-180" />
              </button>
              <div className="flex items-center gap-3 flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
                <div className="p-2 bg-red-100 rounded-lg">
                  <RotateCcw className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-black">Purchase Returns</h1>
                  <p className="text-sm text-gray-600">Return goods to vendors and generate debit notes</p>
                </div>
              </div>
              <button 
                onClick={handleCreateNew}
                className="px-5 py-2.5 bg-[#F59E0B] hover:bg-[#DC8A0A] text-dd-navy font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
              >
                <Plus className="w-5 h-5" />
                New Return
              </button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative flex-1 max-w-md max-sm:basis-full min-w-0">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search returns, vendors, invoices..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="Draft">Draft</option>
                  <option value="Pending Approval">Pending Approval</option>
                  <option value="Approved">Approved</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Returns List */}
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Stats Bar */}
            <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-5 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-black">{returns.filter(r => r.status === 'Draft').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Draft</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600">{returns.filter(r => r.status === 'Pending Approval').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{returns.filter(r => r.status === 'Approved').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Approved</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-600">{returns.filter(r => r.status === 'Completed').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-red-600">{returns.filter(r => r.status === 'Rejected').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Rejected</div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px]">
                <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Return Details
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Vendor
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Source Invoice
                    </th>
                    <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Return Type
                    </th>
                    <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Return Amount
                    </th>
                    <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Net Amount
                    </th>
                    <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Status
                    </th>
                    <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {filteredReturns.map((ret) => (
                    <tr key={ret.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="text-sm font-bold text-blue-600">{ret.returnNo}</div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Calendar className="w-3 h-3" />
                            {ret.returnDate}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 text-xs font-semibold bg-gray-100 text-gray-700 rounded border border-gray-200 whitespace-nowrap">
                              {ret.lineCount} items
                            </span>
                            {ret.debitNoteNo && (
                              <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded border border-blue-200 whitespace-nowrap">
                                {ret.debitNoteNo}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="text-sm font-semibold text-black">{ret.vendorName}</div>
                          <div className="text-xs text-gray-500">{ret.vendorCode}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="text-sm font-semibold text-black">{ret.sourceInvoiceNo}</div>
                          <div className="text-xs text-gray-500">{ret.sourceInvoiceDate}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${
                          ret.returnType === 'Full' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {ret.returnType}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-bold text-black">
                          AED {ret.totalReturnAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                        {ret.restockingFees > 0 && (
                          <div className="text-xs text-red-600">
                            -AED {ret.restockingFees.toFixed(2)} fee
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-bold text-green-700">
                          AED {ret.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[ret.status]}`}>
                          {ret.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => handleViewReturn(ret)}
                            className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors group"
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group"
                            title="More"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredReturns.length === 0 && (
              <div className="py-12 text-center">
                <RotateCcw className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No purchase returns found</p>
                <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // CREATE/EDIT VIEW
  if (currentView === 'create') {
    return (
      <div className="h-full overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setCurrentView('list')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600 rotate-180" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <RotateCcw className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-black">New Purchase Return</h1>
                    <p className="text-sm text-gray-600">Return goods to vendor and generate debit note</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button 
                  onClick={handleSaveDraft}
                  className="px-4 py-2 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Save Draft
                </button>
                <button 
                  onClick={handleSubmitForApproval}
                  className="px-5 py-2 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  Submit for Approval
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Main Content - 8 columns */}
            <div className="xl:col-span-8 space-y-6">
              {/* Source Document Selection */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-blue-600" />
                    Link to Purchase Invoice
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Purchase Invoice No *
                      </label>
                      <div className="relative">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={formData.sourceInvoiceNo}
                          onChange={(e) => setFormData({...formData, sourceInvoiceNo: e.target.value})}
                          placeholder="Search and select invoice..."
                          className="w-full pl-10 pr-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.sourceInvoiceDate}
                        onChange={(e) => setFormData({...formData, sourceInvoiceDate: e.target.value})}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-blue-800">
                        Select a purchase invoice to automatically load vendor details and available items for return. You can only return items that have been received via GRN.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vendor Information */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-gray-600" />
                    Vendor Details
                  </h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Vendor Code
                      </label>
                      <input
                        type="text"
                        value={formData.vendorCode}
                        readOnly
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Vendor Name
                      </label>
                      <input
                        type="text"
                        value={formData.vendorName}
                        readOnly
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Return Line Items */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-black">Return Items</h3>
                    <span className="px-2.5 py-1 text-xs font-bold bg-red-600 text-white rounded-full whitespace-nowrap">
                      {lines.length}
                    </span>
                  </div>
                  <button className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap">
                    <Plus className="w-4 h-4 inline mr-1" />
                    Add Item
                  </button>
                </div>

                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="w-full min-w-[1000px]">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide w-[240px]">
                          Item Details
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          Batch/Expiry
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          Original<br/>Qty
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[90px]">
                          Return<br/>Qty
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          Unit Cost
                        </th>
                        <th className="px-3 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide w-[200px]">
                          Return Reason
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[110px]">
                          Return Amt
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          Restock Fee
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[110px]">
                          Net Amount
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 w-[50px]"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {lines.map((line, idx) => (
                        <tr key={line.id} className={`hover:bg-gray-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                          <td className="px-4 py-4">
                            <div className="flex flex-col gap-1.5">
                              <div className="text-sm font-semibold text-black">{line.itemName}</div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500 font-medium">{line.itemCode}</span>
                                <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-semibold rounded border ${itemTypeColors[line.itemType]}`}>
                                  {line.itemType}
                                </span>
                              </div>
                              {line.hasPhoto && (
                                <div className="flex items-center gap-1 text-xs text-blue-600">
                                  <Camera className="w-3 h-3" />
                                  <span>Photo attached</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-4">
                            <div className="text-xs text-center">
                              <div className="font-semibold text-gray-700">{line.batchNo}</div>
                              {line.expiryDate && (
                                <div className="text-red-600 font-medium mt-1">Exp: {line.expiryDate}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <div className="text-sm font-semibold text-gray-700">{line.originalQty}</div>
                            <div className="text-xs text-gray-500">{line.uom}</div>
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.returnQty}
                              onChange={(e) => handleUpdateReturnQty(line.id, parseFloat(e.target.value) || 0)}
                              max={line.originalQty}
                              className="w-full px-2 py-1.5 text-sm font-bold text-center border-2 border-red-200 bg-red-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                            />
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-semibold text-gray-700">
                              {line.unitCost.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-3 py-4">
                            <select
                              value={line.returnReason}
                              onChange={(e) => handleUpdateReturnReason(line.id, e.target.value)}
                              className="w-full px-2 py-1.5 text-xs font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                            >
                              {returnReasons.map(reason => (
                                <option key={reason} value={reason}>{reason}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-bold text-red-600">
                              {line.returnAmount.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-semibold text-amber-600">
                              {line.restockingFee > 0 ? line.restockingFee.toFixed(2) : '-'}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-bold text-green-700">
                              {line.netReturnAmount.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <button 
                              onClick={() => handleRemoveLine(line.id)}
                              className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
                            >
                              <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer */}
                <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-end">
                      <div className="space-y-2 w-96 max-w-[calc(100vw-2rem)]">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Total Return Amount:</span>
                          <span className="font-bold text-red-600">AED {totalReturnAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                        {totalRestockingFees > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Restocking Fees:</span>
                            <span className="font-semibold text-amber-600">- AED {totalRestockingFees.toFixed(2)}</span>
                          </div>
                        )}
                        {formData.shippingCost > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Return Shipping:</span>
                            <span className="font-semibold text-gray-600">- AED {formData.shippingCost.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="pt-2 border-t-2 border-gray-300 flex items-center justify-between">
                          <span className="text-base font-bold text-gray-900">Net Return Amount:</span>
                          <span className="text-xl sm:text-2xl font-bold text-green-600">AED {netReturnAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <button
                  onClick={() => toggleSection('notes')}
                  className="w-full px-5 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-200"
                >
                  <h3 className="text-sm font-bold text-black flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Notes & Comments
                  </h3>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['notes'] ? '' : 'rotate-180'}`} />
                </button>
                {!collapsedSections['notes'] && (
                  <div className="p-5 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        External Notes (Visible to Vendor)
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        rows={3}
                        placeholder="Add notes for the vendor..."
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Internal Notes (Private)
                      </label>
                      <textarea
                        value={formData.internalNotes}
                        onChange={(e) => setFormData({...formData, internalNotes: e.target.value})}
                        rows={2}
                        placeholder="Add internal notes..."
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-yellow-50"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar - 4 columns */}
            <div className="xl:col-span-4 space-y-6">
              {/* Return Information */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wide flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Return Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Return Date *
                    </label>
                    <input
                      type="date"
                      value={formData.returnDate}
                      onChange={(e) => setFormData({...formData, returnDate: e.target.value})}
                      className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Return Type
                    </label>
                    <select
                      value={formData.returnType}
                      onChange={(e) => setFormData({...formData, returnType: e.target.value as any})}
                      className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="Partial">Partial Return</option>
                      <option value="Full">Full Return</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Return Shipping Cost
                    </label>
                    <div className="relative">
                      <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        value={formData.shippingCost}
                        onChange={(e) => setFormData({...formData, shippingCost: parseFloat(e.target.value) || 0})}
                        step="0.01"
                        placeholder="0.00"
                        className="w-full pl-8 pr-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-gradient-to-br from-red-600 to-red-800 border-2 border-red-800 rounded-xl shadow-lg p-5 text-white">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-wide flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Return Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-red-100">Return Amount</span>
                    <span className="font-semibold">AED {totalReturnAmount.toLocaleString()}</span>
                  </div>
                  {totalRestockingFees > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-red-100">Restocking Fees</span>
                      <span className="font-semibold text-amber-200">- AED {totalRestockingFees.toFixed(0)}</span>
                    </div>
                  )}
                  {formData.shippingCost > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-red-100">Shipping Cost</span>
                      <span className="font-semibold">- AED {formData.shippingCost.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t-2 border-red-500 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase">Net Amount</span>
                    <span className="text-xl sm:text-2xl font-bold">AED {netReturnAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Accounting Impact */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Accounting Impact
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <div className="w-12 font-bold text-blue-700">DR:</div>
                    <div className="flex-1 text-blue-800 min-w-0">Accounts Payable (Vendor) - Reduces liability</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-12 font-bold text-blue-700">CR:</div>
                    <div className="flex-1 text-blue-800 min-w-0">Inventory - Reduces asset value</div>
                  </div>
                  {totalRestockingFees > 0 && (
                    <div className="flex items-start gap-2">
                      <div className="w-12 font-bold text-blue-700">CR:</div>
                      <div className="flex-1 text-blue-800 min-w-0">Restocking Fee Revenue - P&L income</div>
                    </div>
                  )}
                  <div className="mt-3 pt-3 border-t border-blue-300">
                    <div className="font-semibold text-blue-900">Result:</div>
                    <ul className="mt-1 space-y-1 text-blue-800 ml-4">
                      <li>• Inventory reduced by return qty</li>
                      <li>• Vendor balance decreased</li>
                      <li>• Debit Note issued to vendor</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3 uppercase tracking-wide">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Upload Photos
                  </button>
                  <button className="w-full px-3 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2">
                    <Printer className="w-4 h-4" />
                    Print Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VIEW MODE
  if (currentView === 'view' && selectedReturn) {
    // Mock detailed line items for the selected return
    const viewLines: ReturnLine[] = selectedReturn.id === '1' ? [
      {
        id: 1,
        itemName: 'Fresh Tomatoes',
        itemCode: 'ITM-001',
        itemType: 'Ingredient',
        batchNo: 'TOM-2025-014',
        expiryDate: '2025-01-20',
        originalQty: 165,
        returnQty: 45,
        uom: 'KG',
        unitCost: 8.00,
        returnReason: 'Quality Issue - Overripe',
        returnAmount: 360.00,
        restockingFee: 0,
        netReturnAmount: 360.00,
        qcNotes: 'Batch received overripe, unacceptable for service',
        hasPhoto: true,
        photos: [
          { id: '1', url: 'https://via.placeholder.com/150', name: 'tomatoes_defect.jpg', uploadedAt: '2025-01-13T10:00:00Z' },
          { id: '2', url: 'https://via.placeholder.com/150', name: 'tomatoes_label.jpg', uploadedAt: '2025-01-13T10:05:00Z' }
        ]
      },
      {
        id: 2,
        itemName: 'Chicken Breast',
        itemCode: 'ITM-011',
        itemType: 'Ingredient',
        batchNo: 'CHK-2025-089',
        expiryDate: '2025-01-16',
        originalQty: 100,
        returnQty: 25,
        uom: 'KG',
        unitCost: 35.28,
        returnReason: 'Near Expiry',
        returnAmount: 882.00,
        restockingFee: 44.10,
        netReturnAmount: 837.90,
        qcNotes: 'Expiry too close, cannot use in time',
        hasPhoto: false,
        photos: []
      },
      {
        id: 3,
        itemName: 'Olive Oil - Extra Virgin',
        itemCode: 'ITM-045',
        itemType: 'Ingredient',
        batchNo: 'OLV-2025-023',
        expiryDate: '2026-12-31',
        originalQty: 48,
        returnQty: 12,
        uom: 'LTR',
        unitCost: 85.50,
        returnReason: 'Over-shipment',
        returnAmount: 1026.00,
        restockingFee: 51.30,
        netReturnAmount: 974.70,
        qcNotes: 'Excess quantity delivered - invoice shows 36L only',
        hasPhoto: true,
        photos: [
          { id: '3', url: 'https://via.placeholder.com/150', name: 'invoice_comparison.jpg', uploadedAt: '2025-01-13T11:30:00Z' }
        ]
      }
    ] : [
      {
        id: 1,
        itemName: 'Beef Tenderloin',
        itemCode: 'ITM-025',
        itemType: 'Ingredient',
        batchNo: 'BEF-2025-045',
        expiryDate: '2025-01-18',
        originalQty: 50,
        returnQty: 15,
        uom: 'KG',
        unitCost: 95.00,
        returnReason: 'Quality Issue - Damaged',
        returnAmount: 1425.00,
        restockingFee: 0,
        netReturnAmount: 1425.00,
        qcNotes: 'Vacuum packaging compromised during transit',
        hasPhoto: true,
        photos: [
          { id: '1', url: 'https://via.placeholder.com/150', name: 'packaging_damage.jpg', uploadedAt: '2025-01-14T09:00:00Z' }
        ]
      },
      {
        id: 2,
        itemName: 'Lamb Chops',
        itemCode: 'ITM-028',
        itemType: 'Ingredient',
        batchNo: 'LMB-2025-031',
        expiryDate: '2025-01-17',
        originalQty: 30,
        returnQty: 10,
        uom: 'KG',
        unitCost: 68.00,
        returnReason: 'Wrong Item Delivered',
        returnAmount: 680.00,
        restockingFee: 0,
        netReturnAmount: 680.00,
        qcNotes: 'Ordered shoulder cuts, received chops instead',
        hasPhoto: false,
        photos: []
      }
    ];

    return (
      <div className="h-full overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setCurrentView('list')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600 rotate-180" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <RotateCcw className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-black">View Purchase Return</h1>
                    <p className="text-sm text-gray-600">{selectedReturn.returnNo} • {selectedReturn.rmaNo}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                {selectedReturn.status === 'Pending Approval' && (
                  <>
                    <button 
                      onClick={handleReject}
                      className="px-5 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button 
                      onClick={handleApprove}
                      className="px-5 py-2 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve Return
                    </button>
                  </>
                )}
                <button className="px-4 py-2 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                  <Printer className="w-4 h-4" />
                  Print
                </button>
                {selectedReturn?.debitNoteNo && (
                  <button 
                    onClick={() => setShowDebitNoteModal(true)}
                    className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    View Debit Note
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Main Content - 8 columns */}
            <div className="xl:col-span-8 space-y-6">
              {/* Status Alert */}
              {selectedReturn.status === 'Pending Approval' && (
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-700 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-yellow-900 mb-1">Approval Required</h4>
                      <p className="text-xs text-yellow-800">
                        This purchase return is awaiting approval. Review the details below and approve or reject accordingly.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedReturn.status === 'Rejected' && (
                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-700 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-red-900 mb-1">Return Rejected</h4>
                      <p className="text-xs text-red-800">
                        This return has been rejected. No accounting entries have been posted.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedReturn.status === 'Completed' && (
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-700 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-green-900 mb-1">Return Completed</h4>
                      <p className="text-xs text-green-800">
                        This return has been completed successfully. Debit note {selectedReturn.debitNoteNo} has been generated and accounting entries posted.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Source Document Information */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-blue-600" />
                    Source Document
                  </h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Purchase Invoice No</div>
                      <div className="text-base font-bold text-blue-600">{selectedReturn.sourceInvoiceNo}</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Invoice Date</div>
                      <div className="text-base font-semibold text-black">{selectedReturn.sourceInvoiceDate}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vendor Information */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-gray-700" />
                    Vendor Information
                  </h3>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Vendor Name</div>
                      <div className="text-base font-bold text-black">{selectedReturn.vendorName}</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Vendor Code</div>
                      <div className="text-base font-semibold text-black">{selectedReturn.vendorCode}</div>
                    </div>
                    <div className="col-span-2 bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Vendor Email</div>
                      <div className="text-base font-semibold text-blue-600">{selectedReturn.vendorEmail}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Return Items */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-red-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Package className="w-5 h-5 text-red-600" />
                    Return Items
                    <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded whitespace-nowrap">
                      {viewLines.length} Items
                    </span>
                  </h3>
                </div>
                <div className="p-5 space-y-4 overflow-x-auto">
                  {viewLines.map((line, index) => (
                    <div key={line.id} className="border border-gray-200 rounded-lg overflow-hidden min-w-[760px]">
                      {/* Item Header */}
                      <div className="bg-gradient-to-r from-gray-50 to-white px-4 py-3 border-b border-gray-200">
                        <div className="flex items-center justify-between max-sm:flex-wrap gap-y-2">
                          <div className="flex items-center gap-3">
                            <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                            <div>
                              <h4 className="text-base font-bold text-black">{line.itemName}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-gray-500">{line.itemCode}</span>
                                <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded border ${itemTypeColors[line.itemType]}`}>
                                  {line.itemType}
                                </span>
                              </div>
                            </div>
                          </div>
                          {line.hasPhoto && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-200 rounded-lg">
                              <Camera className="w-3.5 h-3.5 text-blue-600" />
                              <span className="text-xs font-bold text-blue-700">{line.photos.length} Photo{line.photos.length > 1 ? 's' : ''}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Item Details */}
                      <div className="p-4 bg-white">
                        <div className="grid grid-cols-12 gap-4 mb-4">
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Batch No</div>
                            <div className="text-sm font-semibold text-black">{line.batchNo}</div>
                          </div>
                          {line.expiryDate && (
                            <div className="col-span-3">
                              <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Expiry Date</div>
                              <div className="text-sm font-semibold text-black">{line.expiryDate}</div>
                            </div>
                          )}
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Original Qty</div>
                              <div className="text-sm font-semibold text-gray-700">{line.originalQty} {line.uom}</div>
                          </div>
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Return Qty</div>
                            <div className="text-sm font-bold text-red-600">{line.returnQty} {line.uom}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-12 gap-4 mb-4">
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Unit Cost</div>
                            <div className="text-sm font-semibold text-black">AED {line.unitCost.toFixed(2)}</div>
                          </div>
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Return Amount</div>
                            <div className="text-sm font-bold text-black">AED {line.returnAmount.toFixed(2)}</div>
                          </div>
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Restocking Fee</div>
                            <div className={`text-sm font-bold ${line.restockingFee > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                              {line.restockingFee > 0 ? `-AED ${line.restockingFee.toFixed(2)}` : 'None'}
                            </div>
                          </div>
                          <div className="col-span-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Net Amount</div>
                            <div className="text-sm font-bold text-green-600">AED {line.netReturnAmount.toFixed(2)}</div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Return Reason</div>
                          <div className="px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg">
                            <span className="text-sm font-semibold text-amber-900">{line.returnReason}</span>
                          </div>
                        </div>

                        {line.qcNotes && (
                          <div className="mb-3">
                            <div className="text-xs font-bold text-gray-600 mb-1 uppercase">QC Notes</div>
                            <div className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                              <span className="text-sm text-blue-900">{line.qcNotes}</span>
                            </div>
                          </div>
                        )}

                        {/* Photos */}
                        {line.photos.length > 0 && (
                          <div>
                            <div className="text-xs font-bold text-gray-600 mb-2 uppercase flex items-center gap-2">
                              <Camera className="w-3.5 h-3.5" />
                              Attached Photos
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {line.photos.map((photo) => (
                                <div key={photo.id} className="group relative border border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 transition-all">
                                  <img 
                                    src={photo.url} 
                                    alt={photo.name}
                                    className="w-full h-24 object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                                    <Eye className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </div>
                                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
                                    <p className="text-xs text-white font-medium truncate">{photo.name}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accounting Impact (for completed returns) */}
              {(selectedReturn.status === 'Completed' || selectedReturn.status === 'Approved') && selectedReturn.debitNoteNo && (
                <div className="bg-white border-2 border-blue-200 rounded-xl shadow-sm">
                  <div className="min-h-[64px] px-5 flex items-center justify-between border-b-2 border-blue-200 bg-gradient-to-r from-blue-50 to-white py-2 flex-shrink-0">
                    <h3 className="text-base font-bold text-black flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                      Accounting Impact
                    </h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-3 mb-4">
                        <DollarSign className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-blue-900 mb-1">Journal Entries Posted</h4>
                          <p className="text-xs text-blue-700 mb-3">
                            The following accounting entries were posted when this return was approved:
                          </p>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-3 space-y-2">
                        <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                          <div className="text-xs font-bold text-gray-700 uppercase">Account</div>
                          <div className="flex gap-8">
                            <div className="text-xs font-bold text-gray-700 uppercase w-24 text-right">Debit</div>
                            <div className="text-xs font-bold text-gray-700 uppercase w-24 text-right">Credit</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <div className="text-sm font-semibold text-black">Accounts Payable - {selectedReturn.vendorName}</div>
                          <div className="flex gap-8">
                            <div className="text-sm font-bold text-green-700 w-24 text-right">
                              AED {selectedReturn.netAmount.toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-400 w-24 text-right">-</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <div className="text-sm font-semibold text-black">Inventory - Returned Goods</div>
                          <div className="flex gap-8">
                            <div className="text-sm text-gray-400 w-24 text-right">-</div>
                            <div className="text-sm font-bold text-red-700 w-24 text-right">
                              AED {selectedReturn.totalReturnAmount.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        {selectedReturn.restockingFees > 0 && (
                          <div className="flex items-center justify-between py-1.5">
                            <div className="text-sm font-semibold text-black">Restocking Fee Revenue</div>
                            <div className="flex gap-8">
                              <div className="text-sm text-gray-400 w-24 text-right">-</div>
                              <div className="text-sm font-bold text-red-700 w-24 text-right">
                                AED {selectedReturn.restockingFees.toFixed(2)}
                              </div>
                            </div>
                          </div>
                        )}
                        {selectedReturn.shippingCost > 0 && (
                          <div className="flex items-center justify-between py-1.5">
                            <div className="text-sm font-semibold text-black">Shipping Cost Expense</div>
                            <div className="flex gap-8">
                              <div className="text-sm text-gray-400 w-24 text-right">-</div>
                              <div className="text-sm font-bold text-red-700 w-24 text-right">
                                AED {selectedReturn.shippingCost.toFixed(2)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <FileCheck className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 text-xs text-green-800 min-w-0">
                          <strong>Debit Note {selectedReturn.debitNoteNo}</strong> has been generated and sent to the vendor. 
                          The vendor's payable balance has been reduced by AED {selectedReturn.netAmount.toFixed(2)}.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar - 4 columns */}
            <div className="xl:col-span-4 space-y-6">
              {/* Return Summary */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm sticky top-24">
                <div className="min-h-[64px] px-5 flex items-center border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-gray-700" />
                    Return Summary
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  {/* Status Badge */}
                  <div className="text-center">
                    <span className={`inline-flex px-4 py-2 text-sm font-bold rounded-lg border-2 ${statusColors[selectedReturn.status]}`}>
                      {selectedReturn.status}
                    </span>
                  </div>

                  {/* Return Type */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Return Type</div>
                    <span className={`inline-flex px-3 py-1.5 text-sm font-bold rounded border ${
                      selectedReturn.returnType === 'Full' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {selectedReturn.returnType} Return
                    </span>
                  </div>

                  {/* Key Dates */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-600 uppercase">Return Date</span>
                      <span className="text-sm font-semibold text-black">{selectedReturn.returnDate}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-600 uppercase">Created By</span>
                      <span className="text-sm font-semibold text-black">{selectedReturn.createdBy}</span>
                    </div>
                    {selectedReturn.approvedBy && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-xs font-bold text-gray-600 uppercase">Approved By</span>
                        <span className="text-sm font-semibold text-green-700">{selectedReturn.approvedBy}</span>
                      </div>
                    )}
                  </div>

                  {/* RMA Info */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="text-xs font-bold text-amber-900 mb-2 uppercase flex items-center gap-2">
                      <FileCheck className="w-3.5 h-3.5" />
                      RMA Number
                    </div>
                    <div className="text-base font-bold text-amber-700">{selectedReturn.rmaNo}</div>
                    <button 
                      onClick={() => setShowRMAModal(true)}
                      className="mt-2 w-full px-3 py-1.5 text-xs font-bold text-amber-700 bg-white border border-amber-300 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      View RMA Document
                    </button>
                  </div>

                  {/* Debit Note */}
                  {selectedReturn.debitNoteNo && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="text-xs font-bold text-blue-900 mb-2 uppercase flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" />
                        Debit Note
                      </div>
                      <div className="text-base font-bold text-blue-700">{selectedReturn.debitNoteNo}</div>
                      <button 
                        onClick={() => setShowDebitNoteModal(true)}
                        className="mt-2 w-full px-3 py-1.5 text-xs font-bold text-blue-700 bg-white border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        View Debit Note
                      </button>
                    </div>
                  )}

                  {/* Financial Summary */}
                  <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg p-4 space-y-3">
                    <div>
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Total Return Amount</div>
                      <div className="text-xl font-bold text-black">
                        AED {selectedReturn.totalReturnAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                    </div>

                    {selectedReturn.restockingFees > 0 && (
                      <div className="pt-2 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gray-600">Restocking Fees</span>
                          <span className="text-sm font-bold text-red-600">
                            -AED {selectedReturn.restockingFees.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}

                    {selectedReturn.shippingCost > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-600">Shipping Cost</span>
                        <span className="text-sm font-bold text-red-600">
                          -AED {selectedReturn.shippingCost.toFixed(2)}
                        </span>
                      </div>
                    )}

                    <div className="pt-3 border-t-2 border-gray-300">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-gray-700">NET RETURN AMOUNT</span>
                        <span className="text-xl sm:text-2xl font-bold text-green-600">
                          AED {selectedReturn.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => {
                        setShowEmailModal(true);
                        setEmailTemplate('rma_generated');
                      }}
                      className="w-full px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Email Vendor
                    </button>
                    <button className="w-full px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Printer className="w-4 h-4" />
                      Print Return
                    </button>
                    <button className="w-full px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Export PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        <RMAModal
          isOpen={showRMAModal}
          onClose={() => setShowRMAModal(false)}
          rmaData={{
            rmaNo: selectedReturn.rmaNo,
            returnNo: selectedReturn.returnNo,
            vendorName: selectedReturn.vendorName,
            returnDate: selectedReturn.returnDate,
            expiryDate: new Date(new Date(selectedReturn.returnDate).setDate(new Date(selectedReturn.returnDate).getDate() + 30)).toISOString().split('T')[0],
            netAmount: selectedReturn.netAmount
          }}
        />

        {selectedReturn.debitNoteNo && (
          <DebitNoteModal
            isOpen={showDebitNoteModal}
            onClose={() => setShowDebitNoteModal(false)}
            debitNoteData={{
              debitNoteNo: selectedReturn.debitNoteNo,
              returnNo: selectedReturn.returnNo,
              rmaNo: selectedReturn.rmaNo,
              date: selectedReturn.returnDate,
              vendorName: selectedReturn.vendorName,
              vendorCode: selectedReturn.vendorCode,
              vendorAddress: 'P.O. Box 12345, Dubai, UAE',
              items: viewLines.map(line => ({
                itemName: line.itemName,
                quantity: line.returnQty,
                uom: line.uom,
                unitCost: line.unitCost,
                amount: line.returnAmount
              })),
              subtotal: selectedReturn.totalReturnAmount,
              restockingFee: selectedReturn.restockingFees,
              shippingCost: selectedReturn.shippingCost,
              totalAmount: selectedReturn.netAmount
            }}
          />
        )}

        <EmailTemplateModal
          isOpen={showEmailModal}
          onClose={() => setShowEmailModal(false)}
          templateType={emailTemplate}
          recipientEmail={selectedReturn.vendorEmail}
          onSend={(subject, body) => {
            alert(`✅ Email sent successfully!\n\nTo: ${selectedReturn.vendorEmail}\nSubject: ${subject}`);
          }}
        />
      </div>
    );
  }

  // Fallback return (should not reach here)
  return null;
}