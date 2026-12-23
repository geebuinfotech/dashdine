import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Circle,
  GripVertical,
  Settings,
  Edit2,
  Trash2,
  Plus
} from 'lucide-react';
import AddKDSScreenModal from './AddKDSScreenModal';
import PairKDSDeviceModal from './PairKDSDeviceModal';
import EditViewRuleModal from './EditViewRuleModal';
import PublishKDSValidationModal from './PublishKDSValidationModal';
import KDSLivePreviewDrawer from './KDSLivePreviewDrawer';

interface KDSScreensBuilderProps {
  onBack: () => void;
}

export default function KDSScreensBuilder({ onBack }: KDSScreensBuilderProps) {
  const [selectedScreen, setSelectedScreen] = useState('kitchen-main');
  const [activeTab, setActiveTab] = useState('screen-setup');
  const [showAddScreenModal, setShowAddScreenModal] = useState(false);
  const [showPairDeviceModal, setShowPairDeviceModal] = useState(false);
  const [showEditRuleModal, setShowEditRuleModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showLivePreviewDrawer, setShowLivePreviewDrawer] = useState(false);

  const screens = [
    {
      id: 'kitchen-main',
      name: 'Kitchen Main',
      type: 'Kitchen',
      station: 'Kitchen',
      devices: 2,
      status: 'online'
    },
    {
      id: 'bar',
      name: 'Bar',
      type: 'Bar',
      station: 'Bar',
      devices: 1,
      status: 'online'
    },
    {
      id: 'dessert',
      name: 'Dessert',
      type: 'Dessert',
      station: 'Dessert',
      devices: 1,
      status: 'offline'
    },
    {
      id: 'expo',
      name: 'Expo',
      type: 'Expo',
      station: 'Expo',
      devices: 1,
      status: 'online'
    }
  ];

  const pairedDevices = [
    { id: 'dev-1', name: 'Kitchen TV 01', boundTo: 'Kitchen Main', lastSeen: 'Now', status: 'online' },
    { id: 'dev-2', name: 'Kitchen TV 02', boundTo: 'Kitchen Main', lastSeen: 'Now', status: 'online' },
    { id: 'dev-3', name: 'Bar Display', boundTo: 'Bar', lastSeen: '2m ago', status: 'online' },
    { id: 'dev-4', name: 'Dessert Tablet', boundTo: 'Dessert', lastSeen: '15m ago', status: 'offline' }
  ];

  const viewRules = [
    {
      id: 'rule-1',
      name: 'Food → Kitchen',
      match: ['Categories: Food', 'Modes: Dine-In, Delivery'],
      sentOnly: true,
      active: true
    },
    {
      id: 'rule-2',
      name: 'Exclude Beverages',
      match: ['Exclude: Beverages', 'Modes: All'],
      sentOnly: true,
      active: true
    },
    {
      id: 'rule-3',
      name: 'Online Priority',
      match: ['Modes: Online', 'Priority: High'],
      sentOnly: false,
      active: true
    }
  ];

  const tabs = [
    { id: 'screen-setup', label: 'Screen Setup' },
    { id: 'view-rules', label: 'View Rules' },
    { id: 'station-binding', label: 'Station Binding' },
    { id: 'alerts-sla', label: 'Alerts & SLA' }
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
              <span className="text-dd-text font-medium truncate">KDS Screens</span>
            </div>
          </div>

          {/* Selector/Outlet + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Dubai Marina</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddScreenModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              + Add KDS Screen
            </button>
            <button
              onClick={() => setShowPairDeviceModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Pair KDS Device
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
        {/* LeftPanel/ScreensDevices */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/ScreensList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Screens</h3>
              <div className="space-y-3">
                {screens.map((screen) => (
                  <div
                    key={screen.id}
                    onClick={() => setSelectedScreen(screen.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedScreen === screen.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center gap-2 mb-2">
                      <Circle
                        className={`w-2 h-2 ${
                          screen.status === 'online'
                            ? 'fill-dd-success text-dd-success'
                            : 'fill-dd-danger text-dd-danger'
                        }`}
                      />
                      <span className="flex-1 text-sm text-dd-text font-medium min-w-0">{screen.name}</span>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {screen.type}
                      </span>
                      <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                        <MoreVertical className="w-3 h-3 text-dd-muted" />
                      </button>
                    </div>

                    {/* Row/Meta */}
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs whitespace-nowrap">
                        Station: {screen.station}
                      </span>
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs whitespace-nowrap">
                        {screen.devices} devices
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/PairedDevices */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Paired Devices</h3>
              <div className="space-y-2">
                {pairedDevices.map((device) => (
                  <div
                    key={device.id}
                    className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                  >
                    <Circle
                      className={`w-2 h-2 ${
                        device.status === 'online'
                          ? 'fill-dd-success text-dd-success'
                          : 'fill-dd-danger text-dd-danger'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-dd-text font-medium">{device.name}</div>
                      <div className="text-xs text-dd-muted">→ {device.boundTo}</div>
                      <div className="text-xs text-dd-muted">{device.lastSeen}</div>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <Trash2 className="w-3 h-3 text-dd-danger" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center/EditorTabs */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          {/* Tabs/Header */}
          <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 z-10">
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-all relative ${
                    activeTab === tab.id
                      ? 'text-dd-saffron'
                      : 'text-dd-muted hover:text-dd-text'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dd-saffron" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-4 sm:p-6 space-y-4">
            {/* Tab A) Screen Setup */}
            {activeTab === 'screen-setup' && (
              <>
                {/* Card/ScreenBasics */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Screen Setup</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Screen Name</label>
                      <input
                        type="text"
                        defaultValue="Kitchen Main"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-sm text-dd-muted mb-2">Screen Type</label>
                        <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                          <option>Kitchen</option>
                          <option>Bar</option>
                          <option>Dessert</option>
                          <option>Expo</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-dd-muted mb-2">Columns</label>
                        <select defaultValue="3" className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-dd-muted mb-2">Ticket Size</label>
                        <select defaultValue="Large" className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                          <option>Compact</option>
                          <option>Large</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Show Modifiers</span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Allergen Icons</span>
                        <input
                          type="checkbox"
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Customer Details</span>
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

                {/* Card/TimingColors */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Aging Thresholds</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <label className="block text-sm text-dd-muted mb-2">Amber (minutes)</label>
                        <input
                          type="number"
                          defaultValue="5"
                          className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </div>
                      <span className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium mt-6 whitespace-nowrap">
                        Amber
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <label className="block text-sm text-dd-muted mb-2">Red (minutes)</label>
                        <input
                          type="number"
                          defaultValue="10"
                          className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </div>
                      <span className="px-3 py-1.5 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium mt-6 whitespace-nowrap">
                        Red
                      </span>
                    </div>
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Flash when overdue</span>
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

                {/* Card/SortingActions */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Sorting & Actions</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Sort Order</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>FIFO (First In First Out)</option>
                        <option>Course Order</option>
                        <option>Promise Time</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Allow Bump</span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Allow Recall</span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Allow Hold</span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                    </div>
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Require PIN to void from KDS</span>
                      <input
                        type="checkbox"
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* Tab B) View Rules */}
            {activeTab === 'view-rules' && (
              <>
                {/* Card/ViewRulesHeader */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-dd-text font-medium">View Rules</h3>
                    <button
                      onClick={() => setShowEditRuleModal(true)}
                      className="px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      Add Rule
                    </button>
                  </div>
                  <p className="text-sm text-dd-muted">
                    Rules decide which items appear on this KDS screen.
                  </p>
                </div>

                {/* Card/ViewRulesList */}
                <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
                  <div className="divide-y divide-dd-border">
                    {viewRules.map((rule) => (
                      <div key={rule.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <button className="cursor-grab active:cursor-grabbing">
                            <GripVertical className="w-4 h-4 text-dd-muted" />
                          </button>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-dd-text font-medium mb-2">{rule.name}</div>
                            <div className="flex items-center gap-2 flex-wrap">
                              {rule.match.map((m, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap"
                                >
                                  {m}
                                </span>
                              ))}
                              {rule.sentOnly && (
                                <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs whitespace-nowrap">
                                  Sent items only
                                </span>
                              )}
                            </div>
                          </div>
                          <input
                            type="checkbox"
                            checked={rule.active}
                            onChange={() => {}}
                            className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                              before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                              checked:before:translate-x-4"
                          />
                          <button
                            onClick={() => setShowEditRuleModal(true)}
                            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                          >
                            <Edit2 className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-200 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-dd-danger" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Tab C) Station Binding */}
            {activeTab === 'station-binding' && (
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Station Binding</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Station</label>
                    <select defaultValue="Kitchen" className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Kitchen</option>
                      <option>Bar</option>
                      <option>Dessert</option>
                      <option>Expo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Linked Printers (optional)</label>
                    <select
                      multiple
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                    >
                      <option>Kitchen Main</option>
                      <option>Kitchen Backup</option>
                      <option>Expo Printer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Routing Profile (optional)</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Default Kitchen Routing</option>
                      <option>Bar Routing</option>
                      <option>Custom Profile</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Show only sent to kitchen items</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Allow manual ticket print</span>
                      <input
                        type="checkbox"
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Tab D) Alerts & SLA */}
            {activeTab === 'alerts-sla' && (
              <>
                {/* Card/SLA */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">SLA Targets</h3>
                  <div className="space-y-3">
                    {['Dine-In', 'Delivery', 'Online', 'Takeaway'].map((mode) => (
                      <div key={mode} className="flex items-center gap-3 max-2xl:flex-wrap">
                        <label className="w-32 text-sm text-dd-muted">{mode}</label>
                        <input
                          type="number"
                          defaultValue={mode === 'Dine-In' ? '15' : mode === 'Delivery' ? '30' : '20'}
                          className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron max-sm:basis-full min-w-0"
                        />
                        <span className="text-sm text-dd-muted">minutes</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card/Alerts */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Alerts</h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Overdue tickets alert</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Sound alert</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Flash highlight</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Alert Tone</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Beep</option>
                        <option>Chime</option>
                        <option>Ding</option>
                        <option>Silent</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card/Notifications */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Notifications</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Notify manager on overdue</span>
                      <input
                        type="checkbox"
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <div>
                      <label className="block text-sm text-dd-muted mb-2">Notification Channel</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>In-app only</option>
                        <option>WhatsApp</option>
                        <option>Email</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* RightPanel/PreviewStatusValidation */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/LivePreviewMini */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Live Preview</h3>
              
              {/* MiniMock/KDSColumns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 bg-gray-900 p-3 rounded-xl">
                {[1, 2, 3].map((col) => (
                  <div key={col} className="space-y-2">
                    {[1, 2].map((ticket) => (
                      <div key={ticket} className="bg-white p-2 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold">T{col}{ticket}</span>
                          <span className="text-xs text-dd-warning">05:{ticket}2</span>
                        </div>
                        <div className="space-y-0.5">
                          <div className="text-[10px] text-dd-muted">2x Item Name</div>
                          <div className="text-[10px] text-dd-muted">1x Item Name</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowLivePreviewDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Live Preview
              </button>
            </div>

            {/* Card/DeviceStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Device Status</h3>
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <Circle className="w-2 h-2 fill-dd-success text-dd-success" />
                  <span className="flex-1 text-sm text-dd-text min-w-0">Kitchen TV 01</span>
                  <span className="text-xs text-dd-muted">online</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <Circle className="w-2 h-2 fill-dd-danger text-dd-danger" />
                  <span className="flex-1 text-sm text-dd-text min-w-0">Tablet 02</span>
                  <span className="text-xs text-dd-muted">offline</span>
                </div>
              </div>
              <button
                onClick={() => setShowPairDeviceModal(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Pair Device
              </button>
            </div>

            {/* Card/Validation */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Station assigned</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Service modes selected</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Rules configured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">Devices paired</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showAddScreenModal && (
        <AddKDSScreenModal onClose={() => setShowAddScreenModal(false)} />
      )}
      {showPairDeviceModal && (
        <PairKDSDeviceModal onClose={() => setShowPairDeviceModal(false)} />
      )}
      {showEditRuleModal && (
        <EditViewRuleModal onClose={() => setShowEditRuleModal(false)} />
      )}
      {showPublishModal && (
        <PublishKDSValidationModal onClose={() => setShowPublishModal(false)} />
      )}
      {showLivePreviewDrawer && (
        <KDSLivePreviewDrawer onClose={() => setShowLivePreviewDrawer(false)} />
      )}
    </div>
  );
}