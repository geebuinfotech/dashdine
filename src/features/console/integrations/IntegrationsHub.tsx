import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Search,
  Grid3x3,
  List,
  HardDrive,
  ShoppingBag,
  DollarSign,
  MessageSquare,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import ConnectIntegrationModal from './ConnectIntegrationModal';
import IntegrationMapping from './IntegrationMapping';
import TestConnectionDrawer from './TestConnectionDrawer';
import IntegrationLogsDrawer from './IntegrationLogsDrawer';

interface IntegrationsHubProps {
  onBack: () => void;
}

export default function IntegrationsHub({ onBack }: IntegrationsHubProps) {
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [showMapping, setShowMapping] = useState(false);
  const [showTestDrawer, setShowTestDrawer] = useState(false);
  const [showLogsDrawer, setShowLogsDrawer] = useState(false);

  const categories = [
    { id: 'hardware', icon: HardDrive, label: 'Hardware', count: 8 },
    { id: 'aggregators', icon: ShoppingBag, label: 'Aggregators', count: 12 },
    { id: 'accounting', icon: DollarSign, label: 'Accounting', count: 6 },
    { id: 'messaging', icon: MessageSquare, label: 'Messaging', count: 4 },
    { id: 'security', icon: Shield, label: 'Security', count: 3 }
  ];

  const integrations = [
    {
      id: 'talabat',
      name: 'Talabat',
      description: 'Receive orders and sync menu',
      category: 'Aggregators',
      region: 'UAE',
      status: 'connected',
      logo: '🛵'
    },
    {
      id: 'zomato',
      name: 'Zomato',
      description: 'Food delivery integration',
      category: 'Aggregators',
      region: 'UAE',
      status: 'connected',
      logo: '🍴'
    },
    {
      id: 'payment-terminal',
      name: 'Payment Terminal',
      description: 'Accept card payments',
      category: 'Hardware',
      region: 'Global',
      status: 'error',
      logo: '💳'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Business',
      description: 'Send notifications and receipts',
      category: 'Messaging',
      region: 'Global',
      status: 'not-connected',
      logo: '💬'
    },
    {
      id: 'zoho-books',
      name: 'Zoho Books',
      description: 'Sync invoices and expenses',
      category: 'Accounting',
      region: 'Global',
      status: 'not-connected',
      logo: '📚'
    },
    {
      id: 'deliveroo',
      name: 'Deliveroo',
      description: 'Food delivery platform',
      category: 'Aggregators',
      region: 'UAE',
      status: 'not-connected',
      logo: '🚲'
    },
    {
      id: 'uber-eats',
      name: 'Uber Eats',
      description: 'Delivery service integration',
      category: 'Aggregators',
      region: 'Global',
      status: 'not-connected',
      logo: '🚗'
    },
    {
      id: 'quickbooks',
      name: 'QuickBooks',
      description: 'Accounting software sync',
      category: 'Accounting',
      region: 'Global',
      status: 'not-connected',
      logo: '💼'
    }
  ];

  const selectedIntegrationData = integrations.find((i) => i.id === selectedIntegration);

  // Filter integrations based on selected category
  const filteredIntegrations = selectedCategory === 'all' 
    ? integrations 
    : integrations.filter((integration) => 
        integration.category.toLowerCase() === selectedCategory.toLowerCase()
      );

  if (showMapping) {
    return <IntegrationMapping onBack={() => setShowMapping(false)} />;
  }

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
                Devices
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Integrations</span>
            </div>
          </div>

          {/* Selector/Outlet + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Dubai Marina</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              + Add Custom Integration
            </button>
            <button
              onClick={() => setShowLogsDrawer(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              View Logs
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/CategoriesFilters */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Search */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  placeholder="Search integrations..."
                  className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>

            {/* Card/Categories */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Categories</h3>
              <div className="space-y-2">
                {/* All Categories Option */}
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                      : 'border-2 border-transparent hover:bg-gray-50'
                  }`}
                >
                  <Grid3x3 className="w-4 h-4 text-dd-muted flex-shrink-0" />
                  <span className={`flex-1 text-left text-sm ${
                    selectedCategory === 'all' ? 'text-dd-saffron font-medium' : 'text-dd-text'
                  }`}>
                    All Integrations
                  </span>
                  <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium whitespace-nowrap">
                    {integrations.length}
                  </span>
                </button>

                {/* Category Options */}
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                        selectedCategory === category.id
                          ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                          : 'border-2 border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-dd-muted flex-shrink-0" />
                      <span className={`flex-1 text-left text-sm ${
                        selectedCategory === category.id ? 'text-dd-saffron font-medium' : 'text-dd-text'
                      }`}>
                        {category.label}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium whitespace-nowrap">
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/Filters */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Filters</h3>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium hover:bg-dd-success/20 transition-colors whitespace-nowrap">
                    Connected
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Not Connected
                  </button>
                  <button className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium hover:bg-dd-warning/20 transition-colors whitespace-nowrap">
                    Needs Attention
                  </button>
                </div>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Show recommended for country</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Show only enabled modules</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>

                <div>
                  <label className="block text-sm text-dd-muted mb-2">Region</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>All Regions</option>
                    <option>UAE</option>
                    <option>Global</option>
                    <option>Saudi Arabia</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/IntegrationsGrid */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6">
            {/* Card/GridHeader */}
            <div className="bg-white rounded-2xl border border-dd-border p-4 mb-4">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h2 className="text-lg text-dd-text font-semibold">Integrations</h2>
                  <p className="text-sm text-dd-muted">24 available</p>
                </div>
                <div className="flex items-center gap-3 max-2xl:flex-wrap">
                  <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Recommended</option>
                    <option>Popular</option>
                    <option>A–Z</option>
                  </select>
                  <div className="flex bg-gray-100 rounded-xl p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-all ${
                        viewMode === 'grid'
                          ? 'bg-white text-dd-text shadow-sm'
                          : 'text-dd-muted hover:text-dd-text'
                      }`}
                    >
                      <Grid3x3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-all ${
                        viewMode === 'list'
                          ? 'bg-white text-dd-text shadow-sm'
                          : 'text-dd-muted hover:text-dd-text'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid/IntegrationCards */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-4' : 'space-y-3'}>
              {filteredIntegrations.map((integration) => (
                <div
                  key={integration.id}
                  className={`bg-white rounded-2xl border-2 transition-all ${
                    selectedIntegration === integration.id
                      ? 'border-dd-saffron'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  } p-4`}
                >
                  {/* Row/Top */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-dd-info/20 to-dd-saffron/20 rounded-xl flex items-center justify-center text-xl sm:text-2xl">
                      {integration.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-dd-text font-semibold mb-1">{integration.name}</h3>
                      <div className="flex items-center gap-2 max-sm:flex-wrap">
                        {integration.status === 'connected' && (
                          <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                            <CheckCircle className="w-3 h-3" />
                            Connected
                          </span>
                        )}
                        {integration.status === 'not-connected' && (
                          <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium whitespace-nowrap">
                            Not connected
                          </span>
                        )}
                        {integration.status === 'error' && (
                          <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                            <AlertCircle className="w-3 h-3" />
                            Error
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-dd-muted mb-3">{integration.description}</p>

                  {/* Row/Meta */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                      {integration.category}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium whitespace-nowrap">
                      {integration.region}
                    </span>
                  </div>

                  {/* Row/Actions */}
                  <div className="flex items-center gap-2 mb-2 max-sm:flex-wrap">
                    {integration.status === 'connected' ? (
                      <button
                        onClick={() => setSelectedIntegration(integration.id)}
                        className="flex-1 px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                      >
                        Manage
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowConnectModal(true)}
                        className="flex-1 px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
                      >
                        Connect
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedIntegration(integration.id)}
                      className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Details
                    </button>
                  </div>

                  {/* Row/Links */}
                  <div className="flex items-center gap-3 text-xs max-2xl:flex-wrap">
                    <button className="text-dd-saffron hover:underline">Docs →</button>
                    <button className="text-dd-saffron hover:underline">Supported Regions →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RightPanel/IntegrationDetails */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {!selectedIntegration ? (
              /* State/EmptySelectIntegration */
              <div className="text-center py-20">
                <HardDrive className="w-16 h-16 text-dd-muted mx-auto mb-4" />
                <h3 className="text-lg text-dd-text font-semibold mb-2">Select an integration</h3>
                <p className="text-dd-muted">View setup steps, status, and tools here.</p>
              </div>
            ) : (
              <>
                {/* Card/IntegrationSummary */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-dd-info/20 to-dd-saffron/20 rounded-xl flex items-center justify-center text-xl sm:text-2xl">
                      {selectedIntegrationData?.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-dd-text font-semibold mb-1">{selectedIntegrationData?.name}</h3>
                      {selectedIntegrationData?.status === 'connected' && (
                        <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap">
                          <CheckCircle className="w-3 h-3" />
                          Connected
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-dd-muted">Connected outlets:</span>
                      <span className="text-dd-text font-medium">2</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-dd-muted">Last sync:</span>
                      <span className="text-dd-text font-medium">5 mins ago</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 max-sm:flex-wrap">
                    <button
                      onClick={() => setShowTestDrawer(true)}
                      className="flex-1 px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                    >
                      Test Connection
                    </button>
                    <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                      Disconnect
                    </button>
                  </div>
                </div>

                {/* Card/SetupChecklist */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-3">Setup Checklist</h3>
                  <div className="space-y-2 mb-4">
                    {[
                      { label: 'Enter credentials', checked: true },
                      { label: 'Choose outlets', checked: true },
                      { label: 'Map menu / status', checked: false },
                      { label: 'Test import', checked: false },
                      { label: 'Go live', checked: false }
                    ].map((step, idx) => (
                      <label key={idx} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={step.checked}
                          readOnly
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className={`text-sm ${step.checked ? 'text-dd-text line-through' : 'text-dd-text'}`}>
                          {step.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowMapping(true)}
                    className="w-full px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium"
                  >
                    Open Mapping
                  </button>
                </div>

                {/* Card/RecentEventsMini */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-3">Recent Events</h3>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-dd-success flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-dd-text">Menu sync completed</div>
                        <div className="text-xs text-dd-muted">2 mins ago</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-dd-text">Order import failed (401)</div>
                        <div className="text-xs text-dd-muted">15 mins ago</div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowLogsDrawer(true)}
                    className="text-sm text-dd-saffron hover:underline"
                  >
                    View logs →
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showConnectModal && (
        <ConnectIntegrationModal onClose={() => setShowConnectModal(false)} />
      )}
      {showTestDrawer && (
        <TestConnectionDrawer onClose={() => setShowTestDrawer(false)} />
      )}
      {showLogsDrawer && (
        <IntegrationLogsDrawer onClose={() => setShowLogsDrawer(false)} />
      )}
    </div>
  );
}