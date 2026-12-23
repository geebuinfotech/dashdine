import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Printer,
  Plus,
  GripVertical,
  Edit2,
  Trash2,
  ChefHat,
  Wine,
  Search,
  Circle
} from 'lucide-react';
import AddPrinterModal from './AddPrinterModal';
import AddStationModal from './AddStationModal';
import EditRoutingRuleModal from './EditRoutingRuleModal';
import PublishValidationModal from '../shared/PublishValidationModal';
import PrinterTestStatusDrawer from './PrinterTestStatusDrawer';

interface PrintersRoutingBuilderProps {
  onBack: () => void;
}

export default function PrintersRoutingBuilder({ onBack }: PrintersRoutingBuilderProps) {
  const [activeTab, setActiveTab] = useState('printers');
  const [publishStatus, setPublishStatus] = useState('draft');
  const [showAddPrinterModal, setShowAddPrinterModal] = useState(false);
  const [showAddStationModal, setShowAddStationModal] = useState(false);
  const [showEditRuleModal, setShowEditRuleModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showTestDrawer, setShowTestDrawer] = useState(false);
  const [selectedPrinter, setSelectedPrinter] = useState<string | null>(null);

  const printers = [
    {
      id: 'printer-1',
      name: 'Receipt Front Desk',
      type: 'Receipt',
      status: 'online',
      connection: 'LAN',
      address: '192.168.1.25:9100',
      isDefault: true
    },
    {
      id: 'printer-2',
      name: 'Kitchen Main',
      type: 'Kitchen',
      status: 'online',
      connection: 'LAN',
      address: '192.168.1.26:9100',
      isDefault: false
    },
    {
      id: 'printer-3',
      name: 'Bar Printer',
      type: 'Bar',
      status: 'offline',
      connection: 'WiFi',
      address: '192.168.1.27:9100',
      isDefault: false
    }
  ];

  const stations = [
    { id: 'station-1', name: 'Kitchen', icon: ChefHat, printerCount: 2 },
    { id: 'station-2', name: 'Bar', icon: Wine, printerCount: 1 },
    { id: 'station-3', name: 'Dessert', icon: ChefHat, printerCount: 1 }
  ];

  const routingRules = [
    {
      id: 'rule-1',
      name: 'Beverages → Bar',
      match: 'Category: Beverages',
      outputs: ['Station: Bar', 'Printer: BarPrinter'],
      active: true
    },
    {
      id: 'rule-2',
      name: 'Desserts → Kitchen',
      match: 'Category: Desserts',
      outputs: ['Station: Dessert'],
      active: true
    },
    {
      id: 'rule-3',
      name: 'Delivery Packing Slip',
      match: 'Mode: Delivery',
      outputs: ['Printer: ReceiptFrontDesk'],
      active: false
    }
  ];

  const validationChecks = [
    { id: 'receipt-default', label: 'Receipt default set', status: 'success' },
    { id: 'kitchen-station', label: 'Kitchen station configured', status: 'success' },
    { id: 'routing-coverage', label: 'Routing coverage', status: 'warning' },
    { id: 'failover', label: 'Failover set', status: 'warning' }
  ];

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
              <span className="text-dd-text font-medium truncate">Printers & Routing</span>
            </div>
          </div>

          {/* Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Status/Chip */}
            <span className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium ${
              publishStatus === 'published'
                ? 'bg-dd-success/10 text-dd-success'
                : 'bg-dd-warning/10 text-dd-warning'
            }`}>
              {publishStatus === 'published' ? 'Published' : 'Draft'}
            </span>

            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddPrinterModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Printer
            </button>
            <button
              onClick={() => setShowAddStationModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Station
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
        {/* LeftPanel/DevicesStations */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/PrintersList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Printers</h3>
              <div className="space-y-3">
                {printers.map((printer) => (
                  <div
                    key={printer.id}
                    className="p-3 border border-dd-border rounded-xl hover:border-dd-saffron transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2">
                        <Circle
                          className={`w-2 h-2 ${
                            printer.status === 'online' ? 'fill-dd-success text-dd-success' : 'fill-dd-danger text-dd-danger'
                          }`}
                        />
                        <span className="text-sm text-dd-text font-medium">{printer.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap">
                          {printer.type}
                        </span>
                        <button className="p-1 hover:bg-gray-50 rounded transition-colors">
                          <MoreVertical className="w-3 h-3 text-dd-muted" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs whitespace-nowrap">
                        {printer.connection}
                      </span>
                      <span className="text-xs text-dd-muted font-mono">{printer.address}</span>
                    </div>
                    {printer.isDefault && (
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked
                          readOnly
                          className="w-3 h-3 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-xs text-dd-muted">Default</span>
                      </label>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Card/StationsList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Stations</h3>
              <div className="space-y-2">
                {stations.map((station) => {
                  const Icon = station.icon;
                  return (
                    <button
                      key={station.id}
                      className="w-full flex items-center gap-3 p-3 border border-dd-border rounded-xl hover:border-dd-saffron transition-colors"
                    >
                      <Icon className="w-4 h-4 text-dd-muted flex-shrink-0" />
                      <span className="flex-1 text-left text-sm text-dd-text font-medium">{station.name}</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs whitespace-nowrap">
                        {station.printerCount} printers
                      </span>
                      <ChevronRight className="w-4 h-4 text-dd-muted" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/QuickFilters */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  placeholder="Search devices..."
                  className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show offline only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Center/EditorTabs */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Tabs/Header */}
          <div className="bg-white rounded-2xl border border-dd-border p-1">
            <div className="flex gap-1">
              {['printers', 'stations', 'routing-rules', 'fallback'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-w-0 flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-dd-saffron text-dd-navy shadow-sm'
                      : 'text-dd-muted hover:text-dd-text hover:bg-gray-50'
                  }`}
                >
                  {tab === 'printers' && 'Printers'}
                  {tab === 'stations' && 'Stations'}
                  {tab === 'routing-rules' && 'Routing Rules'}
                  {tab === 'fallback' && 'Fallback & Failover'}
                </button>
              ))}
            </div>
          </div>

          {/* Tab A) Printers */}
          {activeTab === 'printers' && (
            <>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Printer Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Printer Name</label>
                    <input
                      type="text"
                      placeholder="e.g., Receipt Front Desk"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Printer Type</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Receipt</option>
                        <option>Kitchen</option>
                        <option>Bar</option>
                        <option>Report</option>
                        <option>Label</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>80mm</option>
                        <option>58mm</option>
                        <option>A4 Label</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Connection</h3>
                <div className="space-y-3 mb-4">
                  {['USB', 'LAN', 'WiFi', 'Bluetooth'].map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-3 p-3 border border-dd-border rounded-xl cursor-pointer hover:border-dd-saffron transition-colors"
                    >
                      <input
                        type="radio"
                        name="connection"
                        value={type}
                        defaultChecked={type === 'LAN'}
                        className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">{type}</span>
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">IP Address</label>
                    <input
                      type="text"
                      placeholder="192.168.1.25"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Port</label>
                    <input
                      type="number"
                      placeholder="9100"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                  Discover Devices
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Driver & Options</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Driver Profile</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>ESC/POS</option>
                      <option>Star</option>
                      <option>Epson</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">Auto Cut</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">Cash Drawer Kick</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">Print Logo</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Test</h3>
                <div className="flex items-center gap-3 max-2xl:flex-wrap">
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Test Receipt
                  </button>
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Test KOT
                  </button>
                  <button
                    onClick={() => setShowTestDrawer(true)}
                    className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    Open Test Drawer
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Tab B) Stations */}
          {activeTab === 'stations' && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Station Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Station Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Kitchen"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Station Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Kitchen</option>
                    <option>Bar</option>
                    <option>Dessert</option>
                    <option>Runner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Linked Printers</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Kitchen Main</option>
                    <option>Kitchen Backup</option>
                    <option>Bar Printer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">KOT Template</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Standard KOT</option>
                    <option>Bar Chit</option>
                    <option>Dessert Ticket</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Map to KDS</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Tab C) Routing Rules */}
          {activeTab === 'routing-rules' && (
            <>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-dd-text font-medium">Routing Rules</h3>
                  <button
                    onClick={() => setShowEditRuleModal(true)}
                    className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    Add Rule
                  </button>
                </div>
                <p className="text-sm text-dd-muted mb-4">
                  Rules are evaluated top-to-bottom. Drag to reorder.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
                <div className="divide-y divide-dd-border">
                  {routingRules.map((rule) => (
                    <div key={rule.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-3">
                        <button className="p-1 cursor-move mt-1">
                          <GripVertical className="w-4 h-4 text-dd-muted" />
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-sm text-dd-text font-medium">{rule.name}</h4>
                            <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap">
                              {rule.match}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {rule.outputs.map((output, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs whitespace-nowrap">
                                {output}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 max-2xl:flex-wrap">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={rule.active}
                              readOnly
                              className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                            />
                          </label>
                          <button
                            onClick={() => setShowEditRuleModal(true)}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                          >
                            <Edit2 className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-dd-danger" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Tab D) Fallback & Failover */}
          {activeTab === 'fallback' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Fallback & Failover</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm text-dd-text font-medium mb-3">If printer goes offline</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-dd-muted mb-2">Fallback Printer</label>
                        <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                          <option>None</option>
                          <option>Receipt Front Desk</option>
                          <option>Kitchen Backup</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="offline-behavior"
                            className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                          />
                          <span className="text-sm text-dd-text">Route to KDS only</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="offline-behavior"
                            defaultChecked
                            className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                          />
                          <span className="text-sm text-dd-text">Hold queue until online</span>
                        </label>
                      </div>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-sm text-dd-text">Show POS warning</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-dd-border">
                    <h4 className="text-sm text-dd-text font-medium mb-3">Offline POS behavior</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-sm text-dd-text">Local spool queue</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-sm text-dd-text">Sync on reconnect</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-dd-border">
                    <h4 className="text-sm text-dd-text font-medium mb-3">Alerts</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-sm text-dd-text">Notify manager</span>
                      </label>
                      <div>
                        <label className="block text-sm text-dd-muted mb-2">Notify Channel</label>
                        <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                          <option>In-app</option>
                          <option>WhatsApp</option>
                          <option>Email</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RightPanel/StatusToolsValidation */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/LiveStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Live Status</h3>
              <div className="space-y-3">
                {printers.map((printer) => (
                  <div key={printer.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-2">
                      <Circle
                        className={`w-2 h-2 ${
                          printer.status === 'online' ? 'fill-dd-success text-dd-success' : 'fill-dd-danger text-dd-danger'
                        }`}
                      />
                      <div>
                        <div className="text-sm text-dd-text font-medium">{printer.name}</div>
                        <div className="text-xs text-dd-muted">
                          {printer.status === 'online' ? 'Now' : '2m ago'}
                        </div>
                      </div>
                    </div>
                    {printer.status === 'offline' && (
                      <button className="text-xs text-dd-saffron hover:underline">
                        Reconnect
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowTestDrawer(true)}
                className="w-full mt-4 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Status Drawer
              </button>
            </div>

            {/* Card/QuickTests */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Quick Tests</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors text-left">
                  Test Receipt Printer
                </button>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors text-left">
                  Test Kitchen Printer
                </button>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors text-left">
                  Print X Report Test
                </button>
              </div>
            </div>

            {/* Card/Validation */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Validation</h3>
              <div className="space-y-2">
                {validationChecks.map((check) => (
                  <div key={check.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <Circle
                      className={`w-2 h-2 ${
                        check.status === 'success'
                          ? 'fill-dd-success text-dd-success'
                          : 'fill-dd-warning text-dd-warning'
                      }`}
                    />
                    <span className="text-sm text-dd-text">{check.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddPrinterModal && (
        <AddPrinterModal onClose={() => setShowAddPrinterModal(false)} />
      )}
      {showAddStationModal && (
        <AddStationModal onClose={() => setShowAddStationModal(false)} />
      )}
      {showEditRuleModal && (
        <EditRoutingRuleModal onClose={() => setShowEditRuleModal(false)} />
      )}
      {showPublishModal && (
        <PublishValidationModal onClose={() => setShowPublishModal(false)} />
      )}
      {showTestDrawer && (
        <PrinterTestStatusDrawer onClose={() => setShowTestDrawer(false)} />
      )}
    </div>
  );
}
