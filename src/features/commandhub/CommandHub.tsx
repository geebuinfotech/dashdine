import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Building2,
  Monitor,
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
  Wallet,
  Wifi,
  WifiOff,
  Server,
  Radio,
  Printer,
  Smartphone,
  Store,
  ChefHat,
  Shield,
  Globe,
  Command,
  Power,
  PlayCircle,
  PauseCircle,
  StopCircle,
  Map,
  MapPin as LocationIcon
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface CommandHubProps {
  onBack: () => void;
}

type Screen = 
  // Command Center
  | 'overview' | 'live-ops' | 'alerts-tasks'
  // Outlets
  | 'outlet-directory' | 'outlet-profile' | 'business-hours' | 'devices-printers'
  // Standardization
  | 'menu-pricing-control' | 'tax-rules' | 'recipe-standards' | 'templates-branding'
  // Governance
  | 'approvals-center' | 'policy-manager' | 'audit-log' | 'period-locks'
  // Performance
  | 'sales-snapshot' | 'staff-snapshot' | 'inventory-snapshot' | 'kitchen-snapshot'
  // Franchise
  | 'franchisees' | 'royalty-fees' | 'brand-compliance' | 'support-tickets'
  // Admin
  | 'roles-permissions' | 'data-sync' | 'integrations';

interface Outlet {
  id: string;
  name: string;
  code: string;
  type: 'Company-Owned' | 'Franchise' | 'Cloud Kitchen' | 'Kiosk';
  location: string;
  city: string;
  status: 'Online' | 'Offline' | 'Issue' | 'Closed';
  manager: string;
  phone: string;
  openingSessions: number;
  todaySales: number;
  todayTransactions: number;
  avgTicket: number;
  posOnline: boolean;
  kdsOnline: boolean;
  printerStatus: 'OK' | 'Warning' | 'Error';
  orderBacklog: number;
  criticalStockAlerts: number;
  attendanceExceptions: number;
  lastSync: string;
  franchisee?: string;
}

interface LiveOutletStatus {
  outletId: string;
  outletName: string;
  status: 'Operational' | 'Warning' | 'Critical' | 'Offline';
  openSessions: number;
  cashierOnline: boolean;
  kdsOnline: boolean;
  orderBacklog: number;
  printerHealth: 'OK' | 'Warning' | 'Error';
  redFlags: string[];
  lastHeartbeat: string;
}

interface Approval {
  id: string;
  type: 'Discount' | 'Void' | 'LPO' | 'Stock Adjustment' | 'Payroll' | 'Item OOS';
  module: 'ServePOS' | 'VendorLoop' | 'StockIQ' | 'StaffSuite' | 'KitchView';
  outlet: string;
  requestedBy: string;
  amount?: number;
  reason: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'Approved' | 'Rejected';
  requestedAt: string;
  slaMinutes: number;
  slaRemaining: number;
}

interface Alert {
  id: string;
  severity: 'Critical' | 'Warning' | 'Info';
  outlet: string;
  category: 'Operations' | 'Sales' | 'Inventory' | 'Staff' | 'Technical';
  message: string;
  timestamp: string;
  actionRequired: boolean;
}

const statusColors = {
  'Online': 'bg-green-100 text-green-700 border-green-300',
  'Offline': 'bg-gray-100 text-gray-700 border-gray-300',
  'Issue': 'bg-red-100 text-red-700 border-red-300',
  'Closed': 'bg-gray-100 text-gray-700 border-gray-300',
  'Operational': 'bg-green-100 text-green-700 border-green-300',
  'Warning': 'bg-amber-100 text-amber-700 border-amber-300',
  'Critical': 'bg-red-100 text-red-700 border-red-300',
  'Pending': 'bg-blue-100 text-blue-700 border-blue-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'Rejected': 'bg-red-100 text-red-700 border-red-300'
};

const typeColors = {
  'Company-Owned': 'bg-[#0F172A]/10 text-[#0F172A] border-[#0F172A]/30',
  'Franchise': 'bg-purple-100 text-purple-700 border-purple-300',
  'Cloud Kitchen': 'bg-teal-100 text-teal-700 border-teal-300',
  'Kiosk': 'bg-blue-100 text-blue-700 border-blue-300'
};

