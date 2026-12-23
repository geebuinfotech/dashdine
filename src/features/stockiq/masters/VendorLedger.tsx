import { useState } from 'react';
import { 
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  FileText,
  CreditCard,
  AlertCircle,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Filter,
  Download,
  Eye,
  Send,
  Receipt,
  Printer,
  Users,
  BarChart3
} from 'lucide-react';

interface VendorLedgerProps {
  onNavigate: (screen: string) => void;
}

interface Payment {
  id: number;
  date: string;
  amount: number;
  method: 'Bank Transfer' | 'Cash' | 'Cheque' | 'Credit Card';
  reference: string;
  status: 'Cleared' | 'Pending';
}

interface Invoice {
  id: number;
  invoiceNo: string;
  date: string;
  dueDate: string;
  amount: number;
  paid: number;
  balance: number;
  status: 'Outstanding' | 'Paid' | 'Overdue' | 'Partial';
  agingBucket: '0-30' | '31-60' | '61-90' | '90+';
}

interface Vendor {
  id: number;
  code: string;
  name: string;
  category: 'Vegetables' | 'Proteins' | 'Dairy' | 'Dry Goods' | 'Beverages' | 'Packaging' | 'Other';
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  taxId: string;
  paymentTerms: string;
  creditLimit: number;
  currentBalance: number;
  totalPurchases: number;
  totalPayments: number;
  lastPurchaseDate: string;
  lastPaymentDate: string;
  status: 'Active' | 'Inactive' | 'Blocked';
  invoices: Invoice[];
  payments: Payment[];
}

