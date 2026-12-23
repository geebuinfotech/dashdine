import { useState } from 'react';
import { 
  ChevronRight,
  Plus,
  Search,
  MoreVertical,
  Trash2,
  CheckCircle,
  Printer,
  Send,
  FileText,
  X,
  DollarSign,
  Info,
  AlertCircle,
  Download,
  XCircle,
  Calendar,
  Building2,
  Package,
  Receipt,
  BookOpen,
  RotateCcw,
  FileCheck,
  Eye,
  Camera,
  Filter,
  ArrowRightLeft,
  MapPin,
  TrendingUp,
  Truck,
  PackageCheck,
  AlertTriangle,
  Clock,
  CheckSquare,
  Edit2,
  Boxes,
  BarcodeScannerIcon as Barcode,
  Navigation,
  PackageOpen,
  ShieldCheck
} from 'lucide-react';
import { StockTransferModals } from './StockTransferModals';

interface StockTransfersProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface TransferLine {
  id: number;
  itemName: string;
  itemCode: string;
  itemType: 'Ingredient' | 'Packaging' | 'Finished Good';
  batchNo: string;
  expiryDate?: string;
  availableQty: number;
  transferQty: number;
  receivedQty?: number;
  variance?: number;
  uom: string;
  unitCost: number;
  totalCost: number;
  notes: string;
  hasPhoto: boolean;
  photos: Array<{ id: string; url: string; name: string; uploadedAt: string; }>;
}

interface Transfer {
  id: string;
  transferNo: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'In Transit' | 'Completed' | 'Rejected';
  transferDate: string;
  sourceLocation: string;
  sourceLocationCode: string;
  destinationLocation: string;
  destinationLocationCode: string;
  transferType: 'Stock Rebalancing' | 'New Store Opening' | 'Excess Inventory' | 'Demand Fulfillment' | 'Emergency Transfer' | 'Return to Central';
  totalItems: number;
  totalValue: number;
  createdBy: string;
  approvedBy?: string;
  receivedBy?: string;
  completedDate?: string;
  hasVariance: boolean;
  transferReason: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
}

const statusColors = {
  'Draft': 'bg-gray-100 text-gray-700 border-gray-300',
  'Pending Approval': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Approved': 'bg-blue-100 text-blue-700 border-blue-300',
  'In Transit': 'bg-purple-100 text-purple-700 border-purple-300',
  'Completed': 'bg-green-100 text-green-700 border-green-300',
  'Rejected': 'bg-red-100 text-red-700 border-red-300'
};

const priorityColors = {
  'Low': 'bg-gray-100 text-gray-700 border-gray-300',
  'Medium': 'bg-blue-100 text-blue-700 border-blue-300',
  'High': 'bg-orange-100 text-orange-700 border-orange-300',
  'Urgent': 'bg-red-100 text-red-700 border-red-300'
};

const itemTypeColors = {
  'Ingredient': 'bg-blue-50 text-blue-700 border-blue-200',
  'Packaging': 'bg-purple-50 text-purple-700 border-purple-200',
  'Finished Good': 'bg-green-50 text-green-700 border-green-200'
};

