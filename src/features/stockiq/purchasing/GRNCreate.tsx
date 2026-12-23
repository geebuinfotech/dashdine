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
  Package,
  TrendingUp,
  Calendar,
  Building2,
  User,
  DollarSign,
  Edit2,
  ChevronDown,
  Info,
  AlertCircle,
  ArrowUpDown,
  Filter,
  Download,
  XCircle,
  Camera,
  Barcode,
  MapPin,
  Clock,
  ShoppingCart,
  PackageCheck,
  PackageX,
  Scale,
  Thermometer
} from 'lucide-react';

interface GRNCreateProps {
  onBack: () => void;
}

interface GRNLine {
  id: number;
  itemName: string;
  itemCode: string;
  itemType: 'Ingredient' | 'Packaging' | 'Service';
  baseUOM: string;
  purchaseUOM: string;
  orderedQty: number;
  receivedQty: number;
  acceptedQty: number;
  rejectedQty: number;
  freeQty: number;
  unitCost: number;
  discount: number;
  taxRate: number;
  lineTotal: number;
  requiresBatch: boolean;
  batchNo: string;
  mfgDate: string;
  expiryDate: string;
  storageLocation: string;
  qualityStatus: 'Pending' | 'Accepted' | 'Partial' | 'Rejected';
  rejectionReason: string;
  temperature?: number;
  weight?: number;
}

interface LPODetails {
  lpoNo: string;
  lpoDate: string;
  vendor: string;
  vendorCode: string;
  vendorContact: string;
  vendorPhone: string;
  outlet: string;
  totalItems: number;
  totalValue: number;
}