export default function CommandHub({ onBack }: CommandHubProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);

  // Mock data
  const outlets: Outlet[] = [
    {
      id: '1',
      name: 'Downtown Branch',
      code: 'DT-001',
      type: 'Company-Owned',
      location: 'Sheikh Zayed Road',
      city: 'Dubai',
      status: 'Online',
      manager: 'Ahmed Hassan',
      phone: '+971-4-555-0001',
      openingSessions: 2,
      todaySales: 18450,
      todayTransactions: 156,
      avgTicket: 118,
      posOnline: true,
      kdsOnline: true,
      printerStatus: 'OK',
      orderBacklog: 3,
      criticalStockAlerts: 2,
      attendanceExceptions: 1,
      lastSync: '2026-01-18 14:32'
    },
    {
      id: '2',
      name: 'Mall Branch',
      code: 'ML-002',
      type: 'Company-Owned',
      location: 'Dubai Mall',
      city: 'Dubai',
      status: 'Online',
      manager: 'Sarah Mohammed',
      phone: '+971-4-555-0002',
      openingSessions: 3,
      todaySales: 24680,
      todayTransactions: 213,
      avgTicket: 116,
      posOnline: true,
      kdsOnline: true,
      printerStatus: 'Warning',
      orderBacklog: 8,
      criticalStockAlerts: 5,
      attendanceExceptions: 3,
      lastSync: '2026-01-18 14:30'
    },
    {
      id: '3',
      name: 'Airport Branch',
      code: 'AP-003',
      type: 'Franchise',
      location: 'Terminal 3',
      city: 'Dubai',
      status: 'Issue',
      manager: 'Omar Ali',
      phone: '+971-4-555-0003',
      openingSessions: 1,
      todaySales: 8920,
      todayTransactions: 87,
      avgTicket: 103,
      posOnline: true,
      kdsOnline: false,
      printerStatus: 'Error',
      orderBacklog: 12,
      criticalStockAlerts: 8,
      attendanceExceptions: 0,
      lastSync: '2026-01-18 14:15',
      franchisee: 'Al Mansoori Group'
    },
    {
      id: '4',
      name: 'Marina Walk',
      code: 'MW-004',
      type: 'Company-Owned',
      location: 'Dubai Marina',
      city: 'Dubai',
      status: 'Online',
      manager: 'Fatima Ahmed',
      phone: '+971-4-555-0004',
      openingSessions: 2,
      todaySales: 15200,
      todayTransactions: 134,
      avgTicket: 113,
      posOnline: true,
      kdsOnline: true,
      printerStatus: 'OK',
      orderBacklog: 4,
      criticalStockAlerts: 1,
      attendanceExceptions: 2,
      lastSync: '2026-01-18 14:33'
    },
    {
      id: '5',
      name: 'Cloud Kitchen - Deira',
      code: 'CK-005',
      type: 'Cloud Kitchen',
      location: 'Deira Industrial Area',
      city: 'Dubai',
      status: 'Online',
      manager: 'Khalid Rahman',
      phone: '+971-4-555-0005',
      openingSessions: 1,
      todaySales: 6750,
      todayTransactions: 92,
      avgTicket: 73,
      posOnline: true,
      kdsOnline: true,
      printerStatus: 'OK',
      orderBacklog: 6,
      criticalStockAlerts: 3,
      attendanceExceptions: 0,
      lastSync: '2026-01-18 14:31'
    }
  ];

  const liveStatuses: LiveOutletStatus[] = [
    {
      outletId: '1',
      outletName: 'Downtown Branch',
      status: 'Operational',
      openSessions: 2,
      cashierOnline: true,
      kdsOnline: true,
      orderBacklog: 3,
      printerHealth: 'OK',
      redFlags: [],
      lastHeartbeat: '30 sec ago'
    },
    {
      outletId: '2',
      outletName: 'Mall Branch',
      status: 'Warning',
      openSessions: 3,
      cashierOnline: true,
      kdsOnline: true,
      orderBacklog: 8,
      printerHealth: 'Warning',
      redFlags: ['High order backlog', 'Printer 2 offline'],
      lastHeartbeat: '1 min ago'
    },
    {
      outletId: '3',
      outletName: 'Airport Branch',
      status: 'Critical',
      openSessions: 1,
      cashierOnline: true,
      kdsOnline: false,
      orderBacklog: 12,
      printerHealth: 'Error',
      redFlags: ['KDS offline', 'All printers down', 'Order queue stuck'],
      lastHeartbeat: '15 min ago'
    }
  ];

  const approvals: Approval[] = [
    {
      id: '1',
      type: 'Discount',
      module: 'ServePOS',
      outlet: 'Downtown Branch',
      requestedBy: 'Waiter - Ahmed',
      amount: 85,
      reason: 'VIP guest complaint - cold food',
      priority: 'High',
      status: 'Pending',
      requestedAt: '2026-01-18 14:25',
      slaMinutes: 15,
      slaRemaining: 8
    },
    {
      id: '2',
      type: 'LPO',
      module: 'VendorLoop',
      outlet: 'Mall Branch',
      requestedBy: 'Manager - Sarah',
      amount: 15450,
      reason: 'High-value purchase order',
      priority: 'Medium',
      status: 'Pending',
      requestedAt: '2026-01-18 13:50',
      slaMinutes: 60,
      slaRemaining: 25
    },
    {
      id: '3',
      type: 'Item OOS',
      module: 'KitchView',
      outlet: 'Airport Branch',
      requestedBy: 'Chef - Omar',
      reason: 'Fresh salmon out of stock',
      priority: 'Urgent',
      status: 'Pending',
      requestedAt: '2026-01-18 14:30',
      slaMinutes: 10,
      slaRemaining: 5
    },
    {
      id: '4',
      type: 'Stock Adjustment',
      module: 'StockIQ',
      outlet: 'Marina Walk',
      requestedBy: 'Inventory - Fatima',
      amount: 1200,
      reason: 'Wastage adjustment - expired items',
      priority: 'Medium',
      status: 'Pending',
      requestedAt: '2026-01-18 12:15',
      slaMinutes: 120,
      slaRemaining: 85
    }
  ];

  const alerts: Alert[] = [
    {
      id: '1',
      severity: 'Critical',
      outlet: 'Airport Branch',
      category: 'Technical',
      message: 'KDS system offline for 15 minutes',
      timestamp: '2026-01-18 14:15',
      actionRequired: true
    },
    {
      id: '2',
      severity: 'Critical',
      outlet: 'Mall Branch',
      category: 'Inventory',
      message: '5 items below critical stock level',
      timestamp: '2026-01-18 14:10',
      actionRequired: true
    },
    {
      id: '3',
      severity: 'Warning',
      outlet: 'Downtown Branch',
      category: 'Staff',
      message: 'Missing punch-out for 1 employee',
      timestamp: '2026-01-18 13:45',
      actionRequired: false
    },
    {
      id: '4',
      severity: 'Warning',
      outlet: 'Cloud Kitchen - Deira',
      category: 'Operations',
      message: 'Order backlog increasing (6 pending)',
      timestamp: '2026-01-18 14:20',
      actionRequired: false
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedOutlet(null);
  };

  const handleViewOutlet = (outlet: Outlet) => {
    setSelectedOutlet(outlet);
    setCurrentScreen('outlet-profile');
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="CommandHub" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* CommandHub Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-xl">
            <Command className="w-6 h-6 text-[#0F172A]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">CommandHub</h2>
            <p className="text-xs text-slate-300">HQ Control Center</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Command Center Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Command Center</div>
          <button
            onClick={() => navigateToScreen('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'overview' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('live-ops')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'live-ops' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span className="text-sm font-medium">Live Ops Monitor</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts-tasks')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts-tasks' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts & Tasks</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">12</span>
          </button>
        </div>

        {/* Outlets Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Outlets</div>
          <button
            onClick={() => navigateToScreen('outlet-directory')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'outlet-directory' || currentScreen === 'outlet-profile' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span className="text-sm font-medium">Outlet Directory</span>
          </button>
          <button
            onClick={() => navigateToScreen('business-hours')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'business-hours' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Business Hours</span>
          </button>
          <button
            onClick={() => navigateToScreen('devices-printers')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'devices-printers' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span className="text-sm font-medium">Devices & Printers</span>
          </button>
        </div>

        {/* Standardization Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Standardization</div>
          <button
            onClick={() => navigateToScreen('menu-pricing-control')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'menu-pricing-control' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Menu & Pricing</span>
          </button>
          <button
            onClick={() => navigateToScreen('tax-rules')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'tax-rules' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Percent className="w-4 h-4" />
            <span className="text-sm font-medium">Tax Rules</span>
          </button>
          <button
            onClick={() => navigateToScreen('recipe-standards')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'recipe-standards' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span className="text-sm font-medium">Recipe Standards</span>
          </button>
          <button
            onClick={() => navigateToScreen('templates-branding')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'templates-branding' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium">Templates & Branding</span>
          </button>
        </div>

        {/* Governance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Governance</div>
          <button
            onClick={() => navigateToScreen('approvals-center')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals-center' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals Center</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">4</span>
          </button>
          <button
            onClick={() => navigateToScreen('policy-manager')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'policy-manager' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Policy Manager</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('period-locks')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'period-locks' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">Period Locks</span>
          </button>
        </div>

        {/* Performance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Performance</div>
          <button
            onClick={() => navigateToScreen('sales-snapshot')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'sales-snapshot' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Sales & Profit</span>
          </button>
          <button
            onClick={() => navigateToScreen('staff-snapshot')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'staff-snapshot' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Staff & Attendance</span>
          </button>
          <button
            onClick={() => navigateToScreen('inventory-snapshot')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'inventory-snapshot' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span className="text-sm font-medium">Inventory</span>
          </button>
          <button
            onClick={() => navigateToScreen('kitchen-snapshot')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'kitchen-snapshot' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span className="text-sm font-medium">Kitchen Speed</span>
          </button>
        </div>

        {/* Franchise Management Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Franchise</div>
          <button
            onClick={() => navigateToScreen('franchisees')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'franchisees' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span className="text-sm font-medium">Franchisees</span>
          </button>
          <button
            onClick={() => navigateToScreen('royalty-fees')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'royalty-fees' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <CircleDollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Royalty & Fees</span>
          </button>
          <button
            onClick={() => navigateToScreen('brand-compliance')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'brand-compliance' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Brand Compliance</span>
          </button>
          <button
            onClick={() => navigateToScreen('support-tickets')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'support-tickets' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm font-medium">Support Tickets</span>
          </button>
        </div>

        {/* Admin Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Admin</div>
          <button
            onClick={() => navigateToScreen('roles-permissions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'roles-permissions' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Roles & Permissions</span>
          </button>
          <button
            onClick={() => navigateToScreen('data-sync')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'data-sync' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Data Sync Status</span>
          </button>
          <button
            onClick={() => navigateToScreen('integrations')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'integrations' ? 'bg-[#0F172A] text-white shadow-md' : 'text-gray-700 hover:bg-slate-50'
            }`}
          >
            <Link2 className="w-4 h-4" />
            <span className="text-sm font-medium">Integrations</span>
          </button>
        </div>
      </nav>
    </AppSidebar>
  );

  // COMMAND CENTER OVERVIEW SCREEN
  if (currentScreen === 'overview') {
    const totalSales = outlets.reduce((sum, o) => sum + o.todaySales, 0);
    const totalTransactions = outlets.reduce((sum, o) => sum + o.todayTransactions, 0);
    const avgTicket = totalSales / totalTransactions;

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-[#0F172A] border-b-2 border-gray-700 px-4 sm:px-6 flex items-center justify-between shadow-md max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-lg">
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-white">Command Center</h1>
                <p className="text-xs text-slate-300">Multi-outlet control dashboard • Saturday, Jan 18, 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-5 py-2 text-sm font-bold text-white bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors border border-slate-600 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export Report
              </button>
              <button className="px-5 py-2 text-sm font-bold text-[#0F172A] bg-white hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap">
                <Monitor className="w-4 h-4 inline mr-1" />
                Live Monitor
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
            {/* Network-wide KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-xs font-bold text-green-600">+18.5%</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">AED {(totalSales / 1000).toFixed(1)}K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Today's Sales</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{totalTransactions}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Transactions</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Receipt className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">AED {avgTicket.toFixed(0)}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Avg Ticket</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <Timer className="w-5 h-5 text-teal-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">8.5</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Avg Kitchen Time</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Package className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-amber-700 bg-amber-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">19</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Critical Stock</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Wifi className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{outlets.filter(o => o.status === 'Online').length}/{outlets.length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Outlets Online</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Critical Alerts */}
              <div className="xl:col-span-5 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-red-50 to-white max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Critical Alerts
                  </h3>
                  <span className="px-2.5 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">
                    {alerts.filter(a => a.severity === 'Critical').length} critical
                  </span>
                </div>
                <div className="p-5 space-y-3" style={{ height: '340px', overflowY: 'auto' }}>
                  {alerts.filter(a => a.severity === 'Critical').map((alert) => (
                    <div key={alert.id} className="bg-white border-2 border-red-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-sm font-bold text-black">{alert.outlet}</div>
                          <div className="text-xs text-gray-600">{alert.category} • {alert.timestamp}</div>
                        </div>
                        <span className="px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded whitespace-nowrap">Critical</span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{alert.message}</p>
                      {alert.actionRequired && (
                        <button className="w-full px-3 py-1.5 text-xs font-bold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg">
                          Take Action
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Outlet Ranking */}
              <div className="xl:col-span-7 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-600" />
                    Outlet Ranking (Today's Sales)
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('outlet-directory')}
                    className="text-sm font-bold text-[#0F172A] hover:text-slate-600"
                  >
                    View All →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '340px' }}>
                  <table className="w-full min-w-[690px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Rank</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Outlet</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Sales</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Transactions</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Avg Ticket</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {outlets
                        .sort((a, b) => b.todaySales - a.todaySales)
                        .map((outlet, idx) => (
                          <tr key={outlet.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                                <span className="text-sm font-bold text-white">#{idx + 1}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm font-bold text-black">{outlet.name}</div>
                              <div className="text-xs text-gray-600">{outlet.manager}</div>
                            </td>
                            <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                              AED {outlet.todaySales.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-right text-sm text-gray-700">{outlet.todayTransactions}</td>
                            <td className="px-4 py-3 text-right text-sm font-semibold text-black">
                              AED {outlet.avgTicket}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[outlet.status]}`}>
                                {outlet.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Outlet Map + Pending Approvals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <Map className="w-5 h-5 text-[#0F172A]" />
                  Outlet Status Map
                </h3>
                <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center border-2 border-gray-300">
                  <div className="text-center">
                    <LocationIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Interactive map view</p>
                    <p className="text-xs text-gray-500">{outlets.length} outlets across Dubai</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-blue-600" />
                    Pending Approvals
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('approvals-center')}
                    className="px-3 py-1.5 text-xs font-bold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg whitespace-nowrap"
                  >
                    View All ({approvals.length})
                  </button>
                </div>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {approvals.slice(0, 3).map((approval) => (
                    <div key={approval.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-sm font-bold text-black">{approval.type}</div>
                          <div className="text-xs text-gray-600">{approval.outlet} • {approval.module}</div>
                        </div>
                        <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                          approval.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                          approval.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {approval.priority}
                        </span>
                      </div>
                      {approval.amount && (
                        <div className="text-sm font-bold text-black mb-1">AED {approval.amount.toLocaleString()}</div>
                      )}
                      <div className="text-xs text-gray-600 mb-2">{approval.reason}</div>
                      <div className="flex items-center gap-2 text-xs">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span className="text-amber-600 font-semibold">{approval.slaRemaining} min remaining</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LIVE OPS MONITOR SCREEN
  if (currentScreen === 'live-ops') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-[#0F172A] border-b-2 border-gray-700 px-4 sm:px-6 flex items-center justify-between shadow-md max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  <Monitor className="w-6 h-6" />
                  Live Operations Monitor
                </h1>
                <p className="text-xs text-slate-300">Real-time outlet status • Auto-refresh every 30 sec</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg border border-slate-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-white">LIVE</span>
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors border border-slate-600 whitespace-nowrap">
                <RefreshCw className="w-4 h-4 inline mr-1" />
                Refresh
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
            {/* Status Summary Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-white border-2 border-green-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-green-600">{liveStatuses.filter(s => s.status === 'Operational').length}</div>
                    <div className="text-xs font-semibold text-gray-600 uppercase">Operational</div>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>

              <div className="bg-white border-2 border-amber-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-amber-600">{liveStatuses.filter(s => s.status === 'Warning').length}</div>
                    <div className="text-xs font-semibold text-gray-600 uppercase">Warning</div>
                  </div>
                  <AlertCircle className="w-8 h-8 text-amber-600" />
                </div>
              </div>

              <div className="bg-white border-2 border-red-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-red-600">{liveStatuses.filter(s => s.status === 'Critical').length}</div>
                    <div className="text-xs font-semibold text-gray-600 uppercase">Critical</div>
                  </div>
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-gray-600">{outlets.filter(o => o.status === 'Offline').length}</div>
                    <div className="text-xs font-semibold text-gray-600 uppercase">Offline</div>
                  </div>
                  <WifiOff className="w-8 h-8 text-gray-600" />
                </div>
              </div>
            </div>

            {/* Live Outlet Status Grid (NOC Style) */}
            <div className="grid grid-cols-2 gap-6">
              {liveStatuses.map((outlet) => (
                <div 
                  key={outlet.outletId}
                  className={`bg-white rounded-xl shadow-lg overflow-hidden border-4 ${
                    outlet.status === 'Operational' ? 'border-green-400' :
                    outlet.status === 'Warning' ? 'border-amber-400' :
                    outlet.status === 'Critical' ? 'border-red-400' :
                    'border-gray-400'
                  }`}
                >
                  {/* Header */}
                  <div className={`px-5 py-3 ${
                    outlet.status === 'Operational' ? 'bg-green-50' :
                    outlet.status === 'Warning' ? 'bg-amber-50' :
                    outlet.status === 'Critical' ? 'bg-red-50' :
                    'bg-gray-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-black">{outlet.outletName}</h3>
                        <div className="text-xs text-gray-600">Last heartbeat: {outlet.lastHeartbeat}</div>
                      </div>
                      <span className={`whitespace-nowrap px-3 py-1.5 text-xs font-bold rounded-full border ${statusColors[outlet.status]}`}>
                        {outlet.status}
                      </span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="p-5 grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-black mb-1">{outlet.openSessions}</div>
                      <div className="text-xs text-gray-600">Open Sessions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-black mb-1">{outlet.orderBacklog}</div>
                      <div className="text-xs text-gray-600">Order Backlog</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-xl sm:text-2xl font-bold mb-1 ${
                        outlet.printerHealth === 'OK' ? 'text-green-600' :
                        outlet.printerHealth === 'Warning' ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {outlet.printerHealth}
                      </div>
                      <div className="text-xs text-gray-600">Printers</div>
                    </div>
                  </div>

                  {/* System Status Indicators */}
                  <div className="px-5 pb-3 grid grid-cols-2 gap-3">
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                      outlet.cashierOnline ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <Store className={`w-4 h-4 ${outlet.cashierOnline ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-xs font-bold ${outlet.cashierOnline ? 'text-green-700' : 'text-red-700'}`}>
                        POS {outlet.cashierOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                      outlet.kdsOnline ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <ChefHat className={`w-4 h-4 ${outlet.kdsOnline ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-xs font-bold ${outlet.kdsOnline ? 'text-green-700' : 'text-red-700'}`}>
                        KDS {outlet.kdsOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                  </div>

                  {/* Red Flags */}
                  {outlet.redFlags.length > 0 && (
                    <div className="px-5 pb-4">
                      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <span className="text-xs font-bold text-red-700 uppercase">Red Flags</span>
                        </div>
                        <ul className="space-y-1">
                          {outlet.redFlags.map((flag, idx) => (
                            <li key={idx} className="text-xs text-red-700">• {flag}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="px-5 pb-5 flex gap-2 max-sm:flex-wrap">
                    <button className="flex-1 px-3 py-2 text-xs font-bold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg whitespace-nowrap">
                      <Eye className="w-3 h-3 inline mr-1" />
                      View Details
                    </button>
                    <button className="px-3 py-2 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Send className="w-3 h-3 inline" />
                    </button>
                    <button className="px-3 py-2 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Settings className="w-3 h-3 inline" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // APPROVALS CENTER SCREEN
  if (currentScreen === 'approvals-center') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Approvals Center</h1>
                <p className="text-xs text-gray-600">Unified approval inbox across all modules</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <select className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F172A] bg-white">
                <option>All Modules</option>
                <option>ServePOS</option>
                <option>VendorLoop</option>
                <option>StockIQ</option>
                <option>StaffSuite</option>
                <option>KitchView</option>
              </select>
              <select className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F172A] bg-white">
                <option>All Priorities</option>
                <option>Urgent</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-red-600">{approvals.filter(a => a.priority === 'Urgent').length}</div>
                    <div className="text-xs font-semibold text-red-600 uppercase">Urgent</div>
                  </div>
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-orange-600">{approvals.filter(a => a.priority === 'High').length}</div>
                    <div className="text-xs font-semibold text-orange-600 uppercase">High Priority</div>
                  </div>
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">{approvals.filter(a => a.status === 'Pending').length}</div>
                    <div className="text-xs font-semibold text-blue-600 uppercase">Pending</div>
                  </div>
                  <BadgeCheck className="w-6 h-6 text-blue-600" />
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{approvals.filter(a => a.slaRemaining < 10).length}</div>
                    <div className="text-xs font-semibold text-gray-600 uppercase">SLA Breaching</div>
                  </div>
                  <Timer className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </div>

            {/* Approvals Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Type</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Module</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Outlet</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Requested By</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Amount</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Reason</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Priority</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">SLA</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[150px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {approvals.map((approval) => (
                      <tr key={approval.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4 text-sm font-bold text-black">{approval.type}</td>
                        <td className="px-4 py-4">
                          <span className="px-2 py-1 text-xs font-bold bg-gray-100 text-gray-700 rounded whitespace-nowrap">
                            {approval.module}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{approval.outlet}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{approval.requestedBy}</td>
                        <td className="px-4 py-4 text-right text-sm font-semibold text-black">
                          {approval.amount ? `AED ${approval.amount.toLocaleString()}` : '-'}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{approval.reason}</td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded ${
                            approval.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                            approval.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                            approval.priority === 'Medium' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {approval.priority}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className={`text-xs font-bold ${
                            approval.slaRemaining < 5 ? 'text-red-600' :
                            approval.slaRemaining < 15 ? 'text-amber-600' :
                            'text-green-600'
                          }`}>
                            {approval.slaRemaining} min
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="px-3 py-1.5 text-xs font-bold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg whitespace-nowrap">
                              Approve
                            </button>
                            <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                              Reject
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

  // OUTLET DIRECTORY SCREEN
  if (currentScreen === 'outlet-directory') {
    const filteredOutlets = outlets.filter(outlet => 
      outlet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      outlet.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      outlet.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Outlet Directory</h1>
                <p className="text-xs text-gray-600">{outlets.length} outlets in network</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search outlets..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F172A] w-full sm:w-80"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                Add Outlet
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="px-4 py-3 bg-slate-900 border-2 border-slate-800 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-white">{outlets.filter(o => o.type === 'Company-Owned').length}</div>
                <div className="text-xs font-semibold text-slate-300 uppercase">Company-Owned</div>
              </div>
              <div className="px-4 py-3 bg-purple-50 border-2 border-purple-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-700">{outlets.filter(o => o.type === 'Franchise').length}</div>
                <div className="text-xs font-semibold text-purple-600 uppercase">Franchise</div>
              </div>
              <div className="px-4 py-3 bg-teal-50 border-2 border-teal-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-teal-700">{outlets.filter(o => o.type === 'Cloud Kitchen').length}</div>
                <div className="text-xs font-semibold text-teal-600 uppercase">Cloud Kitchen</div>
              </div>
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{outlets.filter(o => o.status === 'Online').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">Online Now</div>
              </div>
            </div>

            {/* Outlets Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Outlet</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Type</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Today Sales</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Transactions</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Systems</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Alerts</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredOutlets.map((outlet) => (
                      <tr key={outlet.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black">{outlet.name}</div>
                              <div className="text-xs text-gray-600">{outlet.location} • {outlet.manager}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${typeColors[outlet.type]}`}>
                            {outlet.type}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-green-600">
                          AED {outlet.todaySales.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-center text-sm font-semibold text-black">
                          {outlet.todayTransactions}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${outlet.posOnline ? 'bg-green-500' : 'bg-red-500'}`} title="POS"></div>
                            <div className={`w-2 h-2 rounded-full ${outlet.kdsOnline ? 'bg-green-500' : 'bg-red-500'}`} title="KDS"></div>
                            <div className={`w-2 h-2 rounded-full ${
                              outlet.printerStatus === 'OK' ? 'bg-green-500' :
                              outlet.printerStatus === 'Warning' ? 'bg-amber-500' :
                              'bg-red-500'
                            }`} title="Printers"></div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {outlet.criticalStockAlerts > 0 && (
                              <span className="px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded whitespace-nowrap">
                                Stock: {outlet.criticalStockAlerts}
                              </span>
                            )}
                            {outlet.attendanceExceptions > 0 && (
                              <span className="px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded whitespace-nowrap">
                                Staff: {outlet.attendanceExceptions}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[outlet.status]}`}>
                            {outlet.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleViewOutlet(outlet)}
                              className="p-1.5 hover:bg-slate-50 rounded-lg transition-colors group"
                              title="View Profile"
                            >
                              <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#0F172A]" />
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
            <div className="p-2 bg-slate-900 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-white" />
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
