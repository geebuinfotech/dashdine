import { useState } from 'react';
import { X, Search, Download, Printer, Wifi, QrCode } from 'lucide-react';

interface Table {
  id: string;
  code: string;
  displayName: string;
}

interface QRPrintModalProps {
  table: Table | null;
  onClose: () => void;
}

interface QRTemplate {
  id: string;
  name: string;
  size: string;
  description: string;
}

export default function QRPrintModal({ table, onClose }: QRPrintModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState('compact');
  const [paperSize, setPaperSize] = useState('a4');
  const [printFormat, setPrintFormat] = useState('pdf');
  const [includeLogo, setIncludeLogo] = useState(true);
  const [includeOutletName, setIncludeOutletName] = useState(true);
  const [showWiFi, setShowWiFi] = useState(false);
  const [printScope, setPrintScope] = useState<'table' | 'floor' | 'all'>('table');
  const [searchTemplate, setSearchTemplate] = useState('');

  const templates: QRTemplate[] = [
    { id: 'compact', name: 'Compact', size: '80×80mm', description: 'Small QR for table tents' },
    { id: 'table-tent', name: 'Table Tent', size: 'A5', description: 'Folded standing card' },
    { id: 'sticker', name: 'Sticker', size: '60×60mm', description: 'Adhesive label' },
    { id: 'full-page', name: 'Full Page', size: 'A4', description: 'Large format poster' }
  ];

  const filteredTemplates = templates.filter(t =>
    t.name.toLowerCase().includes(searchTemplate.toLowerCase())
  );

  const handlePrint = () => {
    console.log('Printing QR codes:', { selectedTemplate, paperSize, printFormat, printScope });
    onClose();
  };

  const handleDownload = () => {
    console.log('Downloading QR codes as PDF');
  };

  const handlePrintTest = () => {
    console.log('Printing test page');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal QRPrint */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl mx-4 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row max-h-[calc(100dvh-2rem)]" style={{ maxHeight: '90vh' }}>
        {/* Left Column — Template Picker */}
        <div className="w-full xl:w-96 border-b xl:border-b-0 xl:border-r border-dd-border flex flex-col max-h-[50vh] xl:max-h-none flex-shrink-0">
          {/* Panel/Templates Header */}
          <div className="p-5 border-b border-dd-border">
            <h3 className="text-lg text-dd-text font-semibold mb-4">QR Templates</h3>
            
            {/* F/Search Template */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                value={searchTemplate}
                onChange={(e) => setSearchTemplate(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>

          {/* List/TemplateCards */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedTemplate === template.id
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/30'
                }`}
              >
                {/* Preview/Thumb */}
                <div className="mb-3 aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="w-12 h-12 text-dd-muted" />
                </div>
                
                {/* T/TemplateName */}
                <h4 className="text-dd-text font-medium mb-1">{template.name}</h4>
                
                {/* T/Meta */}
                <div className="flex items-center justify-between text-xs text-dd-muted">
                  <span>{template.size}</span>
                </div>
                <p className="text-xs text-dd-muted mt-1">{template.description}</p>
              </button>
            ))}
          </div>

          {/* Card/Options */}
          <div className="border-t border-dd-border p-4 space-y-4">
            <div>
              <label className="block text-xs text-dd-muted mb-2">Paper Size</label>
              <select
                value={paperSize}
                onChange={(e) => setPaperSize(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="a4">A4 (210×297mm)</option>
                <option value="a5">A5 (148×210mm)</option>
                <option value="label">Label Roll (80mm)</option>
                <option value="letter">Letter (8.5×11")</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-dd-muted mb-2">Print Format</label>
              <select
                value={printFormat}
                onChange={(e) => setPrintFormat(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="pdf">PDF Download</option>
                <option value="direct">Direct Print</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Include Logo</span>
                <input
                  type="checkbox"
                  checked={includeLogo}
                  onChange={(e) => setIncludeLogo(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Include Outlet Name</span>
                <input
                  type="checkbox"
                  checked={includeOutletName}
                  onChange={(e) => setIncludeOutletName(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Show WiFi Info</span>
                <input
                  type="checkbox"
                  checked={showWiFi}
                  onChange={(e) => setShowWiFi(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Column — Preview + Selection */}
        <div className="flex-none xl:flex-1 flex flex-col min-w-0">
          {/* Panel/Preview Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
            <h3 className="text-lg text-dd-text font-semibold min-w-0">Preview</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>

          {/* Preview/Sheet */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
            {/* Preview/PageCanvas */}
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8" style={{ aspectRatio: '210/297' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* QRBlock/T12 */}
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-dashed border-dd-border rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center"
                  >
                    {/* Logo/ */}
                    {includeLogo && (
                      <div className="w-16 h-16 bg-dd-navy rounded-lg mb-4 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">DD</span>
                      </div>
                    )}

                    {/* T/TableLabel */}
                    <h4 className="text-lg font-semibold text-dd-text mb-2">
                      {table ? table.displayName : `Table ${idx + 1}`}
                    </h4>

                    {/* QR/Image */}
                    <div className="w-32 h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                      <QrCode className="w-24 h-24 text-dd-muted" />
                    </div>

                    {/* T/OutletName */}
                    {includeOutletName && (
                      <p className="text-sm text-dd-muted mb-2">Main Branch</p>
                    )}

                    {/* T/ScanHint */}
                    <p className="text-xs text-dd-muted text-center">
                      Scan to Order / View Menu
                    </p>

                    {/* WiFi Info */}
                    {showWiFi && (
                      <div className="mt-3 pt-3 border-t border-dd-border w-full">
                        <div className="flex items-center justify-center gap-2 text-xs text-dd-muted">
                          <Wifi className="w-3 h-3" />
                          <span>WiFi: GuestNetwork</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row/Selection + Row/Actions */}
          <div className="border-t border-dd-border p-4 bg-white space-y-4">
            {/* Row/Selection */}
            <div>
              <label className="block text-xs text-dd-muted mb-2">Print for</label>
              <div className="flex gap-2 max-2xl:flex-wrap">
                <button
                  onClick={() => setPrintScope('table')}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all ${
                    printScope === 'table'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  {table ? `Selected table (${table.code})` : 'Selected table'}
                </button>
                <button
                  onClick={() => setPrintScope('floor')}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all ${
                    printScope === 'floor'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  This floor (Ground)
                </button>
                <button
                  onClick={() => setPrintScope('all')}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all ${
                    printScope === 'all'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  All floors
                </button>
              </div>
            </div>

            {/* Row/Actions */}
            <div className="flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button
                onClick={handlePrintTest}
                className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Print Test
              </button>
              <button
                onClick={handlePrint}
                className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Print Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
