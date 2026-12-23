import { useState } from 'react';
import { X, Search, CheckCircle, AlertCircle } from 'lucide-react';
import TestConnectionDrawer from './TestConnectionDrawer';
import IntegrationLogsDrawer from './IntegrationLogsDrawer';

interface IntegrationMappingProps {
  onBack: () => void;
}

export default function IntegrationMapping({ onBack }: IntegrationMappingProps) {
  const [activeSection, setActiveSection] = useState('menu-items');
  const [showTestDrawer, setShowTestDrawer] = useState(false);
  const [showLogsDrawer, setShowLogsDrawer] = useState(false);

  const menuItems = [
    {
      dashDineItem: 'Margherita Pizza',
      integrationItem: 'Pizza Margherita',
      matchScore: 95,
      status: 'mapped'
    },
    {
      dashDineItem: 'Caesar Salad',
      integrationItem: 'Classic Caesar',
      matchScore: 88,
      status: 'mapped'
    },
    {
      dashDineItem: 'Grilled Chicken',
      integrationItem: 'Not mapped',
      matchScore: 0,
      status: 'unmapped'
    },
    {
      dashDineItem: 'Pasta Carbonara',
      integrationItem: 'Carbonara Pasta',
      matchScore: 92,
      status: 'mapped'
    }
  ];

  const statusMappings = [
    { incoming: 'Placed', dashDine: 'New' },
    { incoming: 'Accepted', dashDine: 'In Kitchen' },
    { incoming: 'Ready', dashDine: 'Ready' },
    { incoming: 'Dispatched', dashDine: 'Out for Delivery' },
    { incoming: 'Delivered', dashDine: 'Completed' },
    { incoming: 'Canceled', dashDine: 'Canceled' }
  ];

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/MappingTopBar */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-2 text-sm max-2xl:flex-wrap">
            <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors">
              Integrations
            </button>
            <span className="text-dd-muted">/</span>
            <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors">
              Talabat
            </button>
            <span className="text-dd-muted">/</span>
            <span className="text-dd-text font-medium">Mapping</span>
          </div>

          {/* Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Import from Integration
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Validate
            </button>
            <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
              Save Mapping
            </button>
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/MappingContent */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/MappingSections */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Mapping</h3>
              <nav className="space-y-1">
                {[
                  { id: 'menu-items', label: 'Menu Items', count: 142 },
                  { id: 'categories', label: 'Categories', count: 18 },
                  { id: 'modifiers', label: 'Modifiers', count: 45 },
                  { id: 'taxes-charges', label: 'Taxes & Charges', count: 8 },
                  { id: 'order-status', label: 'Order Status Mapping', count: 6 }
                ].map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                      activeSection === section.id
                        ? 'bg-dd-saffron/10 text-dd-saffron border-2 border-dd-saffron'
                        : 'border-2 border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-sm font-medium">{section.label}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs whitespace-nowrap">
                      {section.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Center/MappingEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6 space-y-4">
            {/* Menu Items Mapping */}
            {activeSection === 'menu-items' && (
              <>
                {/* Card/Controls */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <div className="flex-1 relative max-sm:basis-full min-w-0">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="text"
                        placeholder="Search items..."
                        className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>All</option>
                      <option>Unmapped</option>
                      <option>Mapped</option>
                    </select>
                    <button className="px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap">
                      Auto-match
                    </button>
                  </div>
                </div>

                {/* Card/MappingTable */}
                <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
                  <table className="w-full min-w-[560px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">DashDine Item</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Integration Item</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-32">Match</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-32">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dd-border">
                      {menuItems.map((item, idx) => (
                        <tr key={idx} className={item.status === 'unmapped' ? 'bg-dd-warning/5' : ''}>
                          <td className="px-4 py-3 text-sm text-dd-text font-medium">{item.dashDineItem}</td>
                          <td className="px-4 py-3">
                            {item.status === 'mapped' ? (
                              <select
                                defaultValue={item.integrationItem}
                                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                              >
                                <option>{item.integrationItem}</option>
                                <option>Other Item 1</option>
                                <option>Other Item 2</option>
                              </select>
                            ) : (
                              <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                                <option>— Not mapped —</option>
                                <option>Pizza Margherita</option>
                                <option>Classic Caesar</option>
                              </select>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {item.matchScore > 0 ? (
                              <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${
                                item.matchScore >= 90
                                  ? 'bg-dd-success/10 text-dd-success'
                                  : item.matchScore >= 70
                                  ? 'bg-dd-warning/10 text-dd-warning'
                                  : 'bg-dd-danger/10 text-dd-danger'
                              }`}>
                                {item.matchScore}%
                              </span>
                            ) : (
                              <span className="text-xs text-dd-muted">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {item.status === 'mapped' ? (
                              <span className="px-2 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                                Mapped
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                                Unmapped
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Card/ConflictResolver */}
                <div className="bg-dd-warning/5 border border-dd-warning/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dd-text font-medium mb-2">
                        2 integration items match the same DashDine item
                      </p>
                      <button className="text-sm text-dd-warning hover:underline">
                        Review Conflicts →
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Order Status Mapping */}
            {activeSection === 'order-status' && (
              <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
                <div className="p-4 border-b border-dd-border">
                  <h3 className="text-dd-text font-medium">Order Status Mapping</h3>
                </div>
                <div className="overflow-x-auto"><table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Incoming Status</th>
                      <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">→</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">DashDine Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {statusMappings.map((mapping, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm text-dd-text font-medium">{mapping.incoming}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-dd-muted">→</span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            defaultValue={mapping.dashDine}
                            className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          >
                            <option>New</option>
                            <option>In Kitchen</option>
                            <option>Ready</option>
                            <option>Out for Delivery</option>
                            <option>Completed</option>
                            <option>Canceled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
              </div>
            )}
          </div>
        </div>

        {/* RightPanel/MappingSummary */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Summary */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Mapped items:</span>
                  <span className="text-dd-success font-medium">139</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Unmapped items:</span>
                  <span className="text-dd-warning font-medium">3</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                  <span className="text-dd-muted">Status map complete:</span>
                  <CheckCircle className="w-4 h-4 text-dd-success" />
                </div>
              </div>
            </div>

            {/* Card/Validation */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-dd-success" />
                  </div>
                  <span className="text-dd-text">Has default status map</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-dd-success" />
                  </div>
                  <span className="text-dd-text">No duplicates</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center">
                    <AlertCircle className="w-3 h-3 text-dd-warning" />
                  </div>
                  <span className="text-dd-text">All required mapped</span>
                </div>
              </div>
            </div>

            {/* Card/Actions */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setShowTestDrawer(true)}
                  className="w-full px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium"
                >
                  Run Test Import
                </button>
                <button
                  onClick={() => setShowLogsDrawer(true)}
                  className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
                >
                  View Logs
                </button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Drawers */}
      {showTestDrawer && (
        <TestConnectionDrawer onClose={() => setShowTestDrawer(false)} />
      )}
      {showLogsDrawer && (
        <IntegrationLogsDrawer onClose={() => setShowLogsDrawer(false)} />
      )}
    </div>
  );
}