export default function VendorLedger({ onNavigate }: VendorLedgerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'Active' | 'Inactive' | 'Blocked'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'payments' | 'aging'>('overview');
  const [activeMainTab, setActiveMainTab] = useState<'vendors' | 'pay-invoices' | 'statement' | 'aging'>('vendors');
  const [selectedVendorForPayment, setSelectedVendorForPayment] = useState<Vendor | null>(null);
  const [selectedInvoices, setSelectedInvoices] = useState<number[]>([]);
  const [selectedVendorForStatement, setSelectedVendorForStatement] = useState<Vendor | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'Bank Transfer' | 'Cash' | 'Cheque' | 'Credit Card'>('Bank Transfer');
  const [paymentReference, setPaymentReference] = useState<string>('');
  const [paymentDate, setPaymentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [invoiceAllocations, setInvoiceAllocations] = useState<{[key: number]: number}>({});

  // Mock vendor data
  const [vendors] = useState<Vendor[]>([
    {
      id: 1,
      code: 'VND-001',
      name: 'Fresh Farms Trading LLC',
      category: 'Vegetables',
      contactPerson: 'Ahmed Al Mansoori',
      phone: '+971-50-123-4567',
      email: 'ahmed@freshfarms.ae',
      address: 'Dubai Wholesale Market, Al Awir',
      taxId: 'TRN-100123456700003',
      paymentTerms: 'Net 30',
      creditLimit: 50000,
      currentBalance: 28450,
      totalPurchases: 245600,
      totalPayments: 217150,
      lastPurchaseDate: '2025-01-08',
      lastPaymentDate: '2025-01-05',
      status: 'Active',
      invoices: [
        { id: 1, invoiceNo: 'INV-2501-001', date: '2025-01-08', dueDate: '2025-02-07', amount: 12450, paid: 0, balance: 12450, status: 'Outstanding', agingBucket: '0-30' },
        { id: 2, invoiceNo: 'INV-2412-345', date: '2024-12-28', dueDate: '2025-01-27', amount: 8900, paid: 0, balance: 8900, status: 'Outstanding', agingBucket: '0-30' },
        { id: 3, invoiceNo: 'INV-2412-289', date: '2024-12-15', dueDate: '2025-01-14', amount: 7100, paid: 0, balance: 7100, status: 'Overdue', agingBucket: '0-30' },
        { id: 4, invoiceNo: 'INV-2412-156', date: '2024-12-05', dueDate: '2025-01-04', amount: 15200, paid: 15200, balance: 0, status: 'Paid', agingBucket: '0-30' }
      ],
      payments: [
        { id: 1, date: '2025-01-05', amount: 15200, method: 'Bank Transfer', reference: 'TXN-2501-0045', status: 'Cleared' },
        { id: 2, date: '2024-12-20', amount: 18900, method: 'Bank Transfer', reference: 'TXN-2412-0892', status: 'Cleared' },
        { id: 3, date: '2024-12-10', amount: 22500, method: 'Cheque', reference: 'CHQ-445667', status: 'Cleared' }
      ]
    },
    {
      id: 2,
      code: 'VND-002',
      name: 'Premium Meats & Poultry',
      category: 'Proteins',
      contactPerson: 'John Anderson',
      phone: '+971-50-234-5678',
      email: 'john@premiummeats.ae',
      address: 'Food Processing Zone, Dubai',
      taxId: 'TRN-100987654300003',
      paymentTerms: 'Net 15',
      creditLimit: 75000,
      currentBalance: 42890,
      totalPurchases: 567800,
      totalPayments: 524910,
      lastPurchaseDate: '2025-01-09',
      lastPaymentDate: '2025-01-03',
      status: 'Active',
      invoices: [
        { id: 5, invoiceNo: 'PM-2025-089', date: '2025-01-09', dueDate: '2025-01-24', amount: 18900, paid: 0, balance: 18900, status: 'Outstanding', agingBucket: '0-30' },
        { id: 6, invoiceNo: 'PM-2024-3456', date: '2024-12-22', dueDate: '2025-01-06', amount: 23990, paid: 0, balance: 23990, status: 'Overdue', agingBucket: '0-30' },
        { id: 7, invoiceNo: 'PM-2024-3201', date: '2024-11-15', dueDate: '2024-11-30', amount: 12800, paid: 5000, balance: 7800, status: 'Partial', agingBucket: '31-60' }
      ],
      payments: [
        { id: 4, date: '2025-01-03', amount: 25000, method: 'Bank Transfer', reference: 'TXN-2501-0023', status: 'Cleared' },
        { id: 5, date: '2024-12-18', amount: 30000, method: 'Bank Transfer', reference: 'TXN-2412-0745', status: 'Cleared' }
      ]
    },
    {
      id: 3,
      code: 'VND-003',
      name: 'Global Dairy Distributors',
      category: 'Dairy',
      contactPerson: 'Sarah Johnson',
      phone: '+971-50-345-6789',
      email: 'sarah@globaldairy.ae',
      address: 'Al Quoz Industrial Area 3',
      taxId: 'TRN-100234567800003',
      paymentTerms: 'Net 45',
      creditLimit: 60000,
      currentBalance: 18750,
      totalPurchases: 189000,
      totalPayments: 170250,
      lastPurchaseDate: '2025-01-07',
      lastPaymentDate: '2024-12-28',
      status: 'Active',
      invoices: [
        { id: 8, invoiceNo: 'GDD-2025-012', date: '2025-01-07', dueDate: '2025-02-21', amount: 8900, paid: 0, balance: 8900, status: 'Outstanding', agingBucket: '0-30' },
        { id: 9, invoiceNo: 'GDD-2024-4567', date: '2024-12-18', dueDate: '2025-02-01', amount: 9850, paid: 0, balance: 9850, status: 'Outstanding', agingBucket: '0-30' }
      ],
      payments: [
        { id: 6, date: '2024-12-28', amount: 12000, method: 'Bank Transfer', reference: 'TXN-2412-1234', status: 'Cleared' }
      ]
    },
    {
      id: 4,
      code: 'VND-004',
      name: 'Emirates Beverage Supply',
      category: 'Beverages',
      contactPerson: 'Mohammed Khalid',
      phone: '+971-50-456-7890',
      email: 'mkhalid@emiratesbev.ae',
      address: 'Jebel Ali Free Zone',
      taxId: 'TRN-100345678900003',
      paymentTerms: 'Net 30',
      creditLimit: 100000,
      currentBalance: 67200,
      totalPurchases: 892000,
      totalPayments: 824800,
      lastPurchaseDate: '2025-01-10',
      lastPaymentDate: '2025-01-02',
      status: 'Active',
      invoices: [
        { id: 10, invoiceNo: 'EBS-2025-0145', date: '2025-01-10', dueDate: '2025-02-09', amount: 28900, paid: 0, balance: 28900, status: 'Outstanding', agingBucket: '0-30' },
        { id: 11, invoiceNo: 'EBS-2024-9876', date: '2024-12-25', dueDate: '2025-01-24', amount: 22100, paid: 0, balance: 22100, status: 'Outstanding', agingBucket: '0-30' },
        { id: 12, invoiceNo: 'EBS-2024-8901', date: '2024-11-10', dueDate: '2024-12-10', amount: 16200, paid: 0, balance: 16200, status: 'Overdue', agingBucket: '31-60' }
      ],
      payments: [
        { id: 7, date: '2025-01-02', amount: 45000, method: 'Bank Transfer', reference: 'TXN-2501-0012', status: 'Cleared' }
      ]
    },
    {
      id: 5,
      code: 'VND-005',
      name: 'Quick Pack Materials',
      category: 'Packaging',
      contactPerson: 'David Lee',
      phone: '+971-50-567-8901',
      email: 'david@quickpack.ae',
      address: 'Sharjah Industrial Area 10',
      taxId: 'TRN-100456789000003',
      paymentTerms: 'Net 30',
      creditLimit: 40000,
      currentBalance: 8950,
      totalPurchases: 125000,
      totalPayments: 116050,
      lastPurchaseDate: '2024-12-30',
      lastPaymentDate: '2024-12-22',
      status: 'Active',
      invoices: [
        { id: 13, invoiceNo: 'QPM-2024-1234', date: '2024-12-30', dueDate: '2025-01-29', amount: 8950, paid: 0, balance: 8950, status: 'Outstanding', agingBucket: '0-30' }
      ],
      payments: [
        { id: 8, date: '2024-12-22', amount: 9800, method: 'Bank Transfer', reference: 'TXN-2412-0956', status: 'Cleared' }
      ]
    },
    {
      id: 6,
      code: 'VND-006',
      name: 'Spice Route Traders',
      category: 'Dry Goods',
      contactPerson: 'Priya Sharma',
      phone: '+971-50-678-9012',
      email: 'priya@spiceroute.ae',
      address: 'Deira Spice Souk Area',
      taxId: 'TRN-100567890100003',
      paymentTerms: 'Cash on Delivery',
      creditLimit: 25000,
      currentBalance: 0,
      totalPurchases: 78000,
      totalPayments: 78000,
      lastPurchaseDate: '2024-12-15',
      lastPaymentDate: '2024-12-15',
      status: 'Active',
      invoices: [],
      payments: [
        { id: 9, date: '2024-12-15', amount: 4500, method: 'Cash', reference: 'CASH-2412-045', status: 'Cleared' }
      ]
    }
  ]);

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || vendor.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || vendor.category === filterCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalVendors = vendors.filter(v => v.status === 'Active').length;
  const totalPayables = vendors.reduce((sum, v) => sum + v.currentBalance, 0);
  const overdueAmount = vendors.reduce((sum, v) => 
    sum + v.invoices.filter(inv => inv.status === 'Overdue').reduce((s, inv) => s + inv.balance, 0), 0
  );

  // Aging Analysis
  const aging = {
    '0-30': vendors.reduce((sum, v) => 
      sum + v.invoices.filter(inv => inv.agingBucket === '0-30' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0), 0
    ),
    '31-60': vendors.reduce((sum, v) => 
      sum + v.invoices.filter(inv => inv.agingBucket === '31-60' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0), 0
    ),
    '61-90': vendors.reduce((sum, v) => 
      sum + v.invoices.filter(inv => inv.agingBucket === '61-90' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0), 0
    ),
    '90+': vendors.reduce((sum, v) => 
      sum + v.invoices.filter(inv => inv.agingBucket === '90+' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0), 0
    )
  };

  const categoryColors = {
    'Vegetables': 'bg-green-50 text-green-700 border-green-200',
    'Proteins': 'bg-red-50 text-red-700 border-red-200',
    'Dairy': 'bg-blue-50 text-blue-700 border-blue-200',
    'Dry Goods': 'bg-amber-50 text-amber-700 border-amber-200',
    'Beverages': 'bg-purple-50 text-purple-700 border-purple-200',
    'Packaging': 'bg-gray-50 text-gray-700 border-gray-200',
    'Other': 'bg-slate-50 text-slate-700 border-slate-200'
  };

  const invoiceStatusColors = {
    'Outstanding': 'bg-blue-50 text-blue-700',
    'Paid': 'bg-green-50 text-green-700',
    'Overdue': 'bg-red-50 text-red-700',
    'Partial': 'bg-amber-50 text-amber-700'
  };

  const paymentMethodColors = {
    'Bank Transfer': 'bg-blue-100 text-blue-700',
    'Cash': 'bg-green-100 text-green-700',
    'Cheque': 'bg-purple-100 text-purple-700',
    'Credit Card': 'bg-pink-100 text-pink-700'
  };

  const handleCreateVendor = () => {
    alert('✅ Vendor Created!\n\nCode: VND-008\nName: New Supplier LLC\nCategory: Vegetables\nStatus: Active\n\nThe vendor is now available for purchase transactions.');
    setShowCreateModal(false);
  };

  const handleViewStatement = (vendor: Vendor) => {
    setSelectedVendorForStatement(vendor);
    setActiveMainTab('statement');
  };

  const handleRecordPayment = (vendor: Vendor) => {
    setSelectedVendorForPayment(vendor);
    setActiveMainTab('pay-invoices');
  };

  const toggleInvoiceSelection = (invoiceId: number) => {
    if (selectedInvoices.includes(invoiceId)) {
      setSelectedInvoices(selectedInvoices.filter(id => id !== invoiceId));
    } else {
      setSelectedInvoices([...selectedInvoices, invoiceId]);
    }
  };

  const handleAutoAllocate = () => {
    if (!selectedVendorForPayment || !paymentAmount) return;
    
    const amount = parseFloat(paymentAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('⚠️ Please enter a valid payment amount');
      return;
    }

    // Sort invoices by due date (oldest first) and status (overdue first)
    const sortedInvoices = [...selectedVendorForPayment.invoices]
      .filter(inv => inv.balance > 0)
      .sort((a, b) => {
        if (a.status === 'Overdue' && b.status !== 'Overdue') return -1;
        if (a.status !== 'Overdue' && b.status === 'Overdue') return 1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });

    const allocations: {[key: number]: number} = {};
    let remainingAmount = amount;

    for (const invoice of sortedInvoices) {
      if (remainingAmount <= 0) break;
      
      const allocatedAmount = Math.min(remainingAmount, invoice.balance);
      allocations[invoice.id] = allocatedAmount;
      remainingAmount -= allocatedAmount;
    }

    setInvoiceAllocations(allocations);
    alert(`✅ Auto-Allocation Complete\n\nAmount: AED ${amount.toLocaleString()}\nAllocated to ${Object.keys(allocations).length} invoice(s)\nRemaining: AED ${remainingAmount.toLocaleString()}`);
  };

  const handleAllocationChange = (invoiceId: number, value: string) => {
    const amount = parseFloat(value) || 0;
    const invoice = selectedVendorForPayment?.invoices.find(inv => inv.id === invoiceId);
    
    if (!invoice) return;
    
    if (amount > invoice.balance) {
      alert('⚠️ Allocation cannot exceed invoice balance');
      return;
    }

    setInvoiceAllocations({
      ...invoiceAllocations,
      [invoiceId]: amount
    });
  };

  const handlePayInvoices = () => {
    const totalAllocated = Object.values(invoiceAllocations).reduce((sum, amt) => sum + amt, 0);
    const invoiceCount = Object.keys(invoiceAllocations).filter(id => invoiceAllocations[parseInt(id)] > 0).length;
    
    if (totalAllocated === 0) {
      alert('⚠️ Please allocate payment amount to invoices');
      return;
    }

    if (!paymentMethod || !paymentDate) {
      alert('⚠️ Please select payment method and date');
      return;
    }

    const details = Object.entries(invoiceAllocations)
      .filter(([_, amt]) => amt > 0)
      .map(([id, amt]) => {
        const invoice = selectedVendorForPayment?.invoices.find(inv => inv.id === parseInt(id));
        return `  • ${invoice?.invoiceNo}: AED ${amt.toLocaleString()}`;
      })
      .join('\n');
    
    alert(`💰 Payment Processed\n\nVendor: ${selectedVendorForPayment?.name}\nMethod: ${paymentMethod}\nDate: ${paymentDate}\nReference: ${paymentReference || 'Auto-generated'}\n\nAllocations:\n${details}\n\nTotal Paid: AED ${totalAllocated.toLocaleString()}\n\nPayment has been recorded successfully.`);
    
    // Reset
    setPaymentAmount('');
    setPaymentReference('');
    setInvoiceAllocations({});
    setSelectedInvoices([]);
  };

  const handleSendStatement = () => {
    alert(`📧 Statement Sent\n\nVendor: ${selectedVendorForStatement?.name}\nEmail: ${selectedVendorForStatement?.email}\n\nStatement has been sent successfully.`);
  };

  const handlePrintStatement = () => {
    alert(`🖨️ Printing Statement\n\nVendor: ${selectedVendorForStatement?.name}\n\nOpening print dialog...`);
  };

  const handleDownloadStatement = () => {
    alert(`📥 Downloading Statement\n\nVendor: ${selectedVendorForStatement?.name}\n\nPDF download started...`);
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Vendor Ledger</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage vendors, track payables & aging analysis</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Create Vendor
          </button>
        </div>
      </div>

      {/* Breadcrumb Tabs */}
      <div className="border-b border-gray-200 bg-gray-50 flex-shrink-0">
        <div className="px-4 sm:px-6 flex gap-1 max-2xl:flex-wrap">
          <button
            onClick={() => setActiveMainTab('vendors')}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeMainTab === 'vendors'
                ? 'text-[#F59E0B] bg-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Vendors List</span>
            </div>
            {activeMainTab === 'vendors' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveMainTab('pay-invoices')}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeMainTab === 'pay-invoices'
                ? 'text-[#F59E0B] bg-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span>Pay Invoices</span>
            </div>
            {activeMainTab === 'pay-invoices' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveMainTab('statement')}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeMainTab === 'statement'
                ? 'text-[#F59E0B] bg-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>Vendor SoA</span>
            </div>
            {activeMainTab === 'statement' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveMainTab('aging')}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeMainTab === 'aging'
                ? 'text-[#F59E0B] bg-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>Creditors Summary</span>
            </div>
            {activeMainTab === 'aging' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]"></div>
            )}
          </button>
        </div>
      </div>

      {/* TAB 1: Vendors List */}
      {activeMainTab === 'vendors' && (
        <div className="flex-1 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto">
          {/* KPI Cards */}
          <div className="border-b border-gray-200 bg-white p-4 sm:p-6 flex-shrink-0">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-blue-900">Total Vendors</div>
                  <Building2 className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900">{totalVendors}</div>
                <div className="text-xs text-blue-700 mt-1">Active suppliers</div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-red-900">Total Payables</div>
                  <DollarSign className="w-4 h-4 text-red-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-900">AED {totalPayables.toLocaleString()}</div>
                <div className="text-xs text-red-700 mt-1">Outstanding balance</div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-amber-900">Overdue Amount</div>
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-amber-900">AED {overdueAmount.toLocaleString()}</div>
                <div className="text-xs text-amber-700 mt-1">Past due date</div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-green-900">This Month Paid</div>
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-900">AED 78,000</div>
                <div className="text-xs text-green-700 mt-1">January 2025</div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <div className="relative flex-1 max-w-md max-sm:basis-full min-w-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search vendors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="all">All Categories</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Proteins">Proteins</option>
                <option value="Dairy">Dairy</option>
                <option value="Dry Goods">Dry Goods</option>
                <option value="Beverages">Beverages</option>
                <option value="Packaging">Packaging</option>
                <option value="Other">Other</option>
              </select>

              <button className="px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Vendor List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full min-w-[920px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Vendor</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Contact</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Payment Terms</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Credit Limit</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Balance</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredVendors.map(vendor => {
                    const utilizationPercent = vendor.creditLimit > 0 ? (vendor.currentBalance / vendor.creditLimit) * 100 : 0;
                    const isNearLimit = utilizationPercent >= 80;
                    const isOverLimit = utilizationPercent >= 100;

                    return (
                      <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div>
                            <div className="text-sm font-bold text-black">{vendor.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{vendor.code}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-medium rounded border ${categoryColors[vendor.category]}`}>
                            {vendor.category}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs">
                            <div className="text-gray-900 font-medium">{vendor.contactPerson}</div>
                            <div className="text-gray-500 mt-0.5">{vendor.phone}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-700">{vendor.paymentTerms}</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm font-medium text-gray-900">
                            AED {vendor.creditLimit.toLocaleString()}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div>
                            <div className={`text-sm font-bold ${
                              vendor.currentBalance > 0 ? 'text-red-600' : 'text-green-600'
                            }`}>
                              AED {vendor.currentBalance.toLocaleString()}
                            </div>
                            {vendor.currentBalance > 0 && vendor.creditLimit > 0 && (
                              <div className={`text-xs mt-0.5 ${
                                isOverLimit ? 'text-red-600' : isNearLimit ? 'text-amber-600' : 'text-gray-500'
                              }`}>
                                {utilizationPercent.toFixed(0)}% of limit
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {vendor.status === 'Active' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </span>
                          ) : vendor.status === 'Blocked' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-700 bg-red-50 rounded whitespace-nowrap">
                              <XCircle className="w-3 h-3" />
                              Blocked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleViewStatement(vendor)}
                              className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="View Statement"
                            >
                              <FileText className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleRecordPayment(vendor)}
                              className="p-1.5 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                              title="Record Payment"
                            >
                              <CreditCard className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredVendors.length === 0 && (
                <div className="p-12 text-center">
                  <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No vendors found matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Pay Invoices */}
      {activeMainTab === 'pay-invoices' && (
        <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
          {/* Left: Vendor Selection */}
          <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex flex-col max-h-[50vh] xl:max-h-none flex-shrink-0">
            <div className="p-4 border-b border-gray-200 bg-white">
              <h3 className="text-sm font-bold text-black mb-3">Select Vendor</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search vendor..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {vendors.filter(v => v.currentBalance > 0).map(vendor => (
                <button
                  key={vendor.id}
                  onClick={() => {
                    setSelectedVendorForPayment(vendor);
                    setSelectedInvoices([]);
                    setPaymentAmount('');
                    setPaymentReference('');
                    setInvoiceAllocations({});
                  }}
                  className={`w-full p-4 text-left border-b border-gray-200 hover:bg-white transition-colors ${
                    selectedVendorForPayment?.id === vendor.id ? 'bg-white border-l-4 border-l-[#F59E0B]' : ''
                  }`}
                >
                  <div className="text-sm font-bold text-black">{vendor.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{vendor.code}</div>
                  <div className="text-xs font-semibold text-red-600 mt-2">
                    Balance: AED {vendor.currentBalance.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {vendor.invoices.filter(inv => inv.balance > 0).length} pending invoice(s)
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Invoice Payment */}
          <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
            {selectedVendorForPayment ? (
              <>
                {/* Header */}
                <div className="border-b border-gray-200 bg-white p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-bold text-black">{selectedVendorForPayment.name}</h2>
                      <p className="text-sm text-gray-500 mt-1">{selectedVendorForPayment.code}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">Total Outstanding</div>
                      <div className="text-xl sm:text-2xl font-bold text-red-600">AED {selectedVendorForPayment.currentBalance.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-xs text-blue-700">Payment Terms</div>
                      <div className="text-sm font-semibold text-blue-900 mt-1">{selectedVendorForPayment.paymentTerms}</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <div className="text-xs text-purple-700">Credit Limit</div>
                      <div className="text-sm font-semibold text-purple-900 mt-1">AED {selectedVendorForPayment.creditLimit.toLocaleString()}</div>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-3">
                      <div className="text-xs text-amber-700">Overdue Invoices</div>
                      <div className="text-sm font-semibold text-amber-900 mt-1">
                        {selectedVendorForPayment.invoices.filter(inv => inv.status === 'Overdue').length}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Entry Section */}
                <div className="border-b border-gray-200 bg-gray-50 p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Payment Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Payment Amount (AED) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Payment Method <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Cash">Cash</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Credit Card">Credit Card</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Payment Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={paymentDate}
                        onChange={(e) => setPaymentDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Reference Number
                      </label>
                      <input
                        type="text"
                        value={paymentReference}
                        onChange={(e) => setPaymentReference(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleAutoAllocate}
                    disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
                    className="w-full px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <TrendingDown className="w-4 h-4" />
                    Auto-Allocate to Invoices
                  </button>
                </div>

                {/* Invoice List with Allocation */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-black">Outstanding Invoices - Allocate Payment</h3>
                    {Object.keys(invoiceAllocations).length > 0 && (
                      <div className="text-xs text-gray-600">
                        Allocated: AED {Object.values(invoiceAllocations).reduce((sum, amt) => sum + amt, 0).toLocaleString()}
                        {' / '}
                        Entered: AED {parseFloat(paymentAmount || '0').toLocaleString()}
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    {selectedVendorForPayment.invoices.filter(inv => inv.balance > 0).map(invoice => {
                      const allocated = invoiceAllocations[invoice.id] || 0;
                      return (
                        <div
                          key={invoice.id}
                          className={`border-2 rounded-lg p-4 transition-all ${
                            allocated > 0
                              ? 'border-[#F59E0B] bg-[#FFF7ED]'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="text-sm font-bold text-black">{invoice.invoiceNo}</div>
                              <div className="text-xs text-gray-500 mt-1">Date: {invoice.date} • Due: {invoice.dueDate}</div>
                              <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-medium rounded mt-2 ${invoiceStatusColors[invoice.status]}`}>
                                {invoice.status}
                              </span>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-500 mb-1">Invoice Balance</div>
                              <div className="text-lg font-bold text-red-600">AED {invoice.balance.toLocaleString()}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{invoice.agingBucket} days</div>
                            </div>
                          </div>
                          <div className="pt-3 border-t border-gray-200">
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              Allocate Amount (AED)
                            </label>
                            <input
                              type="number"
                              value={allocated || ''}
                              onChange={(e) => handleAllocationChange(invoice.id, e.target.value)}
                              placeholder="0.00"
                              max={invoice.balance}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                            />
                            {allocated > 0 && (
                              <div className="mt-2 flex items-center justify-between text-xs">
                                <span className="text-green-600 font-medium">✓ AED {allocated.toLocaleString()} allocated</span>
                                <span className="text-gray-500">
                                  Remaining: AED {(invoice.balance - allocated).toLocaleString()}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Footer */}
                {Object.keys(invoiceAllocations).filter(id => invoiceAllocations[parseInt(id)] > 0).length > 0 && (
                  <div className="border-t border-gray-200 bg-white p-4 sm:p-6">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-xs text-blue-700">Payment Amount</div>
                        <div className="text-lg font-bold text-blue-900 mt-1">AED {parseFloat(paymentAmount || '0').toLocaleString()}</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-xs text-green-700">Total Allocated</div>
                        <div className="text-lg font-bold text-green-900 mt-1">
                          AED {Object.values(invoiceAllocations).reduce((sum, amt) => sum + amt, 0).toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-3">
                        <div className="text-xs text-amber-700">Remaining</div>
                        <div className="text-lg font-bold text-amber-900 mt-1">
                          AED {(parseFloat(paymentAmount || '0') - Object.values(invoiceAllocations).reduce((sum, amt) => sum + amt, 0)).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="mb-3 text-xs text-gray-600">
                      {Object.keys(invoiceAllocations).filter(id => invoiceAllocations[parseInt(id)] > 0).length} invoice(s) • 
                      Payment Method: {paymentMethod} • 
                      Date: {paymentDate}
                    </div>
                    <button
                      onClick={handlePayInvoices}
                      className="w-full px-4 py-3 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      Process Payment
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-sm text-gray-500">Select a vendor to view and pay invoices</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Vendor SoA */}
      {activeMainTab === 'statement' && (
        <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
          {/* Left: Vendor Selection */}
          <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex flex-col max-h-[50vh] xl:max-h-none flex-shrink-0">
            <div className="p-4 border-b border-gray-200 bg-white">
              <h3 className="text-sm font-bold text-black mb-3">Select Vendor</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search vendor..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {vendors.map(vendor => (
                <button
                  key={vendor.id}
                  onClick={() => setSelectedVendorForStatement(vendor)}
                  className={`w-full p-4 text-left border-b border-gray-200 hover:bg-white transition-colors ${
                    selectedVendorForStatement?.id === vendor.id ? 'bg-white border-l-4 border-l-[#F59E0B]' : ''
                  }`}
                >
                  <div className="text-sm font-bold text-black">{vendor.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{vendor.code}</div>
                  <div className={`text-xs font-semibold mt-2 ${
                    vendor.currentBalance > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    Balance: AED {vendor.currentBalance.toLocaleString()}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Statement View */}
          <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
            {selectedVendorForStatement ? (
              <>
                {/* Header */}
                <div className="border-b border-gray-200 bg-white p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <div>
                      <h2 className="text-lg font-bold text-black">Vendor Statement of Account</h2>
                      <p className="text-sm text-gray-500 mt-1">{selectedVendorForStatement.name} ({selectedVendorForStatement.code})</p>
                    </div>
                    <div className="flex items-center gap-2 max-2xl:flex-wrap">
                      <button
                        onClick={handleSendStatement}
                        className="px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2 whitespace-nowrap"
                      >
                        <Send className="w-4 h-4" />
                        Email
                      </button>
                      <button
                        onClick={handlePrintStatement}
                        className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
                      >
                        <Printer className="w-4 h-4" />
                        Print
                      </button>
                      <button
                        onClick={handleDownloadStatement}
                        className="px-3 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        PDF
                      </button>
                    </div>
                  </div>

                  {/* Vendor Details */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg text-sm">
                    <div>
                      <div className="text-xs text-gray-500">Contact Person</div>
                      <div className="font-medium text-gray-900 mt-0.5">{selectedVendorForStatement.contactPerson}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Phone</div>
                      <div className="font-medium text-gray-900 mt-0.5">{selectedVendorForStatement.phone}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Email</div>
                      <div className="font-medium text-gray-900 mt-0.5">{selectedVendorForStatement.email}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Payment Terms</div>
                      <div className="font-medium text-gray-900 mt-0.5">{selectedVendorForStatement.paymentTerms}</div>
                    </div>
                  </div>
                </div>

                {/* Statement Summary */}
                <div className="p-4 sm:p-6 border-b border-gray-200 bg-white">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-xs text-gray-500 mb-1">Opening Balance</div>
                      <div className="text-xl font-bold text-gray-900">AED 0</div>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4">
                      <div className="text-xs text-red-700 mb-1">Total Purchases</div>
                      <div className="text-xl font-bold text-red-900">AED {selectedVendorForStatement.totalPurchases.toLocaleString()}</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="text-xs text-green-700 mb-1">Total Payments</div>
                      <div className="text-xl font-bold text-green-900">AED {selectedVendorForStatement.totalPayments.toLocaleString()}</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-xs text-blue-700 mb-1">Closing Balance</div>
                      <div className={`text-xl font-bold ${
                        selectedVendorForStatement.currentBalance > 0 ? 'text-red-900' : 'text-green-900'
                      }`}>
                        AED {selectedVendorForStatement.currentBalance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transaction History */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Transaction History</h3>
                  
                  {/* Invoices */}
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Purchases / Invoices</h4>
                    <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[690px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Date</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Invoice No</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Due Date</th>
                            <th className="px-4 py-2 text-right text-xs font-semibold text-gray-700">Amount</th>
                            <th className="px-4 py-2 text-right text-xs font-semibold text-gray-700">Balance</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedVendorForStatement.invoices.map(invoice => (
                            <tr key={invoice.id} className="text-sm">
                              <td className="px-4 py-2 text-gray-900">{invoice.date}</td>
                              <td className="px-4 py-2 font-medium text-gray-900">{invoice.invoiceNo}</td>
                              <td className="px-4 py-2 text-gray-600">{invoice.dueDate}</td>
                              <td className="px-4 py-2 text-right text-gray-900">AED {invoice.amount.toLocaleString()}</td>
                              <td className="px-4 py-2 text-right font-semibold text-red-600">AED {invoice.balance.toLocaleString()}</td>
                              <td className="px-4 py-2">
                                <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${invoiceStatusColors[invoice.status]}`}>
                                  {invoice.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Payments */}
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Payments Made</h4>
                    <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[575px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Date</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Reference</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Method</th>
                            <th className="px-4 py-2 text-right text-xs font-semibold text-gray-700">Amount</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedVendorForStatement.payments.map(payment => (
                            <tr key={payment.id} className="text-sm">
                              <td className="px-4 py-2 text-gray-900">{payment.date}</td>
                              <td className="px-4 py-2 font-medium text-gray-900">{payment.reference}</td>
                              <td className="px-4 py-2">
                                <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${paymentMethodColors[payment.method]}`}>
                                  {payment.method}
                                </span>
                              </td>
                              <td className="px-4 py-2 text-right font-semibold text-green-600">AED {payment.amount.toLocaleString()}</td>
                              <td className="px-4 py-2">
                                <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${
                                  payment.status === 'Cleared' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                                }`}>
                                  {payment.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-sm text-gray-500">Select a vendor to view statement</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: Creditors Summary (Aging Analysis) */}
      {activeMainTab === 'aging' && (
        <div className="flex-1 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto">
          {/* Header */}
          <div className="border-b border-gray-200 bg-white p-4 sm:p-6">
            <h2 className="text-lg font-bold text-black mb-1">Creditors Aging Analysis</h2>
            <p className="text-sm text-gray-500">Outstanding payables breakdown by aging period</p>
          </div>

          {/* Aging Summary Cards */}
          <div className="border-b border-gray-200 bg-white p-4 sm:p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-green-900">0-30 Days</div>
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-900">AED {aging['0-30'].toLocaleString()}</div>
                <div className="text-xs text-green-700 mt-1">Current obligations</div>
                <div className="mt-3 pt-3 border-t border-green-200">
                  <div className="text-xs text-green-700">
                    {Math.round((aging['0-30'] / totalPayables) * 100)}% of total
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-blue-900">31-60 Days</div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900">AED {aging['31-60'].toLocaleString()}</div>
                <div className="text-xs text-blue-700 mt-1">Slightly aged</div>
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <div className="text-xs text-blue-700">
                    {Math.round((aging['31-60'] / totalPayables) * 100)}% of total
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-amber-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-amber-900">61-90 Days</div>
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-amber-900">AED {aging['61-90'].toLocaleString()}</div>
                <div className="text-xs text-amber-700 mt-1">Aged payables</div>
                <div className="mt-3 pt-3 border-t border-amber-200">
                  <div className="text-xs text-amber-700">
                    {Math.round((aging['61-90'] / totalPayables) * 100)}% of total
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-red-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-red-900">90+ Days</div>
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <XCircle className="w-4 h-4 text-red-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-900">AED {aging['90+'].toLocaleString()}</div>
                <div className="text-xs text-red-700 mt-1">Critical / Overdue</div>
                <div className="mt-3 pt-3 border-t border-red-200">
                  <div className="text-xs text-red-700">
                    {Math.round((aging['90+'] / totalPayables) * 100)}% of total
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vendor-wise Aging Details */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <h3 className="text-sm font-bold text-black mb-4">Vendor-wise Aging Details</h3>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full min-w-[690px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Vendor</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">0-30 Days</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">31-60 Days</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">61-90 Days</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">90+ Days</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vendors.filter(v => v.currentBalance > 0).map(vendor => {
                    const vendorAging = {
                      '0-30': vendor.invoices.filter(inv => inv.agingBucket === '0-30' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0),
                      '31-60': vendor.invoices.filter(inv => inv.agingBucket === '31-60' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0),
                      '61-90': vendor.invoices.filter(inv => inv.agingBucket === '61-90' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0),
                      '90+': vendor.invoices.filter(inv => inv.agingBucket === '90+' && inv.balance > 0).reduce((s, inv) => s + inv.balance, 0)
                    };

                    return (
                      <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div>
                            <div className="text-sm font-bold text-black">{vendor.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{vendor.code}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className={`text-sm font-semibold ${vendorAging['0-30'] > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                            {vendorAging['0-30'] > 0 ? `AED ${vendorAging['0-30'].toLocaleString()}` : '-'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className={`text-sm font-semibold ${vendorAging['31-60'] > 0 ? 'text-blue-600' : 'text-gray-400'}`}>
                            {vendorAging['31-60'] > 0 ? `AED ${vendorAging['31-60'].toLocaleString()}` : '-'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className={`text-sm font-semibold ${vendorAging['61-90'] > 0 ? 'text-amber-600' : 'text-gray-400'}`}>
                            {vendorAging['61-90'] > 0 ? `AED ${vendorAging['61-90'].toLocaleString()}` : '-'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className={`text-sm font-semibold ${vendorAging['90+'] > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                            {vendorAging['90+'] > 0 ? `AED ${vendorAging['90+'].toLocaleString()}` : '-'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm font-bold text-gray-900">
                            AED {vendor.currentBalance.toLocaleString()}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot className="bg-gray-50 border-t-2 border-gray-300">
                  <tr>
                    <td className="px-4 py-3 text-sm font-bold text-black">TOTAL</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-green-900">AED {aging['0-30'].toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-blue-900">AED {aging['31-60'].toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-amber-900">AED {aging['61-90'].toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-red-900">AED {aging['90+'].toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-black">AED {totalPayables.toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Create Vendor Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-black">Create Vendor</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              {/* Basic Information */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Vendor Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., VND-008"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Vendor Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., New Supplier LLC"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Category <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select category</option>
                  <option>Vegetables</option>
                  <option>Proteins</option>
                  <option>Dairy</option>
                  <option>Dry Goods</option>
                  <option>Beverages</option>
                  <option>Packaging</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Contact Person Details */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 mt-4">Contact Person Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Contact Person Name
                    </label>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Designation
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Sales Manager"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+971-XX-XXX-XXXX"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+971-5X-XXX-XXXX"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="email@vendor.com"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              {/* Company Details */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 mt-4">Company Details</h3>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Address
                  </label>
                  <textarea
                    placeholder="Full address"
                    rows={2}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Tax ID / TRN
                    </label>
                    <input
                      type="text"
                      placeholder="TRN-XXXXXXXXXXXXX"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Payment Terms
                    </label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option>Cash on Delivery</option>
                      <option>Net 15</option>
                      <option>Net 30</option>
                      <option>Net 45</option>
                      <option>Net 60</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Credit Limit (AED)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              {/* Opening Balance */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 mt-4">Opening Balance</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Opening Balance Amount (AED)
                    </label>
                    <input
                      type="number"
                      placeholder="0.00"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Balance Type
                    </label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option value="cr">Cr (Payable)</option>
                      <option value="dr">Dr (Advance)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Cr (Credit):</strong> We owe the vendor (Accounts Payable)<br />
                    <strong>Dr (Debit):</strong> Vendor owes us (Advance Payment)
                  </p>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 sticky bottom-0 bg-white max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateVendor}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Vendor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
