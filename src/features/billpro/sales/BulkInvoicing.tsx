import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  X,
  Check,
  AlertTriangle,
  FileText,
  CheckSquare,
  Square,
  Search,
  Filter,
  Calendar,
  Building2,
  User,
  DollarSign,
  AlertCircle,
  Eye,
  Layers,
  Settings,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';

interface BulkInvoicingProps {
  onNavigate: (screen: string) => void;
}

interface SourceDocument {
  id: string;
  docNo: string;
  type: 'SO' | 'PF';
  date: string;
  deliveryDate?: string;
  validUntil?: string;
  customer: string;
  customerId: string;
  outlet: string;
  outletId: string;
  total: number;
  alreadyInvoiced: number;
  paid: number;
  outstanding: number;
  status: string;
  taxScheme: string;
  currency: string;
  priceList: string;
  warnings: string[];
  lines: LineItem[];
}

interface LineItem {
  id: string;
  itemId: string;
  description: string;
  qty: number;
  uom: string;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  taxCode: string;
  lineTotal: number;
  modifiers: string[];
  sourceDoc: string;
}

export default function BulkInvoicing({ onNavigate }: BulkInvoicingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [sourceType, setSourceType] = useState<'SO' | 'PF'>('SO');
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [mergeStrategy, setMergeStrategy] = useState<'merge' | 'separate'>('merge');
  const [groupBy, setGroupBy] = useState<'none' | 'doc' | 'category'>('none');
  const [applyReceipts, setApplyReceipts] = useState(true);

  // Mock documents
  const mockDocuments: SourceDocument[] = [
    {
      id: '1',
      docNo: 'SO-2025-0045',
      type: 'SO',
      date: '2025-01-07',
      deliveryDate: '2025-01-15',
      customer: 'Al Reef Corporate Events',
      customerId: 'CUST001',
      outlet: 'Main Branch',
      outletId: 'OUT001',
      total: 13125.00,
      alreadyInvoiced: 0,
      paid: 3937.50,
      outstanding: 9187.50,
      status: 'Confirmed',
      taxScheme: 'VAT-5',
      currency: 'AED',
      priceList: 'Standard',
      warnings: [],
      lines: [
        {
          id: 'L1',
          itemId: 'ITEM001',
          description: 'Chicken Biryani',
          qty: 50,
          uom: 'pax',
          unitPrice: 45.00,
          discount: 0,
          taxPercent: 5,
          taxCode: 'VAT-5',
          lineTotal: 2362.50,
          modifiers: [],
          sourceDoc: 'SO-2025-0045'
        },
        {
          id: 'L2',
          itemId: 'ITEM002',
          description: 'Vegetable Platter',
          qty: 30,
          uom: 'pax',
          unitPrice: 35.00,
          discount: 0,
          taxPercent: 5,
          taxCode: 'VAT-5',
          lineTotal: 1102.50,
          modifiers: [],
          sourceDoc: 'SO-2025-0045'
        }
      ]
    },
    {
      id: '2',
      docNo: 'SO-2025-0046',
      type: 'SO',
      date: '2025-01-06',
      deliveryDate: '2025-01-15',
      customer: 'Al Reef Corporate Events',
      customerId: 'CUST001',
      outlet: 'Main Branch',
      outletId: 'OUT001',
      total: 5250.00,
      alreadyInvoiced: 0,
      paid: 1575.00,
      outstanding: 3675.00,
      status: 'Confirmed',
      taxScheme: 'VAT-5',
      currency: 'AED',
      priceList: 'Standard',
      warnings: [],
      lines: [
        {
          id: 'L3',
          itemId: 'ITEM001',
          description: 'Chicken Biryani',
          qty: 20,
          uom: 'pax',
          unitPrice: 45.00,
          discount: 0,
          taxPercent: 5,
          taxCode: 'VAT-5',
          lineTotal: 945.00,
          modifiers: [],
          sourceDoc: 'SO-2025-0046'
        },
        {
          id: 'L4',
          itemId: 'ITEM003',
          description: 'Setup & Service Staff',
          qty: 2,
          uom: 'staff',
          unitPrice: 200.00,
          discount: 0,
          taxPercent: 5,
          taxCode: 'VAT-5',
          lineTotal: 420.00,
          modifiers: [],
          sourceDoc: 'SO-2025-0046'
        }
      ]
    },
    {
      id: '3',
      docNo: 'SO-2025-0047',
      type: 'SO',
      date: '2025-01-05',
      deliveryDate: '2025-01-20',
      customer: 'Marina Hotels Group',
      customerId: 'CUST002',
      outlet: 'Main Branch',
      outletId: 'OUT001',
      total: 8400.00,
      alreadyInvoiced: 0,
      paid: 0,
      outstanding: 8400.00,
      status: 'Confirmed',
      taxScheme: 'VAT-5',
      currency: 'AED',
      priceList: 'Corporate',
      warnings: ['Different customer - cannot combine'],
      lines: []
    }
  ];

  const handleDocToggle = (docId: string) => {
    setSelectedDocs(prev => 
      prev.includes(docId) ? prev.filter(id => id !== docId) : [...prev, docId]
    );
  };

  const selectedDocuments = mockDocuments.filter(doc => selectedDocs.includes(doc.id));

  // Validation
  const validateSelection = () => {
    if (selectedDocuments.length === 0) return { valid: false, errors: ['No documents selected'] };
    
    const errors: string[] = [];
    const firstDoc = selectedDocuments[0];

    // Check same customer
    const differentCustomers = selectedDocuments.some(doc => doc.customerId !== firstDoc.customerId);
    if (differentCustomers) errors.push('All documents must be for the same customer');

    // Check same outlet
    const differentOutlets = selectedDocuments.some(doc => doc.outletId !== firstDoc.outletId);
    if (differentOutlets) errors.push('All documents must be from the same outlet');

    // Check same tax scheme
    const differentTaxSchemes = selectedDocuments.some(doc => doc.taxScheme !== firstDoc.taxScheme);
    if (differentTaxSchemes) errors.push('All documents must use the same tax scheme');

    // Check same currency
    const differentCurrencies = selectedDocuments.some(doc => doc.currency !== firstDoc.currency);
    if (differentCurrencies) errors.push('All documents must use the same currency');

    return { valid: errors.length === 0, errors };
  };

  // Consolidate lines
  const consolidatedLines = () => {
    if (mergeStrategy === 'separate') {
      return selectedDocuments.flatMap(doc => doc.lines);
    }

    // Merge identical lines
    const merged: { [key: string]: LineItem & { sources: string[] } } = {};

    selectedDocuments.forEach(doc => {
      doc.lines.forEach(line => {
        const key = `${line.itemId}-${line.unitPrice}-${line.taxCode}-${line.modifiers.sort().join(',')}`;
        
        if (merged[key]) {
          merged[key].qty += line.qty;
          merged[key].lineTotal += line.lineTotal;
          merged[key].sources.push(doc.docNo);
        } else {
          merged[key] = { ...line, sources: [doc.docNo] };
        }
      });
    });

    return Object.values(merged);
  };

  const totalSelected = selectedDocuments.reduce((sum, doc) => sum + doc.total, 0);
  const totalOutstanding = selectedDocuments.reduce((sum, doc) => sum + doc.outstanding, 0);
  const totalPaid = selectedDocuments.reduce((sum, doc) => sum + doc.paid, 0);

  const validation = validateSelection();

  const steps = [
    { number: 1, label: 'Source Type' },
    { number: 2, label: 'Select Documents' },
    { number: 3, label: 'Consolidation Rules' },
    { number: 4, label: 'Preview & Create' }
  ];

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('home')} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Bulk Invoicing</h1>
              <p className="text-xs text-gray-500 mt-0.5">Consolidate multiple orders into a single invoice</p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap"
              >
                Back
              </button>
            )}
            {currentStep < 4 && (
              <button
                onClick={() => {
                  if (currentStep === 2 && !validation.valid) return;
                  setCurrentStep(currentStep + 1);
                }}
                disabled={currentStep === 2 && !validation.valid}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentStep === 2 && !validation.valid
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy'
                }`}
              >
                Next
                <ArrowRight className="w-4 h-4 inline ml-2" />
              </button>
            )}
            {currentStep === 4 && (
              <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
                Create Sales Invoice
              </button>
            )}
            <button
              onClick={() => onNavigate('home')}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="mt-4 flex items-center justify-center">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  currentStep === step.number
                    ? 'bg-[#F59E0B] text-dd-navy'
                    : currentStep > step.number
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {currentStep > step.number ? <Check className="w-4 h-4" /> : step.number}
                </div>
                <span className={`text-sm font-medium ${
                  currentStep === step.number ? 'text-black' : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-4 ${
                  currentStep > step.number ? 'bg-green-300' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        {/* Step 1: Source Type & Filters */}
        {currentStep === 1 && (
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Source Toggle */}
              <div className="lg:col-span-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-semibold text-black mb-4">Source Type</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setSourceType('SO')}
                      className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                        sourceType === 'SO'
                          ? 'bg-[#F59E0B]/10 border-2 border-[#F59E0B]'
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className={`w-5 h-5 ${sourceType === 'SO' ? 'text-[#F59E0B]' : 'text-gray-500'}`} />
                        <div>
                          <div className={`text-sm font-medium ${sourceType === 'SO' ? 'text-black' : 'text-gray-700'}`}>
                            Sales Orders
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">Confirmed orders ready for invoicing</div>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setSourceType('PF')}
                      className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                        sourceType === 'PF'
                          ? 'bg-[#F59E0B]/10 border-2 border-[#F59E0B]'
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className={`w-5 h-5 ${sourceType === 'PF' ? 'text-[#F59E0B]' : 'text-gray-500'}`} />
                        <div>
                          <div className={`text-sm font-medium ${sourceType === 'PF' ? 'text-black' : 'text-gray-700'}`}>
                            Pro-forma Invoices
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">Pro-forma invoices with payments</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Eligibility Rules */}
              <div className="lg:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-semibold text-black mb-4">Eligibility Rules</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    All selected documents must meet the following criteria to be consolidated:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <div className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs text-green-700 flex items-center gap-2">
                      <Check className="w-3 h-3" />
                      Same Customer
                    </div>
                    <div className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs text-green-700 flex items-center gap-2">
                      <Check className="w-3 h-3" />
                      Same Outlet
                    </div>
                    <div className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs text-green-700 flex items-center gap-2">
                      <Check className="w-3 h-3" />
                      Same Tax Scheme
                    </div>
                    <div className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs text-green-700 flex items-center gap-2">
                      <Check className="w-3 h-3" />
                      Same Currency
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-gray-600">
                        <span className="font-medium text-black">Warning conditions (require approval):</span>
                        <div className="mt-1 space-y-1">
                          <div>• Different price lists</div>
                          <div>• Different tax percentages (same code)</div>
                          <div>• Partially invoiced orders</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="lg:col-span-12">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-sm font-semibold text-black">Filters</h3>
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                    >
                      {showFilters ? 'Hide' : 'Show'} Filters
                    </button>
                  </div>

                  {showFilters && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                      <div>
                        <label className="text-xs text-gray-600 mb-1.5 block">Customer</label>
                        <input
                          type="text"
                          placeholder="Search customer..."
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1.5 block">Outlet</label>
                        <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                          <option value="all">All Outlets</option>
                          <option value="main">Main Branch</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1.5 block">Date Range</label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1.5 block">Status</label>
                        <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                          <option value="all">All Status</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="partial">Partially Invoiced</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Select Documents */}
        {currentStep === 2 && (
          <div className="max-w-7xl mx-auto">
            {/* Selection Summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Selected</div>
                  <div className="text-lg font-bold text-black">{selectedDocs.length} docs</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Total Value</div>
                  <div className="text-lg font-bold text-black">₹{totalSelected.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Outstanding</div>
                  <div className="text-lg font-bold text-[#F59E0B]">₹{totalOutstanding.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Paid/Deposit</div>
                  <div className="text-lg font-bold text-green-600">₹{totalPaid.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Warnings</div>
                  <div className="text-lg font-bold text-orange-600">
                    {selectedDocuments.reduce((sum, doc) => sum + doc.warnings.length, 0)}
                  </div>
                </div>
              </div>
            </div>

            {/* Validation Errors */}
            {!validation.valid && selectedDocs.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-red-900 mb-2">Cannot proceed - validation errors:</div>
                    <ul className="space-y-1">
                      {validation.errors.map((error, index) => (
                        <li key={index} className="text-xs text-red-700">• {error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Documents Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Available {sourceType === 'SO' ? 'Sales Orders' : 'Pro-forma Invoices'}</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto"><table className="w-full min-w-[1100px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left p-3 w-12">
                      <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                        <Square className="w-4 h-4 text-gray-400" />
                      </button>
                    </th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Doc No</th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Date</th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Customer</th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Outlet</th>
                    <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Total</th>
                    <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Paid</th>
                    <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Outstanding</th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Status</th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Warnings</th>
                    <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">View</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDocuments.filter(doc => doc.type === sourceType).map((doc) => (
                    <tr
                      key={doc.id}
                      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        doc.warnings.length > 0 ? 'bg-orange-50/50' : ''
                      }`}
                    >
                      <td className="p-3">
                        <button
                          onClick={() => handleDocToggle(doc.id)}
                          disabled={doc.warnings.some(w => w.includes('cannot combine'))}
                          className={`p-1 rounded transition-colors ${
                            doc.warnings.some(w => w.includes('cannot combine'))
                              ? 'cursor-not-allowed opacity-50'
                              : 'hover:bg-gray-200'
                          }`}
                        >
                          {selectedDocs.includes(doc.id) ? (
                            <CheckSquare className="w-4 h-4 text-[#F59E0B]" />
                          ) : (
                            <Square className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </td>
                      <td className="p-3">
                        <span className="text-xs font-medium text-black">{doc.docNo}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600">{doc.date}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-black">{doc.customer}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600">{doc.outlet}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs font-medium text-black text-right block">₹{doc.total.toFixed(2)}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-green-600 text-right block">₹{doc.paid.toFixed(2)}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-[#F59E0B] font-medium text-right block">₹{doc.outstanding.toFixed(2)}</span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium whitespace-nowrap">
                          {doc.status}
                        </span>
                      </td>
                      <td className="p-3">
                        {doc.warnings.length > 0 ? (
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-orange-600" />
                            <span className="text-xs text-orange-600">{doc.warnings.length}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        <button className="p-1.5 hover:bg-gray-200 rounded transition-colors">
                          <Eye className="w-3.5 h-3.5 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table></div>
            </div>
          </div>
        )}

        {/* Step 3: Consolidation Rules */}
        {currentStep === 3 && (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Rules Panel */}
              <div className="xl:col-span-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-0">
                  <h3 className="text-sm font-semibold text-black mb-4 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[#F59E0B]" />
                    Consolidation Rules
                  </h3>

                  <div className="space-y-4">
                    {/* Merge Strategy */}
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Merge Strategy</label>
                      <div className="space-y-2">
                        <button
                          onClick={() => setMergeStrategy('merge')}
                          className={`w-full px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                            mergeStrategy === 'merge'
                              ? 'bg-[#F59E0B]/10 border border-[#F59E0B] text-black'
                              : 'bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <div className="font-medium">Merge Identical Items</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">
                            Combine same items with matching price/tax
                          </div>
                        </button>
                        <button
                          onClick={() => setMergeStrategy('separate')}
                          className={`w-full px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                            mergeStrategy === 'separate'
                              ? 'bg-[#F59E0B]/10 border border-[#F59E0B] text-black'
                              : 'bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <div className="font-medium">Keep Separate Lines</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">
                            Maintain individual lines per document
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Grouping */}
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Group By</label>
                      <select
                        value={groupBy}
                        onChange={(e) => setGroupBy(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="none">No Grouping</option>
                        <option value="doc">By Document</option>
                        <option value="category">By Category</option>
                      </select>
                    </div>

                    {/* Receipt Handling */}
                    <div className="pt-3 border-t border-gray-200">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <div className="text-xs font-medium text-gray-700">Apply Receipts</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">
                            Auto-apply allocated receipts to new invoice
                          </div>
                        </div>
                        <div className="relative inline-flex items-center">
                          <input
                            type="checkbox"
                            checked={applyReceipts}
                            onChange={(e) => setApplyReceipts(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                        </div>
                      </label>
                    </div>

                    {/* Notes */}
                    <div className="pt-3 border-t border-gray-200">
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Reference Notes</label>
                      <textarea
                        placeholder="Add combined references on invoice..."
                        rows={3}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Panel */}
              <div className="xl:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                  <h3 className="text-sm font-semibold text-black mb-4">Live Preview</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Resulting Lines</div>
                      <div className="text-xl sm:text-2xl font-bold text-black">{consolidatedLines().length}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Total Amount</div>
                      <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">₹{totalSelected.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Balance Due</div>
                      <div className="text-xl sm:text-2xl font-bold text-black">₹{(totalSelected - totalPaid).toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                {/* Validation & Conflicts */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-black mb-4">Validation & Conflicts</h3>
                  {validation.valid ? (
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <Check className="w-4 h-4" />
                      <span>All validation checks passed</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {validation.errors.map((error, index) => (
                        <div key={index} className="flex items-start gap-2 text-xs text-red-700">
                          <X className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span>{error}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Preview & Create */}
        {currentStep === 4 && (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Invoice Setup */}
              <div className="xl:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                  <h3 className="text-sm font-semibold text-black mb-4">Invoice Setup</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Invoice Date</label>
                      <input
                        type="date"
                        defaultValue={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Payment Terms</label>
                      <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                        <option value="cash">Cash</option>
                        <option value="credit">Credit (30 days)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Salesperson</label>
                      <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                        <option value="">Select...</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Final Lines */}
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="text-sm font-semibold text-black">Final Invoice Lines</h3>
                  </div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[690px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Item</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Qty</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Price</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Tax</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Line Total</th>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Source Ref</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consolidatedLines().map((line, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="p-3">
                            <span className="text-xs text-black">{line.description}</span>
                          </td>
                          <td className="p-3">
                            <span className="text-xs text-black text-right block">{line.qty} {line.uom}</span>
                          </td>
                          <td className="p-3">
                            <span className="text-xs text-black text-right block">₹{line.unitPrice.toFixed(2)}</span>
                          </td>
                          <td className="p-3">
                            <span className="text-xs text-black text-right block">{line.taxPercent}%</span>
                          </td>
                          <td className="p-3">
                            <span className="text-xs font-medium text-[#F59E0B] text-right block">₹{line.lineTotal.toFixed(2)}</span>
                          </td>
                          <td className="p-3">
                            <span className="text-xs text-gray-600">
                              {mergeStrategy === 'merge' && 'sources' in line
                                ? (line as any).sources.join(', ')
                                : line.sourceDoc}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table></div>
                </div>
              </div>

              {/* Totals & Allocations */}
              <div className="xl:col-span-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                  <h3 className="text-sm font-semibold text-black mb-4">Invoice Totals</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-xs text-gray-600">Subtotal</span>
                      <span className="text-sm text-black">₹{totalSelected.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-t border-gray-200 pt-2">
                      <span className="text-xs text-gray-600">VAT (5%)</span>
                      <span className="text-sm text-black">₹{(totalSelected * 0.05).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-gray-200">
                      <span className="text-sm font-semibold text-black">Total</span>
                      <span className="text-lg font-bold text-black">₹{(totalSelected * 1.05).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-t border-gray-200 pt-2">
                      <span className="text-xs text-gray-600">Already Paid/Deposit</span>
                      <span className="text-sm text-green-600">-₹{totalPaid.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-gray-200">
                      <span className="text-sm font-semibold text-black">Balance Due</span>
                      <span className="text-xl font-bold text-[#F59E0B]">₹{(totalSelected * 1.05 - totalPaid).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Receipts Allocation */}
                {totalPaid > 0 && applyReceipts && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-black mb-4">Applied Receipts</h3>
                    <div className="space-y-2">
                      {selectedDocuments.filter(doc => doc.paid > 0).map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">From {doc.docNo}</span>
                          <span className="font-medium text-green-600">₹{doc.paid.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
