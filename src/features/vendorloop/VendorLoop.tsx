import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Users,
  FileText,
  TrendingUp,
  Settings,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Edit,
  Eye,
  Mail,
  Phone,
  MapPin,
  Building2,
  CreditCard,
  Calendar,
  Clock,
  Target,
  Send,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Save,
  X,
  Bell,
  Activity,
  BarChart3,
  Home,
  Package,
  Truck,
  AlertTriangle,
  Star,
  Award,
  TrendingDown,
  Zap,
  DollarSign,
  Percent,
  History,
  Lock,
  BadgeCheck,
  LayoutGrid,
  RefreshCw,
  Copy,
  ExternalLink,
  Tag,
  Layers,
  ShoppingBag,
  ClipboardList,
  Receipt,
  CircleDollarSign,
  MessageSquare,
  Image,
  FileCheck,
  FilePlus,
  ArrowRight,
  GitBranch,
  Archive,
  Timer,
  ThumbsUp,
  ThumbsDown,
  ShieldCheck,
  Fingerprint,
  Link2,
  Calculator,
  Wallet
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface VendorLoopProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // Vendors
  | 'vendor-directory' | 'vendor-profile' | 'vendor-items' | 'contracts-documents'
  // Purchasing
  | 'reorder-suggestions' | 'rfq-compare' | 'lpo-list' | 'order-tracking' | 'deliveries-schedule' | 'claims-returns'
  // Receiving & Billing
  | 'grn-receiving' | 'purchase-invoices' | 'credit-notes'
  // Finance
  | 'vendor-statements' | 'payments-register'
  // Controls
  | 'approvals' | 'audit-log' | 'settings';

interface Vendor {
  id: string;
  name: string;
  code: string;
  category: 'Meat & Seafood' | 'Dairy' | 'Vegetables & Fruits' | 'Dry Goods' | 'Packaging' | 'Beverages';
  status: 'Active' | 'On Hold' | 'Blacklisted';
  phone: string;
  email: string;
  trn: string;
  contact: string;
  paymentTerms: string;
  leadTime: number;
  openPOs: number;
  overdueDeliveries: number;
  unresolvedClaims: number;
  apBalance: number;
  onTimeRate: number;
  fillRate: number;
  claimsRate: number;
  lastOrderDate: string;
  serviceAreas?: string[];
}

interface LPO {
  id: string;
  poNumber: string;
  vendor: string;
  outlet: string;
  orderDate: string;
  expectedDate: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Sent' | 'Acknowledged' | 'In Transit' | 'Delivered' | 'Partially Received' | 'Closed';
  totalAmount: number;
  itemCount: number;
  createdBy: string;
  approvedBy?: string;
  acknowledgedDate?: string;
}

interface Delivery {
  id: string;
  poNumber: string;
  vendor: string;
  outlet: string;
  scheduledDate: string;
  timeSlot: string;
  status: 'Scheduled' | 'In Transit' | 'Arrived' | 'Receiving' | 'Completed' | 'Delayed';
  itemCount: number;
  receiver?: string;
  notes?: string;
}

interface Claim {
  id: string;
  claimNumber: string;
  vendor: string;
  poNumber: string;
  reason: 'Shortage' | 'Damage' | 'Wrong Item' | 'Expired' | 'Quality Issue';
  status: 'Open' | 'In Review' | 'Resolved' | 'Closed';
  amount: number;
  claimDate: string;
  resolution?: 'Replace' | 'Refund' | 'Credit Note' | 'Write-off';
  hasPhotos: boolean;
}

interface ReorderSuggestion {
  id: string;
  itemName: string;
  category: string;
  onHand: number;
  minLevel: number;
  parLevel: number;
  suggestedQty: number;
  lastCost: number;
  defaultVendor: string;
  uom: string;
  packSize: number;
}