export default function StockTransfers({ onBack, onNavigate }: StockTransfersProps) {
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'view' | 'receive'>('list');
  const [selectedTransfer, setSelectedTransfer] = useState<Transfer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showTransferVoucher, setShowTransferVoucher] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  // Mock transfers data
  const [transfers, setTransfers] = useState<Transfer[]>([
    {
      id: '1',
      transferNo: 'STR-2025-0001',
      status: 'Completed',
      transferDate: '2025-01-10',
      sourceLocation: 'Central Warehouse - Dubai',
      sourceLocationCode: 'WH-DXB-001',
      destinationLocation: 'JBR Beach Restaurant',
      destinationLocationCode: 'RST-JBR-001',
      transferType: 'Demand Fulfillment',
      totalItems: 12,
      totalValue: 8450.00,
      createdBy: 'Ahmed Ali',
      approvedBy: 'Sarah Johnson',
      receivedBy: 'Mike Chen',
      completedDate: '2025-01-11',
      hasVariance: false,
      transferReason: 'Weekly stock replenishment for high-demand items',
      priority: 'Medium'
    },
    {
      id: '2',
      transferNo: 'STR-2025-0002',
      status: 'In Transit',
      transferDate: '2025-01-14',
      sourceLocation: 'Central Warehouse - Dubai',
      sourceLocationCode: 'WH-DXB-001',
      destinationLocation: 'Marina Mall Outlet',
      destinationLocationCode: 'RST-MAR-002',
      transferType: 'Stock Rebalancing',
      totalItems: 8,
      totalValue: 5620.00,
      createdBy: 'Sarah Johnson',
      approvedBy: 'Michael Chen',
      transferReason: 'Rebalancing excess inventory to meet demand',
      priority: 'High'
    },
    {
      id: '3',
      transferNo: 'STR-2025-0003',
      status: 'Pending Approval',
      transferDate: '2025-01-15',
      sourceLocation: 'JBR Beach Restaurant',
      sourceLocationCode: 'RST-JBR-001',
      destinationLocation: 'Central Warehouse - Dubai',
      destinationLocationCode: 'WH-DXB-001',
      transferType: 'Return to Central',
      totalItems: 5,
      totalValue: 2340.00,
      createdBy: 'Mike Chen',
      hasVariance: false,
      transferReason: 'Returning slow-moving items to central warehouse',
      priority: 'Low'
    },
    {
      id: '4',
      transferNo: 'STR-2025-0004',
      status: 'Draft',
      transferDate: '2025-01-16',
      sourceLocation: 'Central Warehouse - Dubai',
      sourceLocationCode: 'WH-DXB-001',
      destinationLocation: 'Downtown Branch',
      destinationLocationCode: 'RST-DTN-003',
      transferType: 'New Store Opening',
      totalItems: 25,
      totalValue: 18750.00,
      createdBy: 'Sarah Johnson',
      hasVariance: false,
      transferReason: 'Initial stock for new location opening',
      priority: 'Urgent'
    }
  ]);

  // Create/Edit form state
  const [formData, setFormData] = useState({
    sourceLocation: '',
    sourceLocationCode: '',
    destinationLocation: '',
    destinationLocationCode: '',
    transferDate: new Date().toISOString().split('T')[0],
    transferType: 'Stock Rebalancing' as Transfer['transferType'],
    transferReason: '',
    priority: 'Medium' as Transfer['priority'],
    notes: '',
    internalNotes: '',
    expectedDeliveryDate: ''
  });

  const [lines, setLines] = useState<TransferLine[]>([
    {
      id: 1,
      itemName: 'Fresh Chicken Breast',
      itemCode: 'ITM-011',
      itemType: 'Ingredient',
      batchNo: 'CHK-2025-145',
      expiryDate: '2025-01-25',
      availableQty: 150,
      transferQty: 50,
      uom: 'KG',
      unitCost: 35.50,
      totalCost: 1775.00,
      notes: '',
      hasPhoto: false,
      photos: []
    },
    {
      id: 2,
      itemName: 'Olive Oil - Extra Virgin',
      itemCode: 'ITM-045',
      itemType: 'Ingredient',
      batchNo: 'OLV-2025-089',
      expiryDate: '2026-12-31',
      availableQty: 120,
      transferQty: 24,
      uom: 'LTR',
      unitCost: 85.50,
      totalCost: 2052.00,
      notes: 'Handle with care - glass bottles',
      hasPhoto: false,
      photos: []
    }
  ]);

  const transferTypes = [
    'Stock Rebalancing',
    'New Store Opening',
    'Excess Inventory',
    'Demand Fulfillment',
    'Emergency Transfer',
    'Return to Central'
  ];

  const handleCreateNew = () => {
    setCurrentView('create');
    setFormData({
      sourceLocation: '',
      sourceLocationCode: '',
      destinationLocation: '',
      destinationLocationCode: '',
      transferDate: new Date().toISOString().split('T')[0],
      transferType: 'Stock Rebalancing',
      transferReason: '',
      priority: 'Medium',
      notes: '',
      internalNotes: '',
      expectedDeliveryDate: ''
    });
    setLines([]);
  };

  const handleViewTransfer = (transfer: Transfer) => {
    setSelectedTransfer(transfer);
    setCurrentView('view');
  };

  const handleReceiveTransfer = (transfer: Transfer) => {
    setSelectedTransfer(transfer);
    setCurrentView('receive');
  };

  const handleUpdateTransferQty = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const totalCost = qty * line.unitCost;
        return {
          ...line,
          transferQty: qty,
          totalCost
        };
      }
      return line;
    }));
  };

  const handleRemoveLine = (id: number) => {
    setLines(lines.filter(line => line.id !== id));
  };

  const handleSaveDraft = () => {
    alert('✅ Stock Transfer saved as Draft!\n\nTransfer No: STR-2025-0005\nStatus: Draft\n\nYou can edit and submit for approval later.');
    setCurrentView('list');
  };

  const handleSubmitForApproval = () => {
    if (lines.length === 0) {
      alert('❌ Cannot submit - No items to transfer');
      return;
    }
    if (!formData.sourceLocation || !formData.destinationLocation) {
      alert('❌ Please select source and destination locations');
      return;
    }
    alert('✅ Stock Transfer submitted for approval!\n\nTransfer No: STR-2025-0005\nStatus: Pending Approval\n\nApprover will be notified.');
    setCurrentView('list');
  };

  const handleApprove = () => {
    alert('✅ Stock Transfer Approved!\n\nStatus: Approved → In Transit\n\n📊 Accounting Impact:\n• DR: Inventory in Transit\n• CR: Inventory - Source Location\n\nTransfer voucher generated. Goods ready for shipment.');
  };

  const handleReject = () => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      alert(`❌ Stock Transfer Rejected\n\nReason: ${reason}\n\nCreator will be notified.`);
    }
  };

  const handleCompleteReceiving = () => {
    alert('✅ Transfer Receiving Completed!\n\nStatus: Completed\n\n📊 Accounting Impact:\n• DR: Inventory - Destination Location\n• CR: Inventory in Transit\n\nInventory balances updated at both locations.');
  };

  // Calculations
  const totalValue = lines.reduce((sum, line) => sum + line.totalCost, 0);
  const totalItems = lines.length;

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = transfer.transferNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transfer.sourceLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transfer.destinationLocation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || transfer.status === statusFilter;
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
                <div className="p-2 bg-purple-100 rounded-lg">
                  <ArrowRightLeft className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-black">Stock Transfers</h1>
                  <p className="text-sm text-gray-600">Transfer inventory between locations with approval workflow</p>
                </div>
              </div>
              <button 
                onClick={handleCreateNew}
                className="px-5 py-2.5 bg-[#F59E0B] hover:bg-[#DC8A0A] text-dd-navy font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
              >
                <Plus className="w-5 h-5" />
                New Transfer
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
                  placeholder="Search transfers, locations..."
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
                  <option value="In Transit">In Transit</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Transfers List */}
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Stats Bar */}
            <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-5 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-black">{transfers.filter(t => t.status === 'Draft').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Draft</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600">{transfers.filter(t => t.status === 'Pending Approval').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{transfers.filter(t => t.status === 'Approved').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Approved</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-purple-600">{transfers.filter(t => t.status === 'In Transit').length}</div>
                  <div className="text-xs text-gray-600 font-medium">In Transit</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-600">{transfers.filter(t => t.status === 'Completed').length}</div>
                  <div className="text-xs text-gray-600 font-medium">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-red-600">{transfers.filter(t => t.status === 'Rejected').length}</div>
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
                      Transfer Details
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Route
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Transfer Type
                    </th>
                    <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Priority
                    </th>
                    <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Items
                    </th>
                    <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide">
                      Total Value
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
                  {filteredTransfers.map((transfer) => (
                    <tr key={transfer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="text-sm font-bold text-blue-600">{transfer.transferNo}</div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Calendar className="w-3 h-3" />
                            {transfer.transferDate}
                          </div>
                          <div className="text-xs text-gray-500">By {transfer.createdBy}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="text-xs font-bold text-black">{transfer.sourceLocation}</div>
                              <div className="text-xs text-gray-500">{transfer.sourceLocationCode}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 pl-5">
                            <ArrowRightLeft className="w-3 h-3 text-gray-400" />
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-green-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="text-xs font-bold text-black">{transfer.destinationLocation}</div>
                              <div className="text-xs text-gray-500">{transfer.destinationLocationCode}</div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-semibold text-black">{transfer.transferType}</div>
                        {transfer.hasVariance && (
                          <div className="flex items-center gap-1 mt-1">
                            <AlertTriangle className="w-3 h-3 text-orange-600" />
                            <span className="text-xs font-bold text-orange-600">Has Variance</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${priorityColors[transfer.priority]}`}>
                          {transfer.priority}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-bold text-black">{transfer.totalItems}</div>
                        <div className="text-xs text-gray-500">items</div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-bold text-black">
                          AED {transfer.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[transfer.status]}`}>
                          {transfer.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-1">
                          {transfer.status === 'In Transit' && (
                            <button
                              onClick={() => handleReceiveTransfer(transfer)}
                              className="p-1.5 hover:bg-green-50 rounded-lg transition-colors group"
                              title="Receive Transfer"
                            >
                              <PackageCheck className="w-4 h-4 text-gray-400 group-hover:text-green-600" />
                            </button>
                          )}
                          <button
                            onClick={() => handleViewTransfer(transfer)}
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

            {filteredTransfers.length === 0 && (
              <div className="py-12 text-center">
                <ArrowRightLeft className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No stock transfers found</p>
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
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <ArrowRightLeft className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-black">New Stock Transfer</h1>
                    <p className="text-sm text-gray-600">Transfer inventory between locations</p>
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
              {/* Transfer Route */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-purple-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-purple-600" />
                    Transfer Route
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Source Location *
                      </label>
                      <select
                        value={formData.sourceLocation}
                        onChange={(e) => {
                          const selectedOption = e.target.options[e.target.selectedIndex];
                          setFormData({
                            ...formData, 
                            sourceLocation: e.target.value,
                            sourceLocationCode: selectedOption.dataset.code || ''
                          });
                        }}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="">Select source location...</option>
                        <option value="Central Warehouse - Dubai" data-code="WH-DXB-001">Central Warehouse - Dubai</option>
                        <option value="JBR Beach Restaurant" data-code="RST-JBR-001">JBR Beach Restaurant</option>
                        <option value="Marina Mall Outlet" data-code="RST-MAR-002">Marina Mall Outlet</option>
                        <option value="Downtown Branch" data-code="RST-DTN-003">Downtown Branch</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Destination Location *
                      </label>
                      <select
                        value={formData.destinationLocation}
                        onChange={(e) => {
                          const selectedOption = e.target.options[e.target.selectedIndex];
                          setFormData({
                            ...formData, 
                            destinationLocation: e.target.value,
                            destinationLocationCode: selectedOption.dataset.code || ''
                          });
                        }}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="">Select destination location...</option>
                        <option value="Central Warehouse - Dubai" data-code="WH-DXB-001">Central Warehouse - Dubai</option>
                        <option value="JBR Beach Restaurant" data-code="RST-JBR-001">JBR Beach Restaurant</option>
                        <option value="Marina Mall Outlet" data-code="RST-MAR-002">Marina Mall Outlet</option>
                        <option value="Downtown Branch" data-code="RST-DTN-003">Downtown Branch</option>
                      </select>
                    </div>
                  </div>

                  {formData.sourceLocation && formData.destinationLocation && (
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-bold text-purple-900">{formData.sourceLocation}</span>
                            <ArrowRightLeft className="w-4 h-4 text-purple-600" />
                            <span className="font-bold text-purple-900">{formData.destinationLocation}</span>
                          </div>
                          <div className="text-xs text-purple-700 mt-1">
                            {formData.sourceLocationCode} → {formData.destinationLocationCode}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Transfer Details */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gray-700" />
                    Transfer Details
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Transfer Date *
                      </label>
                      <input
                        type="date"
                        value={formData.transferDate}
                        onChange={(e) => setFormData({...formData, transferDate: e.target.value})}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Expected Delivery
                      </label>
                      <input
                        type="date"
                        value={formData.expectedDeliveryDate}
                        onChange={(e) => setFormData({...formData, expectedDeliveryDate: e.target.value})}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        Priority *
                      </label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({...formData, priority: e.target.value as Transfer['priority']})}
                        className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Urgent">Urgent</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Transfer Type *
                    </label>
                    <select
                      value={formData.transferType}
                      onChange={(e) => setFormData({...formData, transferType: e.target.value as Transfer['transferType']})}
                      className="w-full px-3 py-2.5 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      {transferTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Transfer Reason *
                    </label>
                    <textarea
                      value={formData.transferReason}
                      onChange={(e) => setFormData({...formData, transferReason: e.target.value})}
                      rows={3}
                      placeholder="Explain the reason for this transfer..."
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Transfer Items */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Package className="w-5 h-5 text-blue-600" />
                    Transfer Items
                    <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded whitespace-nowrap">
                      {lines.length} Items
                    </span>
                  </h3>
                  <button className="px-3 py-1.5 text-sm font-bold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2 whitespace-nowrap">
                    <Plus className="w-4 h-4" />
                    Add Item
                  </button>
                </div>
                <div className="p-5 space-y-4 overflow-x-auto">
                  {lines.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">No items added yet</p>
                      <p className="text-sm text-gray-400 mt-1">Click "Add Item" to start building your transfer</p>
                    </div>
                  ) : (
                    lines.map((line, index) => (
                      <div key={line.id} className="border border-gray-200 rounded-lg overflow-hidden min-w-[760px]">
                        {/* Item Header */}
                        <div className="bg-gradient-to-r from-gray-50 to-white px-4 py-3 border-b border-gray-200">
                          <div className="flex items-center justify-between gap-y-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                              <div>
                                <h4 className="text-base font-bold text-black">{line.itemName}</h4>
                                <div className="flex items-center gap-2 mt-1 max-sm:flex-wrap">
                                  <span className="text-xs text-gray-500">{line.itemCode}</span>
                                  <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded border ${itemTypeColors[line.itemType]}`}>
                                    {line.itemType}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    Available: <span className="font-bold text-black">{line.availableQty} {line.uom}</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveLine(line.id)}
                              className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group flex-shrink-0"
                            >
                              <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                            </button>
                          </div>
                        </div>

                        {/* Item Details */}
                        <div className="p-4 bg-white">
                          <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-3">
                              <div className="text-xs font-bold text-gray-600 mb-1.5 uppercase">Batch No</div>
                              <input
                                type="text"
                                value={line.batchNo}
                                readOnly
                                className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg bg-gray-50"
                              />
                            </div>
                            {line.expiryDate && (
                              <div className="col-span-3">
                                <div className="text-xs font-bold text-gray-600 mb-1.5 uppercase">Expiry Date</div>
                                <input
                                  type="text"
                                  value={line.expiryDate}
                                  readOnly
                                  className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg bg-gray-50"
                                />
                              </div>
                            )}
                            <div className="col-span-3">
                              <div className="text-xs font-bold text-gray-600 mb-1.5 uppercase">Transfer Qty *</div>
                              <input
                                type="number"
                                value={line.transferQty}
                                onChange={(e) => handleUpdateTransferQty(line.id, parseFloat(e.target.value) || 0)}
                                min="0"
                                max={line.availableQty}
                                className="w-full px-3 py-2 text-sm font-bold border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                              />
                            </div>
                            <div className="col-span-3">
                              <div className="text-xs font-bold text-gray-600 mb-1.5 uppercase">Unit Cost</div>
                              <input
                                type="text"
                                value={`AED ${line.unitCost.toFixed(2)}`}
                                readOnly
                                className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg bg-gray-50"
                              />
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                              <div className="text-xs font-bold text-gray-600 uppercase">Line Total</div>
                              <div className="text-lg font-bold text-black">
                                AED {line.totalCost.toFixed(2)}
                              </div>
                            </div>
                          </div>

                          {line.notes && (
                            <div className="mt-3 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                              <div className="text-xs font-bold text-blue-900 mb-1">Notes</div>
                              <div className="text-sm text-blue-800">{line.notes}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Additional Notes */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="min-h-[64px] px-5 flex items-center border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gray-700" />
                    Additional Information
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Transfer Notes
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      rows={3}
                      placeholder="Add any special handling instructions or notes for the receiving location..."
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                      Internal Notes (Not visible to receiver)
                    </label>
                    <textarea
                      value={formData.internalNotes}
                      onChange={(e) => setFormData({...formData, internalNotes: e.target.value})}
                      rows={2}
                      placeholder="Add internal notes for management..."
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - 4 columns */}
            <div className="xl:col-span-4 space-y-6">
              {/* Transfer Summary */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm sticky top-24">
                <div className="min-h-[64px] px-5 flex items-center border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-gray-700" />
                    Transfer Summary
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg p-4 space-y-3">
                    <div>
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Total Items</div>
                      <div className="text-xl sm:text-2xl font-bold text-black">{totalItems}</div>
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <div className="text-xs font-bold text-gray-600 mb-1 uppercase">Total Transfer Value</div>
                      <div className="text-xl sm:text-2xl font-bold text-purple-600">
                        AED {totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  </div>

                  {/* Quick Info */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-600 uppercase">Priority</span>
                      <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${priorityColors[formData.priority]}`}>
                        {formData.priority}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-600 uppercase">Transfer Type</span>
                      <span className="text-sm font-semibold text-black text-right">{formData.transferType}</span>
                    </div>
                    {formData.transferDate && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-xs font-bold text-gray-600 uppercase">Transfer Date</span>
                        <span className="text-sm font-semibold text-black">{formData.transferDate}</span>
                      </div>
                    )}
                    {formData.expectedDeliveryDate && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-xs font-bold text-gray-600 uppercase">Expected Delivery</span>
                        <span className="text-sm font-semibold text-black">{formData.expectedDeliveryDate}</span>
                      </div>
                    )}
                  </div>

                  {/* Info Alert */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 text-xs text-blue-800 min-w-0">
                        <strong>Approval Required:</strong> This transfer will require approval before items can be shipped. The source location's inventory will be reserved upon approval.
                      </div>
                    </div>
                  </div>

                  {/* Accounting Info */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <DollarSign className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-purple-900 mb-2">Accounting Impact</div>
                        <div className="text-xs text-purple-800 space-y-1">
                          <div>• Inventory reduced at source location</div>
                          <div>• Inventory in Transit account debited</div>
                          <div>• Inventory increased at destination upon receipt</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <button className="w-full px-4 py-2.5 text-sm font-bold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Printer className="w-4 h-4" />
                      Print Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Placeholder for VIEW and RECEIVE modes
  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6">
          <div className="text-center py-8">
            <Eye className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600 font-medium">{currentView === 'view' ? 'View' : 'Receive'} mode - To be implemented</p>
          </div>
        </div>
      </div>
    </div>
  );
}
