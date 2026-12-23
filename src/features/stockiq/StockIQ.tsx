import { useState } from 'react';
import { 
  LayoutDashboard,
  Bell,
  Package,
  Ruler,
  FolderOpen,
  Warehouse,
  Users,
  Receipt,
  FileText,
  ShoppingCart,
  TruckIcon,
  ArrowLeftRight,
  Settings as SettingsIcon,
  ClipboardList,
  AlertTriangle,
  FileSpreadsheet,
  Beaker,
  Factory,
  Target,
  BarChart3,
  BookOpen,
  Shield,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import StockIQDashboard from './dashboard/StockIQDashboard';
import ItemsIngredientsNew from './masters/ItemsIngredientsNew';
import StockOnHand from './reports/StockOnHand';
import GRNList from './purchasing/GRNList';
import UnitsPackings from './masters/UnitsPackings';
import Categories from './masters/Categories';
import StoresLocations from './masters/StoresLocations';
import VendorLedger from './masters/VendorLedger';
import LPO from './purchasing/LPO';
import LPOProfessional from './purchasing/LPOProfessional';
import PurchaseInvoiceList from './purchasing/PurchaseInvoiceList';
import PurchaseInvoiceProfessional from './purchasing/PurchaseInvoiceProfessional';
import PurchaseReturns from './purchasing/PurchaseReturns';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface StockIQProps {
  onBack: () => void;
}

export default function StockIQ({ onBack }: StockIQProps) {
  const [activeScreen, setActiveScreen] = useState('overview');
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'dashboard',
    'masters',
    'operations',
    'recipe',
    'reports'
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const menuSections = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      items: [
        { id: 'overview', label: 'Overview', screen: 'overview' },
        { id: 'alerts', label: 'Alerts & Tasks', screen: 'alerts' }
      ]
    },
    {
      id: 'masters',
      title: 'Masters',
      icon: Package,
      items: [
        { id: 'items', label: 'Items & Ingredients', screen: 'items-ingredients' },
        { id: 'units', label: 'Units & Packings', screen: 'units-packings' },
        { id: 'categories', label: 'Categories', screen: 'categories' },
        { id: 'stores', label: 'Stores / Locations', screen: 'stores-locations' },
        { id: 'vendors', label: 'Vendor Ledger', screen: 'vendor-ledger' },
        { id: 'tax-mapping', label: 'Tax/Accounts Mapping', screen: 'tax-mapping' }
      ]
    },
    {
      id: 'operations',
      title: 'Operations',
      icon: TruckIcon,
      items: [
        { id: 'lpo', label: 'LPO (Purchase Orders)', screen: 'lpo' },
        { id: 'grn', label: 'GRN (Goods Receipt)', screen: 'grn' },
        { id: 'purchase-invoice', label: 'Purchase Invoice', screen: 'purchase-invoice' },
        { id: 'purchase-returns', label: 'Purchase Returns', screen: 'purchase-returns' },
        { id: 'transfers', label: 'Stock Transfers', screen: 'stock-transfers' },
        { id: 'adjustments', label: 'Stock Adjustments', screen: 'stock-adjustments' },
        { id: 'stock-count', label: 'Stock Count', screen: 'stock-count' },
        { id: 'wastage', label: 'Wastage & Staff Meal', screen: 'wastage' },
        { id: 'production', label: 'Production & Batches', screen: 'production' },
        { id: 'reorder', label: 'Reorder Suggestions', screen: 'reorder' }
      ]
    },
    {
      id: 'recipe',
      title: 'Recipe & Consumption',
      icon: Beaker,
      items: [
        { id: 'recipe-mapping', label: 'Recipe Mapping', screen: 'recipe-mapping' },
        { id: 'consumption', label: 'Consumption Engine', screen: 'consumption' },
        { id: 'yield', label: 'Yield / Prep Loss', screen: 'yield' },
        { id: 'variance', label: 'Variance Analysis', screen: 'variance' }
      ]
    },
    {
      id: 'expiry',
      title: 'Expiry & Batch',
      icon: AlertTriangle,
      items: [
        { id: 'batch-tracker', label: 'Batch Tracker', screen: 'batch-tracker' },
        { id: 'expiry-dashboard', label: 'Expiry Dashboard', screen: 'expiry-dashboard' },
        { id: 'fefo', label: 'FEFO Picking Rules', screen: 'fefo' }
      ]
    },
    {
      id: 'reports',
      title: 'Reports',
      icon: BarChart3,
      items: [
        { id: 'stock-on-hand', label: 'Stock on Hand', screen: 'stock-on-hand' },
        { id: 'stock-valuation', label: 'Stock Valuation', screen: 'stock-valuation' },
        { id: 'movement-ledger', label: 'Movement Ledger', screen: 'movement-ledger' },
        { id: 'grn-register', label: 'GRN Register', screen: 'grn-register' },
        { id: 'transfer-register', label: 'Transfer Register', screen: 'transfer-register' },
        { id: 'wastage-report', label: 'Wastage Report', screen: 'wastage-report' },
        { id: 'count-variance', label: 'Count Variance Report', screen: 'count-variance' }
      ]
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: SettingsIcon,
      items: [
        { id: 'costing-method', label: 'Costing Method', screen: 'costing-method' },
        { id: 'negative-stock', label: 'Negative Stock Rules', screen: 'negative-stock' },
        { id: 'approval-rules', label: 'Approval Rules', screen: 'approval-rules' },
        { id: 'integrations', label: 'Integrations', screen: 'integrations' }
      ]
    }
  ];

  const renderContent = () => {
    switch (activeScreen) {
      case 'overview':
        return <StockIQDashboard onNavigate={setActiveScreen} />;
      case 'items-ingredients':
        return <ItemsIngredientsNew onNavigate={setActiveScreen} />;
      case 'units-packings':
        return <UnitsPackings onNavigate={setActiveScreen} />;
      case 'categories':
        return <Categories onNavigate={setActiveScreen} />;
      case 'stores-locations':
        return <StoresLocations onNavigate={setActiveScreen} />;
      case 'vendor-ledger':
        return <VendorLedger onNavigate={setActiveScreen} />;
      case 'lpo':
        return <LPOProfessional onNavigate={setActiveScreen} />;
      case 'stock-on-hand':
        return <StockOnHand onNavigate={setActiveScreen} />;
      case 'grn':
        return <GRNList onNavigate={setActiveScreen} />;
      case 'purchase-invoice':
        return <PurchaseInvoiceProfessional onNavigate={setActiveScreen} />;
      case 'purchase-returns':
        return <PurchaseReturns onBack={() => setActiveScreen('overview')} onNavigate={setActiveScreen} />;
      default:
        return (
          <div className="h-full flex items-center justify-center bg-white">
            <div className="text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {menuSections
                  .flatMap(s => s.items)
                  .find(i => i.screen === activeScreen)?.label || 'Screen'}
              </h3>
              <p className="text-sm text-gray-500">Coming soon</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-dvh flex flex-col lg:flex-row bg-white">
      {/* Left Sidebar */}
      <AppSidebar title="StockIQ" activeKey={activeScreen} className="lg:w-64">
        {/* Sidebar Header */}
        <div className="min-h-16 border-b border-gray-200 px-4 flex items-center justify-between flex-shrink-0 py-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F59E0B] rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0B1220]">StockIQ</div>
              <div className="text-xs text-gray-500">Inventory</div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-2">
          {menuSections.map(section => {
            const SectionIcon = section.icon;
            const isExpanded = expandedSections.includes(section.id);

            return (
              <div key={section.id} className="mb-1">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-4 py-2 flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <SectionIcon className="w-4 h-4" />
                    <span>{section.title}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {isExpanded && (
                  <div className="py-1">
                    {section.items.map(item => (
                      <button
                        key={item.id}
                        onClick={() => setActiveScreen(item.screen)}
                        className={`w-full px-4 pl-10 py-2 text-sm text-left transition-colors ${
                          activeScreen === item.screen
                            ? 'bg-[#FEF3C7] text-[#F59E0B] font-medium border-l-2 border-[#F59E0B]'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-gray-200 p-4 flex-shrink-0">
          <button
            onClick={onBack}
            className="w-full px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] hover:bg-[#D97706] rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <LayoutDashboard className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </AppSidebar>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0">
        {renderContent()}
      </div>
    </div>
  );
}