import { useState } from 'react';
import {
  ChevronLeft,
  Home,
  Bell,
  AlertTriangle,
  Package,
  Eye,
  Layers,
  MapPin,
  ArrowLeftRight,
  ShoppingCart,
  BadgeCheck,
  Wrench,
  FileText,
  Calendar,
  Box,
  Settings,
  TrendingDown,
  Play,
  FileCheck,
  Trash2,
  BarChart3,
  History,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  QrCode,
  Image,
  DollarSign,
  Clock,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  User,
  Bookmark,
  FolderOpen,
  Upload,
  Send,
  Save,
  X,
  Link2,
  Printer,
  RefreshCw,
  Zap,
  Shield,
  LayoutGrid,
  ListChecks,
  ClipboardList,
  FileSpreadsheet,
  Percent,
  Calculator,
  Target,
  TrendingUp,
  Archive,
  ExternalLink,
  Copy,
  Tag,
  BookOpen,
  Lock,
  Unlock,
  GitBranch,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Info,
  Landmark
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface CapexOneProps {
  onBack: () => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // Assets
  | 'asset-register' | 'asset-profile' | 'asset-categories' | 'asset-allocation' | 'asset-transfers'
  // Acquisition
  | 'asset-purchase' | 'capitalization' | 'vendor-warranty'
  // Maintenance
  | 'amc-contracts' | 'preventive-schedule' | 'work-orders' | 'spare-parts'
  // Depreciation
  | 'depreciation-setup' | 'depreciation-run' | 'depreciation-journal' | 'revaluation'
  // Disposal
  | 'disposal' | 'disposal-approvals'
  // Reports
  | 'report-register' | 'report-depreciation' | 'report-maintenance' | 'report-utilization' | 'report-warranty'
  // Controls
  | 'approvals' | 'audit-log' | 'settings';

interface Asset {
  id: string;
  code: string;
  name: string;
  category: string;
  type: 'Kitchen Equipment' | 'Refrigeration' | 'POS & IT' | 'Furniture' | 'Vehicle' | 'Leasehold';
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  purchaseCost: number;
  putToUseDate: string;
  location: string;
  outlet: string;
  area: string;
  custodian: string;
  status: 'In Use' | 'Under Maintenance' | 'Idle' | 'Disposed';
  warrantyEnd: string;
  netBookValue: number;
  accumulatedDepreciation: number;
  criticality: 'Critical' | 'Non-Critical';
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
}

interface MaintenanceTicket {
  id: string;
  ticketNumber: string;
  assetCode: string;
  assetName: string;
  issueType: 'Breakdown' | 'Routine' | 'Inspection';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  reportedDate: string;
  reportedBy: string;
  status: 'Open' | 'Assigned' | 'In Progress' | 'Completed' | 'Closed';
  assignedTo?: string;
  description: string;
  downtimeHours?: number;
  completionDate?: string;
  cost?: number;
}

interface AMCContract {
  id: string;
  contractNumber: string;
  provider: string;
  assetCategory: string;
  assetsCount: number;
  startDate: string;
  endDate: string;
  visitFrequency: string;
  contractValue: number;
  responseTime: string;
  status: 'Active' | 'Expiring Soon' | 'Expired';
  nextVisitDate: string;
}

interface Alert {
  id: string;
  severity: 'Critical' | 'Warning' | 'Info';
  category: 'Warranty' | 'AMC' | 'Maintenance' | 'Depreciation' | 'Compliance';
  message: string;
  assetCode?: string;
  dueDate?: string;
  actionRequired: boolean;
}

const statusColors = {
  'In Use': 'bg-green-100 text-green-700 border-green-300',
  'Under Maintenance': 'bg-amber-100 text-amber-700 border-amber-300',
  'Idle': 'bg-gray-100 text-gray-700 border-gray-300',
  'Disposed': 'bg-red-100 text-red-700 border-red-300',
  'Open': 'bg-blue-100 text-blue-700 border-blue-300',
  'Assigned': 'bg-purple-100 text-purple-700 border-purple-300',
  'In Progress': 'bg-[#C2410C]/10 text-[#C2410C] border-[#C2410C]/30',
  'Completed': 'bg-green-100 text-green-700 border-green-300',
  'Closed': 'bg-gray-100 text-gray-700 border-gray-300',
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'Expiring Soon': 'bg-amber-100 text-amber-700 border-amber-300',
  'Expired': 'bg-red-100 text-red-700 border-red-300'
};

const priorityColors = {
  'Low': 'bg-blue-100 text-blue-700 border-blue-300',
  'Medium': 'bg-amber-100 text-amber-700 border-amber-300',
  'High': 'bg-orange-100 text-orange-700 border-orange-300',
  'Critical': 'bg-red-100 text-red-700 border-red-300'
};

const typeColors = {
  'Kitchen Equipment': 'bg-orange-100 text-orange-700 border-orange-300',
  'Refrigeration': 'bg-blue-100 text-blue-700 border-blue-300',
  'POS & IT': 'bg-purple-100 text-purple-700 border-purple-300',
  'Furniture': 'bg-amber-100 text-amber-700 border-amber-300',
  'Vehicle': 'bg-teal-100 text-teal-700 border-teal-300',
  'Leasehold': 'bg-gray-100 text-gray-700 border-gray-300'
};

export default function CapexOne({ onBack }: CapexOneProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [activeTab, setActiveTab] = useState<'overview' | 'allocation' | 'maintenance' | 'depreciation' | 'documents' | 'costs' | 'audit'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);

  // Mock data
  const assets: Asset[] = [
    {
      id: '1',
      code: 'AST-KE-001',
      name: 'Commercial Deep Fryer',
      category: 'Kitchen Equipment',
      type: 'Kitchen Equipment',
      brand: 'Falcon',
      model: 'F900-2',
      serialNumber: 'FAL2023-45789',
      purchaseDate: '2023-06-15',
      purchaseCost: 15500,
      putToUseDate: '2023-06-20',
      location: 'Main Kitchen',
      outlet: 'Downtown Branch',
      area: 'Hot Section',
      custodian: 'Chef Ahmed',
      status: 'In Use',
      warrantyEnd: '2026-06-15',
      netBookValue: 13225,
      accumulatedDepreciation: 2275,
      criticality: 'Critical',
      lastMaintenanceDate: '2026-01-10',
      nextMaintenanceDate: '2026-02-10'
    },
    {
      id: '2',
      code: 'AST-RF-002',
      name: 'Walk-in Chiller',
      category: 'Refrigeration',
      type: 'Refrigeration',
      brand: 'Williams',
      model: 'WBC100',
      serialNumber: 'WIL2022-98765',
      purchaseDate: '2022-03-10',
      purchaseCost: 28000,
      putToUseDate: '2022-03-15',
      location: 'Main Storage',
      outlet: 'Downtown Branch',
      area: 'Cold Storage',
      custodian: 'Store Manager',
      status: 'In Use',
      warrantyEnd: '2025-03-10',
      netBookValue: 18200,
      accumulatedDepreciation: 9800,
      criticality: 'Critical',
      lastMaintenanceDate: '2026-01-05',
      nextMaintenanceDate: '2026-04-05'
    },
    {
      id: '3',
      code: 'AST-POS-003',
      name: 'POS Terminal',
      category: 'POS Hardware',
      type: 'POS & IT',
      brand: 'Elo Touch',
      model: 'I-Series 15"',
      serialNumber: 'ELO2024-12345',
      purchaseDate: '2024-01-15',
      purchaseCost: 3200,
      putToUseDate: '2024-01-20',
      location: 'Front Counter',
      outlet: 'Downtown Branch',
      area: 'Cashier Station',
      custodian: 'Front Desk Manager',
      status: 'In Use',
      warrantyEnd: '2027-01-15',
      netBookValue: 2880,
      accumulatedDepreciation: 320,
      criticality: 'Critical',
      lastMaintenanceDate: '2025-12-20',
      nextMaintenanceDate: '2026-06-20'
    },
    {
      id: '4',
      code: 'AST-KE-004',
      name: 'Commercial Oven',
      category: 'Kitchen Equipment',
      type: 'Kitchen Equipment',
      brand: 'Rational',
      model: 'CombiMaster Plus 10',
      serialNumber: 'RAT2023-67890',
      purchaseDate: '2023-09-01',
      purchaseCost: 22500,
      putToUseDate: '2023-09-10',
      location: 'Main Kitchen',
      outlet: 'Mall Branch',
      area: 'Baking Section',
      custodian: 'Head Baker',
      status: 'Under Maintenance',
      warrantyEnd: '2026-09-01',
      netBookValue: 19350,
      accumulatedDepreciation: 3150,
      criticality: 'Critical',
      lastMaintenanceDate: '2026-01-15',
      nextMaintenanceDate: '2026-01-20'
    },
    {
      id: '5',
      code: 'AST-VH-005',
      name: 'Delivery Motorcycle',
      category: 'Vehicles',
      type: 'Vehicle',
      brand: 'Honda',
      model: 'CB150R',
      serialNumber: 'HON2024-11223',
      purchaseDate: '2024-05-01',
      purchaseCost: 8500,
      putToUseDate: '2024-05-05',
      location: 'Parking',
      outlet: 'Downtown Branch',
      area: 'Delivery Fleet',
      custodian: 'Delivery Supervisor',
      status: 'In Use',
      warrantyEnd: '2026-05-01',
      netBookValue: 7650,
      accumulatedDepreciation: 850,
      criticality: 'Non-Critical'
    }
  ];

  const maintenanceTickets: MaintenanceTicket[] = [
    {
      id: '1',
      ticketNumber: 'WO-2026-0045',
      assetCode: 'AST-KE-004',
      assetName: 'Commercial Oven',
      issueType: 'Breakdown',
      priority: 'Critical',
      reportedDate: '2026-01-15',
      reportedBy: 'Head Baker',
      status: 'In Progress',
      assignedTo: 'Tech Services LLC',
      description: 'Oven not heating properly, temperature fluctuation',
      downtimeHours: 36
    },
    {
      id: '2',
      ticketNumber: 'WO-2026-0046',
      assetCode: 'AST-RF-002',
      assetName: 'Walk-in Chiller',
      issueType: 'Routine',
      priority: 'Medium',
      reportedDate: '2026-01-17',
      reportedBy: 'Store Manager',
      status: 'Assigned',
      assignedTo: 'Williams Service',
      description: 'Quarterly preventive maintenance - condenser cleaning'
    },
    {
      id: '3',
      ticketNumber: 'WO-2026-0043',
      assetCode: 'AST-KE-001',
      assetName: 'Commercial Deep Fryer',
      issueType: 'Routine',
      priority: 'Low',
      reportedDate: '2026-01-10',
      reportedBy: 'Chef Ahmed',
      status: 'Completed',
      assignedTo: 'Falcon Authorized Service',
      description: 'Monthly oil filtration system check',
      downtimeHours: 2,
      completionDate: '2026-01-10',
      cost: 250
    }
  ];

  const amcContracts: AMCContract[] = [
    {
      id: '1',
      contractNumber: 'AMC-2025-001',
      provider: 'Williams Refrigeration Services',
      assetCategory: 'Refrigeration',
      assetsCount: 3,
      startDate: '2025-04-01',
      endDate: '2026-03-31',
      visitFrequency: 'Quarterly',
      contractValue: 12000,
      responseTime: '4 hours',
      status: 'Active',
      nextVisitDate: '2026-04-05'
    },
    {
      id: '2',
      contractNumber: 'AMC-2025-002',
      provider: 'Falcon Equipment Services',
      assetCategory: 'Kitchen Equipment',
      assetsCount: 5,
      startDate: '2025-06-01',
      endDate: '2026-05-31',
      visitFrequency: 'Monthly',
      contractValue: 18000,
      responseTime: '2 hours',
      status: 'Active',
      nextVisitDate: '2026-02-10'
    },
    {
      id: '3',
      contractNumber: 'AMC-2024-008',
      provider: 'IT Support Solutions',
      assetCategory: 'POS & IT',
      assetsCount: 8,
      startDate: '2024-01-15',
      endDate: '2026-01-14',
      visitFrequency: 'On-call + Quarterly',
      contractValue: 8500,
      responseTime: '24 hours',
      status: 'Expiring Soon',
      nextVisitDate: '2026-01-22'
    }
  ];

  const alerts: Alert[] = [
    {
      id: '1',
      severity: 'Critical',
      category: 'Maintenance',
      message: 'Commercial Oven (AST-KE-004) critical breakdown - 36 hours downtime',
      assetCode: 'AST-KE-004',
      actionRequired: true
    },
    {
      id: '2',
      severity: 'Warning',
      category: 'AMC',
      message: 'IT Support AMC contract expiring in 4 days',
      dueDate: '2026-01-22',
      actionRequired: true
    },
    {
      id: '3',
      severity: 'Warning',
      category: 'Warranty',
      message: 'Walk-in Chiller warranty expiring in 45 days',
      assetCode: 'AST-RF-002',
      dueDate: '2025-03-10',
      actionRequired: false
    },
    {
      id: '4',
      severity: 'Info',
      category: 'Maintenance',
      message: '3 assets due for preventive maintenance this week',
      actionRequired: false
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedAsset(null);
  };

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setCurrentScreen('asset-profile');
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="CapexOne" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* CapexOne Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#C2410C] rounded-xl">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">CapexOne</h2>
            <p className="text-xs text-gray-600">Asset Management</p>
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
              currentScreen === 'overview' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">4</span>
          </button>
        </div>

        {/* Assets Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Assets</div>
          <button
            onClick={() => navigateToScreen('asset-register')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'asset-register' || currentScreen === 'asset-profile' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span className="text-sm font-medium">Asset Register</span>
          </button>
          <button
            onClick={() => navigateToScreen('asset-categories')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'asset-categories' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium">Categories & Templates</span>
          </button>
          <button
            onClick={() => navigateToScreen('asset-allocation')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'asset-allocation' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Asset Allocation</span>
          </button>
          <button
            onClick={() => navigateToScreen('asset-transfers')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'asset-transfers' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span className="text-sm font-medium">Asset Transfers</span>
          </button>
        </div>

        {/* Acquisition Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Acquisition</div>
          <button
            onClick={() => navigateToScreen('asset-purchase')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'asset-purchase' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium">Asset Purchase</span>
          </button>
          <button
            onClick={() => navigateToScreen('capitalization')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'capitalization' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Capitalization</span>
          </button>
          <button
            onClick={() => navigateToScreen('vendor-warranty')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'vendor-warranty' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Vendor & Warranty</span>
          </button>
        </div>

        {/* Maintenance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Maintenance</div>
          <button
            onClick={() => navigateToScreen('amc-contracts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'amc-contracts' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">AMC Contracts</span>
          </button>
          <button
            onClick={() => navigateToScreen('preventive-schedule')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'preventive-schedule' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Preventive Schedule</span>
          </button>
          <button
            onClick={() => navigateToScreen('work-orders')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'work-orders' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span className="text-sm font-medium">Work Orders</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">3</span>
          </button>
          <button
            onClick={() => navigateToScreen('spare-parts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'spare-parts' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Box className="w-4 h-4" />
            <span className="text-sm font-medium">Spare Parts</span>
          </button>
        </div>

        {/* Depreciation Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Depreciation</div>
          <button
            onClick={() => navigateToScreen('depreciation-setup')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'depreciation-setup' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Setup & Methods</span>
          </button>
          <button
            onClick={() => navigateToScreen('depreciation-run')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'depreciation-run' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Play className="w-4 h-4" />
            <span className="text-sm font-medium">Depreciation Run</span>
          </button>
          <button
            onClick={() => navigateToScreen('depreciation-journal')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'depreciation-journal' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Journal Preview</span>
          </button>
          <button
            onClick={() => navigateToScreen('revaluation')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'revaluation' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm font-medium">Revaluation</span>
          </button>
        </div>

        {/* Disposal Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Disposal</div>
          <button
            onClick={() => navigateToScreen('disposal')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'disposal' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span className="text-sm font-medium">Disposal</span>
          </button>
          <button
            onClick={() => navigateToScreen('disposal-approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'disposal-approvals' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
          </button>
        </div>

        {/* Reports Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Reports</div>
          <button
            onClick={() => navigateToScreen('report-register')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'report-register' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span className="text-sm font-medium">Asset Register</span>
          </button>
          <button
            onClick={() => navigateToScreen('report-depreciation')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'report-depreciation' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm font-medium">Depreciation Schedule</span>
          </button>
          <button
            onClick={() => navigateToScreen('report-maintenance')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'report-maintenance' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span className="text-sm font-medium">Maintenance Cost</span>
          </button>
          <button
            onClick={() => navigateToScreen('report-utilization')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'report-utilization' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Utilization/Downtime</span>
          </button>
          <button
            onClick={() => navigateToScreen('report-warranty')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'report-warranty' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Warranty/AMC Expiry</span>
          </button>
        </div>

        {/* Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Controls</div>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#C2410C] text-white shadow-md' : 'text-gray-700 hover:bg-orange-50'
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
                <h1 className="text-xl font-bold text-black">CapexOne Overview</h1>
                <p className="text-xs text-gray-600">Asset management & depreciation</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => navigateToScreen('work-orders')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <Wrench className="w-4 h-4 inline mr-1" />
                Create Work Order
              </button>
              <button 
                onClick={() => navigateToScreen('asset-register')}
                className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Asset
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
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{assets.length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Total Assets</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">
                  {(assets.reduce((sum, a) => sum + a.netBookValue, 0) / 1000).toFixed(0)}K
                </div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Net Book Value</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">2.8K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Depreciation (Month)</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Wrench className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-xs font-bold text-amber-600">Due</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">3</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Maintenance Due</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">1</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Critical Issues</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">36</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Downtime Hours</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Overdue Maintenance */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-[#C2410C]" />
                    Critical & Overdue Maintenance
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('work-orders')}
                    className="text-sm font-bold text-[#C2410C] hover:text-[#9A3412]"
                  >
                    View All Tickets →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '340px' }}>
                  <table className="w-full min-w-[690px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Ticket</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Asset</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Issue</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Priority</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Downtime</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {maintenanceTickets.map((ticket) => (
                        <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{ticket.ticketNumber}</div>
                            <div className="text-xs text-gray-600">{ticket.reportedDate}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{ticket.assetName}</div>
                            <div className="text-xs text-gray-600">{ticket.assetCode}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm text-gray-700">{ticket.description.substring(0, 40)}...</div>
                            <div className="text-xs text-gray-600">{ticket.issueType}</div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${priorityColors[ticket.priority]}`}>
                              {ticket.priority}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[ticket.status]}`}>
                              {ticket.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {ticket.downtimeHours ? (
                              <span className="text-sm font-bold text-red-600">{ticket.downtimeHours}h</span>
                            ) : (
                              <span className="text-sm text-gray-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Critical Alerts */}
              <div className="xl:col-span-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Bell className="w-5 h-5 text-red-600" />
                    Alerts & Actions
                  </h3>
                  <span className="px-2.5 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">
                    {alerts.filter(a => a.severity === 'Critical').length} critical
                  </span>
                </div>
                <div className="p-5 space-y-3" style={{ height: '340px', overflowY: 'auto' }}>
                  {alerts.map((alert) => (
                    <div key={alert.id} className={`bg-white border-2 rounded-xl p-4 hover:shadow-md transition-shadow ${
                      alert.severity === 'Critical' ? 'border-red-200' : 
                      alert.severity === 'Warning' ? 'border-amber-200' : 'border-blue-200'
                    }`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-sm font-bold text-black">{alert.category}</div>
                          {alert.assetCode && <div className="text-xs text-gray-600">{alert.assetCode}</div>}
                        </div>
                        <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                          alert.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                          alert.severity === 'Warning' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{alert.message}</p>
                      {alert.actionRequired && (
                        <button className="w-full px-3 py-1.5 text-xs font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg">
                          Take Action
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AMC Contracts + High-Cost Repair Assets */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-[#C2410C]" />
                  AMC Contracts Status
                </h3>
                <div className="space-y-3">
                  {amcContracts.map((contract) => (
                    <div key={contract.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-black">{contract.provider}</div>
                        <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded border ${statusColors[contract.status]}`}>
                          {contract.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-xs mb-2">
                        <div>
                          <div className="text-gray-600">Category</div>
                          <div className="font-semibold text-black">{contract.assetCategory}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Assets</div>
                          <div className="font-semibold text-black">{contract.assetsCount} units</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Next Visit</div>
                          <div className="font-semibold text-black">{contract.nextVisitDate}</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600">
                        Value: AED {contract.contractValue.toLocaleString()} • {contract.visitFrequency}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-red-600" />
                  High Maintenance Cost Assets
                </h3>
                <div className="space-y-4">
                  {assets.slice(0, 3).map((asset, index) => {
                    const maintenanceCost = [1250, 850, 650][index];
                    const costRatio = (maintenanceCost / asset.netBookValue * 100).toFixed(1);
                    return (
                      <div key={asset.id}>
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="text-sm font-semibold text-black">{asset.name}</div>
                            <div className="text-xs text-gray-600">{asset.code}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-red-600">AED {maintenanceCost}</div>
                            <div className="text-xs text-gray-600">{costRatio}% of NBV</div>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-red-500" 
                            style={{ width: `${Math.min(parseFloat(costRatio), 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">Total Maintenance Cost</span>
                      <span className="text-lg font-bold text-red-600">AED 2,750</span>
                    </div>
                    <div className="text-xs text-gray-600 text-right">This month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ASSET REGISTER SCREEN
  if (currentScreen === 'asset-register') {
    const filteredAssets = assets.filter(asset => 
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Asset Register</h1>
                <p className="text-xs text-gray-600">{assets.length} assets • Total NBV: AED {assets.reduce((sum, a) => sum + a.netBookValue, 0).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search assets..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C] w-full sm:w-80"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New Asset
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
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
              <div className="px-4 py-3 bg-orange-50 border-2 border-orange-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-orange-700">{assets.filter(a => a.type === 'Kitchen Equipment').length}</div>
                <div className="text-xs font-semibold text-orange-600 uppercase">Kitchen Equipment</div>
              </div>
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-700">{assets.filter(a => a.type === 'Refrigeration').length}</div>
                <div className="text-xs font-semibold text-blue-600 uppercase">Refrigeration</div>
              </div>
              <div className="px-4 py-3 bg-purple-50 border-2 border-purple-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-700">{assets.filter(a => a.type === 'POS & IT').length}</div>
                <div className="text-xs font-semibold text-purple-600 uppercase">POS & IT</div>
              </div>
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{assets.filter(a => a.status === 'In Use').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">In Use</div>
              </div>
              <div className="px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-amber-700">{assets.filter(a => a.status === 'Under Maintenance').length}</div>
                <div className="text-xs font-semibold text-amber-600 uppercase">Under Maintenance</div>
              </div>
              <div className="px-4 py-3 bg-red-50 border-2 border-red-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-700">{assets.filter(a => a.criticality === 'Critical').length}</div>
                <div className="text-xs font-semibold text-red-600 uppercase">Critical Assets</div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C] bg-white">
                  <option>All Types</option>
                  <option>Kitchen Equipment</option>
                  <option>Refrigeration</option>
                  <option>POS & IT</option>
                  <option>Furniture</option>
                  <option>Vehicle</option>
                  <option>Leasehold</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C] bg-white">
                  <option>All Outlets</option>
                  <option>Downtown Branch</option>
                  <option>Mall Branch</option>
                  <option>Central Kitchen</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C] bg-white">
                  <option>All Status</option>
                  <option>In Use</option>
                  <option>Under Maintenance</option>
                  <option>Idle</option>
                  <option>Disposed</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C] bg-white">
                  <option>All Criticality</option>
                  <option>Critical</option>
                  <option>Non-Critical</option>
                </select>
              </div>
            </div>

            {/* Asset Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Asset</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Type</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Location</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Purchase Cost</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">NBV</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Warranty</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredAssets.map((asset) => {
                      const warrantyDaysLeft = Math.floor((new Date(asset.warrantyEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      return (
                        <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Package className="w-5 h-5 text-[#C2410C]" />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-black">{asset.name}</div>
                                <div className="text-xs text-gray-600">{asset.code} • {asset.brand}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${typeColors[asset.type]}`}>
                              {asset.type}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-sm font-semibold text-black">{asset.outlet}</div>
                            <div className="text-xs text-gray-600">{asset.location}</div>
                          </td>
                          <td className="px-4 py-4 text-right text-sm text-gray-700">
                            AED {asset.purchaseCost.toLocaleString()}
                          </td>
                          <td className="px-4 py-4 text-right text-sm font-bold text-green-600">
                            AED {asset.netBookValue.toLocaleString()}
                          </td>
                          <td className="px-4 py-4 text-center">
                            <div className={`text-xs font-bold ${
                              warrantyDaysLeft < 0 ? 'text-red-600' :
                              warrantyDaysLeft < 90 ? 'text-amber-600' :
                              'text-green-600'
                            }`}>
                              {warrantyDaysLeft < 0 ? 'Expired' : `${warrantyDaysLeft}d left`}
                            </div>
                            <div className="text-xs text-gray-600">{asset.warrantyEnd}</div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[asset.status]}`}>
                              {asset.status}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button 
                                onClick={() => handleViewAsset(asset)}
                                className="p-1.5 hover:bg-orange-50 rounded-lg transition-colors group"
                                title="View Asset"
                              >
                                <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#C2410C]" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Edit">
                                <Edit className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="QR Code">
                                <QrCode className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ASSET PROFILE (360° VIEW) SCREEN
  if (currentScreen === 'asset-profile' && selectedAsset) {

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('asset-register')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#C2410C]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedAsset.name}</h1>
                  <p className="text-xs text-gray-600">{selectedAsset.code} • {selectedAsset.brand} {selectedAsset.model}</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedAsset.status]}`}>
                  {selectedAsset.status}
                </span>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${typeColors[selectedAsset.type]}`}>
                  {selectedAsset.type}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <QrCode className="w-4 h-4 inline mr-1" />
                Print QR
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg whitespace-nowrap">
                <Wrench className="w-4 h-4 inline mr-1" />
                Create Ticket
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Asset Header Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Asset Details */}
              <div className="xl:col-span-8 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Purchase Cost</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">AED {selectedAsset.purchaseCost.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">{selectedAsset.purchaseDate}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Net Book Value</div>
                    <div className="text-xl sm:text-2xl font-bold text-green-600">AED {selectedAsset.netBookValue.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Current</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Depreciation</div>
                    <div className="text-xl sm:text-2xl font-bold text-orange-600">AED {selectedAsset.accumulatedDepreciation.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Accumulated</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Warranty</div>
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">
                      {Math.floor((new Date(selectedAsset.warrantyEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}d
                    </div>
                    <div className="text-xs text-gray-600">{selectedAsset.warrantyEnd}</div>
                  </div>
                </div>
              </div>

              {/* Location & Custodian */}
              <div className="xl:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-sm font-bold text-black mb-4">Location & Custodian</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-500" />
                    <div className="text-sm">
                      <span className="font-semibold text-black">{selectedAsset.outlet}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <div className="text-sm text-gray-700">{selectedAsset.location} • {selectedAsset.area}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <div className="text-sm text-gray-700">{selectedAsset.custodian}</div>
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
                    activeTab === 'overview' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('allocation')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'allocation' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Allocation & Movement
                </button>
                <button
                  onClick={() => setActiveTab('maintenance')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'maintenance' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Maintenance History
                </button>
                <button
                  onClick={() => setActiveTab('depreciation')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'depreciation' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Depreciation Schedule
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'documents' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Documents
                </button>
                <button
                  onClick={() => setActiveTab('costs')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'costs' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Costs Analysis
                </button>
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'audit' ? 'bg-[#C2410C] text-white' : 'text-gray-600 hover:bg-orange-50'
                  }`}
                >
                  Audit Log
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6 bg-white min-h-[500px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-black mb-4">Asset Information</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Serial Number</label>
                          <div className="text-sm font-semibold text-black mt-1">{selectedAsset.serialNumber}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Category</label>
                          <div className="text-sm text-black mt-1">{selectedAsset.category}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Criticality</label>
                          <span className={`whitespace-nowrap inline-block px-2 py-1 text-xs font-bold rounded mt-1 ${
                            selectedAsset.criticality === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {selectedAsset.criticality}
                          </span>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Put to Use Date</label>
                          <div className="text-sm text-black mt-1">{selectedAsset.putToUseDate}</div>
                        </div>
                        {selectedAsset.lastMaintenanceDate && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">Last Maintenance</label>
                            <div className="text-sm text-black mt-1">{selectedAsset.lastMaintenanceDate}</div>
                          </div>
                        )}
                        {selectedAsset.nextMaintenanceDate && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">Next Maintenance</label>
                            <div className="text-sm text-green-600 font-semibold mt-1">{selectedAsset.nextMaintenanceDate}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'maintenance' && (
                  <div>
                    <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-base font-bold text-black">Maintenance & Service History</h3>
                      <button className="px-4 py-2 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg whitespace-nowrap">
                        <Plus className="w-4 h-4 inline mr-1" />
                        Create Ticket
                      </button>
                    </div>
                    <div className="border border-gray-200 rounded-xl overflow-x-auto">
                      <table className="w-full min-w-[690px]">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Ticket</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Issue Type</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Description</th>
                            <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                            <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Cost</th>
                            <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Downtime</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {maintenanceTickets.filter(t => t.assetCode === selectedAsset.code).map((ticket) => (
                            <tr key={ticket.id}>
                              <td className="px-4 py-3">
                                <div className="text-sm font-semibold text-black">{ticket.ticketNumber}</div>
                                <div className="text-xs text-gray-600">{ticket.reportedDate}</div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-700">{ticket.issueType}</td>
                              <td className="px-4 py-3 text-sm text-gray-700">{ticket.description}</td>
                              <td className="px-4 py-3 text-center">
                                <span className={`whitespace-nowrap px-2 py-1 text-xs font-bold rounded border ${statusColors[ticket.status]}`}>
                                  {ticket.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right text-sm font-bold text-black">
                                {ticket.cost ? `AED ${ticket.cost}` : '-'}
                              </td>
                              <td className="px-4 py-3 text-center text-sm text-red-600 font-semibold">
                                {ticket.downtimeHours ? `${ticket.downtimeHours}h` : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {(activeTab === 'allocation' || activeTab === 'depreciation' || activeTab === 'documents' || activeTab === 'costs' || activeTab === 'audit') && (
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

  // PLACEHOLDER FOR OTHER SCREENS
  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-white">
      {renderLeftNav()}
      
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
        <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center shadow-sm py-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-[#C2410C]" />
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
