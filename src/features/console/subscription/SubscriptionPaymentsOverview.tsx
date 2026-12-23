import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  CreditCard,
  FileText,
  ShoppingCart,
  Clock,
  TrendingUp,
  Download,
  Eye,
  Plus
} from 'lucide-react';
import UpgradeRenewModal from './UpgradeRenewModal';
import AddonDetailsModal from './AddonDetailsModal';
import CheckoutModal from './CheckoutModal';
import InvoicePreviewDrawer from './InvoicePreviewDrawer';

interface SubscriptionPaymentsOverviewProps {
  onBack: () => void;
}

export default function SubscriptionPaymentsOverview({ onBack }: SubscriptionPaymentsOverviewProps) {
  const [activeTab, setActiveTab] = useState('current-plan');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showAddonModal, setShowAddonModal] = useState(false);
  const [selectedAddon, setSelectedAddon] = useState<string | null>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showInvoiceDrawer, setShowInvoiceDrawer] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);

  const navItems = [
    { id: 'current-plan', icon: CreditCard, label: 'Current Plan', badge: 'Expiring in 12d' },
    { id: 'billing-history', icon: FileText, label: 'Billing History', badge: null },
    { id: 'addons-modules', icon: ShoppingCart, label: 'Add-ons & Modules', badge: null },
    { id: 'payment-methods', icon: CreditCard, label: 'Payment Methods', badge: null },
    { id: 'usage-limits', icon: TrendingUp, label: 'Usage & Limits', badge: null }
  ];

  const includedModules = [
    { id: 'servepos', name: 'ServePOS', included: true },
    { id: 'kitchview', name: 'KitchView', included: true },
    { id: 'stockiq', name: 'StockIQ', included: true },
    { id: 'ledgerone', name: 'LedgerOne', included: false },
    { id: 'insightx', name: 'InsightX', included: false }
  ];

  const invoices = [
    {
      id: 'inv-001',
      invoiceNo: 'INV-2025-0012',
      date: '2024-12-01',
      amount: 'AED 2,499',
      status: 'Paid'
    },
    {
      id: 'inv-002',
      invoiceNo: 'INV-2024-0378',
      date: '2024-11-01',
      amount: 'AED 2,499',
      status: 'Paid'
    },
    {
      id: 'inv-003',
      invoiceNo: 'INV-2024-0289',
      date: '2024-10-01',
      amount: 'AED 2,499',
      status: 'Paid'
    }
  ];

  const addons = [
    {
      id: 'insightx',
      name: 'InsightX',
      category: 'BI',
      description: 'Sales trends, food cost %, staff reports',
      price: 'AED 49 / outlet / month',
      prorated: true
    },
    {
      id: 'cloudserve',
      name: 'CloudServe',
      category: 'Integration',
      description: 'Cloud backup and multi-outlet sync',
      price: 'AED 99 / org / month',
      prorated: true
    },
    {
      id: 'orderbridge',
      name: 'OrderBridge',
      category: 'Online',
      description: 'Aggregator integration (Talabat, Deliveroo)',
      price: 'AED 149 / outlet / month',
      prorated: false
    }
  ];

  const handleViewInvoice = (invoiceId: string) => {
    setSelectedInvoice(invoiceId);
    setShowInvoiceDrawer(true);
  };

  const handleViewAddon = (addonId: string) => {
    setSelectedAddon(addonId);
    setShowAddonModal(true);
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                ServePOS
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Console
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Outlet Configuration
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Subscription & Payments</span>
            </div>
          </div>

          {/* Selector/Outlet + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Actions/ */}
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              Renew / Upgrade
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Download Latest Invoice
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Support
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/SubNav */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Nav */}
            <div className="bg-white rounded-2xl border border-dd-border p-3">
              <h3 className="text-dd-text font-medium mb-3 px-2">Billing</h3>
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                        activeTab === item.id
                          ? 'bg-dd-saffron/10 text-dd-saffron font-medium'
                          : 'hover:bg-gray-50 text-dd-text'
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left text-sm">{item.label}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/QuickAlerts */}
            <div className="bg-white rounded-2xl border border-dd-border p-3">
              <div className="space-y-2">
                <div className="flex items-start gap-2 p-2 bg-dd-warning/5 rounded-lg">
                  <Clock className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-dd-text">Payment pending</span>
                </div>
                <div className="flex items-start gap-2 p-2 bg-dd-info/5 rounded-lg">
                  <ShoppingCart className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-dd-text">Module available: InsightX</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/TabsContent */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* A) Current Plan */}
          {activeTab === 'current-plan' && (
            <>
              {/* Card/PlanSummary */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-dd-text font-medium">Plan Summary</h3>
                  <span className="px-3 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                    Active
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xl sm:text-2xl text-dd-text font-bold mb-1">DashDine Pro</div>
                    <div className="text-sm text-dd-muted">Annual Billing</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <div className="text-xs text-dd-muted mb-1">Start Date</div>
                      <div className="text-sm text-dd-text font-medium">Jan 1, 2024</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <div className="text-xs text-dd-muted mb-1">Expiry Date</div>
                      <div className="text-sm text-dd-text font-medium">Dec 31, 2024</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <div className="text-xs text-dd-muted mb-1">Terminals Used</div>
                      <div className="text-sm text-dd-text font-medium">3 of 5</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <div className="text-xs text-dd-muted mb-1">Outlets Covered</div>
                      <div className="text-sm text-dd-text font-medium">1</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-dd-border max-2xl:flex-wrap">
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
                    >
                      Renew
                    </button>
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Upgrade
                    </button>
                    <label className="flex items-center gap-2 ml-auto">
                      <span className="text-sm text-dd-text">Auto-Renew</span>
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

              {/* Card/IncludedModules */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Included Modules</h3>
                <div className="flex flex-wrap gap-2">
                  {includedModules.map((module) => (
                    <div
                      key={module.id}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                        module.included
                          ? 'bg-dd-success/10 text-dd-success'
                          : 'bg-gray-100 text-dd-muted'
                      }`}
                    >
                      <span className="text-sm font-medium">{module.name}</span>
                      {!module.included && (
                        <button className="text-xs text-dd-saffron hover:underline">
                          Add
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Card/RenewalOptions */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Renewal / Upgrade Options</h3>
                <div className="p-4 bg-dd-saffron/5 border border-dd-saffron/20 rounded-xl">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-dd-text font-medium">Recommended</span>
                        <span className="px-2 py-0.5 bg-dd-saffron/10 text-dd-saffron rounded-full text-xs font-medium whitespace-nowrap">
                          Pro → Enterprise
                        </span>
                      </div>
                      <p className="text-sm text-dd-muted">Adds Multi-Branch + BI</p>
                    </div>
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      View Pricing
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* B) Billing History */}
          {activeTab === 'billing-history' && (
            <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-dd-border max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-dd-text font-medium">Invoices</h3>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <select className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>All</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                    <option>Refunded</option>
                  </select>
                  <input
                    type="date"
                    className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[575px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-dd-border">
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Invoice #</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Amount</th>
                      <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-dd-border hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-dd-text font-mono">{invoice.invoiceNo}</td>
                        <td className="px-4 py-3 text-sm text-dd-muted">{invoice.date}</td>
                        <td className="px-4 py-3 text-sm text-dd-text font-medium">{invoice.amount}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                            {invoice.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handleViewInvoice(invoice.id)}
                              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            >
                              <Eye className="w-4 h-4 text-dd-muted" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                              <Download className="w-4 h-4 text-dd-muted" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* C) Add-ons & Modules */}
          {activeTab === 'addons-modules' && (
            <>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Add-ons & Modules</h3>
                <div className="flex items-center gap-3 mb-4 max-2xl:flex-wrap">
                  <input
                    type="text"
                    placeholder="Search modules..."
                    className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron max-sm:basis-full min-w-0"
                  />
                  <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>All Categories</option>
                    <option>POS</option>
                    <option>Kitchen</option>
                    <option>Inventory</option>
                    <option>CRM</option>
                    <option>BI</option>
                    <option>Integrations</option>
                  </select>
                  <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Monthly</option>
                    <option>Annual</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addons.map((addon) => (
                  <div key={addon.id} className="bg-white rounded-2xl border border-dd-border p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-dd-text font-medium">{addon.name}</h4>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {addon.category}
                      </span>
                    </div>
                    <p className="text-sm text-dd-muted mb-4">{addon.description}</p>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm text-dd-text font-medium">{addon.price}</span>
                      {addon.prorated && (
                        <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs whitespace-nowrap">
                          Prorated
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 max-sm:flex-wrap">
                      <button
                        onClick={() => handleViewAddon(addon.id)}
                        className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                      >
                        View Details
                      </button>
                      <button className="flex-1 px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* D) Payment Methods */}
          {activeTab === 'payment-methods' && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-dd-text font-medium">Saved Payment Methods</h3>
                <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
                  <Plus className="w-4 h-4" />
                  Add Method
                </button>
              </div>
              <div className="space-y-3">
                <div className="p-4 border-2 border-dd-saffron bg-dd-saffron/5 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-dd-text" />
                      <div>
                        <div className="text-sm text-dd-text font-medium">•••• •••• •••• 4242</div>
                        <div className="text-xs text-dd-muted">Expires 12/25</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-dd-saffron text-dd-navy rounded-full text-xs font-medium whitespace-nowrap">
                      Default
                    </span>
                  </div>
                </div>
                <div className="p-4 border border-dd-border rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-dd-muted" />
                      <div>
                        <div className="text-sm text-dd-text font-medium">•••• •••• •••• 5555</div>
                        <div className="text-xs text-dd-muted">Expires 08/26</div>
                      </div>
                    </div>
                    <button className="text-xs text-dd-danger hover:underline">Remove</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* E) Usage & Limits */}
          {activeTab === 'usage-limits' && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Usage & Limits</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text font-medium">Terminals</span>
                    <span className="text-sm text-dd-text">3 / 5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-dd-success rounded-full h-2" style={{ width: '60%' }} />
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text font-medium">Orders (This Month)</span>
                    <span className="text-sm text-dd-text">2,450 / 10,000</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-dd-info rounded-full h-2" style={{ width: '24.5%' }} />
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text font-medium">Storage</span>
                    <span className="text-sm text-dd-text">1.2 GB / 10 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-dd-warning rounded-full h-2" style={{ width: '12%' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RightPanel/BillingSummary */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/NextPayment */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Next Payment</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Renewal Date</span>
                  <span className="text-sm text-dd-text font-medium">Dec 31, 2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Amount Estimate</span>
                  <span className="text-sm text-dd-text font-medium">AED 2,499</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Auto-Renew</span>
                  <span className="text-sm text-dd-success font-medium">Enabled</span>
                </div>
                <button className="w-full px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium mt-3">
                  Pay Now
                </button>
              </div>
            </div>

            {/* Card/LatestInvoice */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Latest Invoice</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Invoice No.</span>
                  <span className="text-sm text-dd-text font-mono">INV-2025-0012</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Amount</span>
                  <span className="text-sm text-dd-text font-medium">AED 2,499</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dd-muted">Status</span>
                  <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                    Paid
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-dd-border max-sm:flex-wrap">
                  <button
                    onClick={() => handleViewInvoice('inv-001')}
                    className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    View
                  </button>
                  <button className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Download
                  </button>
                </div>
              </div>
            </div>

            {/* Card/Support */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Need Help?</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors text-left">
                  Contact Billing Support
                </button>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors text-left">
                  Request Proforma Invoice
                </button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showUpgradeModal && (
        <UpgradeRenewModal
          onClose={() => setShowUpgradeModal(false)}
          onCheckout={() => {
            setShowUpgradeModal(false);
            setShowCheckoutModal(true);
          }}
        />
      )}
      {showAddonModal && selectedAddon && (
        <AddonDetailsModal
          addonId={selectedAddon}
          onClose={() => {
            setShowAddonModal(false);
            setSelectedAddon(null);
          }}
          onCheckout={() => {
            setShowAddonModal(false);
            setShowCheckoutModal(true);
          }}
        />
      )}
      {showCheckoutModal && (
        <CheckoutModal onClose={() => setShowCheckoutModal(false)} />
      )}
      {showInvoiceDrawer && selectedInvoice && (
        <InvoicePreviewDrawer
          invoiceId={selectedInvoice}
          onClose={() => {
            setShowInvoiceDrawer(false);
            setSelectedInvoice(null);
          }}
        />
      )}
    </div>
  );
}
