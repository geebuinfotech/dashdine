import { useState } from 'react';
import { X } from 'lucide-react';

interface AddTemplateModalProps {
  onClose: () => void;
}

export default function AddTemplateModal({ onClose }: AddTemplateModalProps) {
  const [templateName, setTemplateName] = useState('');
  const [templateType, setTemplateType] = useState('Receipt');
  const [paperSize, setPaperSize] = useState('80mm');
  const [language, setLanguage] = useState('EN');
  const [fontScale, setFontScale] = useState('Normal');
  const [baseTemplate, setBaseTemplate] = useState('Default');
  const [showLogo, setShowLogo] = useState(true);
  const [showQR, setShowQR] = useState(false);
  const [includeTaxBreakdown, setIncludeTaxBreakdown] = useState(true);

  const handleCreate = () => {
    console.log('Creating template:', {
      templateName,
      templateType,
      paperSize,
      language,
      fontScale,
      baseTemplate,
      showLogo,
      showQR,
      includeTaxBreakdown
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddTemplate */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Create Template</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Card/Basics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Template Name</label>
                <input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="e.g., Default 80mm, Minimal 58mm"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Template Type</label>
                <select
                  value={templateType}
                  onChange={(e) => setTemplateType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="Receipt">Customer Receipt</option>
                  <option value="Invoice">Tax Invoice</option>
                  <option value="Refund">Credit Note/Refund</option>
                  <option value="CashDrop">Cash Drop/Out</option>
                  <option value="Advance">Customer Advance</option>
                  <option value="Statement">Customer Statement</option>
                  <option value="X">X Report</option>
                  <option value="Z">Z Report</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/Format */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Format</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                  <select
                    value={paperSize}
                    onChange={(e) => setPaperSize(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="80mm">80mm</option>
                    <option value="58mm">58mm</option>
                    <option value="A4">A4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="EN">EN</option>
                    <option value="AR">AR</option>
                    <option value="Bilingual">Bilingual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Font Scale</label>
                  <select
                    value={fontScale}
                    onChange={(e) => setFontScale(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="Small">Small</option>
                    <option value="Normal">Normal</option>
                    <option value="Large">Large</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Starter */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Start from</h3>
            <div>
              <label className="block text-sm text-dd-muted mb-2">Base Template</label>
              <select
                value={baseTemplate}
                onChange={(e) => setBaseTemplate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="Default">Default</option>
                <option value="Minimal">Minimal</option>
                <option value="Bilingual">Bilingual</option>
                <option value="A4Invoice">A4 Invoice</option>
                <option value="Blank">Blank</option>
              </select>
            </div>
          </div>

          {/* Card/QuickDefaults */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Quick Defaults</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text block mb-1">Show Logo</span>
                  <span className="text-xs text-dd-muted">Display outlet logo at top</span>
                </div>
                <input
                  type="checkbox"
                  checked={showLogo}
                  onChange={(e) => setShowLogo(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text block mb-1">Show QR Code</span>
                  <span className="text-xs text-dd-muted">QR for verification or feedback</span>
                </div>
                <input
                  type="checkbox"
                  checked={showQR}
                  onChange={(e) => setShowQR(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text block mb-1">Include Tax Breakdown</span>
                  <span className="text-xs text-dd-muted">Show detailed tax calculation</span>
                </div>
                <input
                  type="checkbox"
                  checked={includeTaxBreakdown}
                  onChange={(e) => setIncludeTaxBreakdown(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Create Template
          </button>
        </div>
      </div>
    </div>
  );
}
