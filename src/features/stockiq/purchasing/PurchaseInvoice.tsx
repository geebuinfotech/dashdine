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
  CreditCard,
  FileCheck,
  ListChecks,
  Minus,
  Save,
  Eye,
  Calculator,
  TrendingDown,
  Users,
  Briefcase,
  Anchor,
  Truck,
  Scale
} from 'lucide-react';

interface PurchaseInvoiceProps {
  onBack: () => void;
}

interface InvoiceLine {
  id: number;
  sourceType: 'LPO' | 'GRN' | 'Manual';
  sourceDoc: string;
  itemName: string;
  itemCode: string;
  itemType: 'Ingredient' | 'Packaging' | 'Service';
  baseUOM: string;
  purchaseUOM: string;
  quantity: number;
  unitPrice: number;  // Base unit price from supplier
  discount: number;  // Discount percentage
  discountAmount: number;  // Calculated discount amount
  netUnitCost: number;  // Unit price after discount
  allocatedLandedPerUnit: number;  // Allocated landed cost per unit
  finalUnitCost: number;  // Net + Landed (feeds inventory)
  taxRate: number;
  taxAmount: number;
  lineTotal: number;  // Final amount for this line
  grnDate?: string;
  batchNo?: string;
  expiryDate?: string;
}

interface LinkedDocument {
  type: 'LPO' | 'GRN';
  docNo: string;
  date: string;
  items: number;
  value: number;
}

