import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Box,
  Hash,
  FileText,
  Receipt,
  Printer,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import AddTokensModal from './AddTokensModal';
import PublishOrderNumberingModal from './PublishOrderNumberingModal';
import NumberingPreviewDrawer from './NumberingPreviewDrawer';

interface NumberingStream {
  id: string;
  name: string;
  format: string;
  resetRule: string;
  enabled: boolean;
}

interface OrderNumberingBuilderProps {
  onBack: () => void;
}

export default function OrderNumberingBuilder({ onBack }: OrderNumberingBuilderProps) {
  const [selectedStream, setSelectedStream] = useState<string>('takeaway-token');
  const [showAddTokensModal, setShowAddTokensModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showPreviewDrawer, setShowPreviewDrawer] = useState(false);

  const streams: NumberingStream[] = [
    {
      id: 'takeaway-token',
      name: 'Order Token (Takeaway)',
      format: 'TA-{DD}-{###}',
      resetRule: 'Daily reset',
      enabled: true
    },
    {
      id: 'delivery-token',
      name: 'Order Token (Delivery)',
      format: 'DEL-{YYYYMMDD}-{####}',
      resetRule: 'Daily reset',
      enabled: true
    },
    {
      id: 'online-token',
      name: 'Order Token (Online)',
      format: 'ONL-{####}',
      resetRule: 'Monthly reset',
      enabled: true
    },
    {
      id: 'dine-in-ref',
      name: 'Dine-In Reference',
      format: 'T{TBL}-{###}',
      resetRule: 'Daily reset',
      enabled: true
    },
    {
      id: 'kot-numbering',
      name: 'KOT Numbering',
      format: 'T{TBL}-KOT-{###}',
      resetRule: 'Daily reset',
      enabled: true
    },
    {
      id: 'invoice-numbering',
      name: 'Invoice Numbering',
      format: 'INV-{YYYY}-{######}',
      resetRule: 'Yearly reset',
      enabled: true
    },
    {
      id: 'refund-numbering',
      name: 'Refund Numbering',
      format: 'REF-{YYYY}-{#####}',
      resetRule: 'Yearly reset',
      enabled: false
    },
    {
      id: 'queue-display',
      name: 'Queue Display',
      format: '{###}',
      resetRule: 'Daily reset',
      enabled: false
    }
  ];

  const sampleOutputs = [
    { label: 'Takeaway', value: 'TA-015' },
    { label: 'Delivery', value: 'DEL-20251228-004' },
    { label: 'Online', value: 'ONL-0042' },
    { label: 'Dine-In Ref', value: 'T12-001' },
    { label: 'KOT', value: 'T12-KOT-002' },
    { label: 'Invoice', value: 'INV-2025-000124' }
  ];

  const locations = [
    'Live Orders Card',
    'Kitchen Ticket',
    'Receipt',
    'Z Report'
  ];

  const validations = [
    { type: 'success', text: 'Unique format' },
    { type: 'warning', text: 'Prefix may truncate on 80mm printers' },
    { type: 'warning', text: 'Offline reserve range not set' }
  ];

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
              <span className="text-dd-text font-medium truncate">Order & Numbering</span>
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
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Restore Defaults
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
        {/* LeftPanel/StreamsList */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            {/* Card/Streams */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Numbering Streams</h3>
              
              {/* List/StreamItems */}
              <div className="space-y-3">
                {streams.map((stream) => (
                  <div
                    key={stream.id}
                    onClick={() => setSelectedStream(stream.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedStream === stream.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Hash className="w-4 h-4 text-dd-muted" />
                        <span className="text-sm text-dd-text font-medium">{stream.name}</span>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked={stream.enabled}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </div>
                    
                    {/* Row/Meta */}
                    <div className="flex flex-col gap-1 ml-6">
                      <code className="text-xs text-dd-text font-mono bg-gray-50 px-2 py-1 rounded w-fit">
                        {stream.format}
                      </code>
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs w-fit whitespace-nowrap">
                        {stream.resetRule}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider/Line */}
              <div className="border-t border-dd-border my-4" />

              {/* Hint */}
              <p className="text-xs text-dd-muted">
                Select a stream to edit format & reset rules.
              </p>
            </div>
          </div>
        </aside>

        {/* Center/RuleEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/FormatBuilder */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Format Builder</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Prefix</label>
                  <input
                    type="text"
                    defaultValue="TA"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Separator</label>
                  <input
                    type="text"
                    defaultValue="-"
                    maxLength={1}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text text-center focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Suffix</label>
                  <input
                    type="text"
                    placeholder="Optional"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Format Tokens</label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl flex flex-wrap gap-2 min-w-0">
                    <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded text-xs font-mono whitespace-nowrap">
                      {'{DD}'}
                    </span>
                    <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded text-xs font-mono whitespace-nowrap">
                      {'{###}'}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowAddTokensModal(true)}
                    className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    Tokens
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Sequence Length</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>3 digits</option>
                    <option>4 digits</option>
                    <option>5 digits</option>
                    <option>6 digits</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Starting Number</label>
                  <input
                    type="number"
                    defaultValue="1"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Current Number</label>
                  <input
                    type="text"
                    defaultValue="15"
                    readOnly
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-muted"
                  />
                </div>
              </div>

              {/* Preview/Line */}
              <div className="pt-3 border-t border-dd-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-dd-muted">Preview</span>
                  <code className="text-base text-dd-text font-mono font-semibold">
                    TA-20251228-001
                  </code>
                </div>
              </div>
            </div>
          </div>

          {/* Card/SequenceReset */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Sequence & Reset</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Reset Rule</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Never</option>
                  <option>Daily</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                  <option>Per shift</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Reset At</label>
                  <input
                    type="time"
                    defaultValue="05:00"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Reset on publish</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-dd-border space-y-2">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Allow manual override</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Manager approval for override</span>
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

          {/* Card/ScopeCollisions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Scope & Collisions</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Scope</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Per Outlet</option>
                  <option>Per Terminal</option>
                  <option>Per Service Mode</option>
                </select>
              </div>

              <div className="pt-2 space-y-2">
                <h4 className="text-sm text-dd-muted">Collision Protection</h4>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Block duplicates</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Auto-increment on conflict</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-dd-border">
                <h4 className="text-sm text-dd-muted mb-2">Offline Behavior</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Offline Strategy</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Reserve ranges</option>
                      <option>Offline prefix</option>
                      <option>Both</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Reserve Range Size</label>
                      <input
                        type="number"
                        defaultValue="100"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Offline Prefix</label>
                      <input
                        type="text"
                        defaultValue="OFF-"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conditional Card/KOTPattern - shown when KOT stream selected */}
          {selectedStream === 'kot-numbering' && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">KOT Pattern</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">KOT Style</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Table-based</option>
                    <option>Global</option>
                  </select>
                </div>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Include round number</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Separate series per station</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div className="pt-3 border-t border-dd-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-dd-muted">Preview</span>
                    <code className="text-sm text-dd-text font-mono">T12-KOT-002</code>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Conditional Card/InvoiceCompliance - shown when Invoice stream selected */}
          {selectedStream === 'invoice-numbering' && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Invoice Compliance</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Lock after first invoice</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Separate series per branch</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div className="pt-3 border-t border-dd-border">
                  <p className="text-xs text-dd-info bg-dd-info/5 rounded-lg p-3">
                    Reset: Yearly recommended for compliance.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RightPanel/PreviewExamples */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/SampleOutputs */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Sample Outputs</h3>
              
              <div className="space-y-2 mb-4">
                {sampleOutputs.map((sample, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <span className="text-sm text-dd-muted">{sample.label}</span>
                    <code className="text-sm text-dd-text font-mono font-semibold">
                      {sample.value}
                    </code>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowPreviewDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Full Preview
              </button>
            </div>

            {/* Card/WhereItAppears */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Where this appears</h3>
              
              <div className="space-y-2">
                {locations.map((location, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-dd-text">
                    <CheckCircle className="w-4 h-4 text-dd-success" />
                    {location}
                  </div>
                ))}
              </div>
            </div>

            {/* Card/ValidationStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Validation</h3>
              
              <div className="space-y-2">
                {validations.map((validation, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    {validation.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-dd-success flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm text-dd-text">{validation.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddTokensModal && (
        <AddTokensModal onClose={() => setShowAddTokensModal(false)} />
      )}
      {showPublishModal && (
        <PublishOrderNumberingModal onClose={() => setShowPublishModal(false)} />
      )}
      {showPreviewDrawer && (
        <NumberingPreviewDrawer onClose={() => setShowPreviewDrawer(false)} />
      )}
    </div>
  );
}