export default function GRNCreate({ onBack }: GRNCreateProps) {
  const [selectedLPO, setSelectedLPO] = useState('');
  const [showLPOSelector, setShowLPOSelector] = useState(false);
  const [grnDate, setGRNDate] = useState(new Date().toISOString().split('T')[0]);
  const [deliveryNote, setDeliveryNote] = useState('');
  const [invoiceNo, setInvoiceNo] = useState('');
  const [receivedBy, setReceivedBy] = useState('');
  const [storageLocation, setStorageLocation] = useState('');
  const [remarks, setRemarks] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [qualityCheckMode, setQualityCheckMode] = useState(false);

  // Mock LPO data
  const availableLPOs: LPODetails[] = [
    {
      lpoNo: 'LPO-2025-0089',
      lpoDate: '2025-01-08',
      vendor: 'Fresh Farms Trading LLC',
      vendorCode: 'VEN-001',
      vendorContact: 'Ahmed Al Mansoori',
      vendorPhone: '+971-50-123-4567',
      outlet: 'Main Kitchen',
      totalItems: 12,
      totalValue: 15680
    },
    {
      lpoNo: 'LPO-2025-0087',
      lpoDate: '2025-01-07',
      vendor: 'Premium Meats & Poultry',
      vendorCode: 'VEN-002',
      vendorContact: 'Mohammad Hassan',
      vendorPhone: '+971-50-234-5678',
      outlet: 'Main Kitchen',
      totalItems: 8,
      totalValue: 12340
    },
    {
      lpoNo: 'LPO-2025-0085',
      lpoDate: '2025-01-06',
      vendor: 'Global Dairy Distributors',
      vendorCode: 'VEN-003',
      vendorContact: 'Sara Ibrahim',
      vendorPhone: '+971-50-345-6789',
      outlet: 'Main Kitchen',
      totalItems: 15,
      totalValue: 8920
    }
  ];

  const selectedLPODetails = availableLPOs.find(lpo => lpo.lpoNo === selectedLPO);

  const [lines, setLines] = useState<GRNLine[]>([
    {
      id: 1,
      itemName: 'Fresh Tomatoes',
      itemCode: 'ITM-001',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      orderedQty: 175,
      receivedQty: 170,
      acceptedQty: 165,
      rejectedQty: 5,
      freeQty: 0,
      unitCost: 8,
      discount: 0,
      taxRate: 5,
      lineTotal: 1386,
      requiresBatch: true,
      batchNo: 'TOM-2025-014',
      mfgDate: '2025-01-10',
      expiryDate: '2025-01-20',
      storageLocation: 'Cold Storage - Zone A',
      qualityStatus: 'Partial',
      rejectionReason: 'Overripe',
      temperature: 4.2
    },
    {
      id: 2,
      itemName: 'Chicken Breast',
      itemCode: 'ITM-011',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      orderedQty: 100,
      receivedQty: 100,
      acceptedQty: 100,
      rejectedQty: 0,
      freeQty: 5,
      unitCost: 36,
      discount: 0,
      taxRate: 5,
      lineTotal: 3780,
      requiresBatch: true,
      batchNo: 'CHK-2025-089',
      mfgDate: '2025-01-09',
      expiryDate: '2025-01-16',
      storageLocation: 'Freezer - Zone B',
      qualityStatus: 'Accepted',
      rejectionReason: '',
      temperature: -18.5,
      weight: 102.3
    },
    {
      id: 3,
      itemName: 'Red Onions',
      itemCode: 'ITM-003',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      orderedQty: 70,
      receivedQty: 75,
      acceptedQty: 75,
      rejectedQty: 0,
      freeQty: 5,
      unitCost: 6,
      discount: 0,
      taxRate: 5,
      lineTotal: 472.50,
      requiresBatch: false,
      batchNo: 'ONI-2025-043',
      mfgDate: '',
      expiryDate: '',
      storageLocation: 'Dry Store - Zone C',
      qualityStatus: 'Accepted',
      rejectionReason: ''
    }
  ]);

  const totalOrdered = lines.reduce((sum, line) => sum + line.orderedQty, 0);
  const totalReceived = lines.reduce((sum, line) => sum + line.receivedQty, 0);
  const totalAccepted = lines.reduce((sum, line) => sum + line.acceptedQty, 0);
  const totalRejected = lines.reduce((sum, line) => sum + line.rejectedQty, 0);
  const totalFree = lines.reduce((sum, line) => sum + line.freeQty, 0);
  
  const subtotal = lines.reduce((sum, line) => sum + (line.acceptedQty * line.unitCost), 0);
  const freeValue = lines.reduce((sum, line) => sum + (line.freeQty * line.unitCost), 0);
  const taxTotal = lines.reduce((sum, line) => {
    const lineSubtotal = line.acceptedQty * line.unitCost * (1 - line.discount / 100);
    return sum + (lineSubtotal * line.taxRate / 100);
  }, 0);
  const grandTotal = subtotal + taxTotal;

  const discrepancyCount = lines.filter(line => line.receivedQty !== line.orderedQty).length;
  const rejectionCount = lines.filter(line => line.rejectedQty > 0).length;

  const handleUpdateReceived = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const accepted = qty - line.rejectedQty;
        const newLineTotal = accepted * line.unitCost * (1 - line.discount / 100) * (1 + line.taxRate / 100);
        return { 
          ...line, 
          receivedQty: qty, 
          acceptedQty: Math.max(0, accepted),
          lineTotal: newLineTotal,
          qualityStatus: line.rejectedQty > 0 ? 'Partial' as const : (qty > 0 ? 'Accepted' as const : 'Pending' as const)
        };
      }
      return line;
    }));
  };

  const handleUpdateRejected = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const accepted = line.receivedQty - qty;
        const newLineTotal = accepted * line.unitCost * (1 - line.discount / 100) * (1 + line.taxRate / 100);
        return { 
          ...line, 
          rejectedQty: qty,
          acceptedQty: Math.max(0, accepted),
          lineTotal: newLineTotal,
          qualityStatus: qty > 0 ? (accepted > 0 ? 'Partial' as const : 'Rejected' as const) : 'Accepted' as const
        };
      }
      return line;
    }));
  };

  const handleUpdateFree = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        return { ...line, freeQty: qty };
      }
      return line;
    }));
  };

  const handleSaveDraft = () => {
    alert('✅ GRN Saved as Draft\n\nGRN No: GRN-2025-NEW-001\nLPO: ' + (selectedLPO || 'Not selected') + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nYou can continue editing or submit for approval later.');
  };

  const handleSubmit = () => {
    if (!selectedLPO) {
      alert('❌ Please select an LPO before submitting.');
      return;
    }
    if (!invoiceNo) {
      alert('❌ Please enter the supplier invoice number.');
      return;
    }
    if (lines.length === 0) {
      alert('❌ No items to receive.');
      return;
    }
    setShowSubmitModal(true);
  };

  const toggleSection = (section: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const itemTypeColors = {
    'Ingredient': 'bg-green-50 text-green-700 border-green-200',
    'Packaging': 'bg-purple-50 text-purple-700 border-purple-200',
    'Service': 'bg-blue-50 text-blue-700 border-blue-200'
  };

  const qualityStatusColors = {
    'Pending': 'bg-gray-100 text-gray-700 border-gray-300',
    'Accepted': 'bg-green-100 text-green-700 border-green-300',
    'Partial': 'bg-amber-100 text-amber-700 border-amber-300',
    'Rejected': 'bg-red-100 text-red-700 border-red-300'
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Redesigned Sticky Header Bar */}
      <div className="min-h-[80px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-gradient-to-r from-white to-gray-50 flex-shrink-0 sticky top-0 z-20 shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 hover:bg-white rounded-lg transition-all shadow-sm border border-gray-200"
          >
            <ChevronRight className="w-5 h-5 text-gray-700 rotate-180" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center shadow-md">
              <PackageCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">Goods Receipt Note (GRN)</h1>
              <p className="text-xs text-gray-500">GRN No: AUTO • {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Center Quick Stats */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="text-xs text-gray-500">Items</div>
            <div className="text-lg font-bold text-black">{lines.length}</div>
          </div>
          <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="text-xs text-gray-500">Received</div>
            <div className="text-lg font-bold text-teal-600">{totalAccepted}</div>
          </div>
          {totalRejected > 0 && (
            <div className="px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
              <div className="text-xs text-red-600">Rejected</div>
              <div className="text-lg font-bold text-red-700">{totalRejected}</div>
            </div>
          )}
          <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-xs text-blue-600">Status</div>
            <div className="text-sm font-semibold text-blue-900">Draft</div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button
            onClick={() => setQualityCheckMode(!qualityCheckMode)}
            className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium rounded-lg transition-all shadow-sm border-2 ${
              qualityCheckMode 
                ? 'bg-purple-50 border-purple-300 text-purple-700' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Scale className="w-4 h-4 inline mr-2" />
            QC Mode
          </button>
          <button
            onClick={handleSaveDraft}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-teal-700 rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            Submit GRN
          </button>
          <button className="p-2.5 hover:bg-white rounded-lg transition-all border border-gray-200 shadow-sm">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-[1800px] mx-auto p-4 sm:p-6">
          {/* Header Section - LPO Selection & Supplier Details */}
          <div className="mb-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Primary Row: LPO Selection */}
              <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* LPO Selection - Enhanced */}
                  <div className="lg:col-span-5">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Purchase Order (LPO) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={selectedLPO}
                        onChange={(e) => setSelectedLPO(e.target.value)}
                        className="w-full px-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white transition-all appearance-none"
                      >
                        <option value="">Select LPO to receive against...</option>
                        {availableLPOs.map(lpo => (
                          <option key={lpo.lpoNo} value={lpo.lpoNo}>
                            {lpo.lpoNo} - {lpo.vendor} ({lpo.totalItems} items)
                          </option>
                        ))}
                      </select>
                      <ShoppingCart className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    
                    {selectedLPODetails && (
                      <div className="mt-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-teal-600 font-medium">Vendor:</span>
                            <span className="ml-1 text-teal-900 font-semibold">{selectedLPODetails.vendor}</span>
                          </div>
                          <div>
                            <span className="text-teal-600 font-medium">LPO Date:</span>
                            <span className="ml-1 text-teal-900">{selectedLPODetails.lpoDate}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-teal-600 font-medium">Contact:</span>
                            <span className="ml-1 text-teal-900">{selectedLPODetails.vendorContact} • {selectedLPODetails.vendorPhone}</span>
                          </div>
                          <div>
                            <span className="text-teal-600 font-medium">Items:</span>
                            <span className="ml-1 text-teal-900 font-semibold">{selectedLPODetails.totalItems}</span>
                          </div>
                          <div>
                            <span className="text-teal-600 font-medium">LPO Value:</span>
                            <span className="ml-1 text-teal-900 font-semibold">AED {selectedLPODetails.totalValue.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <button 
                      onClick={() => setShowLPOSelector(true)}
                      className="mt-2 text-xs text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Search className="w-3.5 h-3.5" />
                      Browse All LPOs
                    </button>
                  </div>

                  {/* Invoice & Delivery Details */}
                  <div className="lg:col-span-4">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Supplier Invoice & Delivery Note <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <FileText className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={invoiceNo}
                          onChange={(e) => setInvoiceNo(e.target.value)}
                          placeholder="Invoice number..."
                          className="w-full pl-10 pr-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white transition-all"
                        />
                      </div>
                      <input
                        type="text"
                        value={deliveryNote}
                        onChange={(e) => setDeliveryNote(e.target.value)}
                        placeholder="Delivery note number (optional)..."
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                      />
                    </div>
                  </div>

                  {/* GRN Date & Received By */}
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      GRN Date & Received By
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={grnDate}
                          onChange={(e) => setGRNDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white transition-all"
                        />
                      </div>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={receivedBy}
                          onChange={(e) => setReceivedBy(e.target.value)}
                          placeholder="Received by..."
                          className="w-full pl-10 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Row: Additional Options - Collapsible */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('additional')}
                  className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-gray-700">Receiving Notes & Remarks</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['additional'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['additional'] && (
                  <div className="px-4 sm:px-6 pb-6">
                    <textarea
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="General observations, delivery condition, packaging quality, temperature checks, etc..."
                      rows={2}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Items Receiving Table */}
            <div className="xl:col-span-9">
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {/* Enhanced Table Header */}
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <h3 className="text-base font-bold text-black">Receiving Items</h3>
                    <span className="px-2.5 py-1 text-xs font-bold bg-teal-600 text-white rounded-full whitespace-nowrap">
                      {lines.length}
                    </span>
                    {discrepancyCount > 0 && (
                      <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">
                        {discrepancyCount} discrepancies
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search items..."
                        className="pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-56 bg-white"
                      />
                    </div>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Barcode className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Redesigned Table */}
                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="w-full min-w-[1000px]">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide w-[280px]">
                          Item Details
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          UOM
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          Ordered
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[120px]">
                          <div className="flex items-center justify-center gap-1">
                            Received
                            <Info className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          Accepted
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          Rejected
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          Free
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[120px]">
                          Quality
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[120px]">
                          Line Total
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 w-[50px]"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {lines.map((line, idx) => (
                        <tr key={line.id} className={`hover:bg-gray-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                          <td className="px-4 py-4">
                            <div className="flex flex-col gap-1.5">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm font-semibold text-black">{line.itemName}</div>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-xs text-gray-500 font-medium">{line.itemCode}</span>
                                    <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-semibold rounded border ${itemTypeColors[line.itemType]}`}>
                                      {line.itemType}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              {line.requiresBatch && (
                                <div className="flex flex-col gap-1 text-xs">
                                  <div className="flex items-center gap-2">
                                    <Barcode className="w-3 h-3 text-purple-600" />
                                    <span className="text-purple-600 font-medium">Batch: {line.batchNo}</span>
                                  </div>
                                  {line.expiryDate && (
                                    <div className="flex items-center gap-2">
                                      <Clock className="w-3 h-3 text-amber-600" />
                                      <span className="text-amber-600 font-medium">Exp: {line.expiryDate}</span>
                                    </div>
                                  )}
                                  {line.temperature && (
                                    <div className="flex items-center gap-2">
                                      <Thermometer className="w-3 h-3 text-blue-600" />
                                      <span className="text-blue-600 font-medium">Temp: {line.temperature}°C</span>
                                    </div>
                                  )}
                                </div>
                              )}
                              {line.storageLocation && (
                                <div className="flex items-center gap-1 text-xs text-gray-600">
                                  <MapPin className="w-3 h-3" />
                                  <span>{line.storageLocation}</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="text-sm font-semibold text-gray-700">{line.purchaseUOM}</span>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-semibold text-blue-600">{line.orderedQty}</span>
                          </td>
                          <td className="px-3 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={() => handleUpdateReceived(line.id, Math.max(0, line.receivedQty - 1))}
                                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors border border-gray-200"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                value={line.receivedQty}
                                onChange={(e) => handleUpdateReceived(line.id, parseFloat(e.target.value) || 0)}
                                className={`w-20 px-2 py-1.5 text-sm font-bold text-center border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white ${
                                  line.receivedQty !== line.orderedQty ? 'border-amber-300 bg-amber-50' : 'border-gray-200'
                                }`}
                              />
                              <button
                                onClick={() => handleUpdateReceived(line.id, line.receivedQty + 1)}
                                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors border border-gray-200"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="text-sm font-bold text-green-600">{line.acceptedQty}</span>
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.rejectedQty}
                              onChange={(e) => handleUpdateRejected(line.id, parseFloat(e.target.value) || 0)}
                              className={`w-full px-2 py-1.5 text-sm font-bold text-center border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                                line.rejectedQty > 0 ? 'border-red-300 bg-red-50 text-red-700' : 'border-gray-200 bg-white'
                              }`}
                            />
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.freeQty}
                              onChange={(e) => handleUpdateFree(line.id, parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1.5 text-sm font-semibold text-center border-2 border-green-300 bg-green-50 text-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-bold rounded border ${qualityStatusColors[line.qualityStatus]}`}>
                              {line.qualityStatus === 'Accepted' && <CheckCircle className="w-3 h-3 mr-1" />}
                              {line.qualityStatus === 'Rejected' && <XCircle className="w-3 h-3 mr-1" />}
                              {line.qualityStatus === 'Partial' && <AlertTriangle className="w-3 h-3 mr-1" />}
                              {line.qualityStatus}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-base font-bold text-black">
                              AED {line.lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group">
                              <Edit2 className="w-4 h-4 text-gray-400 group-hover:text-teal-600" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Enhanced Table Footer with Totals */}
                <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 max-2xl:flex-wrap">
                        <div className="text-sm">
                          <span className="text-gray-600">Ordered:</span>
                          <span className="ml-2 font-bold text-blue-600">{totalOrdered}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Received:</span>
                          <span className="ml-2 font-bold text-gray-900">{totalReceived}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Accepted:</span>
                          <span className="ml-2 font-bold text-green-600">{totalAccepted}</span>
                        </div>
                        {totalRejected > 0 && (
                          <div className="text-sm">
                            <span className="text-gray-600">Rejected:</span>
                            <span className="ml-2 font-bold text-red-600">{totalRejected}</span>
                          </div>
                        )}
                        {totalFree > 0 && (
                          <div className="text-sm">
                            <span className="text-gray-600">Free:</span>
                            <span className="ml-2 font-bold text-green-600">+{totalFree}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-6 max-2xl:flex-wrap">
                        <div className="text-sm">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="ml-2 font-semibold text-black">AED {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Tax:</span>
                          <span className="ml-2 font-semibold text-black">AED {taxTotal.toLocaleString()}</span>
                        </div>
                        <div className="pl-6 ml-6 border-l-2 border-gray-300">
                          <div className="text-xs text-gray-500 mb-0.5">GRN Value</div>
                          <div className="text-xl sm:text-2xl font-bold text-teal-600">AED {grandTotal.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Right Sidebar */}
            <div className="xl:col-span-3 space-y-4">
              {/* Totals Summary */}
              <div className="bg-gradient-to-br from-teal-500 to-teal-700 border-2 border-teal-700 rounded-xl shadow-lg p-5 text-white">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-wide flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  GRN Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-teal-100">Subtotal</span>
                    <span className="font-semibold">AED {subtotal.toLocaleString()}</span>
                  </div>
                  {freeValue > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-teal-100">Free Value</span>
                      <span className="font-semibold text-green-200">+ AED {freeValue.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-teal-100">Tax (5%)</span>
                    <span className="font-semibold">AED {taxTotal.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t-2 border-teal-400 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase">GRN Total</span>
                    <span className="text-xl sm:text-2xl font-bold">AED {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Discrepancies Alert */}
              {discrepancyCount > 0 && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-xl shadow-sm p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-amber-900">Receiving Discrepancies</h3>
                      <p className="text-xs text-amber-700 mt-1">
                        {discrepancyCount} item{discrepancyCount > 1 ? 's' : ''} with quantity variance
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    {lines.filter(l => l.receivedQty !== l.orderedQty).map(line => (
                      <div key={line.id} className="flex items-center justify-between bg-white rounded px-2 py-1.5 border border-amber-200">
                        <span className="font-medium text-gray-900">{line.itemName}</span>
                        <span className={`font-bold ${line.receivedQty > line.orderedQty ? 'text-green-600' : 'text-red-600'}`}>
                          {line.receivedQty > line.orderedQty ? '+' : ''}{line.receivedQty - line.orderedQty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quality Control Summary */}
              {rejectionCount > 0 && (
                <div className="bg-red-50 border-2 border-red-300 rounded-xl shadow-sm p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <PackageX className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-red-900">Quality Rejections</h3>
                      <p className="text-xs text-red-700 mt-1">
                        {totalRejected} units rejected across {rejectionCount} item{rejectionCount > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    {lines.filter(l => l.rejectedQty > 0).map(line => (
                      <div key={line.id} className="bg-white rounded px-2 py-1.5 border border-red-200">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{line.itemName}</span>
                          <span className="font-bold text-red-600">{line.rejectedQty} {line.purchaseUOM}</span>
                        </div>
                        {line.rejectionReason && (
                          <div className="text-red-700 italic">{line.rejectionReason}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Attachments - Collapsible */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleSection('attachments')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors bg-gray-50"
                >
                  <span className="text-sm font-bold text-gray-900">Attachments</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['attachments'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['attachments'] && (
                  <div className="p-4 space-y-2">
                    <button className="w-full px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Invoice
                    </button>
                    <button className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                      <Camera className="w-4 h-4" />
                      Take Photo
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                    <Printer className="w-4 h-4" />
                    Print GRN
                  </button>
                  <button className="w-full px-3 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Export PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg border border-gray-200 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h2 className="text-lg font-bold text-black flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-teal-600" />
                Submit GRN
              </h2>
              <p className="text-xs text-gray-500 mt-1">Review and confirm goods receipt</p>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4">
              {/* Summary Card */}
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 border-2 border-teal-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-teal-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  GRN Summary
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-teal-700">LPO Reference:</span>
                    <span className="font-semibold text-teal-900">{selectedLPO}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-teal-700">Supplier:</span>
                    <span className="font-semibold text-teal-900">{selectedLPODetails?.vendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-teal-700">Invoice No:</span>
                    <span className="font-semibold text-teal-900">{invoiceNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-teal-700">Items Received:</span>
                    <span className="font-semibold text-teal-900">{totalAccepted} units</span>
                  </div>
                  {totalRejected > 0 && (
                    <div className="flex justify-between">
                      <span className="text-teal-700">Rejected:</span>
                      <span className="font-semibold text-red-600">{totalRejected} units</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t-2 border-teal-300">
                    <span className="text-teal-700 font-bold">GRN Value:</span>
                    <span className="font-bold text-teal-900 text-lg">AED {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Warnings */}
              {(discrepancyCount > 0 || rejectionCount > 0) && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-800">
                      {discrepancyCount > 0 && <div>• {discrepancyCount} quantity discrepanc{discrepancyCount > 1 ? 'ies' : 'y'} detected</div>}
                      {rejectionCount > 0 && <div>• {rejectionCount} item{rejectionCount > 1 ? 's' : ''} with quality rejections</div>}
                    </div>
                  </div>
                </div>
              )}

              {/* Confirmation */}
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <input type="checkbox" className="mt-1" />
                <label className="text-xs text-gray-700">
                  I confirm that all items have been physically verified and quality checked. The received quantities and conditions are accurate.
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('✅ GRN Submitted Successfully\n\nGRN No: GRN-2025-NEW-001\nLPO: ' + selectedLPO + '\nSupplier: ' + selectedLPODetails?.vendor + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nStock has been updated in inventory.');
                  setShowSubmitModal(false);
                  onBack();
                }}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-teal-500 to-teal-700 rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Submit GRN
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
