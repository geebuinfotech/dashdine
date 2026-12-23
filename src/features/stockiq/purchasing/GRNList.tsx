import { useState } from 'react';
import { 
  Search,
  Filter,
  Download,
  Plus,
  FileText,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  Lock,
  X,
  Calendar,
  User,
  Building2,
  Package,
  DollarSign,
  Paperclip,
  AlertCircle
} from 'lucide-react';
import GRNCreate from './GRNCreate';

interface GRNListProps {
  onNavigate: (screen: string) => void;
}

export default function GRNList({ onNavigate }: GRNListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedGRN, setSelectedGRN] = useState<any>(null);
  const [showNewGRN, setShowNewGRN] = useState(false);

  // Mock GRN data
  const grnList = [
    {
      id: 1,
      grnNo: 'GRN-2025-0143',
      date: '2025-01-11',
      supplier: 'Fresh Farms Ltd',
      poReference: 'PO-2025-0089',
      invoiceNo: 'FF-INV-2025-0234',
      outlet: 'Downtown Branch',
      store: 'Main Kitchen',
      items: 12,
      totalQty: 125.5,
      totalValue: 12340.50,
      status: 'Draft',
      createdBy: 'John Smith',
      createdAt: '2 hours ago',
      hasAttachment: true
    },
    {
      id: 2,
      grnNo: 'GRN-2025-0142',
      date: '2025-01-11',
      supplier: 'Prime Meats Co',
      poReference: 'PO-2025-0087',
      invoiceNo: 'PM-2025-1156',
      outlet: 'Downtown Branch',
      store: 'Cold Storage',
      items: 8,
      totalQty: 85.0,
      totalValue: 8540.00,
      status: 'Posted',
      createdBy: 'Sarah Johnson',
      createdAt: '5 hours ago',
      approvedBy: 'Mike Wilson',
      hasAttachment: true
    },
    {
      id: 3,
      grnNo: 'GRN-2025-0141',
      date: '2025-01-10',
      supplier: 'Dairy Best LLC',
      poReference: '',
      invoiceNo: 'DB-INV-5678',
      outlet: 'Marina Outlet',
      store: 'Cold Storage',
      items: 5,
      totalQty: 42.5,
      totalValue: 3280.00,
      status: 'Submitted',
      createdBy: 'Emily Davis',
      createdAt: 'Yesterday',
      hasAttachment: false
    },
    {
      id: 4,
      grnNo: 'GRN-2025-0140',
      date: '2025-01-10',
      supplier: 'Beverage Distributors',
      poReference: 'PO-2025-0085',
      invoiceNo: 'BD-2025-3421',
      outlet: 'Downtown Branch',
      store: 'Bar Store',
      items: 15,
      totalQty: 360,
      totalValue: 2840.00,
      status: 'Approved',
      createdBy: 'James Brown',
      createdAt: 'Yesterday',
      approvedBy: 'Mike Wilson',
      hasAttachment: true
    }
  ];

  // Mock line items for selected GRN
  const lineItems = [
    { id: 1, item: 'Fresh Tomatoes', code: 'ING-001', unit: 'kg', qty: 25, freeQty: 2, unitCost: 3.20, batchNo: 'TOM-2025-001', expiryDate: '2025-01-20', total: 86.40 },
    { id: 2, item: 'Fresh Basil', code: 'ING-005', unit: 'kg', qty: 5, freeQty: 0, unitCost: 22.50, batchNo: 'BSL-2025-003', expiryDate: '2025-01-18', total: 112.50 },
    { id: 3, item: 'Lettuce', code: 'ING-012', unit: 'kg', qty: 15, freeQty: 1, unitCost: 4.80, batchNo: 'LET-2025-007', expiryDate: '2025-01-22', total: 76.80 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Submitted': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Posted': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Draft': return Clock;
      case 'Submitted': return AlertCircle;
      case 'Approved': return CheckCircle;
      case 'Posted': return Lock;
      default: return Clock;
    }
  };

  const filteredGRNs = grnList.filter(grn => {
    const matchesSearch = grn.grnNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         grn.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         grn.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || grn.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Goods Receipt Note (GRN)</h1>
          <p className="text-xs text-gray-500 mt-0.5">Receive stock from suppliers</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => setShowNewGRN(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New GRN
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by GRN number, supplier, or invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Draft">Draft</option>
            <option value="Submitted">Submitted</option>
            <option value="Approved">Approved</option>
            <option value="Posted">Posted</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Outlets</option>
            <option value="downtown">Downtown Branch</option>
            <option value="marina">Marina Outlet</option>
            <option value="airport">Airport Branch</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Suppliers</option>
            <option value="fresh-farms">Fresh Farms Ltd</option>
            <option value="prime-meats">Prime Meats Co</option>
            <option value="dairy-best">Dairy Best LLC</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
          <span className="text-xs text-gray-500">to</span>
          <input
            type="date"
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-500">{filteredGRNs.length} GRNs</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* GRN List Table */}
        <div className={`${selectedGRN ? 'flex-1' : 'w-full'} overflow-y-auto`}>
          <table className="w-full min-w-[900px]">
            <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">GRN No.</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Date</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Supplier</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Invoice No.</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Outlet / Store</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Items</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Total Value</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredGRNs.map(grn => {
                const StatusIcon = getStatusIcon(grn.status);
                return (
                  <tr 
                    key={grn.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedGRN?.id === grn.id ? 'bg-[#FEF3C7]' : ''
                    }`}
                    onClick={() => setSelectedGRN(grn)}
                  >
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">{grn.grnNo}</span>
                        {grn.hasAttachment && <Paperclip className="w-3 h-3 text-gray-400" />}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{grn.date}</td>
                    <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{grn.supplier}</td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{grn.invoiceNo}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm text-gray-900">{grn.outlet}</div>
                      <div className="text-xs text-gray-500">{grn.store}</div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right">{grn.items}</td>
                    <td className="px-4 sm:px-6 py-4 text-sm font-bold text-gray-900 text-right">
                      ${grn.totalValue.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md border ${getStatusColor(grn.status)}`}>
                        <StatusIcon className="w-3 h-3" />
                        {grn.status}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        {grn.status === 'Draft' && (
                          <button className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right Drawer - GRN Details */}
        {selectedGRN && (
          <div className="w-full xl:w-[520px] border-t xl:border-t-0 xl:border-l border-gray-200 bg-white flex flex-col flex-shrink-0">
            {/* Drawer Header */}
            <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
              <h2 className="text-lg font-bold text-[#0B1220] min-w-0">GRN Details</h2>
              <button 
                onClick={() => setSelectedGRN(null)}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Header Info */}
                <div>
                  <div className="flex items-center gap-3 mb-4 max-2xl:flex-wrap">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1220]">{selectedGRN.grnNo}</h3>
                      <p className="text-sm text-gray-500">{selectedGRN.date}</p>
                    </div>
                    <span className={`whitespace-nowrap ml-auto px-3 py-1 text-xs font-medium rounded-md border ${getStatusColor(selectedGRN.status)}`}>
                      {selectedGRN.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Supplier</div>
                      <div className="text-sm font-medium text-gray-900">{selectedGRN.supplier}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Invoice No.</div>
                      <div className="text-sm font-medium text-gray-900">{selectedGRN.invoiceNo}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Outlet</div>
                      <div className="text-sm font-medium text-gray-900">{selectedGRN.outlet}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Store Location</div>
                      <div className="text-sm font-medium text-gray-900">{selectedGRN.store}</div>
                    </div>
                    {selectedGRN.poReference && (
                      <div className="col-span-2 bg-gray-50 rounded-lg p-3">
                        <div className="text-xs text-gray-500 mb-1">PO Reference</div>
                        <div className="text-sm font-medium text-gray-900">{selectedGRN.poReference}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Line Items */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Line Items ({lineItems.length})</h4>
                  <div className="space-y-2">
                    {lineItems.map(line => (
                      <div key={line.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{line.item}</div>
                            <div className="text-xs text-gray-500">{line.code}</div>
                          </div>
                          <div className="text-sm font-bold text-[#0B1220]">
                            ${line.total.toFixed(2)}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-gray-500">Qty:</span> <span className="font-medium text-gray-900">{line.qty} {line.unit}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Free:</span> <span className="font-medium text-gray-900">{line.freeQty} {line.unit}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Unit Cost:</span> <span className="font-medium text-gray-900">${line.unitCost}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Batch:</span> <span className="font-medium text-gray-900">{line.batchNo}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-500">Expiry:</span> <span className="font-medium text-orange-600">{line.expiryDate}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700">Total Items:</span>
                    <span className="text-sm font-bold text-blue-900">{selectedGRN.items}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Total Value:</span>
                    <span className="text-lg font-bold text-blue-900">${selectedGRN.totalValue.toLocaleString()}</span>
                  </div>
                </div>

                {/* Audit Trail */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Audit Trail</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">Created by {selectedGRN.createdBy}</div>
                        <div className="text-xs text-gray-500">{selectedGRN.createdAt}</div>
                      </div>
                    </div>
                    {selectedGRN.approvedBy && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900">Approved by {selectedGRN.approvedBy}</div>
                          <div className="text-xs text-gray-500">Status: {selectedGRN.status}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Attachments */}
                {selectedGRN.hasAttachment && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Attachments</h4>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center gap-3">
                      <Paperclip className="w-4 h-4 text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">Supplier_Invoice_{selectedGRN.invoiceNo}.pdf</div>
                        <div className="text-xs text-gray-500">245 KB</div>
                      </div>
                      <button className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium">
                        View
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Drawer Footer - Actions based on status */}
            <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-end gap-3 bg-white flex-shrink-0 max-2xl:flex-wrap py-2">
              {selectedGRN.status === 'Draft' && (
                <>
                  <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                    Submit for Approval
                  </button>
                </>
              )}
              {selectedGRN.status === 'Submitted' && (
                <>
                  <button className="px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors whitespace-nowrap">
                    Reject
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                    Approve
                  </button>
                </>
              )}
              {selectedGRN.status === 'Approved' && (
                <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                  Post to Inventory
                </button>
              )}
              {selectedGRN.status === 'Posted' && (
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  View Posting
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* New GRN - Full Screen Component */}
      {showNewGRN && (
        <div className="fixed inset-0 z-50 bg-white">
          <GRNCreate onBack={() => setShowNewGRN(false)} />
        </div>
      )}
    </div>
  );
}