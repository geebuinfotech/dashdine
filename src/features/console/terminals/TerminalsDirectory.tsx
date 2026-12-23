import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Search,
  Monitor,
  Download,
  Circle,
  Eye,
  Edit2,
  Wifi,
  Network
} from 'lucide-react';
import AddTerminalModal from './AddTerminalModal';
import PairDeviceModal from './PairDeviceModal';
import TerminalProfileDrawer from './TerminalProfileDrawer';
import BulkConfirmModal from './BulkConfirmModal';

interface TerminalsDirectoryProps {
  onBack: () => void;
}

export default function TerminalsDirectory({ onBack }: TerminalsDirectoryProps) {
  const [showAddTerminalModal, setShowAddTerminalModal] = useState(false);
  const [showPairDeviceModal, setShowPairDeviceModal] = useState(false);
  const [showTerminalDrawer, setShowTerminalDrawer] = useState(false);
  const [selectedTerminalId, setSelectedTerminalId] = useState<string | null>(null);
  const [showBulkConfirmModal, setShowBulkConfirmModal] = useState(false);
  const [bulkAction, setBulkAction] = useState<string>('');
  const [selectedTerminals, setSelectedTerminals] = useState<string[]>([]);

  const terminals = [
    {
      id: 'term-1',
      name: 'Front POS',
      code: 'T-001',
      outlet: 'Dubai Marina',
      deviceType: 'iPad',
      version: 'App 1.8 • iOS 18',
      ip: '192.168.1.10',
      network: 'LAN',
      status: 'online',
      lastSeen: 'Now',
      inSession: true
    },
    {
      id: 'term-2',
      name: 'Cash POS',
      code: 'T-002',
      outlet: 'Dubai Marina',
      deviceType: 'Android',
      version: 'App 1.7 • Android 14',
      ip: '192.168.1.11',
      network: 'WiFi',
      status: 'online',
      lastSeen: 'Now',
      inSession: true
    },
    {
      id: 'term-3',
      name: 'Kiosk',
      code: 'T-003',
      outlet: 'Downtown',
      deviceType: 'Windows POS',
      version: 'App 1.8 • Win 11',
      ip: '192.168.1.20',
      network: 'LAN',
      status: 'offline',
      lastSeen: '2h ago',
      inSession: false
    },
    {
      id: 'term-4',
      name: 'Bar POS',
      code: 'T-004',
      outlet: 'Dubai Marina',
      deviceType: 'iPad',
      version: 'App 1.8 • iOS 17',
      ip: '192.168.1.12',
      network: 'WiFi',
      status: 'online',
      lastSeen: 'Now',
      inSession: false
    },
    {
      id: 'term-5',
      name: 'Kitchen Display',
      code: 'T-005',
      outlet: 'Dubai Marina',
      deviceType: 'Android',
      version: 'App 1.8 • Android 13',
      ip: '192.168.1.13',
      network: 'LAN',
      status: 'unpaired',
      lastSeen: 'Never',
      inSession: false
    }
  ];

  const stats = [
    { label: 'Online', count: 3, color: 'dd-success' },
    { label: 'Offline', count: 1, color: 'dd-danger' },
    { label: 'Unpaired', count: 1, color: 'dd-warning' },
    { label: 'In Session', count: 2, color: 'dd-info' }
  ];

  const handleSelectTerminal = (id: string) => {
    setSelectedTerminals(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedTerminals.length === terminals.length) {
      setSelectedTerminals([]);
    } else {
      setSelectedTerminals(terminals.map(t => t.id));
    }
  };

  const handleBulkAction = (action: string) => {
    setBulkAction(action);
    setShowBulkConfirmModal(true);
  };

  const handleViewTerminal = (id: string) => {
    setSelectedTerminalId(id);
    setShowTerminalDrawer(true);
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
                Devices
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Terminals</span>
            </div>
          </div>

          {/* Selector/Outlet + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Dubai Marina</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddTerminalModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Terminal
            </button>
            <button
              onClick={() => setShowPairDeviceModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Pair Device
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Filters */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Search */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  placeholder="Name / Code / Serial / IP"
                  className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>

            {/* Card/Status */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Status</h3>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium hover:bg-dd-success/20 transition-colors whitespace-nowrap">
                  Online
                </button>
                <button className="px-3 py-1.5 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium hover:bg-dd-danger/20 transition-colors whitespace-nowrap">
                  Offline
                </button>
                <button className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium hover:bg-dd-warning/20 transition-colors whitespace-nowrap">
                  Unpaired
                </button>
                <button className="px-3 py-1.5 bg-gray-100 text-dd-muted rounded-full text-xs font-medium hover:bg-gray-200 transition-colors whitespace-nowrap">
                  Disabled
                </button>
              </div>
            </div>

            {/* Card/DeviceType */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Device Type</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">iPad</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Android</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Windows POS</span>
                </label>
              </div>
            </div>

            {/* Card/Connection */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Connection</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">LAN</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">WiFi</span>
                </label>
              </div>
            </div>

            {/* Card/AssignedPrinters */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Assigned Printers</h3>
              <select
                multiple
                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
              >
                <option>Receipt Front Desk</option>
                <option>Kitchen Main</option>
                <option>Bar Printer</option>
              </select>
            </div>

            {/* Card/Session */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Session</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">In Session</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Idle</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/TerminalsList */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/ListHeader */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div>
                <h2 className="text-lg text-dd-text font-semibold">Terminals</h2>
                <p className="text-sm text-dd-muted">{terminals.length} devices</p>
              </div>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Recent</option>
                  <option>Online</option>
                  <option>Outlet</option>
                  <option>Name</option>
                </select>
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Bulk Actions
                </button>
              </div>
            </div>

            {/* Row/BulkBar */}
            {selectedTerminals.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-dd-saffron/5 border border-dd-saffron/20 rounded-xl max-2xl:flex-wrap">
                <span className="text-sm text-dd-text font-medium">
                  {selectedTerminals.length} selected
                </span>
                <button
                  onClick={() => handleBulkAction('assign-outlet')}
                  className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Assign Outlet
                </button>
                <button
                  onClick={() => handleBulkAction('assign-printers')}
                  className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Assign Printers
                </button>
                <button
                  onClick={() => handleBulkAction('reset-pairing')}
                  className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Reset Pairing
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Disable
                </button>
                <button
                  onClick={() => setSelectedTerminals([])}
                  className="px-3 py-1.5 text-sm text-dd-muted hover:text-dd-text transition-colors ml-auto whitespace-nowrap"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Card/TerminalsTable */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
            {/* Table/Header */}
            <div className="min-w-[960px] grid grid-cols-[40px_2fr_1.5fr_1fr_1.5fr_1.5fr_1fr_1fr_80px] gap-4 px-4 py-3 bg-gray-50 border-b border-dd-border text-xs text-dd-muted font-medium">
              <div>
                <input
                  type="checkbox"
                  checked={selectedTerminals.length === terminals.length}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>Terminal</div>
              <div>Outlet</div>
              <div>Device Type</div>
              <div>Version</div>
              <div>IP / Network</div>
              <div>Status</div>
              <div>Last Seen</div>
              <div>Actions</div>
            </div>

            {/* Table/Rows */}
            <div className="divide-y divide-dd-border">
              {terminals.map((terminal) => (
                <div
                  key={terminal.id}
                  className="min-w-[960px] grid grid-cols-[40px_2fr_1.5fr_1fr_1.5fr_1.5fr_1fr_1fr_80px] gap-4 px-4 py-3 hover:bg-gray-50 transition-colors items-center"
                >
                  {/* Cell/Select */}
                  <div>
                    <input
                      type="checkbox"
                      checked={selectedTerminals.includes(terminal.id)}
                      onChange={() => handleSelectTerminal(terminal.id)}
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>

                  {/* Cell/Terminal */}
                  <div className="flex items-center gap-2">
                    <Circle
                      className={`w-2 h-2 ${
                        terminal.status === 'online'
                          ? 'fill-dd-success text-dd-success'
                          : terminal.status === 'offline'
                          ? 'fill-dd-danger text-dd-danger'
                          : 'fill-dd-warning text-dd-warning'
                      }`}
                    />
                    <div>
                      <div className="text-sm text-dd-text font-medium">{terminal.name}</div>
                      <div className="text-xs text-dd-muted">{terminal.code}</div>
                    </div>
                  </div>

                  {/* Cell/Outlet */}
                  <div className="text-sm text-dd-text">{terminal.outlet}</div>

                  {/* Cell/DeviceType */}
                  <div className="text-sm text-dd-text">{terminal.deviceType}</div>

                  {/* Cell/Version */}
                  <div className="text-xs text-dd-muted">{terminal.version}</div>

                  {/* Cell/IPNetwork */}
                  <div>
                    <div className="text-xs text-dd-text font-mono">{terminal.ip}</div>
                    <div className="flex items-center gap-1 mt-1">
                      {terminal.network === 'LAN' ? (
                        <Network className="w-3 h-3 text-dd-info" />
                      ) : (
                        <Wifi className="w-3 h-3 text-dd-info" />
                      )}
                      <span className="text-xs text-dd-muted">{terminal.network}</span>
                    </div>
                  </div>

                  {/* Cell/Status */}
                  <div>
                    <span
                      className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        terminal.status === 'online'
                          ? 'bg-dd-success/10 text-dd-success'
                          : terminal.status === 'offline'
                          ? 'bg-dd-danger/10 text-dd-danger'
                          : 'bg-dd-warning/10 text-dd-warning'
                      }`}
                    >
                      {terminal.status}
                    </span>
                    {terminal.inSession && (
                      <div className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium mt-1 inline-block">
                        Session
                      </div>
                    )}
                  </div>

                  {/* Cell/LastSeen */}
                  <div className="text-xs text-dd-muted">{terminal.lastSeen}</div>

                  {/* Cell/Actions */}
                  <div className="flex items-center gap-1 max-2xl:flex-wrap">
                    <button
                      onClick={() => handleViewTerminal(terminal.id)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RightPanel/QuickStats */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Stats */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Device Health</h3>
              <div className="space-y-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-${stat.color}`} />
                      <span className="text-sm text-dd-text">{stat.label}</span>
                    </div>
                    <span className={`text-lg font-bold text-${stat.color}`}>{stat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/RecentActivity */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg">
                  <Circle className="w-2 h-2 fill-dd-success text-dd-success mt-1.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dd-text">Front POS came online</div>
                    <div className="text-xs text-dd-muted">2 minutes ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg">
                  <Circle className="w-2 h-2 fill-dd-info text-dd-info mt-1.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dd-text">Cash POS session started</div>
                    <div className="text-xs text-dd-muted">15 minutes ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg">
                  <Circle className="w-2 h-2 fill-dd-danger text-dd-danger mt-1.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dd-text">Kiosk went offline</div>
                    <div className="text-xs text-dd-muted">2 hours ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showAddTerminalModal && (
        <AddTerminalModal onClose={() => setShowAddTerminalModal(false)} />
      )}
      {showPairDeviceModal && (
        <PairDeviceModal onClose={() => setShowPairDeviceModal(false)} />
      )}
      {showTerminalDrawer && selectedTerminalId && (
        <TerminalProfileDrawer
          terminalId={selectedTerminalId}
          onClose={() => {
            setShowTerminalDrawer(false);
            setSelectedTerminalId(null);
          }}
        />
      )}
      {showBulkConfirmModal && (
        <BulkConfirmModal
          action={bulkAction}
          selectedCount={selectedTerminals.length}
          selectedTerminals={terminals.filter(t => selectedTerminals.includes(t.id))}
          onClose={() => setShowBulkConfirmModal(false)}
          onConfirm={() => {
            setShowBulkConfirmModal(false);
            setSelectedTerminals([]);
          }}
        />
      )}
    </div>
  );
}
