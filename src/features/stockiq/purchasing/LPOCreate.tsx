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
  MoreHorizontal,
  Edit2,
  Copy,
  ChevronDown,
  Info,
  AlertCircle,
  ArrowUpDown,
  Filter,
  Download
} from 'lucide-react';

interface LPOCreateProps {
  onBack: () => void;
}

interface LPOLine {
  id: number;
  itemName: string;
  itemCode: string;
  itemType: 'Ingredient' | 'Packaging' | 'Service';
  baseUOM: string;
  onHand: number;
  purchaseUOM: string;
  suggestedQty: number;
  orderQty: number;
  unitCost: number;
  discount: number;
  taxCode: string;
  taxRate: number;
  lineTotal: number;
  lastCost: number;
  contractPrice?: number;
  requiresBatch: boolean;
  costVariance: number;
}

interface VendorDetails {
  code: string;
  contact: string;
  email: string;
  phone: string;
  leadTime: string;
  paymentTerms: string;
  creditLimit: number;
  outstanding: number;
}

export default function LPOCreate({ onBack }: LPOCreateProps) {
  // Vendor data lookup
  const vendorData: { [key: string]: VendorDetails } = {
    'Fresh Farms Trading LLC': {
      code: 'VEN-001',
      contact: 'Ahmed Al Mansoori',
      email: 'ahmed@freshfarms.ae',
      phone: '+971-50-123-4567',
      leadTime: '2-3 days',
      paymentTerms: 'Net 30',
      creditLimit: 150000,
      outstanding: 45000
    },
    'Premium Meats & Poultry': {
      code: 'VEN-002',
      contact: 'Mohammad Hassan',
      email: 'orders@premiummeats.ae',
      phone: '+971-50-234-5678',
      leadTime: '1-2 days',
      paymentTerms: 'Net 15',
      creditLimit: 200000,
      outstanding: 72000
    },
    'Global Dairy Distributors': {
      code: 'VEN-003',
      contact: 'Sara Ibrahim',
      email: 'sara@globaldairy.ae',
      phone: '+971-50-345-6789',
      leadTime: '3-4 days',
      paymentTerms: 'Net 45',
      creditLimit: 100000,
      outstanding: 28000
    },
    'Spice Route Trading': {
      code: 'VEN-004',
      contact: 'Rajesh Kumar',
      email: 'sales@spiceroute.ae',
      phone: '+971-50-456-7890',
      leadTime: '1-2 days',
      paymentTerms: 'COD',
      creditLimit: 75000,
      outstanding: 0
    }
  };

  const [vendor, setVendor] = useState('');
  const [outlet, setOutlet] = useState('Main Kitchen');
  const [deliveryDate, setDeliveryDate] = useState(new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [shipToLocation, setShipToLocation] = useState('');
  const [reference, setReference] = useState('');
  const [vendorNotes, setVendorNotes] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('Net 30');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [allowPartialDelivery, setAllowPartialDelivery] = useState(true);
  const [roundToFullPacks, setRoundToFullPacks] = useState(false);
  const [showAddItemDrawer, setShowAddItemDrawer] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({});
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const [lines, setLines] = useState<LPOLine[]>([
    {
      id: 1,
      itemName: 'Fresh Tomatoes',
      itemCode: 'ITM-001',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      onHand: 25,
      purchaseUOM: 'KG',
      suggestedQty: 175,
      orderQty: 175,
      unitCost: 8,
      discount: 0,
      taxCode: 'VAT-5%',
      taxRate: 5,
      lineTotal: 1470,
      lastCost: 8,
      contractPrice: 7.8,
      requiresBatch: false,
      costVariance: 0
    },
    {
      id: 2,
      itemName: 'Chicken Breast',
      itemCode: 'ITM-011',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      onHand: 18,
      purchaseUOM: 'KG',
      suggestedQty: 102,
      orderQty: 100,
      unitCost: 36,
      discount: 0,
      taxCode: 'VAT-5%',
      taxRate: 5,
      lineTotal: 3780,
      lastCost: 35,
      contractPrice: 35,
      requiresBatch: true,
      costVariance: 2.86
    },
    {
      id: 3,
      itemName: 'Red Onions',
      itemCode: 'ITM-003',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      onHand: 30,
      purchaseUOM: 'KG',
      suggestedQty: 70,
      orderQty: 70,
      unitCost: 6,
      discount: 0,
      taxCode: 'VAT-5%',
      taxRate: 5,
      lineTotal: 441,
      lastCost: 6,
      requiresBatch: false,
      costVariance: 0
    }
  ]);

  const subtotal = lines.reduce((sum, line) => sum + (line.orderQty * line.unitCost), 0);
  const totalDiscount = lines.reduce((sum, line) => sum + ((line.orderQty * line.unitCost * line.discount) / 100), 0);
  const taxTotal = lines.reduce((sum, line) => {
    const lineSubtotal = line.orderQty * line.unitCost * (1 - line.discount / 100);
    return sum + (lineSubtotal * line.taxRate / 100);
  }, 0);
  const grandTotal = subtotal - totalDiscount + taxTotal;

  const vendorDetails = vendor ? vendorData[vendor] : null;

  const handleAddLine = () => {
    setShowAddItemDrawer(true);
  };

  const handleRemoveLine = (id: number) => {
    setLines(lines.filter(line => line.id !== id));
  };

  const handleUpdateQty = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const newLineTotal = qty * line.unitCost * (1 - line.discount / 100) * (1 + line.taxRate / 100);
        return { ...line, orderQty: qty, lineTotal: newLineTotal };
      }
      return line;
    }));
  };

  const handleUpdateCost = (id: number, cost: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const variance = line.lastCost > 0 ? ((cost - line.lastCost) / line.lastCost) * 100 : 0;
        const newLineTotal = line.orderQty * cost * (1 - line.discount / 100) * (1 + line.taxRate / 100);
        return { ...line, unitCost: cost, costVariance: variance, lineTotal: newLineTotal };
      }
      return line;
    }));
  };

  const handleUpdateDiscount = (id: number, discount: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const newLineTotal = line.orderQty * line.unitCost * (1 - discount / 100) * (1 + line.taxRate / 100);
        return { ...line, discount, lineTotal: newLineTotal };
      }
      return line;
    }));
  };

  const handleSaveDraft = () => {
    alert('✅ LPO Saved as Draft\n\nLPO No: LPO-2025-NEW-001\nVendor: ' + (vendor || 'Not selected') + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nYou can continue editing or submit for approval later.');
  };

  const handleSubmit = () => {
    if (!vendor) {
      alert('❌ Please select a vendor before submitting.');
      return;
    }
    if (lines.length === 0) {
      alert('❌ Please add at least one item before submitting.');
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

  const availableItems = [
    { id: 101, name: 'Carrots', code: 'ITM-005', onHand: 20, uom: 'KG', cost: 7, type: 'Ingredient' as const, suggested: 80 },
    { id: 102, name: 'Lamb Chops', code: 'ITM-013', onHand: 5, uom: 'KG', cost: 95, type: 'Ingredient' as const, suggested: 25 },
    { id: 103, name: 'Olive Oil', code: 'ITM-021', onHand: 15, uom: 'L', cost: 45, type: 'Ingredient' as const, suggested: 35 },
    { id: 104, name: 'Pizza Boxes 12"', code: 'PKG-001', onHand: 50, uom: 'PC', cost: 2.5, type: 'Packaging' as const, suggested: 200 },
    { id: 105, name: 'Aluminum Foil Roll', code: 'PKG-008', onHand: 8, uom: 'ROLL', cost: 18, type: 'Packaging' as const, suggested: 12 },
  ];

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0: Redesigned Sticky Header Bar (80px) */}
      <div className="min-h-[80px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-gradient-to-r from-white to-gray-50 flex-shrink-0 sticky top-0 z-20 shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 hover:bg-white rounded-lg transition-all shadow-sm border border-gray-200"
          >
            <ChevronRight className="w-5 h-5 text-gray-700 rotate-180" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#F59E0B] to-[#DC8A0A] rounded-lg flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">Create Purchase Order</h1>
              <p className="text-xs text-gray-500">LPO No: AUTO • {new Date().toLocaleDateString()}</p>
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
            <div className="text-xs text-gray-500">Total Amount</div>
            <div className="text-lg font-bold text-[#F59E0B]">AED {grandTotal.toLocaleString()}</div>
          </div>
          <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-xs text-blue-600">Status</div>
            <div className="text-sm font-semibold text-blue-900">Draft</div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button
            onClick={handleSaveDraft}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#F59E0B] to-[#DC8A0A] rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            Submit for Approval
          </button>
          <button className="p-2.5 hover:bg-white rounded-lg transition-all border border-gray-200 shadow-sm">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-[1800px] mx-auto p-4 sm:p-6">
          {/* Redesigned Header Section - Vendor & Key Details */}
          <div className="mb-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Primary Row: Vendor Selection */}
              <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Vendor - Enhanced with details card */}
                  <div className="lg:col-span-5">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Vendor <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={vendor}
                      onChange={(e) => {
                        setVendor(e.target.value);
                        if (e.target.value && vendorData[e.target.value]) {
                          setPaymentTerms(vendorData[e.target.value].paymentTerms);
                        }
                      }}
                      className="w-full px-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] bg-white transition-all"
                    >
                      <option value="">Select vendor...</option>
                      <option value="Fresh Farms Trading LLC">Fresh Farms Trading LLC</option>
                      <option value="Premium Meats & Poultry">Premium Meats & Poultry</option>
                      <option value="Global Dairy Distributors">Global Dairy Distributors</option>
                      <option value="Spice Route Trading">Spice Route Trading</option>
                    </select>
                    
                    {vendorDetails && (
                      <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-blue-600 font-medium">Code:</span>
                            <span className="ml-1 text-blue-900">{vendorDetails.code}</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Lead Time:</span>
                            <span className="ml-1 text-blue-900">{vendorDetails.leadTime}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-blue-600 font-medium">Contact:</span>
                            <span className="ml-1 text-blue-900">{vendorDetails.contact} • {vendorDetails.phone}</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Credit Limit:</span>
                            <span className="ml-1 text-blue-900 font-semibold">AED {vendorDetails.creditLimit.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Outstanding:</span>
                            <span className={`ml-1 font-semibold ${vendorDetails.outstanding > vendorDetails.creditLimit * 0.8 ? 'text-red-600' : 'text-green-600'}`}>
                              AED {vendorDetails.outstanding.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <button className="mt-2 text-xs text-[#F59E0B] hover:text-[#DC8A0A] font-semibold flex items-center gap-1 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                      Add New Vendor
                    </button>
                  </div>

                  {/* Outlet & Location Group */}
                  <div className="lg:col-span-4">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Outlet & Delivery Location <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      <select
                        value={outlet}
                        onChange={(e) => setOutlet(e.target.value)}
                        className="w-full px-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] bg-white transition-all"
                      >
                        <option>Main Kitchen</option>
                        <option>Branch Store A</option>
                        <option>Branch Store B</option>
                        <option>Central Warehouse</option>
                      </select>
                      <select
                        value={shipToLocation}
                        onChange={(e) => setShipToLocation(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                      >
                        <option value="">Ship-to location...</option>
                        <option>Main Store - Zone A</option>
                        <option>Cold Storage</option>
                        <option>Freezer</option>
                        <option>Bar Storage</option>
                        <option>Kitchen Store</option>
                      </select>
                    </div>
                  </div>

                  {/* Delivery Date & Reference */}
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Delivery & Reference
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={deliveryDate}
                          onChange={(e) => setDeliveryDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white transition-all"
                        />
                      </div>
                      <input
                        type="text"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        placeholder="Quote/Call reference..."
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                      />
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
                  <span className="text-sm font-semibold text-gray-700">Additional Details & Notes</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['additional'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['additional'] && (
                  <div className="px-4 sm:px-6 pb-6">
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                      <div className="xl:col-span-12">
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">
                          Notes to Vendor
                        </label>
                        <textarea
                          value={vendorNotes}
                          onChange={(e) => setVendorNotes(e.target.value)}
                          placeholder="Special instructions, delivery requirements, packaging preferences..."
                          rows={2}
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none bg-white"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Workspace - Redesigned Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Items Table - Full Width with Better Design */}
            <div className="xl:col-span-9">
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {/* Enhanced Table Header */}
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-black">Purchase Items</h3>
                    <span className="px-2.5 py-1 text-xs font-bold bg-[#F59E0B] text-dd-navy rounded-full whitespace-nowrap">
                      {lines.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search items..."
                        className="pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] w-56 bg-white"
                      />
                    </div>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Filter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAddLine}
                      className="px-4 py-2 text-sm font-semibold text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-all shadow-sm flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      Add Items
                    </button>
                  </div>
                </div>

                {/* Redesigned Table */}
                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="w-full min-w-[900px]">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide w-[320px] max-w-[calc(100vw-2rem)]">
                          <div className="flex items-center gap-1">
                            Item Details
                            <ArrowUpDown className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[100px]">
                          UOM
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[90px]">
                          Suggested
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[140px]">
                          <div className="flex items-center justify-center gap-1">
                            Order Qty
                            <Info className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[110px]">
                          Unit Price
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[90px]">
                          Disc %
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          Tax
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[130px]">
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
                              <div className="flex items-center gap-3 text-xs text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Package className="w-3 h-3" />
                                  On-hand: <span className="font-semibold text-black">{line.onHand}</span> {line.baseUOM}
                                </span>
                              </div>
                              {line.requiresBatch && (
                                <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                                  <AlertCircle className="w-3 h-3" />
                                  Batch tracking required
                                </span>
                              )}
                              {line.costVariance > 5 && (
                                <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded whitespace-nowrap">
                                  <TrendingUp className="w-3 h-3" />
                                  Cost variance +{line.costVariance.toFixed(1)}%
                                </span>
                              )}
                              {line.contractPrice && line.unitCost !== line.contractPrice && (
                                <span className="text-xs text-purple-600 font-medium bg-purple-50 px-2 py-0.5 rounded inline-block whitespace-nowrap">
                                  Contract price: AED {line.contractPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <select className="px-2 py-1.5 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white">
                              <option>{line.purchaseUOM}</option>
                            </select>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-sm font-semibold text-blue-600">{line.suggestedQty}</span>
                          </td>
                          <td className="px-3 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={() => handleUpdateQty(line.id, Math.max(0, line.orderQty - 1))}
                                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors border border-gray-200"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                value={line.orderQty}
                                onChange={(e) => handleUpdateQty(line.id, parseFloat(e.target.value) || 0)}
                                className="w-20 px-2 py-1.5 text-sm font-bold text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] bg-white"
                              />
                              <button
                                onClick={() => handleUpdateQty(line.id, line.orderQty + 1)}
                                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors border border-gray-200"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.unitCost}
                              onChange={(e) => handleUpdateCost(line.id, parseFloat(e.target.value) || 0)}
                              step="0.01"
                              className="w-full px-3 py-1.5 text-sm font-semibold text-right border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] bg-white"
                            />
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.discount}
                              onChange={(e) => handleUpdateDiscount(line.id, parseFloat(e.target.value) || 0)}
                              step="0.1"
                              className="w-full px-3 py-1.5 text-sm font-medium text-right border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                            />
                          </td>
                          <td className="px-3 py-4 text-center">
                            <select className="w-full px-2 py-1.5 text-xs font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white">
                              <option>{line.taxCode}</option>
                              <option>No Tax</option>
                              <option>VAT-0%</option>
                            </select>
                          </td>
                          <td className="px-3 py-4 text-right">
                            <span className="text-base font-bold text-black">
                              AED {line.lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <button
                              onClick={() => handleRemoveLine(line.id)}
                              className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
                            >
                              <Trash2 className="w-4 h-4 text-red-500 group-hover:text-red-700" />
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
                    <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                      <div className="flex items-center gap-3 max-2xl:flex-wrap">
                        <button
                          onClick={handleAddLine}
                          className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Add more items
                        </button>
                        <span className="text-gray-300">|</span>
                        <button className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                          Clear empty lines
                        </button>
                      </div>
                      <div className="flex items-center gap-6 max-2xl:flex-wrap">
                        <div className="text-sm">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="ml-2 font-semibold text-black">AED {subtotal.toLocaleString()}</span>
                        </div>
                        {totalDiscount > 0 && (
                          <div className="text-sm">
                            <span className="text-gray-600">Discount:</span>
                            <span className="ml-2 font-semibold text-green-600">- AED {totalDiscount.toLocaleString()}</span>
                          </div>
                        )}
                        <div className="text-sm">
                          <span className="text-gray-600">Tax:</span>
                          <span className="ml-2 font-semibold text-black">AED {taxTotal.toLocaleString()}</span>
                        </div>
                        <div className="pl-6 ml-6 border-l-2 border-gray-300">
                          <div className="text-xs text-gray-500 mb-0.5">Grand Total</div>
                          <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">AED {grandTotal.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Right Sidebar - Collapsible Sections */}
            <div className="xl:col-span-3 space-y-4">
              {/* Totals Summary - Always Visible */}
              <div className="bg-gradient-to-br from-[#F59E0B] to-[#DC8A0A] border-2 border-[#DC8A0A] rounded-xl shadow-lg p-5 text-white">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-wide flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Order Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-orange-100">Subtotal</span>
                    <span className="font-semibold">AED {subtotal.toLocaleString()}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-orange-100">Discounts</span>
                      <span className="font-semibold">- AED {totalDiscount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-orange-100">Tax (5%)</span>
                    <span className="font-semibold">AED {taxTotal.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t-2 border-orange-300 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase">Grand Total</span>
                    <span className="text-xl sm:text-2xl font-bold">AED {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Terms & Delivery - Collapsible */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleSection('terms')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors bg-gray-50"
                >
                  <span className="text-sm font-bold text-gray-900">Terms & Delivery</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['terms'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['terms'] && (
                  <div className="p-4 space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Payment Terms
                      </label>
                      <select
                        value={paymentTerms}
                        onChange={(e) => setPaymentTerms(e.target.value)}
                        className="w-full px-3 py-2 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                      >
                        <option>Net 7</option>
                        <option>Net 15</option>
                        <option>Net 30</option>
                        <option>Net 45</option>
                        <option>COD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Delivery Instructions
                      </label>
                      <textarea
                        value={deliveryInstructions}
                        onChange={(e) => setDeliveryInstructions(e.target.value)}
                        placeholder="Time window, handling notes..."
                        rows={2}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none bg-white"
                      />
                    </div>
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Allow Partial Delivery</span>
                        <button
                          onClick={() => setAllowPartialDelivery(!allowPartialDelivery)}
                          className={`relative w-11 h-6 rounded-full transition-colors ${
                            allowPartialDelivery ? 'bg-[#F59E0B]' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform shadow-md ${
                              allowPartialDelivery ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Round to Full Packs</span>
                        <button
                          onClick={() => setRoundToFullPacks(!roundToFullPacks)}
                          className={`relative w-11 h-6 rounded-full transition-colors ${
                            roundToFullPacks ? 'bg-[#F59E0B]' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform shadow-md ${
                              roundToFullPacks ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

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
                  <div className="p-4">
                    <button className="w-full px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Files
                    </button>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Quotations, emails, PDFs, images
                    </p>
                  </div>
                )}
              </div>

              {/* Approval Workflow - Enhanced */}
              <div className="bg-white border-2 border-amber-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-amber-50 border-b-2 border-amber-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-amber-900">Approval Required</span>
                    <span className="px-2.5 py-1 text-xs font-bold bg-amber-500 text-white rounded-full whitespace-nowrap">
                      Yes
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Approver
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-900">Manager - Operations</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Justification Comment <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      placeholder="Reason for purchase, urgency level..."
                      rows={2}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Budget Impact */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-purple-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Budget Impact
                </h3>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-700 font-medium">This Month Spent</span>
                    <span className="font-bold text-purple-900">AED 125,890</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-purple-700 font-medium">Monthly Budget</span>
                    <span className="font-bold text-purple-900">AED 200,000</span>
                  </div>
                  <div className="w-full bg-purple-200 rounded-full h-3 mt-2 overflow-hidden shadow-inner">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-700 h-3 rounded-full shadow-sm" style={{ width: '62.9%' }}></div>
                  </div>
                  <div className="text-xs text-purple-700 text-center font-semibold pt-1">
                    62.9% utilized • AED 74,110 remaining
                  </div>
                  {grandTotal > 74110 && (
                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 text-xs text-red-700 font-semibold">
                        <AlertTriangle className="w-3 h-3" />
                        This order exceeds remaining budget
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    disabled
                    className="w-full px-3 py-2.5 text-sm font-semibold text-gray-400 bg-gray-50 border border-gray-200 rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send to Vendor
                  </button>
                  <button
                    disabled
                    className="w-full px-3 py-2.5 text-sm font-semibold text-gray-400 bg-gray-50 border border-gray-200 rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    Print PDF
                  </button>
                  <button
                    disabled
                    className="w-full px-3 py-2.5 text-sm font-semibold text-gray-400 bg-gray-50 border border-gray-200 rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Package className="w-4 h-4" />
                    Create GRN
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-3 text-center italic">
                  Available after approval
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Add Item Drawer */}
      {showAddItemDrawer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-end backdrop-blur-sm">
          <div className="w-[580px] h-full bg-white shadow-2xl flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="min-h-[72px] px-4 sm:px-6 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white gap-x-4 gap-y-2 py-2 flex-shrink-0">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-black">Add Items to LPO</h2>
                <p className="text-xs text-gray-500 mt-0.5">Search and select items to add</p>
              </div>
              <button
                onClick={() => setShowAddItemDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Search & Filters */}
            <div className="p-4 sm:p-6 border-b border-gray-200 bg-gray-50">
              <div className="relative mb-3">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, code, or barcode..."
                  className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] font-medium"
                />
              </div>
              <div className="flex gap-2">
                <select className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white min-w-0">
                  <option>All Categories</option>
                  <option>Ingredients</option>
                  <option>Packaging</option>
                  <option>Services</option>
                </select>
                <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2 whitespace-nowrap">
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-2">
                {availableItems.map((item) => {
                  const isSelected = selectedItems.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedItems(prev =>
                          prev.includes(item.id)
                            ? prev.filter(id => id !== item.id)
                            : [...prev, item.id]
                        );
                      }}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#F59E0B] bg-orange-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                              isSelected ? 'bg-[#F59E0B] border-[#F59E0B]' : 'border-gray-300'
                            }`}>
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <div className="text-sm font-semibold text-black">{item.name}</div>
                          </div>
                          <div className="flex items-center gap-2 ml-7">
                            <span className="text-xs text-gray-500 font-medium">{item.code}</span>
                            <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-semibold rounded border ${itemTypeColors[item.type]}`}>
                              {item.type}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1.5 ml-7 flex items-center gap-3 max-sm:flex-wrap">
                            <span>On-hand: <span className="font-semibold text-black">{item.onHand}</span> {item.uom}</span>
                            <span>•</span>
                            <span className="text-blue-600 font-medium">Suggested: {item.suggested}</span>
                          </div>
                        </div>
                        <div className="text-right ml-3">
                          <div className="text-sm font-bold text-black">AED {item.cost}</div>
                          <div className="text-xs text-gray-500">Last cost</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="min-h-[80px] px-4 sm:px-6 flex items-center justify-between border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
              <div className="text-sm">
                <span className="text-gray-600">Selected:</span>
                <span className="ml-2 font-bold text-[#F59E0B]">{selectedItems.length} items</span>
              </div>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <button
                  onClick={() => setShowAddItemDrawer(false)}
                  className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (selectedItems.length > 0) {
                      alert(`Adding ${selectedItems.length} items to LPO`);
                      setSelectedItems([]);
                      setShowAddItemDrawer(false);
                    }
                  }}
                  disabled={selectedItems.length === 0}
                  className={`whitespace-nowrap px-6 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center gap-2 ${
                    selectedItems.length > 0
                      ? 'text-dd-navy bg-[#F59E0B] hover:bg-[#DC8A0A] shadow-md'
                      : 'text-gray-400 bg-gray-200 cursor-not-allowed'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  Add {selectedItems.length > 0 ? selectedItems.length : ''} Selected
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg border border-gray-200 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h2 className="text-lg font-bold text-black flex items-center gap-2">
                <Send className="w-5 h-5 text-[#F59E0B]" />
                Submit for Approval
              </h2>
              <p className="text-xs text-gray-500 mt-1">Review and confirm before submission</p>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4">
              {/* Summary Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Order Summary
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Vendor:</span>
                    <span className="font-semibold text-blue-900">{vendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Items:</span>
                    <span className="font-semibold text-blue-900">{lines.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Delivery Date:</span>
                    <span className="font-semibold text-blue-900">{new Date(deliveryDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t-2 border-blue-300">
                    <span className="text-blue-700 font-bold">Total:</span>
                    <span className="font-bold text-blue-900 text-lg">AED {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Checklist */}
              <div>
                <h3 className="text-sm font-bold text-black mb-2">Pre-submission Checklist</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Vendor selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Items added ({lines.length})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Delivery date set</span>
                  </div>
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Justification Comment <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Explain the reason for this purchase, urgency level, and any special requirements..."
                  rows={3}
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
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
                  alert('✅ LPO Submitted for Approval\n\nLPO No: LPO-2025-NEW-001\nVendor: ' + vendor + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nThe approver will be notified via email and push notification.');
                  setShowSubmitModal(false);
                  onBack();
                }}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#F59E0B] to-[#DC8A0A] rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