const statusColors = {
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'On Hold': 'bg-amber-100 text-amber-700 border-amber-300',
  'Blacklisted': 'bg-red-100 text-red-700 border-red-300',
  'Draft': 'bg-gray-100 text-gray-700 border-gray-300',
  'Pending Approval': 'bg-blue-100 text-blue-700 border-blue-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'Sent': 'bg-purple-100 text-purple-700 border-purple-300',
  'Acknowledged': 'bg-teal-100 text-teal-700 border-teal-300',
  'In Transit': 'bg-[#14B8A6]/10 text-[#14B8A6] border-[#14B8A6]/30',
  'Delivered': 'bg-green-100 text-green-700 border-green-300',
  'Partially Received': 'bg-amber-100 text-amber-700 border-amber-300',
  'Closed': 'bg-gray-100 text-gray-700 border-gray-300',
  'Scheduled': 'bg-blue-100 text-blue-700 border-blue-300',
  'Arrived': 'bg-teal-100 text-teal-700 border-teal-300',
  'Receiving': 'bg-purple-100 text-purple-700 border-purple-300',
  'Completed': 'bg-green-100 text-green-700 border-green-300',
  'Delayed': 'bg-red-100 text-red-700 border-red-300',
  'Open': 'bg-red-100 text-red-700 border-red-300',
  'In Review': 'bg-blue-100 text-blue-700 border-blue-300',
  'Resolved': 'bg-green-100 text-green-700 border-green-300'
};

const categoryIcons = {
  'Meat & Seafood': Package,
  'Dairy': Package,
  'Vegetables & Fruits': Package,
  'Dry Goods': Package,
  'Packaging': Package,
  'Beverages': Package
};

