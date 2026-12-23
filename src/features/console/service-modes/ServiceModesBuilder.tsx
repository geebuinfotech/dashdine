import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Copy,
  GripVertical,
  Utensils,
  ShoppingBag,
  Truck,
  Globe,
  AlertCircle,
  Settings
} from 'lucide-react';
import AddNewModeModal from './AddNewModeModal';
import PublishServiceModesModal from './PublishServiceModesModal';
import ModePreviewDrawer from './ModePreviewDrawer';

interface ServiceMode {
  id: string;
  name: string;
  shortLabel: string;
  icon: string;
  color: string;
  enabled: boolean;
  default?: boolean;
  requiresTable: boolean;
  splitBill: boolean;
}

interface ServiceModesBuilderProps {
  onBack: () => void;
}

export default function ServiceModesBuilder({ onBack }: ServiceModesBuilderProps) {
  const [selectedMode, setSelectedMode] = useState<string>('dine-in');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showPreviewDrawer, setShowPreviewDrawer] = useState(false);

  const modes: ServiceMode[] = [
    {
      id: 'dine-in',
      name: 'Dine-In',
      shortLabel: 'Dine',
      icon: 'utensils',
      color: '#F59E0B',
      enabled: true,
      default: true,
      requiresTable: true,
      splitBill: true
    },
    {
      id: 'takeaway',
      name: 'Takeaway',
      shortLabel: 'TKY',
      icon: 'shopping-bag',
      color: '#10B981',
      enabled: true,
      requiresTable: false,
      splitBill: false
    },
    {
      id: 'delivery',
      name: 'Delivery',
      shortLabel: 'DLV',
      icon: 'truck',
      color: '#3B82F6',
      enabled: true,
      requiresTable: false,
      splitBill: false
    },
    {
      id: 'online',
      name: 'Online',
      shortLabel: 'ONL',
      icon: 'globe',
      color: '#8B5CF6',
      enabled: false,
      requiresTable: false,
      splitBill: false
    }
  ];

  const getModeIcon = (icon: string) => {
    switch (icon) {
      case 'utensils':
        return Utensils;
      case 'shopping-bag':
        return ShoppingBag;
      case 'truck':
        return Truck;
      case 'globe':
        return Globe;
      default:
        return Settings;
    }
  };

  const selectedModeData = modes.find(m => m.id === selectedMode);

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-dd-muted max-sm:hidden">ServePOS</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">Console</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">Operations Setup</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Service Modes</span>
            </div>
          </div>

          {/* Selector/Outlet + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Mode
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Copy className="w-4 h-4" />
              Duplicate
            </button>
            <button
              onClick={() => setShowPublishModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              Publish Changes
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/ModesList */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            {/* Card/Modes */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Service Modes</h3>
              
              {/* List/ModeItems */}
              <div className="space-y-3">
                {modes.map((mode) => {
                  const IconComponent = getModeIcon(mode.icon);
                  return (
                    <div
                      key={mode.id}
                      onClick={() => setSelectedMode(mode.id)}
                      className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedMode === mode.id
                          ? 'border-dd-saffron bg-dd-saffron/5'
                          : 'border-dd-border hover:border-dd-saffron/30'
                      }`}
                    >
                      {/* Row/Top */}
                      <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <GripVertical className="w-4 h-4 text-dd-muted cursor-grab" />
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${mode.color}20` }}
                          >
                            <IconComponent className="w-4 h-4" style={{ color: mode.color }} />
                          </div>
                          <span className="text-dd-text font-medium">{mode.name}</span>
                          {mode.default && (
                            <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap">
                              Default
                            </span>
                          )}
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked={mode.enabled}
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </div>
                      
                      {/* Row/Meta */}
                      <div className="flex items-center gap-2 ml-10">
                        {mode.requiresTable && (
                          <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs whitespace-nowrap">
                            Requires table
                          </span>
                        )}
                        {mode.splitBill && (
                          <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs whitespace-nowrap">
                            Split bill
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider/Line */}
              <div className="border-t border-dd-border my-4" />

              {/* Footer/Actions */}
              <div className="space-y-2">
                <button className="w-full px-3 py-2 text-sm text-dd-muted hover:bg-gray-50 rounded-lg transition-colors text-left">
                  Restore default modes
                </button>
                <p className="text-xs text-dd-muted px-3">
                  Reorder affects POS filter chips.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/ModeEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/ModeBasics */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Mode Basics</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Mode Name</label>
                <input
                  type="text"
                  defaultValue={selectedModeData?.name}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Short Label</label>
                <input
                  type="text"
                  defaultValue={selectedModeData?.shortLabel}
                  placeholder="3-4 chars"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Icon</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Utensils</option>
                    <option>Shopping Bag</option>
                    <option>Truck</option>
                    <option>Globe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Color Tag</label>
                  <input
                    type="color"
                    defaultValue={selectedModeData?.color}
                    className="w-full h-10 bg-white border border-dd-border rounded-xl cursor-pointer"
                  />
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Visible in POS</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Visible in Live Filters</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Card/RequiredInputs */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Required Inputs</h3>
            <div className="space-y-3">
              {[
                { name: 'Table', field: 'table' },
                { name: 'Guest Count', field: 'guestCount' },
                { name: 'Waiter Assignment', field: 'waiter' },
                { name: 'Customer', field: 'customer' },
                { name: 'Pickup Time', field: 'pickupTime' },
                { name: 'Delivery Address', field: 'deliveryAddress' },
                { name: 'Aggregator Ref', field: 'aggregatorRef' },
                { name: 'Driver Assignment', field: 'driver' }
              ].map((input) => (
                <div key={input.field} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg max-sm:flex-wrap gap-y-2">
                  <span className="text-sm text-dd-text">{input.name}</span>
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <select className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Required</option>
                      <option>Optional</option>
                      <option>Hidden</option>
                    </select>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-8 h-5 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-3 before:h-3 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-3"
                    />
                  </div>
                </div>
              ))}
              
              <div className="border-t border-dd-border pt-3 mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Default Guest Count</label>
                    <input
                      type="number"
                      defaultValue="2"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 pb-2">
                      <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Auto-generate token</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card/WorkflowRules */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Workflow Rules</h3>
            <div className="space-y-4">
              {/* Order Creation */}
              <div>
                <h4 className="text-sm text-dd-muted mb-2">Order Creation</h4>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Select table first</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Token auto-generate</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>
              </div>

              {/* KOT Behavior */}
              <div>
                <h4 className="text-sm text-dd-muted mb-2">KOT Behavior</h4>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow multi KOT rounds</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow KOT cancel</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>
              </div>

              {/* Payment */}
              <div>
                <h4 className="text-sm text-dd-muted mb-2">Payment</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-4 max-2xl:flex-wrap">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Pay first</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="payment" className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                      <span className="text-sm text-dd-text">Pay later</span>
                    </label>
                  </div>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow split bill</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>
              </div>

              {/* Service Charge */}
              <div>
                <h4 className="text-sm text-dd-muted mb-2">Service Charge</h4>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Enable service charge</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Service Charge Rule</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>10% of subtotal</option>
                      <option>Fixed ₹50</option>
                      <option>Custom calculation</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card/PricingTaxes */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Pricing & Taxes</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Price List Mapping</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Default Price List</option>
                  <option>Dine-In Special</option>
                  <option>Takeaway Pricing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Tax Profile Mapping</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Standard Tax (18%)</option>
                  <option>Reduced Tax (5%)</option>
                  <option>Zero Tax</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Rounding Rule</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>No rounding</option>
                  <option>Round to nearest ₹1</option>
                  <option>Round to nearest ₹5</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* RightPanel/PreviewRoutingPerms */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/POSPreview */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">POS Preview</h3>
              
              {/* Preview/FilterChips */}
              <div className="mb-4">
                <p className="text-xs text-dd-muted mb-2">Live Orders Filter</p>
                <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-1.5 bg-dd-navy text-white rounded-full text-xs font-medium">
                    All
                  </div>
                  <div className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron rounded-full text-xs font-medium flex items-center gap-1">
                    <Utensils className="w-3 h-3" />
                    Dine-In
                    <span className="ml-1 px-1.5 py-0.5 bg-dd-saffron text-dd-navy rounded-full text-[10px] whitespace-nowrap">5</span>
                  </div>
                  <div className="px-3 py-1.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium flex items-center gap-1">
                    <ShoppingBag className="w-3 h-3" />
                    Takeaway
                  </div>
                  <div className="px-3 py-1.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Delivery
                  </div>
                </div>
              </div>

              {/* Preview/FlowSteps */}
              <div className="space-y-2 mb-4">
                <p className="text-xs text-dd-muted mb-2">Flow Steps</p>
                <div className="space-y-2">
                  {[
                    'Create New Order',
                    'Required fields',
                    'KOT / Payment behavior'
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-dd-text">
                      <div className="w-5 h-5 rounded-full bg-dd-saffron/10 text-dd-saffron flex items-center justify-center text-xs font-medium">
                        {idx + 1}
                      </div>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowPreviewDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Preview Drawer
              </button>
            </div>

            {/* Card/RoutingStations */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Routing / Stations</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Default Routing</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Auto by item</option>
                    <option>Fixed zone</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Printer Zone</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Main Kitchen</option>
                    <option>Bar</option>
                    <option>Grill Station</option>
                  </select>
                </div>
                <label className="flex items-center justify-between pt-2">
                  <span className="text-sm text-dd-text">Online to KDS only</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            </div>

            {/* Card/Permissions */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Permissions</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Allowed Roles</label>
                  <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Manager</option>
                    <option>Cashier</option>
                    <option>Waiter</option>
                    <option>Captain</option>
                  </select>
                </div>
                
                <div className="pt-2 space-y-2">
                  <h4 className="text-xs text-dd-muted">Approvals</h4>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Manager for discount</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Manager for refund</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Manager for price override</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Max Discount %</label>
                  <input
                    type="number"
                    defaultValue="15"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddModal && (
        <AddNewModeModal onClose={() => setShowAddModal(false)} />
      )}
      {showPublishModal && (
        <PublishServiceModesModal onClose={() => setShowPublishModal(false)} />
      )}
      {showPreviewDrawer && (
        <ModePreviewDrawer
          mode={selectedModeData}
          onClose={() => setShowPreviewDrawer(false)}
        />
      )}
    </div>
  );
}
