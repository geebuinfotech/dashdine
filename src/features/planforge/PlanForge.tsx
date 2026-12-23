import { useState } from 'react';
import {
  ChevronLeft,
  Home,
  AlertTriangle,
  FolderOpen,
  Grid3x3,
  Tag,
  Lock,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingCart,
  Droplet,
  BarChart3,
  Activity,
  FileText,
  AlertCircle,
  Settings,
  History,
  Search,
  Filter,
  Download,
  Plus,
  Copy,
  Check,
  X,
  Edit,
  Save,
  Send,
  Eye,
  FileCheck,
  Calendar,
  Target,
  Percent,
  Calculator,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  BookOpen,
  Building2,
  Zap,
  Bell,
  GitBranch,
  Layers,
  PlayCircle,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  TrendingDown,
  Minus,
  PieChart,
  LineChart,
  Upload,
  List
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface PlanForgeProps {
  onBack: () => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // Budgets
  | 'budget-versions' | 'budget-planner' | 'expense-mapping' | 'approvals'
  // Forecasting
  | 'forecast-versions' | 'sales-forecast' | 'cogs-forecast' | 'labor-forecast' | 'cash-forecast'
  // Variance
  | 'budget-vs-actual' | 'forecast-vs-actual' | 'drivers' | 'actions'
  // Reports
  | 'pl-forecast' | 'department-rollup' | 'scenario-comparison' | 'export'
  // Controls
  | 'assumptions' | 'audit-log' | 'settings';

interface BudgetVersion {
  id: string;
  versionNumber: string;
  name: string;
  year: number;
  outlets: string[];
  status: 'Draft' | 'Submitted' | 'Approved' | 'Locked';
  createdBy: string;
  createdDate: string;
  totalBudget: number;
  lastModified: string;
}

interface ForecastVersion {
  id: string;
  versionNumber: string;
  name: string;
  period: string;
  status: 'Draft' | 'Active' | 'Archived';
  accuracy: number;
  lastRunDate: string;
}

interface VarianceAlert {
  id: string;
  severity: 'Critical' | 'Warning' | 'Info';
  category: 'Sales' | 'COGS' | 'Labor' | 'Overheads';
  outlet: string;
  message: string;
  variance: number;
  variancePercent: number;
  period: string;
}

interface BudgetLine {
  id: string;
  outlet: string;
  costCenter: string;
  category: string;
  type: 'Fixed' | '% of Sales' | 'Per Cover' | 'Seasonal';
  jan: number;
  feb: number;
  mar: number;
  apr: number;
  may: number;
  jun: number;
  jul: number;
  aug: number;
  sep: number;
  oct: number;
  nov: number;
  dec: number;
  total: number;
  lastYearActual?: number;
  last3MonthAvg?: number;
}

const statusColors = {
  'Draft': 'bg-gray-100 text-gray-700 border-gray-300',
  'Submitted': 'bg-blue-100 text-blue-700 border-blue-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'Locked': 'bg-purple-100 text-purple-700 border-purple-300',
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'Archived': 'bg-gray-100 text-gray-700 border-gray-300'
};

const severityColors = {
  'Critical': 'bg-red-100 text-red-700 border-red-300',
  'Warning': 'bg-amber-100 text-amber-700 border-amber-300',
  'Info': 'bg-blue-100 text-blue-700 border-blue-300'
};

const categoryColors = {
  'Sales': 'bg-green-100 text-green-700',
  'COGS': 'bg-orange-100 text-orange-700',
  'Labor': 'bg-purple-100 text-purple-700',
  'Overheads': 'bg-gray-100 text-gray-700'
};

export default function PlanForge({ onBack }: PlanForgeProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLeftNav, setShowLeftNav] = useState(true);
  const [selectedBudgetVersion, setSelectedBudgetVersion] = useState<BudgetVersion | null>(null);

  // Mock data
  const budgetVersions: BudgetVersion[] = [
    {
      id: '1',
      versionNumber: 'BV-2026-001',
      name: '2026 Base Budget',
      year: 2026,
      outlets: ['Downtown', 'Mall', 'Airport'],
      status: 'Approved',
      createdBy: 'CFO',
      createdDate: '2025-11-15',
      totalBudget: 8500000,
      lastModified: '2025-12-20'
    },
    {
      id: '2',
      versionNumber: 'BV-2026-002',
      name: '2026 Q1 Revised',
      year: 2026,
      outlets: ['Downtown', 'Mall'],
      status: 'Draft',
      createdBy: 'Finance Manager',
      createdDate: '2026-01-05',
      totalBudget: 2200000,
      lastModified: '2026-01-18'
    },
    {
      id: '3',
      versionNumber: 'BV-2025-012',
      name: '2025 Final',
      year: 2025,
      outlets: ['Downtown', 'Mall', 'Airport'],
      status: 'Locked',
      createdBy: 'CFO',
      createdDate: '2024-11-01',
      totalBudget: 7800000,
      lastModified: '2025-12-31'
    }
  ];

  const forecastVersions: ForecastVersion[] = [
    {
      id: '1',
      versionNumber: 'FV-202601',
      name: 'January 2026 Forecast',
      period: 'Jan 2026',
      status: 'Active',
      accuracy: 92.5,
      lastRunDate: '2026-01-15'
    },
    {
      id: '2',
      versionNumber: 'FV-202512',
      name: 'December 2025 Forecast',
      period: 'Dec 2025',
      status: 'Archived',
      accuracy: 88.3,
      lastRunDate: '2025-12-31'
    }
  ];

  const varianceAlerts: VarianceAlert[] = [
    {
      id: '1',
      severity: 'Critical',
      category: 'Sales',
      outlet: 'Downtown Branch',
      message: 'Sales 18% below budget - traffic drop observed',
      variance: -45000,
      variancePercent: -18,
      period: 'Jan 2026'
    },
    {
      id: '2',
      severity: 'Critical',
      category: 'Labor',
      outlet: 'Mall Branch',
      message: 'Labor costs 25% above budget - overtime spike',
      variance: 12500,
      variancePercent: 25,
      period: 'Jan 2026'
    },
    {
      id: '3',
      severity: 'Warning',
      category: 'COGS',
      outlet: 'Airport Branch',
      message: 'Food cost 8% over budget - ingredient price increase',
      variance: 6800,
      variancePercent: 8,
      period: 'Jan 2026'
    },
    {
      id: '4',
      severity: 'Warning',
      category: 'Overheads',
      outlet: 'Downtown Branch',
      message: 'Utilities 12% above budget',
      variance: 3200,
      variancePercent: 12,
      period: 'Jan 2026'
    }
  ];

  const budgetLines: BudgetLine[] = [
    {
      id: '1',
      outlet: 'Downtown Branch',
      costCenter: 'Kitchen',
      category: 'Salaries',
      type: 'Fixed',
      jan: 45000, feb: 45000, mar: 45000, apr: 45000, may: 45000, jun: 45000,
      jul: 45000, aug: 45000, sep: 45000, oct: 45000, nov: 45000, dec: 45000,
      total: 540000,
      lastYearActual: 520000,
      last3MonthAvg: 43500
    },
    {
      id: '2',
      outlet: 'Downtown Branch',
      costCenter: 'Kitchen',
      category: 'Food Cost',
      type: '% of Sales',
      jan: 75000, feb: 72000, mar: 78000, apr: 80000, may: 82000, jun: 85000,
      jul: 88000, aug: 87000, sep: 83000, oct: 79000, nov: 76000, dec: 90000,
      total: 975000,
      lastYearActual: 920000,
      last3MonthAvg: 81000
    },
    {
      id: '3',
      outlet: 'Downtown Branch',
      costCenter: 'FOH',
      category: 'Salaries',
      type: 'Fixed',
      jan: 35000, feb: 35000, mar: 35000, apr: 35000, may: 35000, jun: 35000,
      jul: 35000, aug: 35000, sep: 35000, oct: 35000, nov: 35000, dec: 38000,
      total: 423000,
      lastYearActual: 410000,
      last3MonthAvg: 35500
    },
    {
      id: '4',
      outlet: 'Downtown Branch',
      costCenter: 'Admin',
      category: 'Rent',
      type: 'Fixed',
      jan: 50000, feb: 50000, mar: 50000, apr: 50000, may: 50000, jun: 50000,
      jul: 50000, aug: 50000, sep: 50000, oct: 50000, nov: 50000, dec: 50000,
      total: 600000,
      lastYearActual: 600000,
      last3MonthAvg: 50000
    },
    {
      id: '5',
      outlet: 'Downtown Branch',
      costCenter: 'Delivery',
      category: 'Commissions',
      type: '% of Sales',
      jan: 18000, feb: 17000, mar: 19000, apr: 20000, may: 21000, jun: 22000,
      jul: 23000, aug: 22500, sep: 21000, oct: 19500, nov: 18500, dec: 24000,
      total: 245500,
      lastYearActual: 230000,
      last3MonthAvg: 20000
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleSelectBudgetVersion = (version: BudgetVersion) => {
    setSelectedBudgetVersion(version);
    setCurrentScreen('budget-planner');
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="PlanForge" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* PlanForge Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#4F46E5] rounded-xl">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">PlanForge</h2>
            <p className="text-xs text-gray-600">Budget & Forecast</p>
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
              currentScreen === 'overview' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">4</span>
          </button>
        </div>

        {/* Budgets Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Budgets</div>
          <button
            onClick={() => navigateToScreen('budget-versions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'budget-versions' || currentScreen === 'budget-planner' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Budget Versions</span>
          </button>
          <button
            onClick={() => navigateToScreen('expense-mapping')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'expense-mapping' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span className="text-sm font-medium">Expense Mapping</span>
          </button>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals & Locks</span>
          </button>
        </div>

        {/* Forecasting Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Forecasting</div>
          <button
            onClick={() => navigateToScreen('forecast-versions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'forecast-versions' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium">Forecast Versions</span>
          </button>
          <button
            onClick={() => navigateToScreen('sales-forecast')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'sales-forecast' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Sales Forecast</span>
          </button>
          <button
            onClick={() => navigateToScreen('cogs-forecast')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'cogs-forecast' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium">COGS Forecast</span>
          </button>
          <button
            onClick={() => navigateToScreen('labor-forecast')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'labor-forecast' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Labor Forecast</span>
          </button>
          <button
            onClick={() => navigateToScreen('cash-forecast')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'cash-forecast' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Cash Forecast</span>
          </button>
        </div>

        {/* Variance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Variance</div>
          <button
            onClick={() => navigateToScreen('budget-vs-actual')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'budget-vs-actual' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Budget vs Actual</span>
          </button>
          <button
            onClick={() => navigateToScreen('forecast-vs-actual')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'forecast-vs-actual' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-sm font-medium">Forecast vs Actual</span>
          </button>
          <button
            onClick={() => navigateToScreen('drivers')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'drivers' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Drivers & Root Cause</span>
          </button>
          <button
            onClick={() => navigateToScreen('actions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'actions' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Actions / Notes</span>
          </button>
        </div>

        {/* Reports Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Reports</div>
          <button
            onClick={() => navigateToScreen('pl-forecast')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'pl-forecast' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">P&L Forecast</span>
          </button>
          <button
            onClick={() => navigateToScreen('department-rollup')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'department-rollup' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <PieChart className="w-4 h-4" />
            <span className="text-sm font-medium">Department Rollup</span>
          </button>
          <button
            onClick={() => navigateToScreen('scenario-comparison')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'scenario-comparison' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span className="text-sm font-medium">Scenario Comparison</span>
          </button>
          <button
            onClick={() => navigateToScreen('export')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'export' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export Packs</span>
          </button>
        </div>

        {/* Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Controls</div>
          <button
            onClick={() => navigateToScreen('assumptions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'assumptions' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span className="text-sm font-medium">Assumptions Library</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#4F46E5] text-white shadow-md' : 'text-gray-700 hover:bg-indigo-50'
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
                <h1 className="text-xl font-bold text-black">PlanForge Overview</h1>
                <p className="text-xs text-gray-600">Budget & forecast management dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => navigateToScreen('sales-forecast')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 inline mr-1" />
                Run Forecast
              </button>
              <button 
                onClick={() => navigateToScreen('budget-versions')}
                className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Budget
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* KPI Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">245K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Budget vs Actual</div>
                <div className="flex items-center gap-1 text-xs">
                  <ArrowUpRight className="w-3 h-3 text-green-600" />
                  <span className="font-bold text-green-600">+8.2%</span>
                  <span className="text-gray-500">above budget</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">2.85M</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Forecast EOM</div>
                <div className="flex items-center gap-1 text-xs">
                  <Target className="w-3 h-3 text-[#4F46E5]" />
                  <span className="font-bold text-[#4F46E5]">92.5%</span>
                  <span className="text-gray-500">accuracy</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <ShoppingCart className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">32.8%</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Food Cost %</div>
                <div className="flex items-center gap-1 text-xs">
                  <ArrowUpRight className="w-3 h-3 text-orange-600" />
                  <span className="font-bold text-orange-600">+2.3%</span>
                  <span className="text-gray-500">vs target</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">28.5%</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Labor %</div>
                <div className="flex items-center gap-1 text-xs">
                  <Minus className="w-3 h-3 text-green-600" />
                  <span className="font-bold text-green-600">-1.2%</span>
                  <span className="text-gray-500">vs target</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">2</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Critical Variances</div>
                <div className="text-xs text-red-600 font-semibold">Downtown, Mall</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Droplet className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">850K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Cash Forecast</div>
                <div className="text-xs text-gray-600">Next 30 days</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Top Overbudget Categories */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-[#4F46E5]" />
                    Top Overbudget Categories
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('budget-vs-actual')}
                    className="text-sm font-bold text-[#4F46E5] hover:text-[#4338CA]"
                  >
                    View All →
                  </button>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    { category: 'Labor - Downtown', budget: 50000, actual: 62500, variance: 12500, percent: 25 },
                    { category: 'Food Cost - Airport', budget: 85000, actual: 91800, variance: 6800, percent: 8 },
                    { category: 'Delivery Commissions - Mall', budget: 22000, actual: 26400, variance: 4400, percent: 20 },
                    { category: 'Utilities - Downtown', budget: 27000, actual: 30200, variance: 3200, percent: 12 },
                    { category: 'Marketing - All Outlets', budget: 15000, actual: 17250, variance: 2250, percent: 15 }
                  ].map((item, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                        <div className="text-sm font-bold text-black">{item.category}</div>
                        <div className="flex items-center gap-2">
                          <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                            item.percent > 20 ? 'bg-red-100 text-red-700' : 
                            item.percent > 10 ? 'bg-amber-100 text-amber-700' : 
                            'bg-orange-100 text-orange-700'
                          }`}>
                            +{item.percent}%
                          </span>
                          <span className="text-sm font-bold text-red-600">+AED {item.variance.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs mb-2">
                        <div>
                          <div className="text-gray-600">Budget</div>
                          <div className="font-semibold text-black">AED {item.budget.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Actual</div>
                          <div className="font-semibold text-black">AED {item.actual.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            item.percent > 20 ? 'bg-red-500' : 
                            item.percent > 10 ? 'bg-amber-500' : 
                            'bg-orange-500'
                          }`}
                          style={{ width: `${Math.min(item.percent + 100, 150)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sales Shortfall Outlets */}
              <div className="xl:col-span-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                    Sales Shortfall Outlets
                  </h3>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { outlet: 'Downtown Branch', budget: 250000, forecast: 205000, variance: -45000, percent: -18 },
                    { outlet: 'Mall Branch', budget: 180000, forecast: 171000, variance: -9000, percent: -5 },
                    { outlet: 'Airport Branch', budget: 320000, forecast: 304000, variance: -16000, percent: -5 }
                  ].map((outlet, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="text-sm font-bold text-black">{outlet.outlet}</div>
                          <div className="text-xs text-gray-600">January 2026</div>
                        </div>
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded ${
                          outlet.percent < -15 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {outlet.percent}%
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                        <div>
                          <div className="text-gray-600">Budget</div>
                          <div className="font-semibold text-black">{(outlet.budget / 1000).toFixed(0)}K</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Forecast</div>
                          <div className="font-semibold text-[#4F46E5]">{(outlet.forecast / 1000).toFixed(0)}K</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Gap</div>
                          <div className="font-bold text-red-600">{(outlet.variance / 1000).toFixed(0)}K</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row: Forecast Accuracy + Upcoming Obligations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-[#4F46E5]" />
                  Forecast Accuracy (Last 8 Weeks)
                </h3>
                <div className="space-y-3">
                  {[
                    { week: 'Week 1', accuracy: 94.2, deviation: 5.8 },
                    { week: 'Week 2', accuracy: 91.5, deviation: 8.5 },
                    { week: 'Week 3', accuracy: 92.8, deviation: 7.2 },
                    { week: 'Week 4', accuracy: 89.3, deviation: 10.7 },
                    { week: 'Week 5', accuracy: 93.6, deviation: 6.4 },
                    { week: 'Week 6', accuracy: 90.1, deviation: 9.9 },
                    { week: 'Week 7', accuracy: 92.5, deviation: 7.5 },
                    { week: 'Week 8', accuracy: 95.1, deviation: 4.9 }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="text-sm text-gray-700 w-20">{item.week}</div>
                      <div className="flex-1 mx-4 min-w-0">
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              item.accuracy >= 93 ? 'bg-green-500' :
                              item.accuracy >= 90 ? 'bg-blue-500' :
                              'bg-amber-500'
                            }`}
                            style={{ width: `${item.accuracy}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm font-bold text-black w-16 text-right">{item.accuracy}%</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Average Accuracy</span>
                    <span className="text-lg font-bold text-[#4F46E5]">92.4%</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-amber-600" />
                  Upcoming Fixed Obligations
                </h3>
                <div className="space-y-3">
                  {[
                    { item: 'Rent - All Outlets', amount: 150000, due: 'Jan 25', type: 'Rent', priority: 'High' },
                    { item: 'Payroll - January', amount: 285000, due: 'Jan 28', type: 'Payroll', priority: 'Critical' },
                    { item: 'AMC - Kitchen Equipment', amount: 12000, due: 'Jan 30', type: 'AMC', priority: 'Medium' },
                    { item: 'Utilities - Downtown', amount: 8500, due: 'Feb 5', type: 'Utilities', priority: 'Medium' },
                    { item: 'License Renewal', amount: 15000, due: 'Feb 10', type: 'License', priority: 'High' }
                  ].map((obligation, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-black">{obligation.item}</div>
                        <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                          obligation.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                          obligation.priority === 'High' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {obligation.priority}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded whitespace-nowrap">{obligation.type}</span>
                          <span className="text-xs text-gray-600">Due: {obligation.due}</span>
                        </div>
                        <span className="text-sm font-bold text-black">AED {obligation.amount.toLocaleString()}</span>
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

  // BUDGET VERSIONS SCREEN
  if (currentScreen === 'budget-versions') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Budget Versions</h1>
                <p className="text-xs text-gray-600">{budgetVersions.length} versions • Total: AED {(budgetVersions.reduce((sum, v) => sum + v.totalBudget, 0) / 1000000).toFixed(1)}M</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search versions..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] w-full sm:w-80"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New Version
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Copy className="w-4 h-4 inline mr-1" />
                Copy Last Year
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{budgetVersions.filter(v => v.status === 'Approved').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">Approved</div>
              </div>
              <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-gray-700">{budgetVersions.filter(v => v.status === 'Draft').length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase">Draft</div>
              </div>
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-700">{budgetVersions.filter(v => v.status === 'Submitted').length}</div>
                <div className="text-xs font-semibold text-blue-600 uppercase">Submitted</div>
              </div>
              <div className="px-4 py-3 bg-purple-50 border-2 border-purple-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-700">{budgetVersions.filter(v => v.status === 'Locked').length}</div>
                <div className="text-xs font-semibold text-purple-600 uppercase">Locked</div>
              </div>
              <div className="px-4 py-3 bg-indigo-50 border-2 border-indigo-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#4F46E5]">8.5M</div>
                <div className="text-xs font-semibold text-[#4F46E5] uppercase">Total Budget 2026</div>
              </div>
            </div>

            {/* Budget Versions Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Version</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Name</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Year</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Outlets</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Total Budget</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Created By</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[120px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {budgetVersions.map((version) => (
                      <tr key={version.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="text-sm font-bold text-black">{version.versionNumber}</div>
                          <div className="text-xs text-gray-600">{version.createdDate}</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm font-semibold text-black">{version.name}</div>
                          <div className="text-xs text-gray-600">Modified: {version.lastModified}</div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="px-3 py-1 text-sm font-bold bg-gray-100 text-gray-700 rounded-lg">
                            {version.year}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-1">
                            {version.outlets.map((outlet, idx) => (
                              <span key={idx} className="px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-[#4F46E5] rounded whitespace-nowrap">
                                {outlet}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="text-sm font-bold text-black">AED {(version.totalBudget / 1000000).toFixed(2)}M</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-700">{version.createdBy}</div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[version.status]}`}>
                            {version.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleSelectBudgetVersion(version)}
                              className="p-1.5 hover:bg-indigo-50 rounded-lg transition-colors group"
                              title="Open Budget"
                            >
                              <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#4F46E5]" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Edit">
                              <Edit className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Copy">
                              <Copy className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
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

  // BUDGET PLANNER SCREEN (Monthly Grid)
  if (currentScreen === 'budget-planner' && selectedBudgetVersion) {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('budget-versions')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Grid3x3 className="w-6 h-6 text-[#4F46E5]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedBudgetVersion.name}</h1>
                  <p className="text-xs text-gray-600">{selectedBudgetVersion.versionNumber} • {selectedBudgetVersion.outlets.join(', ')}</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedBudgetVersion.status]}`}>
                  {selectedBudgetVersion.status}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Save className="w-4 h-4 inline mr-1" />
                Save Draft
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg whitespace-nowrap">
                <Send className="w-4 h-4 inline mr-1" />
                Submit for Approval
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                  <option>All Outlets</option>
                  <option>Downtown Branch</option>
                  <option>Mall Branch</option>
                  <option>Airport Branch</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                  <option>All Cost Centers</option>
                  <option>Kitchen</option>
                  <option>Bar</option>
                  <option>FOH</option>
                  <option>Delivery</option>
                  <option>Admin</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                  <option>All Categories</option>
                  <option>Salaries</option>
                  <option>Food Cost</option>
                  <option>Rent</option>
                  <option>Utilities</option>
                  <option>Marketing</option>
                </select>
                <button className="px-4 py-2 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg ml-auto whitespace-nowrap">
                  <Plus className="w-4 h-4 inline mr-1" />
                  Add Line
                </button>
              </div>
            </div>

            {/* Budget Grid */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs min-w-[1200px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-3 py-3 text-left font-bold text-gray-700 uppercase w-[120px]">Outlet</th>
                      <th className="px-3 py-3 text-left font-bold text-gray-700 uppercase w-[100px]">Cost Center</th>
                      <th className="px-3 py-3 text-left font-bold text-gray-700 uppercase w-[120px]">Category</th>
                      <th className="px-3 py-3 text-center font-bold text-gray-700 uppercase w-[80px]">Type</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Jan</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Feb</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Mar</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Apr</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">May</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Jun</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Jul</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Aug</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Sep</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Oct</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Nov</th>
                      <th className="px-3 py-3 text-right font-bold text-gray-700 uppercase w-[70px]">Dec</th>
                      <th className="px-3 py-3 text-right font-bold text-[#4F46E5] uppercase w-[90px]">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {budgetLines.map((line) => (
                      <tr key={line.id} className="hover:bg-indigo-50/30 transition-colors">
                        <td className="px-3 py-3 text-gray-700 font-semibold">{line.outlet}</td>
                        <td className="px-3 py-3 text-gray-700">{line.costCenter}</td>
                        <td className="px-3 py-3 text-black font-semibold">{line.category}</td>
                        <td className="px-3 py-3 text-center">
                          <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                            line.type === 'Fixed' ? 'bg-blue-100 text-blue-700' :
                            line.type === '% of Sales' ? 'bg-purple-100 text-purple-700' :
                            line.type === 'Per Cover' ? 'bg-orange-100 text-orange-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {line.type}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.jan / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.feb / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.mar / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.apr / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.may / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.jun / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.jul / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.aug / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.sep / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.oct / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.nov / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-gray-700">
                          {(line.dec / 1000).toFixed(0)}K
                        </td>
                        <td className="px-3 py-3 text-right font-bold text-[#4F46E5]">
                          {(line.total / 1000).toFixed(0)}K
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-indigo-50 border-t-2 border-indigo-200">
                    <tr>
                      <td colSpan={4} className="px-3 py-4 text-left font-bold text-black uppercase">Grand Total</td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.jan, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.feb, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.mar, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.apr, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.may, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.jun, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.jul, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.aug, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.sep, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.oct, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.nov, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-black">
                        {(budgetLines.reduce((sum, l) => sum + l.dec, 0) / 1000).toFixed(0)}K
                      </td>
                      <td className="px-3 py-4 text-right font-bold text-[#4F46E5] text-base">
                        {(budgetLines.reduce((sum, l) => sum + l.total, 0) / 1000).toFixed(0)}K
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Benchmark Hints */}
            <div className="mt-6 bg-indigo-50 border-2 border-indigo-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#4F46E5] mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-black mb-2">Benchmark Hints</h4>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <div className="text-gray-600 mb-1">Last Year Actual (same period)</div>
                      <div className="font-bold text-black">AED 2.78M</div>
                    </div>
                    <div>
                      <div className="text-gray-600 mb-1">Last 3 Months Average</div>
                      <div className="font-bold text-black">AED 230K/month</div>
                    </div>
                    <div>
                      <div className="text-gray-600 mb-1">Suggested % Increase</div>
                      <div className="font-bold text-[#4F46E5]">+8% (inflation adjusted)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // BUDGET VS ACTUAL VARIANCE SCREEN
  if (currentScreen === 'budget-vs-actual') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Budget vs Actual Variance</h1>
                <p className="text-xs text-gray-600">January 2026 • All Outlets</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                <option>January 2026</option>
                <option>December 2025</option>
                <option>November 2025</option>
              </select>
              <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                <option>All Outlets</option>
                <option>Downtown</option>
                <option>Mall</option>
                <option>Airport</option>
              </select>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export Report
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5 text-center">
                <div className="text-xs font-semibold text-green-600 uppercase mb-2">Sales Variance</div>
                <div className="text-xl sm:text-2xl font-bold text-green-700">+245K</div>
                <div className="text-xs text-green-600 mt-1">+8.2% above budget</div>
              </div>
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5 text-center">
                <div className="text-xs font-semibold text-red-600 uppercase mb-2">COGS Variance</div>
                <div className="text-xl sm:text-2xl font-bold text-red-700">+18.5K</div>
                <div className="text-xs text-red-600 mt-1">+6.8% over budget</div>
              </div>
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5 text-center">
                <div className="text-xs font-semibold text-red-600 uppercase mb-2">Labor Variance</div>
                <div className="text-xl sm:text-2xl font-bold text-red-700">+12.5K</div>
                <div className="text-xs text-red-600 mt-1">+9.2% over budget</div>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5 text-center">
                <div className="text-xs font-semibold text-amber-600 uppercase mb-2">Overheads Variance</div>
                <div className="text-xl sm:text-2xl font-bold text-amber-700">+5.8K</div>
                <div className="text-xs text-amber-600 mt-1">+4.2% over budget</div>
              </div>
              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-5 text-center">
                <div className="text-xs font-semibold text-[#4F46E5] uppercase mb-2">Net Profit Variance</div>
                <div className="text-xl sm:text-2xl font-bold text-[#4F46E5]">+208K</div>
                <div className="text-xs text-[#4F46E5] mt-1">+12.5% above budget</div>
              </div>
            </div>

            {/* Variance Alerts */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm mb-6 overflow-hidden">
              <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                <h3 className="text-base font-bold text-black flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#4F46E5]" />
                  Variance Alerts
                </h3>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">
                    {varianceAlerts.filter(a => a.severity === 'Critical').length} critical
                  </span>
                  <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">
                    {varianceAlerts.filter(a => a.severity === 'Warning').length} warnings
                  </span>
                </div>
              </div>
              <div className="p-5 space-y-3">
                {varianceAlerts.map((alert) => (
                  <div key={alert.id} className={`bg-white border-2 rounded-xl p-4 hover:shadow-md transition-shadow ${
                    alert.severity === 'Critical' ? 'border-red-200' : 
                    alert.severity === 'Warning' ? 'border-amber-200' : 'border-blue-200'
                  }`}>
                    <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`p-2 rounded-lg ${categoryColors[alert.category]}`}>
                          {alert.category === 'Sales' && <DollarSign className="w-4 h-4" />}
                          {alert.category === 'COGS' && <ShoppingCart className="w-4 h-4" />}
                          {alert.category === 'Labor' && <Users className="w-4 h-4" />}
                          {alert.category === 'Overheads' && <Building2 className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold px-2 py-0.5 bg-gray-100 text-gray-700 rounded whitespace-nowrap">
                              {alert.category}
                            </span>
                            <span className="text-sm font-bold text-black">{alert.outlet}</span>
                          </div>
                          <p className="text-sm text-gray-700 mb-2">{alert.message}</p>
                          <div className="text-xs text-gray-600">{alert.period}</div>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border mb-2 inline-block ${severityColors[alert.severity]}`}>
                          {alert.severity}
                        </span>
                        <div className={`text-lg font-bold ${alert.variance < 0 ? 'text-red-600' : 'text-orange-600'}`}>
                          {alert.variance > 0 ? '+' : ''}AED {Math.abs(alert.variance).toLocaleString()}
                        </div>
                        <div className={`text-sm font-bold ${alert.variance < 0 ? 'text-red-600' : 'text-orange-600'}`}>
                          {alert.variancePercent > 0 ? '+' : ''}{alert.variancePercent}%
                        </div>
                      </div>
                    </div>
                    <button className="w-full mt-3 px-4 py-2 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg transition-colors">
                      View Details & Add Note
                    </button>
                  </div>
                ))}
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
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Target className="w-6 h-6 text-[#4F46E5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                {currentScreen.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h1>
              <p className="text-xs text-gray-600">Screen under development</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-12 text-center">
            <Target className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Screen Under Development</h3>
            <p className="text-gray-500">This screen will be implemented next</p>
          </div>
        </div>
      </div>
    </div>
  );
}