export default function PurchaseInvoice({ onBack }: PurchaseInvoiceProps) {
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [supplierInvoiceNo, setSupplierInvoiceNo] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('30');
  const [dueDate, setDueDate] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [remarks, setRemarks] = useState('');
  const [showLPOGRNSelector, setShowLPOGRNSelector] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLinkedDocs, setSelectedLinkedDocs] = useState<string[]>([]);
  
  // Landed Cost state - capitalizes to inventory
  const [landedCosts, setLandedCosts] = useState({
    freight: 0,
    insurance: 0,
    customsDuty: 0,
    handling: 0
  });
  const [landedCostAllocationMethod, setLandedCostAllocationMethod] = useState<'value' | 'quantity' | 'weight' | 'volume'>('value');
  
  // Tax handling
  const [taxTreatment, setTaxTreatment] = useState<'recoverable' | 'non-recoverable'>('recoverable');

  // Mock vendor data
  const vendors = [
    { id: 'VEN-001', name: 'Fresh Farms Trading LLC', code: 'VEN-001', contact: 'Ahmed Al Mansoori', phone: '+971-50-123-4567', terms: '30', currency: 'AED' },
    { id: 'VEN-002', name: 'Premium Meats & Poultry', code: 'VEN-002', contact: 'Mohammad Hassan', phone: '+971-50-234-5678', terms: '15', currency: 'AED' },
    { id: 'VEN-003', name: 'Global Dairy Distributors', code: 'VEN-003', contact: 'Sara Ibrahim', phone: '+971-50-345-6789', terms: '45', currency: 'AED' }
  ];

  const selectedVendorDetails = vendors.find(v => v.id === selectedVendor);

  // Mock available LPOs and GRNs
  const availableLPOs = [
    { type: 'LPO' as const, docNo: 'LPO-2025-0089', date: '2025-01-08', vendor: 'VEN-001', items: 12, value: 15680, status: 'Approved' },
    { type: 'LPO' as const, docNo: 'LPO-2025-0087', date: '2025-01-07', vendor: 'VEN-001', items: 8, value: 12340, status: 'Approved' },
    { type: 'LPO' as const, docNo: 'LPO-2025-0090', date: '2025-01-09', vendor: 'VEN-002', items: 6, value: 8920, status: 'Approved' }
  ];

  const availableGRNs = [
    { type: 'GRN' as const, docNo: 'GRN-2025-0142', date: '2025-01-11', vendor: 'VEN-001', items: 12, value: 15680, status: 'Posted', lpoRef: 'LPO-2025-0089' },
    { type: 'GRN' as const, docNo: 'GRN-2025-0143', date: '2025-01-11', vendor: 'VEN-001', items: 8, value: 12340, status: 'Posted', lpoRef: 'LPO-2025-0087' },
    { type: 'GRN' as const, docNo: 'GRN-2025-0144', date: '2025-01-12', vendor: 'VEN-002', items: 6, value: 8920, status: 'Posted', lpoRef: 'LPO-2025-0090' }
  ];

  // Mock linked documents
  const [linkedDocs, setLinkedDocs] = useState<LinkedDocument[]>([
    { type: 'GRN', docNo: 'GRN-2025-0142', date: '2025-01-11', items: 12, value: 15680 },
    { type: 'GRN', docNo: 'GRN-2025-0143', date: '2025-01-11', items: 8, value: 12340 }
  ]);

  // Mock invoice lines - consolidated from multiple GRNs
  const [lines, setLines] = useState<InvoiceLine[]>([
    {
      id: 1,
      sourceType: 'GRN',
      sourceDoc: 'GRN-2025-0142',
      itemName: 'Fresh Tomatoes',
      itemCode: 'ITM-001',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      quantity: 165,
      unitPrice: 8.00,
      discount: 0,
      discountAmount: 0,
      netUnitCost: 8.00,
      allocatedLandedPerUnit: 0,
      finalUnitCost: 8.00,
      taxRate: 5,
      taxAmount: 66,
      lineTotal: 1386,
      grnDate: '2025-01-11',
      batchNo: 'TOM-2025-014',
      expiryDate: '2025-01-20'
    },
    {
      id: 2,
      sourceType: 'GRN',
      sourceDoc: 'GRN-2025-0142',
      itemName: 'Chicken Breast',
      itemCode: 'ITM-011',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      quantity: 100,
      unitPrice: 36.00,
      discount: 2,
      discountAmount: 72,
      netUnitCost: 35.28,
      allocatedLandedPerUnit: 0,
      finalUnitCost: 35.28,
      taxRate: 5,
      taxAmount: 176.40,
      lineTotal: 3780,
      grnDate: '2025-01-11',
      batchNo: 'CHK-2025-089',
      expiryDate: '2025-01-16'
    },
    {
      id: 3,
      sourceType: 'GRN',
      sourceDoc: 'GRN-2025-0143',
      itemName: 'Red Onions',
      itemCode: 'ITM-003',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      quantity: 75,
      unitPrice: 6.00,
      discount: 0,
      discountAmount: 0,
      netUnitCost: 6.00,
      allocatedLandedPerUnit: 0,
      finalUnitCost: 6.00,
      taxRate: 5,
      taxAmount: 22.50,
      lineTotal: 472.50,
      grnDate: '2025-01-11',
      batchNo: 'ONI-2025-043'
    },
    {
      id: 4,
      sourceType: 'GRN',
      sourceDoc: 'GRN-2025-0143',
      itemName: 'Fresh Basil',
      itemCode: 'ITM-005',
      itemType: 'Ingredient',
      baseUOM: 'KG',
      purchaseUOM: 'KG',
      quantity: 15,
      unitPrice: 22.50,
      discount: 0,
      discountAmount: 0,
      netUnitCost: 22.50,
      allocatedLandedPerUnit: 0,
      finalUnitCost: 22.50,
      taxRate: 5,
      taxAmount: 16.88,
      lineTotal: 354.38,
      grnDate: '2025-01-11',
      batchNo: 'BSL-2025-003',
      expiryDate: '2025-01-18'
    }
  ]);

  // Invoice Calculations
  const subtotal = lines.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
  const totalDiscount = lines.reduce((sum, line) => sum + line.discountAmount, 0);
  const netAmount = subtotal - totalDiscount;
  
  // Landed Cost Calculations
  const totalLandedCost = landedCosts.freight + landedCosts.insurance + landedCosts.customsDuty + landedCosts.handling;
  const allocatedLandedCost = lines.reduce((sum, line) => sum + (line.allocatedLandedPerUnit * line.quantity), 0);
  const unallocatedLandedCost = totalLandedCost - allocatedLandedCost;
  
  // Tax Calculations
  const totalTax = lines.reduce((sum, line) => sum + line.taxAmount, 0);
  
  // Grand Total = Net Amount + Landed Costs + Tax (if non-recoverable)
  const grandTotal = netAmount + totalLandedCost + (taxTreatment === 'non-recoverable' ? totalTax : 0);
  
  // Total inventory value (what goes to balance sheet)
  const totalInventoryValue = lines.reduce((sum, line) => 
    sum + (line.finalUnitCost * line.quantity), 0
  );

  const handleUpdateQuantity = (id: number, qty: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const lineSubtotal = qty * line.unitPrice;
        const discAmt = lineSubtotal * (line.discount / 100);
        const netUnitCost = line.unitPrice * (1 - line.discount / 100);
        const finalUnitCost = netUnitCost + line.allocatedLandedPerUnit;
        const netAmount = qty * netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + (line.allocatedLandedPerUnit * qty) + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return { 
          ...line, 
          quantity: qty,
          discountAmount: discAmt,
          netUnitCost,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      }
      return line;
    }));
  };

  const handleUpdateUnitPrice = (id: number, price: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const lineSubtotal = line.quantity * price;
        const discAmt = lineSubtotal * (line.discount / 100);
        const netUnitCost = price * (1 - line.discount / 100);
        const finalUnitCost = netUnitCost + line.allocatedLandedPerUnit;
        const netAmount = line.quantity * netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + (line.allocatedLandedPerUnit * line.quantity) + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return { 
          ...line, 
          unitPrice: price,
          discountAmount: discAmt,
          netUnitCost,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      }
      return line;
    }));
  };

  const handleUpdateDiscount = (id: number, disc: number) => {
    setLines(lines.map(line => {
      if (line.id === id) {
        const lineSubtotal = line.quantity * line.unitPrice;
        const discAmt = lineSubtotal * (disc / 100);
        const netUnitCost = line.unitPrice * (1 - disc / 100);
        const finalUnitCost = netUnitCost + line.allocatedLandedPerUnit;
        const netAmount = line.quantity * netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + (line.allocatedLandedPerUnit * line.quantity) + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return { 
          ...line, 
          discount: disc,
          discountAmount: discAmt,
          netUnitCost,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      }
      return line;
    }));
  };

  const handleRemoveLine = (id: number) => {
    setLines(lines.filter(line => line.id !== id));
  };

  const handleAllocateLandedCost = () => {
    if (totalLandedCost === 0) {
      alert('❌ No landed costs to allocate. Please enter landed cost amounts first.');
      return;
    }

    if (lines.length === 0) {
      alert('❌ No line items to allocate landed costs to.');
      return;
    }

    let updatedLines = [...lines];

    if (landedCostAllocationMethod === 'value') {
      // Allocate by line net value proportion
      const totalLineValue = lines.reduce((sum, line) => sum + (line.netUnitCost * line.quantity), 0);
      updatedLines = lines.map(line => {
        const lineValue = line.netUnitCost * line.quantity;
        const allocatedLandedTotal = (lineValue / totalLineValue) * totalLandedCost;
        const allocatedLandedPerUnit = allocatedLandedTotal / line.quantity;
        const finalUnitCost = line.netUnitCost + allocatedLandedPerUnit;
        const netAmount = line.quantity * line.netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + allocatedLandedTotal + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return {
          ...line,
          allocatedLandedPerUnit,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      });
    } else if (landedCostAllocationMethod === 'quantity') {
      // Allocate by quantity proportion
      const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
      updatedLines = lines.map(line => {
        const allocatedLandedTotal = (line.quantity / totalQuantity) * totalLandedCost;
        const allocatedLandedPerUnit = allocatedLandedTotal / line.quantity;
        const finalUnitCost = line.netUnitCost + allocatedLandedPerUnit;
        const netAmount = line.quantity * line.netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + allocatedLandedTotal + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return {
          ...line,
          allocatedLandedPerUnit,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      });
    } else if (landedCostAllocationMethod === 'weight') {
      // For weight-based, assume 1:1 with quantity for now (could be enhanced with actual weight data)
      const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
      updatedLines = lines.map(line => {
        const allocatedLandedTotal = (line.quantity / totalQuantity) * totalLandedCost;
        const allocatedLandedPerUnit = allocatedLandedTotal / line.quantity;
        const finalUnitCost = line.netUnitCost + allocatedLandedPerUnit;
        const netAmount = line.quantity * line.netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + allocatedLandedTotal + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return {
          ...line,
          allocatedLandedPerUnit,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      });
    } else if (landedCostAllocationMethod === 'volume') {
      // For volume-based, assume 1:1 with quantity for now (could be enhanced with actual volume data)
      const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
      updatedLines = lines.map(line => {
        const allocatedLandedTotal = (line.quantity / totalQuantity) * totalLandedCost;
        const allocatedLandedPerUnit = allocatedLandedTotal / line.quantity;
        const finalUnitCost = line.netUnitCost + allocatedLandedPerUnit;
        const netAmount = line.quantity * line.netUnitCost;
        const taxAmt = netAmount * (line.taxRate / 100);
        const total = netAmount + allocatedLandedTotal + (taxTreatment === 'non-recoverable' ? taxAmt : 0);
        return {
          ...line,
          allocatedLandedPerUnit,
          finalUnitCost,
          taxAmount: taxAmt,
          lineTotal: total
        };
      });
    }

    setLines(updatedLines);
    alert('✅ Landed Cost Allocated Successfully!\n\nMethod: ' + landedCostAllocationMethod + '\nTotal Landed Cost: AED ' + totalLandedCost.toLocaleString() + '\nAllocated to ' + lines.length + ' line items\n\n✓ Landed cost is capitalized to inventory value\n✓ Final Unit Cost updated for FIFO/Avg costing\n✓ Feeds inventory valuation and COGS');
  };

  const handleLinkDocuments = () => {
    // Add logic to pull items from selected LPOs/GRNs
    setShowLPOGRNSelector(false);
    alert('✅ Documents linked successfully!\n\n' + selectedLinkedDocs.length + ' document(s) linked to this invoice.');
  };

  const handleSaveDraft = () => {
    alert('✅ Purchase Invoice Saved as Draft\n\nInvoice No: INV-2025-NEW-001\nVendor: ' + (selectedVendorDetails?.name || 'Not selected') + '\nSupplier Invoice: ' + supplierInvoiceNo + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nYou can continue editing or submit for approval later.');
  };

  const handleSubmit = () => {
    if (!selectedVendor) {
      alert('❌ Please select a vendor before submitting.');
      return;
    }
    if (!supplierInvoiceNo) {
      alert('❌ Please enter the supplier invoice number.');
      return;
    }
    if (lines.length === 0) {
      alert('❌ No invoice lines to process.');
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

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Enhanced Sticky Header Bar */}
      <div className="min-h-[80px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-gradient-to-r from-white to-gray-50 flex-shrink-0 sticky top-0 z-20 shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 hover:bg-white rounded-lg transition-all shadow-sm border border-gray-200"
          >
            <ChevronRight className="w-5 h-5 text-gray-700 rotate-180" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-md">
              <Receipt className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">Purchase Invoice</h1>
              <p className="text-xs text-gray-500">Invoice No: AUTO • {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Center Quick Stats */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="text-xs text-gray-500">Line Items</div>
            <div className="text-lg font-bold text-black">{lines.length}</div>
          </div>
          <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="text-xs text-gray-500">Linked Docs</div>
            <div className="text-lg font-bold text-blue-600">{linkedDocs.length}</div>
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
            <Save className="w-4 h-4 inline mr-2" />
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            Submit Invoice
          </button>
          <button className="p-2.5 hover:bg-white rounded-lg transition-all border border-gray-200 shadow-sm">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-[1800px] mx-auto p-4 sm:p-6">
          {/* Header Section - Vendor & Invoice Details */}
          <div className="mb-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Primary Row: Vendor Selection & Invoice Details */}
              <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Vendor Selection - Enhanced */}
                  <div className="lg:col-span-5">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Vendor / Supplier <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={selectedVendor}
                        onChange={(e) => {
                          setSelectedVendor(e.target.value);
                          const vendor = vendors.find(v => v.id === e.target.value);
                          if (vendor) {
                            setPaymentTerms(vendor.terms);
                            // Calculate due date
                            const due = new Date();
                            due.setDate(due.getDate() + parseInt(vendor.terms));
                            setDueDate(due.toISOString().split('T')[0]);
                          }
                        }}
                        className="w-full px-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-all appearance-none"
                      >
                        <option value="">Select vendor...</option>
                        {vendors.map(vendor => (
                          <option key={vendor.id} value={vendor.id}>
                            {vendor.name} ({vendor.code})
                          </option>
                        ))}
                      </select>
                      <Building2 className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    
                    {selectedVendorDetails && (
                      <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-blue-600 font-medium">Contact:</span>
                            <span className="ml-1 text-blue-900">{selectedVendorDetails.contact}</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Phone:</span>
                            <span className="ml-1 text-blue-900">{selectedVendorDetails.phone}</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Terms:</span>
                            <span className="ml-1 text-blue-900 font-semibold">{selectedVendorDetails.terms} days</span>
                          </div>
                          <div>
                            <span className="text-blue-600 font-medium">Currency:</span>
                            <span className="ml-1 text-blue-900 font-semibold">{selectedVendorDetails.currency}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Supplier Invoice Details */}
                  <div className="lg:col-span-4">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Supplier Invoice No. <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <FileText className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={supplierInvoiceNo}
                          onChange={(e) => setSupplierInvoiceNo(e.target.value)}
                          placeholder="Enter supplier invoice number..."
                          className="w-full pl-10 pr-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                        />
                      </div>
                      <input
                        type="text"
                        value={referenceNo}
                        onChange={(e) => setReferenceNo(e.target.value)}
                        placeholder="Internal reference (optional)..."
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                  </div>

                  {/* Invoice Date & Payment Terms */}
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Invoice & Due Date
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={invoiceDate}
                          onChange={(e) => setInvoiceDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                        />
                      </div>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Linked Documents Section */}
              <div className="border-b border-gray-200 bg-white">
                <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <Link2 className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-bold text-gray-900">Linked Documents</span>
                    <span className="px-2 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full whitespace-nowrap">
                      {linkedDocs.length}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowLPOGRNSelector(true)}
                    className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Link LPO/GRN
                  </button>
                </div>
                
                {linkedDocs.length > 0 && (
                  <div className="px-4 sm:px-6 pb-4">
                    <div className="flex flex-wrap gap-2">
                      {linkedDocs.map((doc, idx) => (
                        <div key={idx} className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
                          <div className={`w-6 h-6 rounded flex items-center justify-center ${
                            doc.type === 'LPO' ? 'bg-purple-100' : 'bg-teal-100'
                          }`}>
                            {doc.type === 'LPO' ? (
                              <FileText className="w-3.5 h-3.5 text-purple-600" />
                            ) : (
                              <Package className="w-3.5 h-3.5 text-teal-600" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-blue-900">{doc.docNo}</div>
                            <div className="text-xs text-blue-600">{doc.items} items • AED {doc.value.toLocaleString()}</div>
                          </div>
                          <button 
                            onClick={() => setLinkedDocs(linkedDocs.filter((_, i) => i !== idx))}
                            className="p-1 hover:bg-blue-200 rounded transition-colors"
                          >
                            <X className="w-3.5 h-3.5 text-blue-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Remarks - Collapsible */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('remarks')}
                  className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-gray-700">Invoice Notes & Remarks</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['remarks'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['remarks'] && (
                  <div className="px-4 sm:px-6 pb-4">
                    <textarea
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Add any notes about this invoice, payment instructions, special terms, etc..."
                      rows={2}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Invoice Line Items Table */}
            <div className="xl:col-span-9">
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {/* Enhanced Table Header */}
                <div className="min-h-[64px] px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-black">Invoice Line Items</h3>
                    <span className="px-2.5 py-1 text-xs font-bold bg-blue-600 text-white rounded-full whitespace-nowrap">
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
                        className="pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 bg-white"
                      />
                    </div>
                    <button className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap">
                      <Plus className="w-4 h-4 inline mr-1" />
                      Add Line
                    </button>
                  </div>
                </div>

                {/* Redesigned Table */}
                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="w-full min-w-[1100px]">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide w-[260px]">
                          Item Details
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[70px]">
                          UOM
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[90px]">
                          Qty
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[110px]">
                          Unit Price<br/><span className="text-gray-500 font-normal">(Base)</span>
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[80px]">
                          Disc %
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide w-[110px]">
                          Net Cost<br/><span className="text-gray-500 font-normal">(After Disc)</span>
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-amber-700 uppercase tracking-wide w-[110px]">
                          Landed/Unit<br/><span className="text-amber-600 font-normal">(Allocated)</span>
                        </th>
                        <th className="px-3 py-3.5 text-right text-xs font-bold text-green-700 uppercase tracking-wide w-[120px] bg-green-50">
                          Final Cost<br/><span className="text-green-600 font-normal">(Inventory)</span>
                        </th>
                        <th className="px-3 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide w-[70px]">
                          Tax %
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
                              <div className="flex items-center gap-2">
                                <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${
                                  line.sourceType === 'GRN' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 
                                  line.sourceType === 'LPO' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 
                                  'bg-gray-100 text-gray-700 border border-gray-200'
                                }`}>
                                  {line.sourceDoc}
                                </span>
                                {line.grnDate && (
                                  <span className="text-xs text-gray-500">GRN: {line.grnDate}</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="text-sm font-semibold text-gray-700">{line.purchaseUOM}</span>
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.quantity}
                              onChange={(e) => handleUpdateQuantity(line.id, parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1.5 text-sm font-bold text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            />
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.unitPrice}
                              onChange={(e) => handleUpdateUnitPrice(line.id, parseFloat(e.target.value) || 0)}
                              step="0.01"
                              className="w-full px-2 py-1.5 text-sm font-semibold text-right border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            />
                          </td>
                          <td className="px-3 py-4">
                            <input
                              type="number"
                              value={line.discount}
                              onChange={(e) => handleUpdateDiscount(line.id, parseFloat(e.target.value) || 0)}
                              step="0.01"
                              className="w-full px-2 py-1.5 text-sm font-semibold text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                            />
                          </td>
                          <td className="px-3 py-4 text-right">
                            <div className="text-sm font-bold text-gray-900">
                              {line.netUnitCost.toFixed(3)}
                            </div>
                            {line.discount > 0 && (
                              <div className="text-xs text-gray-500">
                                -{line.discount}%
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-4 text-right">
                            <div className="text-sm font-bold text-amber-700">
                              {line.allocatedLandedPerUnit.toFixed(3)}
                            </div>
                            {line.allocatedLandedPerUnit > 0 && (
                              <div className="text-xs text-amber-600">
                                +{((line.allocatedLandedPerUnit / line.netUnitCost) * 100).toFixed(1)}%
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-4 text-right bg-green-50">
                            <div className="text-sm font-bold text-green-800">
                              {line.finalUnitCost.toFixed(3)}
                            </div>
                            <div className="text-xs text-green-600 font-medium">
                              ✓ To Inv
                            </div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="text-sm font-semibold text-gray-700">{line.taxRate}%</span>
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
                              <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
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
                    <div className="flex items-center justify-end">
                      <div className="space-y-2 w-[500px] max-w-[calc(100vw-2rem)]">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Subtotal (Unit Prices):</span>
                          <span className="font-semibold text-black">AED {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                        {totalDiscount > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Total Discount:</span>
                            <span className="font-semibold text-amber-600">- AED {totalDiscount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Net Amount (After Disc):</span>
                          <span className="font-semibold text-black">AED {netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                        {totalLandedCost > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Landed Costs (Allocated):</span>
                            <span className="font-semibold text-amber-600">+ AED {totalLandedCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Tax (VAT {taxTreatment === 'recoverable' ? '- Recoverable' : '- Non-Recoverable'}):</span>
                          <span className={`font-semibold ${taxTreatment === 'recoverable' ? 'text-blue-600' : 'text-red-600'}`}>
                            {taxTreatment === 'recoverable' ? '' : '+ '}AED {totalTax.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="pt-2 border-t-2 border-gray-300 flex items-center justify-between">
                          <span className="text-base font-bold text-gray-900">Invoice Total:</span>
                          <span className="text-xl sm:text-2xl font-bold text-blue-600">AED {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                        {totalLandedCost > 0 && (
                          <div className="pt-2 border-t border-green-300 bg-green-50 -mx-4 px-4 py-2 rounded flex items-center justify-between">
                            <span className="text-sm font-bold text-green-800">Total Inventory Value (Balance Sheet):</span>
                            <span className="text-lg font-bold text-green-700">AED {totalInventoryValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Right Sidebar */}
            <div className="xl:col-span-3 space-y-4">
              {/* Totals Summary */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 border-2 border-blue-800 rounded-xl shadow-lg p-5 text-white">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-wide flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Invoice Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-100">Subtotal</span>
                    <span className="font-semibold">AED {subtotal.toLocaleString()}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-100">Discount</span>
                      <span className="font-semibold text-amber-200">- AED {totalDiscount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-100">Net Amount</span>
                    <span className="font-semibold">AED {netAmount.toLocaleString()}</span>
                  </div>
                  {totalLandedCost > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-100">Landed Costs</span>
                      <span className="font-semibold text-amber-200">AED {totalLandedCost.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-100">Tax (VAT)</span>
                    <span className="font-semibold">AED {totalTax.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t-2 border-blue-500 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase">Total Amount</span>
                    <span className="text-xl sm:text-2xl font-bold">AED {grandTotal.toLocaleString()}</span>
                  </div>
                  {totalLandedCost > 0 && (
                    <div className="pt-2 border-t border-green-400">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-green-200">Inventory Value</span>
                        <span className="font-bold text-green-100">AED {totalInventoryValue.toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Terms */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  Payment Terms
                </h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Payment Terms</div>
                    <div className="text-sm font-bold text-black">{paymentTerms} Days Net</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Due Date</div>
                    <div className="text-sm font-bold text-black">{dueDate || 'Not set'}</div>
                  </div>
                  <div className={`rounded-lg p-3 ${
                    dueDate && new Date(dueDate) < new Date() 
                      ? 'bg-red-50 border border-red-200' 
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <div className="text-xs font-medium mb-1">
                      {dueDate && new Date(dueDate) < new Date() ? 'Overdue' : 'Status'}
                    </div>
                    <div className="text-sm font-bold">
                      {dueDate && new Date(dueDate) < new Date() 
                        ? <span className="text-red-700">Payment Overdue!</span>
                        : <span className="text-green-700">On Time</span>
                      }
                    </div>
                  </div>
                </div>
              </div>

              {/* Landed Cost Allocation */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleSection('landedCost')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors bg-gradient-to-r from-amber-50 to-white border-b border-gray-200"
                >
                  <div className="flex items-center gap-2">
                    <Anchor className="w-4 h-4 text-amber-600" />
                    <span className="text-sm font-bold text-black">Landed Costs</span>
                    {totalLandedCost > 0 && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-amber-600 text-white rounded-full whitespace-nowrap">
                        AED {totalLandedCost.toFixed(0)}
                      </span>
                    )}
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${collapsedSections['landedCost'] ? '' : 'rotate-180'}`} />
                </button>
                
                {!collapsedSections['landedCost'] && (
                  <div className="p-4 space-y-3">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-green-800">
                          <strong>Landed Costs</strong> are logistics/additional costs (freight, insurance, customs) that are <strong>capitalized to inventory</strong> and feed into FIFO/Average costing.
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                        <Truck className="w-3 h-3" />
                        FREIGHT / SHIPPING
                      </label>
                      <div className="relative">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          value={landedCosts.freight}
                          onChange={(e) => setLandedCosts({...landedCosts, freight: parseFloat(e.target.value) || 0})}
                          step="0.01"
                          placeholder="0.00"
                          className="w-full pl-8 pr-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        INSURANCE
                      </label>
                      <div className="relative">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          value={landedCosts.insurance}
                          onChange={(e) => setLandedCosts({...landedCosts, insurance: parseFloat(e.target.value) || 0})}
                          step="0.01"
                          placeholder="0.00"
                          className="w-full pl-8 pr-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">CUSTOMS DUTY</label>
                      <div className="relative">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          value={landedCosts.customsDuty}
                          onChange={(e) => setLandedCosts({...landedCosts, customsDuty: parseFloat(e.target.value) || 0})}
                          step="0.01"
                          placeholder="0.00"
                          className="w-full pl-8 pr-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">HANDLING / OTHER</label>
                      <div className="relative">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          value={landedCosts.handling}
                          onChange={(e) => setLandedCosts({...landedCosts, handling: parseFloat(e.target.value) || 0})}
                          step="0.01"
                          placeholder="0.00"
                          className="w-full pl-8 pr-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">ALLOCATION METHOD</label>
                      <select
                        value={landedCostAllocationMethod}
                        onChange={(e) => setLandedCostAllocationMethod(e.target.value as any)}
                        className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                      >
                        <option value="value">By Line Value (Proportional)</option>
                        <option value="quantity">By Quantity</option>
                        <option value="weight">By Weight</option>
                        <option value="volume">By Volume</option>
                      </select>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-semibold text-amber-900">Total Landed Cost:</span>
                        <span className="font-bold text-amber-600">AED {totalLandedCost.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-amber-700">Allocated:</span>
                        <span className="font-semibold text-amber-800">AED {allocatedLandedCost.toFixed(2)}</span>
                      </div>
                      {unallocatedLandedCost > 0.01 && (
                        <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-amber-300">
                          <span className="text-amber-700 font-semibold">⚠ Unallocated:</span>
                          <span className="font-bold text-red-600">AED {unallocatedLandedCost.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleAllocateLandedCost}
                      disabled={totalLandedCost === 0}
                      className="w-full px-4 py-2.5 text-sm font-bold text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Calculator className="w-4 h-4" />
                      Allocate Landed Cost
                    </button>

                    <div className="text-xs text-gray-600 bg-green-50 rounded p-2 border border-green-200">
                      <strong>Accounting Treatment:</strong> Landed costs are capitalized to inventory (balance sheet) and increase Final Unit Cost for proper FIFO/Avg costing and COGS calculation.
                    </div>
                  </div>
                )}
              </div>

              {/* Tax Handling */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-blue-600" />
                  Tax Handling
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all">
                    <input
                      type="radio"
                      name="taxTreatment"
                      value="recoverable"
                      checked={taxTreatment === 'recoverable'}
                      onChange={(e) => setTaxTreatment(e.target.value as any)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Recoverable VAT</div>
                      <div className="text-xs text-gray-600">Tax can be claimed back (not in invoice total)</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-red-50 hover:border-red-300 transition-all">
                    <input
                      type="radio"
                      name="taxTreatment"
                      value="non-recoverable"
                      checked={taxTreatment === 'non-recoverable'}
                      onChange={(e) => setTaxTreatment(e.target.value as any)}
                      className="w-4 h-4 text-red-600"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Non-Recoverable VAT</div>
                      <div className="text-xs text-gray-600">Tax is expense (added to invoice total)</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Source Documents Summary */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-bold text-black mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-blue-600" />
                  Source Documents
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">LPOs Linked:</span>
                    <span className="font-bold text-purple-600">
                      {linkedDocs.filter(d => d.type === 'LPO').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">GRNs Linked:</span>
                    <span className="font-bold text-teal-600">
                      {linkedDocs.filter(d => d.type === 'GRN').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Total Items:</span>
                    <span className="font-bold text-black">{lines.length}</span>
                  </div>
                </div>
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
                  <div className="p-4 space-y-2">
                    <button className="w-full px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Invoice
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
                    Print Invoice
                  </button>
                  <button className="w-full px-3 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Export PDF
                  </button>
                  <button className="w-full px-3 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LPO/GRN Selector Modal */}
      {showLPOGRNSelector && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl border border-gray-200 max-h-[80vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white flex-shrink-0">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-black flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-blue-600" />
                    Link Purchase Orders & Goods Receipts
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">Select LPOs and GRNs to consolidate into this invoice</p>
                </div>
                <button 
                  onClick={() => setShowLPOGRNSelector(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* GRNs Section */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4 text-teal-600" />
                    Available GRNs (Goods Receipt Notes)
                  </h3>
                  <div className="space-y-2">
                    {availableGRNs.map((grn, idx) => (
                      <label key={idx} className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-lg cursor-pointer transition-all">
                        <input 
                          type="checkbox"
                          checked={selectedLinkedDocs.includes(grn.docNo)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedLinkedDocs([...selectedLinkedDocs, grn.docNo]);
                            } else {
                              setSelectedLinkedDocs(selectedLinkedDocs.filter(d => d !== grn.docNo));
                            }
                          }}
                          className="w-4 h-4 text-teal-600 rounded"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-semibold text-gray-900">{grn.docNo}</span>
                            <span className="text-sm font-bold text-teal-600">AED {grn.value.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-600 max-sm:flex-wrap">
                            <span>Date: {grn.date}</span>
                            <span>•</span>
                            <span>{grn.items} items</span>
                            <span>•</span>
                            <span>LPO: {grn.lpoRef}</span>
                            <span className="ml-auto px-2 py-0.5 bg-teal-100 text-teal-700 rounded font-medium">{grn.status}</span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* LPOs Section */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-purple-600" />
                    Available LPOs (Purchase Orders)
                  </h3>
                  <div className="space-y-2">
                    {availableLPOs.map((lpo, idx) => (
                      <label key={idx} className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-lg cursor-pointer transition-all">
                        <input 
                          type="checkbox"
                          checked={selectedLinkedDocs.includes(lpo.docNo)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedLinkedDocs([...selectedLinkedDocs, lpo.docNo]);
                            } else {
                              setSelectedLinkedDocs(selectedLinkedDocs.filter(d => d !== lpo.docNo));
                            }
                          }}
                          className="w-4 h-4 text-purple-600 rounded"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-semibold text-gray-900">{lpo.docNo}</span>
                            <span className="text-sm font-bold text-purple-600">AED {lpo.value.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-600 max-sm:flex-wrap">
                            <span>Date: {lpo.date}</span>
                            <span>•</span>
                            <span>{lpo.items} items</span>
                            <span className="ml-auto px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-medium">{lpo.status}</span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Selected Summary */}
                {selectedLinkedDocs.length > 0 && (
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-blue-900">Selected Documents</div>
                        <div className="text-xs text-blue-700 mt-1">{selectedLinkedDocs.length} document(s) selected</div>
                      </div>
                      <button
                        onClick={() => setSelectedLinkedDocs([])}
                        className="text-xs font-medium text-blue-600 hover:text-blue-800 underline"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
              <button
                onClick={() => setShowLPOGRNSelector(false)}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleLinkDocuments}
                disabled={selectedLinkedDocs.length === 0}
                className={`whitespace-nowrap px-6 py-2.5 text-sm font-semibold text-white rounded-lg transition-all flex items-center gap-2 shadow-md ${
                  selectedLinkedDocs.length === 0 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-600 to-blue-800 hover:shadow-lg'
                }`}
              >
                <Link2 className="w-4 h-4" />
                Link {selectedLinkedDocs.length} Document(s)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg border border-gray-200 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h2 className="text-lg font-bold text-black flex items-center gap-2">
                <Receipt className="w-5 h-5 text-blue-600" />
                Submit Purchase Invoice
              </h2>
              <p className="text-xs text-gray-500 mt-1">Review and confirm invoice submission</p>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4">
              {/* Summary Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Invoice Summary
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Vendor:</span>
                    <span className="font-semibold text-blue-900">{selectedVendorDetails?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Supplier Invoice:</span>
                    <span className="font-semibold text-blue-900">{supplierInvoiceNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Invoice Date:</span>
                    <span className="font-semibold text-blue-900">{invoiceDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Due Date:</span>
                    <span className="font-semibold text-blue-900">{dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Line Items:</span>
                    <span className="font-semibold text-blue-900">{lines.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Linked Documents:</span>
                    <span className="font-semibold text-blue-900">{linkedDocs.length}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t-2 border-blue-300">
                    <span className="text-blue-700 font-bold">Invoice Total:</span>
                    <span className="font-bold text-blue-900 text-lg">AED {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Confirmation */}
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <input type="checkbox" className="mt-1" />
                <label className="text-xs text-gray-700">
                  I confirm that all invoice details, line items, and amounts have been verified and are accurate. This invoice will be posted to accounts payable.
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
                  alert('✅ Purchase Invoice Submitted Successfully\n\nInvoice No: PI-2025-NEW-001\nVendor: ' + selectedVendorDetails?.name + '\nSupplier Invoice: ' + supplierInvoiceNo + '\nTotal: AED ' + grandTotal.toLocaleString() + '\n\nInvoice has been posted to accounts payable. Payment due: ' + dueDate);
                  setShowSubmitModal(false);
                  onBack();
                }}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg hover:shadow-lg transition-all flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Submit Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}