export default function VendorLoop({ onBack, onNavigate }: VendorLoopProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [activeTab, setActiveTab] = useState<'overview' | 'items' | 'terms' | 'documents' | 'orders' | 'claims' | 'scorecard'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);

  // Mock data
  const vendors: Vendor[] = [
    {
      id: '1',
      name: 'Al Rawdah Fresh Meat',
      code: 'VEN-001',
      category: 'Meat & Seafood',
      status: 'Active',
      phone: '+971-4-555-1234',
      email: 'orders@alrawdah.ae',
      trn: '100234567890003',
      contact: 'Ahmed Hassan',
      paymentTerms: 'Net 30',
      leadTime: 1,
      openPOs: 3,
      overdueDeliveries: 0,
      unresolvedClaims: 0,
      apBalance: 28500,
      onTimeRate: 96,
      fillRate: 98,
      claimsRate: 1.2,
      lastOrderDate: '2026-01-16',
      serviceAreas: ['Dubai', 'Sharjah']
    },
    {
      id: '2',
      name: 'Emirates Dairy Products',
      code: 'VEN-012',
      category: 'Dairy',
      status: 'Active',
      phone: '+971-4-555-2345',
      email: 'sales@emiratesdairy.ae',
      trn: '100345678901234',
      contact: 'Sarah Mohammed',
      paymentTerms: 'Net 15',
      leadTime: 2,
      openPOs: 2,
      overdueDeliveries: 1,
      unresolvedClaims: 1,
      apBalance: 15800,
      onTimeRate: 88,
      fillRate: 92,
      claimsRate: 3.5,
      lastOrderDate: '2026-01-15',
      serviceAreas: ['Dubai', 'Abu Dhabi']
    },
    {
      id: '3',
      name: 'Fresh Farm Produce',
      code: 'VEN-024',
      category: 'Vegetables & Fruits',
      status: 'Active',
      phone: '+971-4-555-3456',
      email: 'orders@freshfarm.ae',
      trn: '100456789012345',
      contact: 'Omar Ali',
      paymentTerms: 'Cash on Delivery',
      leadTime: 1,
      openPOs: 5,
      overdueDeliveries: 0,
      unresolvedClaims: 0,
      apBalance: 8200,
      onTimeRate: 94,
      fillRate: 95,
      claimsRate: 2.1,
      lastOrderDate: '2026-01-17',
      serviceAreas: ['Dubai']
    },
    {
      id: '4',
      name: 'Gulf Packaging Solutions',
      code: 'VEN-035',
      category: 'Packaging',
      status: 'On Hold',
      phone: '+971-4-555-4567',
      email: 'info@gulfpack.ae',
      trn: '100567890123456',
      contact: 'Fatima Ahmed',
      paymentTerms: 'Net 45',
      leadTime: 7,
      openPOs: 1,
      overdueDeliveries: 2,
      unresolvedClaims: 2,
      apBalance: 12400,
      onTimeRate: 72,
      fillRate: 85,
      claimsRate: 8.5,
      lastOrderDate: '2025-12-28',
      serviceAreas: ['Dubai', 'Sharjah', 'Ajman']
    }
  ];

  const lpos: LPO[] = [
    {
      id: '1',
      poNumber: 'LPO-2026-0234',
      vendor: 'Al Rawdah Fresh Meat',
      outlet: 'Downtown Branch',
      orderDate: '2026-01-17',
      expectedDate: '2026-01-18',
      status: 'Sent',
      totalAmount: 8450,
      itemCount: 12,
      createdBy: 'Manager'
    },
    {
      id: '2',
      poNumber: 'LPO-2026-0235',
      vendor: 'Fresh Farm Produce',
      outlet: 'Mall Branch',
      orderDate: '2026-01-17',
      expectedDate: '2026-01-19',
      status: 'Acknowledged',
      totalAmount: 3280,
      itemCount: 24,
      createdBy: 'Chef',
      acknowledgedDate: '2026-01-17'
    },
    {
      id: '3',
      poNumber: 'LPO-2026-0232',
      vendor: 'Emirates Dairy Products',
      outlet: 'Downtown Branch',
      orderDate: '2026-01-16',
      expectedDate: '2026-01-18',
      status: 'In Transit',
      totalAmount: 5670,
      itemCount: 18,
      createdBy: 'Manager'
    },
    {
      id: '4',
      poNumber: 'LPO-2026-0228',
      vendor: 'Al Rawdah Fresh Meat',
      outlet: 'Airport Branch',
      orderDate: '2026-01-15',
      expectedDate: '2026-01-16',
      status: 'Delivered',
      totalAmount: 12350,
      itemCount: 15,
      createdBy: 'Manager'
    }
  ];

  const deliveries: Delivery[] = [
    {
      id: '1',
      poNumber: 'LPO-2026-0232',
      vendor: 'Emirates Dairy Products',
      outlet: 'Downtown Branch',
      scheduledDate: '2026-01-18',
      timeSlot: '08:00 - 10:00',
      status: 'In Transit',
      itemCount: 18
    },
    {
      id: '2',
      poNumber: 'LPO-2026-0234',
      vendor: 'Al Rawdah Fresh Meat',
      outlet: 'Downtown Branch',
      scheduledDate: '2026-01-18',
      timeSlot: '06:00 - 08:00',
      status: 'Scheduled',
      itemCount: 12,
      receiver: 'Omar - Kitchen'
    },
    {
      id: '3',
      poNumber: 'LPO-2026-0235',
      vendor: 'Fresh Farm Produce',
      outlet: 'Mall Branch',
      scheduledDate: '2026-01-19',
      timeSlot: '07:00 - 09:00',
      status: 'Scheduled',
      itemCount: 24
    }
  ];

  const claims: Claim[] = [
    {
      id: '1',
      claimNumber: 'CLM-2026-0012',
      vendor: 'Emirates Dairy Products',
      poNumber: 'LPO-2026-0225',
      reason: 'Shortage',
      status: 'Open',
      amount: 450,
      claimDate: '2026-01-16',
      hasPhotos: true
    },
    {
      id: '2',
      claimNumber: 'CLM-2026-0011',
      vendor: 'Gulf Packaging Solutions',
      poNumber: 'LPO-2025-1890',
      reason: 'Damage',
      status: 'In Review',
      amount: 1200,
      claimDate: '2026-01-15',
      resolution: 'Replace',
      hasPhotos: true
    }
  ];

  const reorderSuggestions: ReorderSuggestion[] = [
    {
      id: '1',
      itemName: 'Chicken Breast (Fresh)',
      category: 'Meat & Seafood',
      onHand: 15,
      minLevel: 20,
      parLevel: 50,
      suggestedQty: 35,
      lastCost: 42.50,
      defaultVendor: 'Al Rawdah Fresh Meat',
      uom: 'KG',
      packSize: 5
    },
    {
      id: '2',
      itemName: 'Full Cream Milk',
      category: 'Dairy',
      onHand: 8,
      minLevel: 12,
      parLevel: 24,
      suggestedQty: 16,
      lastCost: 28.00,
      defaultVendor: 'Emirates Dairy Products',
      uom: 'LTR',
      packSize: 4
    },
    {
      id: '3',
      itemName: 'Tomatoes (Local)',
      category: 'Vegetables',
      onHand: 5,
      minLevel: 10,
      parLevel: 25,
      suggestedQty: 20,
      lastCost: 15.50,
      defaultVendor: 'Fresh Farm Produce',
      uom: 'KG',
      packSize: 5
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedVendor(null);
  };

  const handleViewVendor = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setCurrentScreen('vendor-profile');
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="VendorLoop" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* VendorLoop Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-teal-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#14B8A6] rounded-xl">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">VendorLoop</h2>
            <p className="text-xs text-gray-600">Purchasing & Vendors</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Dashboard Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Dashboard</div>
          <button
            onClick={() => navigateToScreen('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'overview' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">6</span>
          </button>
        </div>

        {/* Vendors Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Vendors</div>
          <button
            onClick={() => navigateToScreen('vendor-directory')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'vendor-directory' || currentScreen === 'vendor-profile' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Vendor Directory</span>
          </button>
          <button
            onClick={() => navigateToScreen('vendor-items')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'vendor-items' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span className="text-sm font-medium">Items & Price Lists</span>
          </button>
          <button
            onClick={() => navigateToScreen('contracts-documents')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'contracts-documents' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Contracts & Documents</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-orange-100 text-orange-700 rounded-full whitespace-nowrap">4</span>
          </button>
        </div>

        {/* Purchasing Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Purchasing</div>
          <button
            onClick={() => navigateToScreen('reorder-suggestions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reorder-suggestions' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Reorder Suggestions</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">23</span>
          </button>
          <button
            onClick={() => navigateToScreen('rfq-compare')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'rfq-compare' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span className="text-sm font-medium">RFQ / Quote Compare</span>
          </button>
          <button
            onClick={() => navigateToScreen('lpo-list')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'lpo-list' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">LPOs (Purchase Orders)</span>
          </button>
          <button
            onClick={() => navigateToScreen('order-tracking')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'order-tracking' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span className="text-sm font-medium">Order Tracking</span>
          </button>
          <button
            onClick={() => navigateToScreen('deliveries-schedule')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'deliveries-schedule' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span className="text-sm font-medium">Deliveries Schedule</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">3</span>
          </button>
          <button
            onClick={() => navigateToScreen('claims-returns')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'claims-returns' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Claims / Returns</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">2</span>
          </button>
        </div>

        {/* Receiving & Billing Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Receiving & Billing</div>
          <button
            onClick={() => navigateToScreen('grn-receiving')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'grn-receiving' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span className="text-sm font-medium">GRN / Receiving</span>
          </button>
          <button
            onClick={() => navigateToScreen('purchase-invoices')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'purchase-invoices' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span className="text-sm font-medium">Purchase Invoices</span>
          </button>
          <button
            onClick={() => navigateToScreen('credit-notes')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'credit-notes' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Supplier Credit Notes</span>
          </button>
        </div>

        {/* Finance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Finance (AP)</div>
          <button
            onClick={() => navigateToScreen('vendor-statements')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'vendor-statements' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <CircleDollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Vendor Statements</span>
          </button>
          <button
            onClick={() => navigateToScreen('payments-register')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'payments-register' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-medium">Payments Register</span>
          </button>
        </div>

        {/* Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Controls</div>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">4</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#14B8A6] text-white shadow-md' : 'text-gray-700 hover:bg-teal-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </AppSidebar>
  );

  // OVERVIEW DASHBOARD SCREEN
  if (currentScreen === 'overview') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">VendorLoop Overview</h1>
                <p className="text-xs text-gray-600">Purchasing & vendor management dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => navigateToScreen('reorder-suggestions')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <Zap className="w-4 h-4 inline mr-1" />
                Auto LPO
              </button>
              <button 
                onClick={() => navigateToScreen('lpo-list')}
                className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New LPO
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* KPI Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100 rounded whitespace-nowrap">Pending</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">4</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">POs Pending Approval</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <Truck className="w-5 h-5 text-teal-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">3</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Deliveries Today</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">2</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Late Deliveries</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">2</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Open Claims</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Receipt className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">5</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Invoices On Hold</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">7</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Price Variance Alerts</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Today's Deliveries */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#14B8A6]" />
                    Today's Deliveries
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('deliveries-schedule')}
                    className="text-sm font-bold text-[#14B8A6] hover:text-[#0F9688]"
                  >
                    View Schedule →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '340px' }}>
                  <table className="w-full min-w-[575px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">PO Number</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Vendor</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Time Slot</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase w-[120px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {deliveries.map((delivery) => (
                        <tr key={delivery.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{delivery.poNumber}</div>
                            <div className="text-xs text-gray-600">{delivery.outlet}</div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">{delivery.vendor}</td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-medium text-black">{delivery.timeSlot}</div>
                            <div className="text-xs text-gray-600">{delivery.itemCount} items</div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[delivery.status]}`}>
                              {delivery.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button className="px-3 py-1.5 text-xs font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg transition-colors whitespace-nowrap">
                                Create GRN
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pending Approvals */}
              <div className="xl:col-span-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-blue-600" />
                    Pending Approvals
                  </h3>
                  <span className="px-2.5 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">
                    4 pending
                  </span>
                </div>
                <div className="p-5 space-y-3" style={{ height: '340px', overflowY: 'auto' }}>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black">LPO-2026-0236</div>
                        <div className="text-xs text-gray-600">Al Rawdah Fresh Meat</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded whitespace-nowrap">High Value</span>
                    </div>
                    <div className="text-sm font-bold text-black mb-2">AED 15,450</div>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg whitespace-nowrap">
                        Approve
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        Review
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black">LPO-2026-0237</div>
                        <div className="text-xs text-gray-600">Fresh Farm Produce</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded whitespace-nowrap">Price Variance</span>
                    </div>
                    <div className="text-sm font-bold text-black mb-2">AED 4,280</div>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg whitespace-nowrap">
                        Approve
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vendor Scorecard + Spend Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-amber-600" />
                  Top Vendors by Performance
                </h3>
                <div className="space-y-3">
                  {vendors.slice(0, 3).map((vendor, idx) => (
                    <div key={vendor.id} className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-black">{vendor.name}</div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(vendor.onTimeRate / 20) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <div className="text-gray-600">On-time</div>
                          <div className="font-semibold text-green-600">{vendor.onTimeRate}%</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Fill Rate</div>
                          <div className="font-semibold text-blue-600">{vendor.fillRate}%</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Claims</div>
                          <div className="font-semibold text-amber-600">{vendor.claimsRate}%</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-[#14B8A6]" />
                  Spend by Vendor (This Month)
                </h3>
                <div className="space-y-3">
                  {vendors.slice(0, 4).map((vendor) => (
                    <div key={vendor.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700">{vendor.name}</span>
                        <span className="text-sm font-bold text-black">AED {vendor.apBalance.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#14B8A6]" 
                          style={{ width: `${(vendor.apBalance / 30000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Total AP Balance</span>
                    <span className="text-lg font-bold text-black">AED {vendors.reduce((sum, v) => sum + v.apBalance, 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VENDOR DIRECTORY SCREEN
  if (currentScreen === 'vendor-directory') {
    const filteredVendors = vendors.filter(vendor => 
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.phone.includes(searchQuery) ||
      vendor.trn.includes(searchQuery)
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Vendor Directory</h1>
                <p className="text-xs text-gray-600">{vendors.length} registered vendors</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, code, TRN, phone..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14B8A6] w-full sm:w-96"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                Add Vendor
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Import
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{vendors.filter(v => v.status === 'Active').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">Active</div>
              </div>
              <div className="px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-amber-700">{vendors.filter(v => v.status === 'On Hold').length}</div>
                <div className="text-xs font-semibold text-amber-600 uppercase">On Hold</div>
              </div>
              <div className="px-4 py-3 bg-red-50 border-2 border-red-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-700">{vendors.filter(v => v.overdueDeliveries > 0).length}</div>
                <div className="text-xs font-semibold text-red-600 uppercase">With Overdue</div>
              </div>
              <div className="px-4 py-3 bg-purple-50 border-2 border-purple-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-700">{vendors.filter(v => v.unresolvedClaims > 0).length}</div>
                <div className="text-xs font-semibold text-purple-600 uppercase">With Claims</div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14B8A6] bg-white">
                  <option>All Categories</option>
                  <option>Meat & Seafood</option>
                  <option>Dairy</option>
                  <option>Vegetables & Fruits</option>
                  <option>Dry Goods</option>
                  <option>Packaging</option>
                  <option>Beverages</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14B8A6] bg-white">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>On Hold</option>
                  <option>Blacklisted</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14B8A6] bg-white">
                  <option>All Service Areas</option>
                  <option>Dubai</option>
                  <option>Abu Dhabi</option>
                  <option>Sharjah</option>
                </select>
              </div>
            </div>

            {/* Vendor Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Vendor</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Code</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Category</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Open POs</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Overdue</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Claims</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">AP Balance</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredVendors.map((vendor) => (
                      <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-[#14B8A6]">
                                {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </span>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black">{vendor.name}</div>
                              <div className="text-xs text-gray-600">{vendor.contact}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-700">{vendor.code}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{vendor.category}</td>
                        <td className="px-4 py-4 text-center">
                          <span className="px-2.5 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">
                            {vendor.openPOs}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          {vendor.overdueDeliveries > 0 ? (
                            <span className="px-2.5 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">
                              {vendor.overdueDeliveries}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {vendor.unresolvedClaims > 0 ? (
                            <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">
                              {vendor.unresolvedClaims}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-black">
                          AED {vendor.apBalance.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[vendor.status]}`}>
                            {vendor.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleViewVendor(vendor)}
                              className="p-1.5 hover:bg-teal-50 rounded-lg transition-colors group"
                              title="View Profile"
                            >
                              <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#14B8A6]" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Edit">
                              <Edit className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VENDOR PROFILE SCREEN (360° View)
  if (currentScreen === 'vendor-profile' && selectedVendor) {

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('vendor-directory')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-[#14B8A6]">
                    {selectedVendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedVendor.name}</h1>
                  <p className="text-xs text-gray-600">{selectedVendor.code} • {selectedVendor.category}</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedVendor.status]}`}>
                  {selectedVendor.status}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Mail className="w-4 h-4 inline mr-1" />
                Send Email
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New LPO
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Profile Header Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Contact & Performance Card */}
              <div className="xl:col-span-8 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Contact Person</div>
                    <div className="text-sm font-bold text-black">{selectedVendor.contact}</div>
                    <div className="text-xs text-gray-600 mt-1">{selectedVendor.phone}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Payment Terms</div>
                    <div className="text-sm font-bold text-black">{selectedVendor.paymentTerms}</div>
                    <div className="text-xs text-gray-600 mt-1">Lead Time: {selectedVendor.leadTime} day(s)</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">On-Time Rate</div>
                    <div className="text-xl sm:text-2xl font-bold text-green-600">{selectedVendor.onTimeRate}%</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Fill Rate</div>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">{selectedVendor.fillRate}%</div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="xl:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-sm font-bold text-black mb-4">Current Status</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Open POs</span>
                    <span className="px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded whitespace-nowrap">{selectedVendor.openPOs}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">AP Balance</span>
                    <span className="text-sm font-bold text-black">AED {selectedVendor.apBalance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Last Order</span>
                    <span className="text-sm text-gray-700">{selectedVendor.lastOrderDate}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Tab Headers */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200 bg-white overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'overview' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('items')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'items' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Items & Pricing
                </button>
                <button
                  onClick={() => setActiveTab('terms')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'terms' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Terms & Banking
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'documents' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Documents
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'orders' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Orders
                </button>
                <button
                  onClick={() => setActiveTab('claims')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'claims' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Claims
                </button>
                <button
                  onClick={() => setActiveTab('scorecard')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'scorecard' ? 'bg-[#14B8A6] text-white' : 'text-gray-600 hover:bg-teal-50'
                  }`}
                >
                  Scorecard
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6 bg-white min-h-[500px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-black mb-4">Vendor Information</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">TRN</label>
                          <div className="text-sm font-mono text-black mt-1">{selectedVendor.trn}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Email</label>
                          <div className="text-sm text-blue-600 mt-1">{selectedVendor.email}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Phone</label>
                          <div className="text-sm text-black mt-1">{selectedVendor.phone}</div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t-2 border-gray-100">
                      <h3 className="text-base font-bold text-black mb-4">Service Areas</h3>
                      <div className="flex gap-2">
                        {selectedVendor.serviceAreas?.map((area, i) => (
                          <span key={i} className="px-3 py-1.5 text-sm bg-teal-100 text-teal-700 font-semibold rounded-lg">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'scorecard' && (
                  <div>
                    <h3 className="text-base font-bold text-black mb-4">Performance Scorecard</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          </div>
                          <span className="text-xs font-bold text-green-600">Excellent</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{selectedVendor.onTimeRate}%</div>
                        <div className="text-xs font-semibold text-gray-600 uppercase">On-Time Delivery</div>
                      </div>

                      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Package className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="text-xs font-bold text-blue-600">Good</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{selectedVendor.fillRate}%</div>
                        <div className="text-xs font-semibold text-gray-600 uppercase">Fill Rate</div>
                      </div>

                      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 bg-amber-100 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-amber-600" />
                          </div>
                          <span className="text-xs font-bold text-amber-600">Monitor</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{selectedVendor.claimsRate}%</div>
                        <div className="text-xs font-semibold text-gray-600 uppercase">Claims Rate</div>
                      </div>
                    </div>
                  </div>
                )}

                {(activeTab === 'items' || activeTab === 'terms' || activeTab === 'documents' || activeTab === 'orders' || activeTab === 'claims') && (
                  <div className="text-center py-12">
                    <LayoutGrid className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-700 mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Tab</h3>
                    <p className="text-gray-500">Content for this tab will be implemented</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // REORDER SUGGESTIONS SCREEN
  if (currentScreen === 'reorder-suggestions') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Reorder Suggestions</h1>
                <p className="text-xs text-gray-600">Auto-generated from StockIQ min/par levels</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#14B8A6] hover:bg-[#0F9688] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Zap className="w-4 h-4 inline mr-1" />
                Auto Create LPOs
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <RefreshCw className="w-4 h-4 inline mr-1" />
                Refresh
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Summary Card */}
            <div className="bg-gradient-to-r from-teal-50 to-white border-2 border-teal-200 rounded-xl p-5 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-black mb-1">23 Items Need Reordering</h3>
                  <p className="text-sm text-gray-600">Grouped by {new Set(reorderSuggestions.map(r => r.defaultVendor)).size} vendors • Estimated total: AED 12,450</p>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#14B8A6]" />
                  <span className="text-sm font-bold text-[#14B8A6]">Smart Suggestions</span>
                </div>
              </div>
            </div>

            {/* Reorder Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">
                        <input type="checkbox" className="rounded border-gray-300" />
                      </th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Item</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">On Hand</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Min/Par</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Suggested Qty</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Last Cost</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Default Vendor</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {reorderSuggestions.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm font-bold text-black">{item.itemName}</div>
                          <div className="text-xs text-gray-600">{item.category}</div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm font-bold text-red-600">{item.onHand} {item.uom}</span>
                        </td>
                        <td className="px-4 py-4 text-right text-sm text-gray-700">
                          {item.minLevel} / {item.parLevel}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="text-sm font-bold text-[#14B8A6]">{item.suggestedQty} {item.uom}</div>
                          <div className="text-xs text-gray-600">~{Math.ceil(item.suggestedQty / item.packSize)} packs</div>
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-semibold text-black">
                          AED {item.lastCost.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{item.defaultVendor}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button className="p-1.5 hover:bg-teal-50 rounded-lg transition-colors group">
                              <Edit className="w-4 h-4 text-gray-400 group-hover:text-[#14B8A6]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PLACEHOLDER FOR OTHER SCREENS
  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-white">
      {renderLeftNav()}
      
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
        <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center shadow-sm py-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-100 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-[#14B8A6]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                {currentScreen.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h1>
              <p className="text-xs text-gray-600">Module under development</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-12 text-center">
            <LayoutGrid className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Screen Under Development</h3>
            <p className="text-gray-500">This screen will be implemented next</p>
          </div>
        </div>
      </div>
    </div>
  );
}
