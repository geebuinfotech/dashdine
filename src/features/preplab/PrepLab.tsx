import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Beaker,
  ChefHat,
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
  Wallet,
  Printer,
  QrCode,
  FlaskConical,
  Scale,
  Thermometer,
  ClipboardCheck,
  PlayCircle,
  PauseCircle,
  BookOpen,
  List
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface PrepLabProps {
  onBack: () => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // Recipes
  | 'recipe-library' | 'recipe-detail' | 'menu-item-recipes' | 'prep-item-recipes' | 'recipe-versions'
  // Production
  | 'production-planner' | 'batch-production' | 'issue-ingredients' | 'receive-output' | 'batch-labels'
  // Costing & Variance
  | 'recipe-costing' | 'theoretical-actual' | 'yield-portion' | 'price-impact'
  // Quality & Controls
  | 'haccp-checklist' | 'approvals' | 'audit-log' | 'settings'
  // Reports
  | 'reports-foodcost' | 'reports-usage' | 'reports-batch' | 'reports-wastage' | 'reports-margin';

interface Recipe {
  id: string;
  name: string;
  code: string;
  type: 'Menu Item' | 'Prep Item' | 'Ingredient Mix';
  category: string;
  outputQty: number;
  outputUom: string;
  portionSize?: number;
  portions?: number;
  prepTime: number; // minutes
  shelfLife: number; // days
  status: 'Draft' | 'Active' | 'Inactive';
  version: string;
  costPerBatch: number;
  costPerPortion?: number;
  lastCostUpdate: string;
  ingredients: number;
  yieldPercent: number;
  allergens?: string[];
  linkedMenuItem?: string;
}

interface Batch {
  id: string;
  batchNumber: string;
  recipe: string;
  recipeType: 'Menu Item' | 'Prep Item' | 'Ingredient Mix';
  scheduledDate: string;
  status: 'Draft' | 'Approved' | 'In Production' | 'Completed' | 'Distributed' | 'Closed';
  plannedQty: number;
  actualQty?: number;
  kitchen: string;
  assignedTo?: string;
  startTime?: string;
  completionTime?: string;
  expiryDate?: string;
  costTheoretical: number;
  costActual?: number;
  variance?: number;
  hasQC: boolean;
}

interface RecipeIngredient {
  id: string;
  itemName: string;
  qty: number;
  uom: string;
  cost: number;
  totalCost: number;
  prepLoss: number;
  substitution?: string;
}

interface Alert {
  id: string;
  severity: 'Critical' | 'Warning' | 'Info';
  category: 'Cost Change' | 'Missing Yield' | 'Expiring Batch' | 'Stock-out' | 'Variance';
  message: string;
  recipe?: string;
  timestamp: string;
  actionRequired: boolean;
}

const statusColors = {
  'Draft': 'bg-gray-100 text-gray-700 border-gray-300',
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'Inactive': 'bg-gray-100 text-gray-700 border-gray-300',
  'Approved': 'bg-blue-100 text-blue-700 border-blue-300',
  'In Production': 'bg-[#84CC16]/10 text-[#84CC16] border-[#84CC16]/30',
  'Completed': 'bg-green-100 text-green-700 border-green-300',
  'Distributed': 'bg-purple-100 text-purple-700 border-purple-300',
  'Closed': 'bg-gray-100 text-gray-700 border-gray-300'
};

const typeColors = {
  'Menu Item': 'bg-blue-100 text-blue-700 border-blue-300',
  'Prep Item': 'bg-amber-100 text-amber-700 border-amber-300',
  'Ingredient Mix': 'bg-purple-100 text-purple-700 border-purple-300'
};

export default function PrepLab({ onBack }: PrepLabProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'costing' | 'batches' | 'versions'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);

  // Mock data
  const recipes: Recipe[] = [
    {
      id: '1',
      name: 'Classic Burger',
      code: 'RCP-001',
      type: 'Menu Item',
      category: 'Burgers',
      outputQty: 1,
      outputUom: 'Portion',
      portionSize: 250,
      portions: 1,
      prepTime: 15,
      shelfLife: 0.5,
      status: 'Active',
      version: 'v2.1',
      costPerBatch: 12.50,
      costPerPortion: 12.50,
      lastCostUpdate: '2026-01-15',
      ingredients: 8,
      yieldPercent: 95,
      allergens: ['Gluten', 'Dairy'],
      linkedMenuItem: 'Classic Burger'
    },
    {
      id: '2',
      name: 'House BBQ Sauce',
      code: 'RCP-024',
      type: 'Prep Item',
      category: 'Sauces',
      outputQty: 5,
      outputUom: 'KG',
      prepTime: 45,
      shelfLife: 7,
      status: 'Active',
      version: 'v1.3',
      costPerBatch: 45.80,
      costPerPortion: 9.16,
      lastCostUpdate: '2026-01-12',
      ingredients: 12,
      yieldPercent: 88,
      allergens: ['Garlic', 'Vinegar']
    },
    {
      id: '3',
      name: 'Pizza Dough',
      code: 'RCP-035',
      type: 'Prep Item',
      category: 'Bakery',
      outputQty: 10,
      outputUom: 'KG',
      prepTime: 120,
      shelfLife: 2,
      status: 'Active',
      version: 'v3.0',
      costPerBatch: 28.50,
      costPerPortion: 2.85,
      lastCostUpdate: '2026-01-10',
      ingredients: 6,
      yieldPercent: 92,
      allergens: ['Gluten']
    },
    {
      id: '4',
      name: 'Shawarma Marinade',
      code: 'RCP-048',
      type: 'Ingredient Mix',
      category: 'Marinades',
      outputQty: 3,
      outputUom: 'KG',
      prepTime: 30,
      shelfLife: 5,
      status: 'Active',
      version: 'v1.5',
      costPerBatch: 32.20,
      costPerPortion: 10.73,
      lastCostUpdate: '2026-01-14',
      ingredients: 9,
      yieldPercent: 98,
      allergens: ['Spices']
    },
    {
      id: '5',
      name: 'Caesar Salad',
      code: 'RCP-012',
      type: 'Menu Item',
      category: 'Salads',
      outputQty: 1,
      outputUom: 'Portion',
      portionSize: 180,
      portions: 1,
      prepTime: 10,
      shelfLife: 0.25,
      status: 'Active',
      version: 'v1.0',
      costPerBatch: 8.75,
      costPerPortion: 8.75,
      lastCostUpdate: '2026-01-16',
      ingredients: 7,
      yieldPercent: 90,
      allergens: ['Dairy', 'Egg', 'Fish'],
      linkedMenuItem: 'Caesar Salad'
    }
  ];

  const batches: Batch[] = [
    {
      id: '1',
      batchNumber: 'BAT-2026-0234',
      recipe: 'House BBQ Sauce',
      recipeType: 'Prep Item',
      scheduledDate: '2026-01-18',
      status: 'In Production',
      plannedQty: 5,
      kitchen: 'Central Kitchen',
      assignedTo: 'Chef Ahmed',
      startTime: '2026-01-18 08:00',
      costTheoretical: 45.80,
      hasQC: true
    },
    {
      id: '2',
      batchNumber: 'BAT-2026-0235',
      recipe: 'Pizza Dough',
      recipeType: 'Prep Item',
      scheduledDate: '2026-01-18',
      status: 'Approved',
      plannedQty: 10,
      kitchen: 'Central Kitchen',
      costTheoretical: 28.50,
      hasQC: false
    },
    {
      id: '3',
      batchNumber: 'BAT-2026-0232',
      recipe: 'Shawarma Marinade',
      recipeType: 'Ingredient Mix',
      scheduledDate: '2026-01-17',
      status: 'Completed',
      plannedQty: 3,
      actualQty: 2.85,
      kitchen: 'Central Kitchen',
      assignedTo: 'Chef Sarah',
      startTime: '2026-01-17 09:00',
      completionTime: '2026-01-17 09:35',
      expiryDate: '2026-01-22',
      costTheoretical: 32.20,
      costActual: 33.50,
      variance: -1.30,
      hasQC: true
    },
    {
      id: '4',
      batchNumber: 'BAT-2026-0228',
      recipe: 'House BBQ Sauce',
      recipeType: 'Prep Item',
      scheduledDate: '2026-01-16',
      status: 'Distributed',
      plannedQty: 5,
      actualQty: 4.8,
      kitchen: 'Central Kitchen',
      assignedTo: 'Chef Omar',
      startTime: '2026-01-16 10:00',
      completionTime: '2026-01-16 11:00',
      expiryDate: '2026-01-23',
      costTheoretical: 45.80,
      costActual: 46.20,
      variance: -0.40,
      hasQC: true
    }
  ];

  const recipeIngredients: RecipeIngredient[] = [
    { id: '1', itemName: 'Tomato Ketchup', qty: 2, uom: 'KG', cost: 12.50, totalCost: 25.00, prepLoss: 2 },
    { id: '2', itemName: 'Brown Sugar', qty: 0.5, uom: 'KG', cost: 8.00, totalCost: 4.00, prepLoss: 0 },
    { id: '3', itemName: 'Apple Cider Vinegar', qty: 0.3, uom: 'LTR', cost: 15.00, totalCost: 4.50, prepLoss: 5 },
    { id: '4', itemName: 'Worcestershire Sauce', qty: 0.1, uom: 'LTR', cost: 35.00, totalCost: 3.50, prepLoss: 0 },
    { id: '5', itemName: 'Smoked Paprika', qty: 0.05, uom: 'KG', cost: 45.00, totalCost: 2.25, prepLoss: 0 },
    { id: '6', itemName: 'Garlic Powder', qty: 0.03, uom: 'KG', cost: 38.00, totalCost: 1.14, prepLoss: 0 }
  ];

  const alerts: Alert[] = [
    {
      id: '1',
      severity: 'Critical',
      category: 'Cost Change',
      message: 'Chicken Breast price increased 15% - 8 recipes affected',
      timestamp: '2026-01-18 09:30',
      actionRequired: true
    },
    {
      id: '2',
      severity: 'Warning',
      category: 'Expiring Batch',
      message: '3 batches expiring within 24 hours',
      timestamp: '2026-01-18 08:00',
      actionRequired: true
    },
    {
      id: '3',
      severity: 'Critical',
      category: 'Stock-out',
      message: 'Fresh Basil out of stock - 5 recipes impacted',
      recipe: 'Pesto Sauce',
      timestamp: '2026-01-18 07:15',
      actionRequired: true
    },
    {
      id: '4',
      severity: 'Warning',
      category: 'Variance',
      message: 'High yield variance in last 3 batches of Pizza Dough',
      recipe: 'Pizza Dough',
      timestamp: '2026-01-17 16:45',
      actionRequired: false
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedRecipe(null);
  };

  const handleViewRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setCurrentScreen('recipe-detail');
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="PrepLab" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* PrepLab Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-lime-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#84CC16] rounded-xl">
            <Beaker className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">PrepLab</h2>
            <p className="text-xs text-gray-600">Recipe & Production</p>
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
              currentScreen === 'overview' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">4</span>
          </button>
        </div>

        {/* Recipes Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Recipes</div>
          <button
            onClick={() => navigateToScreen('recipe-library')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'recipe-library' || currentScreen === 'recipe-detail' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Recipe Library</span>
          </button>
          <button
            onClick={() => navigateToScreen('menu-item-recipes')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'menu-item-recipes' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span className="text-sm font-medium">Menu Item Recipes</span>
          </button>
          <button
            onClick={() => navigateToScreen('prep-item-recipes')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'prep-item-recipes' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span className="text-sm font-medium">Prep Item Recipes</span>
          </button>
          <button
            onClick={() => navigateToScreen('recipe-versions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'recipe-versions' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span className="text-sm font-medium">Versions & Approvals</span>
          </button>
        </div>

        {/* Production Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Production</div>
          <button
            onClick={() => navigateToScreen('production-planner')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'production-planner' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Production Planner</span>
          </button>
          <button
            onClick={() => navigateToScreen('batch-production')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'batch-production' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <PlayCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Batch Production</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">2</span>
          </button>
          <button
            onClick={() => navigateToScreen('issue-ingredients')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'issue-ingredients' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
            <span className="text-sm font-medium">Issue Ingredients</span>
          </button>
          <button
            onClick={() => navigateToScreen('receive-output')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'receive-output' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Receive Output</span>
          </button>
          <button
            onClick={() => navigateToScreen('batch-labels')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'batch-labels' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span className="text-sm font-medium">Batch Labels</span>
          </button>
        </div>

        {/* Costing & Variance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Costing & Variance</div>
          <button
            onClick={() => navigateToScreen('recipe-costing')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'recipe-costing' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span className="text-sm font-medium">Recipe Costing</span>
          </button>
          <button
            onClick={() => navigateToScreen('theoretical-actual')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'theoretical-actual' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-sm font-medium">Theoretical vs Actual</span>
          </button>
          <button
            onClick={() => navigateToScreen('yield-portion')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'yield-portion' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span className="text-sm font-medium">Yield & Portion Control</span>
          </button>
          <button
            onClick={() => navigateToScreen('price-impact')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'price-impact' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Price Change Impact</span>
          </button>
        </div>

        {/* Quality & Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Quality & Controls</div>
          <button
            onClick={() => navigateToScreen('haccp-checklist')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'haccp-checklist' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span className="text-sm font-medium">HACCP Checklist</span>
          </button>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>

        {/* Reports Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Reports</div>
          <button
            onClick={() => navigateToScreen('reports-foodcost')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-foodcost' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Food Cost Summary</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-usage')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-usage' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Ingredient Usage</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-batch')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-batch' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <List className="w-4 h-4" />
            <span className="text-sm font-medium">Batch History</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-wastage')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-wastage' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Wastage & Spoilage</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-margin')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-margin' ? 'bg-[#84CC16] text-white shadow-md' : 'text-gray-700 hover:bg-lime-50'
            }`}
          >
            <Percent className="w-4 h-4" />
            <span className="text-sm font-medium">Margin by Item</span>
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
                <h1 className="text-xl font-bold text-black">PrepLab Overview</h1>
                <p className="text-xs text-gray-600">Recipe costing & production management</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => navigateToScreen('batch-production')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 inline mr-1" />
                Create Batch
              </button>
              <button 
                onClick={() => navigateToScreen('recipe-library')}
                className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Recipe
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
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{recipes.length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Active Recipes</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-lime-100 rounded-lg">
                    <PlayCircle className="w-5 h-5 text-[#84CC16]" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{batches.filter(b => b.status === 'In Production').length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Batches in Progress</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">{batches.filter(b => b.status === 'Completed').length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Completed Today</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Scale className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-xs font-bold text-amber-600">-2.1%</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">92.5%</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Avg Yield</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">8</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Cost Changes</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">3</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Expiring Batches</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Production Schedule Today */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#84CC16]" />
                    Production Schedule (Today)
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('production-planner')}
                    className="text-sm font-bold text-[#84CC16] hover:text-[#65A30D]"
                  >
                    View Full Schedule →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '340px' }}>
                  <table className="w-full min-w-[690px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Batch</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Recipe</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Qty</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Assigned To</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {batches.filter(b => b.scheduledDate === '2026-01-18').map((batch) => (
                        <tr key={batch.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{batch.batchNumber}</div>
                            <div className="text-xs text-gray-600">{batch.kitchen}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{batch.recipe}</div>
                            <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded border ${typeColors[batch.recipeType]}`}>
                              {batch.recipeType}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-black">
                            {batch.plannedQty} units
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">{batch.assignedTo || 'Unassigned'}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[batch.status]}`}>
                              {batch.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              {batch.status === 'Approved' && (
                                <button className="px-3 py-1.5 text-xs font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg whitespace-nowrap">
                                  Start
                                </button>
                              )}
                              {batch.status === 'In Production' && (
                                <button className="px-3 py-1.5 text-xs font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg whitespace-nowrap">
                                  Complete
                                </button>
                              )}
                            </div>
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
                          <div className="text-sm font-bold text-black">{alert.category}</div>
                          <div className="text-xs text-gray-600">{alert.timestamp}</div>
                        </div>
                        <span className="px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded whitespace-nowrap">Critical</span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{alert.message}</p>
                      {alert.actionRequired && (
                        <button className="w-full px-3 py-1.5 text-xs font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg">
                          Take Action
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Cost-Changed Recipes + Wastage This Week */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-red-600" />
                  Top Cost-Changed Recipes
                </h3>
                <div className="space-y-3">
                  {recipes.slice(0, 4).map((recipe) => (
                    <div key={recipe.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-black">{recipe.name}</div>
                        <span className="px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded whitespace-nowrap">
                          +12.5%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="text-gray-600">Old Cost</div>
                          <div className="font-semibold text-black">AED {(recipe.costPerPortion! * 0.875).toFixed(2)}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">New Cost</div>
                          <div className="font-semibold text-red-600">AED {recipe.costPerPortion?.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Wastage in Production (This Week)
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">Pizza Dough</span>
                      <span className="text-sm font-bold text-black">8.2%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: '8.2%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">House BBQ Sauce</span>
                      <span className="text-sm font-bold text-black">12.5%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: '12.5%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">Shawarma Marinade</span>
                      <span className="text-sm font-bold text-black">4.8%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#84CC16]" style={{ width: '4.8%' }}></div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">Total Wastage Value</span>
                      <span className="text-lg font-bold text-red-600">AED 1,245</span>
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

  // RECIPE LIBRARY SCREEN
  if (currentScreen === 'recipe-library') {
    const filteredRecipes = recipes.filter(recipe => 
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Recipe Library</h1>
                <p className="text-xs text-gray-600">{recipes.length} standardized recipes</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recipes..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16] w-full sm:w-80"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New Recipe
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
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-700">{recipes.filter(r => r.type === 'Menu Item').length}</div>
                <div className="text-xs font-semibold text-blue-600 uppercase">Menu Items</div>
              </div>
              <div className="px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-amber-700">{recipes.filter(r => r.type === 'Prep Item').length}</div>
                <div className="text-xs font-semibold text-amber-600 uppercase">Prep Items</div>
              </div>
              <div className="px-4 py-3 bg-purple-50 border-2 border-purple-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-700">{recipes.filter(r => r.type === 'Ingredient Mix').length}</div>
                <div className="text-xs font-semibold text-purple-600 uppercase">Ingredient Mixes</div>
              </div>
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{recipes.filter(r => r.status === 'Active').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">Active</div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16] bg-white">
                  <option>All Types</option>
                  <option>Menu Item</option>
                  <option>Prep Item</option>
                  <option>Ingredient Mix</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16] bg-white">
                  <option>All Categories</option>
                  <option>Burgers</option>
                  <option>Salads</option>
                  <option>Sauces</option>
                  <option>Bakery</option>
                  <option>Marinades</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16] bg-white">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Draft</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>

            {/* Recipe Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Recipe</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Type</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Category</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Output</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Cost/Portion</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Yield %</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Version</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredRecipes.map((recipe) => (
                      <tr key={recipe.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-lime-100 rounded-lg flex items-center justify-center">
                              <Beaker className="w-5 h-5 text-[#84CC16]" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black">{recipe.name}</div>
                              <div className="text-xs text-gray-600">{recipe.code} • {recipe.ingredients} ingredients</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${typeColors[recipe.type]}`}>
                            {recipe.type}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{recipe.category}</td>
                        <td className="px-4 py-4 text-right text-sm font-semibold text-black">
                          {recipe.outputQty} {recipe.outputUom}
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-green-600">
                          AED {recipe.costPerPortion?.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className={`text-sm font-bold ${
                            recipe.yieldPercent >= 95 ? 'text-green-600' :
                            recipe.yieldPercent >= 85 ? 'text-amber-600' :
                            'text-red-600'
                          }`}>
                            {recipe.yieldPercent}%
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center text-sm text-gray-700">{recipe.version}</td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[recipe.status]}`}>
                            {recipe.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleViewRecipe(recipe)}
                              className="p-1.5 hover:bg-lime-50 rounded-lg transition-colors group"
                              title="View Recipe"
                            >
                              <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#84CC16]" />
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

  // RECIPE DETAIL SCREEN
  if (currentScreen === 'recipe-detail' && selectedRecipe) {

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('recipe-library')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center">
                  <Beaker className="w-6 h-6 text-[#84CC16]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedRecipe.name}</h1>
                  <p className="text-xs text-gray-600">{selectedRecipe.code} • Version {selectedRecipe.version}</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedRecipe.status]}`}>
                  {selectedRecipe.status}
                </span>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${typeColors[selectedRecipe.type]}`}>
                  {selectedRecipe.type}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Printer className="w-4 h-4 inline mr-1" />
                Print Recipe
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg whitespace-nowrap">
                <PlayCircle className="w-4 h-4 inline mr-1" />
                Create Batch
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Recipe Header Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Recipe Details */}
              <div className="xl:col-span-8 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Output Qty</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedRecipe.outputQty} {selectedRecipe.outputUom}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Prep Time</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedRecipe.prepTime} min</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Shelf Life</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedRecipe.shelfLife} days</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Yield %</div>
                    <div className={`text-xl sm:text-2xl font-bold ${
                      selectedRecipe.yieldPercent >= 95 ? 'text-green-600' :
                      selectedRecipe.yieldPercent >= 85 ? 'text-amber-600' :
                      'text-red-600'
                    }`}>
                      {selectedRecipe.yieldPercent}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Costing Summary */}
              <div className="xl:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-sm font-bold text-black mb-4">Recipe Costing</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Cost per Batch</span>
                    <span className="text-sm font-bold text-black">AED {selectedRecipe.costPerBatch.toFixed(2)}</span>
                  </div>
                  {selectedRecipe.costPerPortion && (
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Cost per Portion</span>
                      <span className="text-lg font-bold text-green-600">AED {selectedRecipe.costPerPortion.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                    <span className="text-xs text-gray-600">Last Updated</span>
                    <span className="text-xs text-gray-700">{selectedRecipe.lastCostUpdate}</span>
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
                    activeTab === 'overview' ? 'bg-[#84CC16] text-white' : 'text-gray-600 hover:bg-lime-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'ingredients' ? 'bg-[#84CC16] text-white' : 'text-gray-600 hover:bg-lime-50'
                  }`}
                >
                  Ingredients ({selectedRecipe.ingredients})
                </button>
                <button
                  onClick={() => setActiveTab('costing')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'costing' ? 'bg-[#84CC16] text-white' : 'text-gray-600 hover:bg-lime-50'
                  }`}
                >
                  Costing Breakdown
                </button>
                <button
                  onClick={() => setActiveTab('batches')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'batches' ? 'bg-[#84CC16] text-white' : 'text-gray-600 hover:bg-lime-50'
                  }`}
                >
                  Batch History
                </button>
                <button
                  onClick={() => setActiveTab('versions')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'versions' ? 'bg-[#84CC16] text-white' : 'text-gray-600 hover:bg-lime-50'
                  }`}
                >
                  Version History
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6 bg-white min-h-[500px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-black mb-4">Recipe Information</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Category</label>
                          <div className="text-sm font-semibold text-black mt-1">{selectedRecipe.category}</div>
                        </div>
                        {selectedRecipe.portionSize && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">Portion Size</label>
                            <div className="text-sm text-black mt-1">{selectedRecipe.portionSize}g</div>
                          </div>
                        )}
                        {selectedRecipe.linkedMenuItem && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">Linked Menu Item</label>
                            <div className="text-sm text-blue-600 mt-1">{selectedRecipe.linkedMenuItem}</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {selectedRecipe.allergens && selectedRecipe.allergens.length > 0 && (
                      <div className="pt-6 border-t-2 border-gray-100">
                        <h3 className="text-base font-bold text-black mb-3">Allergens</h3>
                        <div className="flex gap-2 flex-wrap">
                          {selectedRecipe.allergens.map((allergen, i) => (
                            <span key={i} className="px-3 py-1.5 text-sm bg-red-100 text-red-700 font-semibold rounded-lg border border-red-200">
                              {allergen}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'ingredients' && (
                  <div>
                    <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-base font-bold text-black">Ingredient List</h3>
                      <button className="px-4 py-2 text-sm font-bold text-white bg-[#84CC16] hover:bg-[#65A30D] rounded-lg whitespace-nowrap">
                        <Plus className="w-4 h-4 inline mr-1" />
                        Add Ingredient
                      </button>
                    </div>
                    <div className="border border-gray-200 rounded-xl overflow-x-auto">
                      <table className="w-full min-w-[805px]">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Ingredient</th>
                            <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Qty</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">UOM</th>
                            <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Unit Cost</th>
                            <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Total Cost</th>
                            <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Prep Loss %</th>
                            <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {recipeIngredients.map((ingredient) => (
                            <tr key={ingredient.id}>
                              <td className="px-4 py-3 text-sm font-semibold text-black">{ingredient.itemName}</td>
                              <td className="px-4 py-3 text-right text-sm font-semibold text-black">{ingredient.qty}</td>
                              <td className="px-4 py-3 text-sm text-gray-700">{ingredient.uom}</td>
                              <td className="px-4 py-3 text-right text-sm text-gray-700">AED {ingredient.cost.toFixed(2)}</td>
                              <td className="px-4 py-3 text-right text-sm font-bold text-black">AED {ingredient.totalCost.toFixed(2)}</td>
                              <td className="px-4 py-3 text-center">
                                <span className={`whitespace-nowrap px-2 py-1 text-xs font-bold rounded ${
                                  ingredient.prepLoss === 0 ? 'bg-gray-100 text-gray-700' :
                                  ingredient.prepLoss < 5 ? 'bg-green-100 text-green-700' :
                                  'bg-amber-100 text-amber-700'
                                }`}>
                                  {ingredient.prepLoss}%
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center justify-center gap-1">
                                  <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                                    <Edit className="w-4 h-4 text-gray-400" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t border-gray-200">
                          <tr>
                            <td colSpan={4} className="px-4 py-3 text-right text-sm font-bold text-black">Total Recipe Cost:</td>
                            <td className="px-4 py-3 text-right text-lg font-bold text-green-600">AED {selectedRecipe.costPerBatch.toFixed(2)}</td>
                            <td colSpan={2}></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}

                {(activeTab === 'costing' || activeTab === 'batches' || activeTab === 'versions') && (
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
            <div className="p-2 bg-lime-100 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-[#84CC16]" />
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
