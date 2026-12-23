import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Play,
  Calendar,
  Share2,
  Building2,
  CalendarRange,
  FileText,
  GripVertical,
  Settings as SettingsIcon,
  Download,
  Mail,
  MessageCircle,
  Lock,
  AlertTriangle,
  CheckCircle,
  Package
} from 'lucide-react';

interface ExportBuilderProps {
  onBack: () => void;
}

interface Component {
  id: string;
  name: string;
  category: string;
  selected: boolean;
  columns?: number;
  rows?: number;
}

export default function ExportBuilder({ onBack }: ExportBuilderProps) {
  const [exportName, setExportName] = useState('Daily Finance Pack');
  const [isTemplate, setIsTemplate] = useState(true);
  const [selectedOutlets, setSelectedOutlets] = useState<string[]>(['main']);
  const [dateFrom, setDateFrom] = useState('2025-01-07');
  const [dateTo, setDateTo] = useState('2025-01-07');
  const [documentScope, setDocumentScope] = useState('posted');
  const [source, setSource] = useState('all');
  
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['Excel', 'PDF']);
  const [deliveryMethod, setDeliveryMethod] = useState<string[]>(['download']);
  const [emailRecipients, setEmailRecipients] = useState('');
  const [passwordProtect, setPasswordProtect] = useState(false);

  const availableComponents: Component[] = [
    { id: 'sales-invoice', name: 'Sales Register (Invoice-wise)', category: 'Registers', selected: true, columns: 12, rows: 450 },
    { id: 'sales-line', name: 'Sales Register (Line-wise)', category: 'Registers', selected: true, columns: 15, rows: 1240 },
    { id: 'vat-summary', name: 'VAT Summary', category: 'Registers', selected: true, columns: 8, rows: 3 },
    { id: 'returns', name: 'Returns Register', category: 'Registers', selected: true, columns: 12, rows: 8 },
    { id: 'credit-notes', name: 'Credit Notes Register', category: 'Registers', selected: true, columns: 12, rows: 5 },
    { id: 'receipts', name: 'Receipts Register', category: 'Registers', selected: false, columns: 10, rows: 120 },
    { id: 'customer-aging', name: 'Customer Aging', category: 'Registers', selected: false, columns: 14, rows: 89 },
    { id: 'settlement', name: 'Settlement Recon', category: 'Registers', selected: false, columns: 11, rows: 67 },
    { id: 'audit-log', name: 'Audit Log (Approvals)', category: 'Audit', selected: false, columns: 9, rows: 34 },
    { id: 'item-sales', name: 'Item Sales (Line Export)', category: 'Registers', selected: false, columns: 13, rows: 1240 }
  ];

  const [components, setComponents] = useState<Component[]>(availableComponents);

  const handleToggleComponent = (id: string) => {
    setComponents(components.map(comp =>
      comp.id === id ? { ...comp, selected: !comp.selected } : comp
    ));
  };

  const handleToggleFormat = (format: string) => {
    setSelectedFormats(prev =>
      prev.includes(format) ? prev.filter(f => f !== format) : [...prev, format]
    );
  };

  const handleToggleDelivery = (method: string) => {
    setDeliveryMethod(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const selectedComponents = components.filter(c => c.selected);
  const totalRows = selectedComponents.reduce((sum, c) => sum + (c.rows || 0), 0);
  const hasLargeExport = totalRows > 10000;

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <input
                type="text"
                value={exportName}
                onChange={(e) => setExportName(e.target.value)}
                className="text-xl font-bold text-black bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded px-2 -ml-2"
              />
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  isTemplate ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {isTemplate ? 'TEMPLATE' : 'ONE-TIME'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Save className="w-4 h-4" />
              Save Template
            </button>
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap">
              <Play className="w-4 h-4" />
              Run Export
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Calendar className="w-4 h-4" />
              Schedule
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Parameters Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <div>
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Outlet(s)</label>
            <select
              value={selectedOutlets[0]}
              onChange={(e) => setSelectedOutlets([e.target.value])}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Outlets</option>
              <option value="main">Main Branch</option>
              <option value="branch2">Branch 2</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Date From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Date To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Document Scope</label>
            <select
              value={documentScope}
              onChange={(e) => setDocumentScope(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="posted">Posted Only</option>
              <option value="all">Include Drafts</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Sources</option>
              <option value="pos">POS</option>
              <option value="back-office">Back Office</option>
              <option value="online">Online</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3-Panel Builder */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left: Components Library */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Components Library</h3>
            <p className="text-xs text-gray-500 mb-4">Select components to include in export</p>

            <div className="space-y-2">
              {components.map((component) => (
                <label
                  key={component.id}
                  className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    component.selected ? 'bg-white border border-[#F59E0B]' : 'bg-white border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={component.selected}
                    onChange={() => handleToggleComponent(component.id)}
                    className="mt-0.5 w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black">{component.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {component.category} • {component.columns} cols • ~{component.rows?.toLocaleString()} rows
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Pack Composition */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden bg-white min-w-0">
          <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
            <h3 className="text-sm font-semibold text-black">Pack Composition</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {selectedComponents.length} components selected • Est. {totalRows.toLocaleString()} total rows
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {selectedComponents.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <div className="text-gray-400 mb-2">No components selected</div>
                <div className="text-xs text-gray-500">Select components from the left panel to build your export pack</div>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedComponents.map((component, idx) => (
                  <div key={component.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <button className="cursor-move p-1 hover:bg-gray-200 rounded transition-colors">
                        <GripVertical className="w-4 h-4 text-gray-400" />
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="text-sm font-medium text-black mb-0.5">{component.name}</div>
                            <div className="text-xs text-gray-500">Order #{idx + 1}</div>
                          </div>
                          <button
                            onClick={() => handleToggleComponent(component.id)}
                            className="text-xs text-red-600 hover:text-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-gray-600 mb-1 block">Grouping</label>
                            <select className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option value="none">None</option>
                              <option value="outlet">By Outlet</option>
                              <option value="date">By Date</option>
                              <option value="category">By Category</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-xs text-gray-600 mb-1 block">Split Files</label>
                            <select className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option value="single">Single File</option>
                              <option value="outlet">By Outlet</option>
                              <option value="date">By Date</option>
                            </select>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center gap-3 max-2xl:flex-wrap">
                          <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-3.5 h-3.5 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                            />
                            Include totals row
                          </label>
                          <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-3.5 h-3.5 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                            />
                            Include headers
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Output & Delivery */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Formats */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Output Formats</h3>
              
              <div className="space-y-2">
                {['PDF', 'Excel', 'CSV'].map((format) => (
                  <label key={format} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFormats.includes(format)}
                      onChange={() => handleToggleFormat(format)}
                      className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                    />
                    <span className="text-sm text-gray-700">{format}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* File Naming */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">File Naming</h3>
              
              <input
                type="text"
                defaultValue="{Outlet}_{Pack}_{YYYYMMDD}"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
              <div className="text-xs text-gray-500 mt-2">
                Preview: MainBranch_DailyFinance_20250107.xlsx
              </div>
            </div>

            {/* Delivery */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Delivery</h3>
              
              <div className="space-y-2 mb-3">
                {[
                  { id: 'download', label: 'Download', icon: Download },
                  { id: 'email', label: 'Email', icon: Mail },
                  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle }
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <label key={method.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={deliveryMethod.includes(method.id)}
                        onChange={() => handleToggleDelivery(method.id)}
                        className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                      />
                      <Icon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{method.label}</span>
                    </label>
                  );
                })}
              </div>

              {deliveryMethod.includes('email') && (
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Email Recipients</label>
                  <textarea
                    value={emailRecipients}
                    onChange={(e) => setEmailRecipients(e.target.value)}
                    placeholder="email@example.com, email2@example.com"
                    rows={2}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>
              )}
            </div>

            {/* Security */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Security</h3>
              
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">Password Protect ZIP</span>
                </div>
                <div className="relative inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={passwordProtect}
                    onChange={(e) => setPasswordProtect(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                </div>
              </label>
            </div>

            {/* Preview */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Run Preview</h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Est. Rows</span>
                  <span className="font-medium text-black">{totalRows.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Components</span>
                  <span className="font-medium text-black">{selectedComponents.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Est. Time</span>
                  <span className="font-medium text-black">{totalRows > 5000 ? '10-15s' : '2-5s'}</span>
                </div>
              </div>

              {hasLargeExport && (
                <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-700 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <div>Large export detected. Consider splitting by date or outlet.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Validation Panel */}
      {selectedComponents.length > 0 && (
        <div className="border-t border-gray-200 px-4 sm:px-6 py-4 bg-green-50 max-lg:sticky max-lg:bottom-0 max-lg:z-10">
          <div className="flex items-center gap-3 max-sm:flex-wrap">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
              <div className="text-sm font-medium text-green-800">Export is ready to run</div>
              <div className="text-xs text-green-700 mt-0.5">
                All validations passed • {selectedComponents.length} components • {selectedFormats.length} formats
              </div>
            </div>
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap">
              <Play className="w-4 h-4" />
              Run Export Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
