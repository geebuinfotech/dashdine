import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Eye,
  Upload,
  Download,
  Clock,
  Globe,
  FileText,
  Package,
  DollarSign,
  Receipt,
  AlignLeft,
  QrCode,
  Image as ImageIcon,
  Type,
  MoreVertical,
  Plus,
  GripVertical,
  Trash2,
  Settings as SettingsIcon,
  Monitor,
  Printer,
  Check,
  AlertCircle
} from 'lucide-react';

interface TemplateEditorProps {
  onBack: () => void;
}

interface Block {
  id: string;
  type: string;
  category: string;
  label: string;
  enabled: boolean;
  condition?: string;
  fields?: string[];
}

export default function TemplateEditor({ onBack }: TemplateEditorProps) {
  const [templateName, setTemplateName] = useState('Tax Invoice - Main Branch');
  const [docType, setDocType] = useState('tax-invoice');
  const [status, setStatus] = useState<'draft' | 'review' | 'published'>('draft');
  const [pageSize, setPageSize] = useState('A4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [language, setLanguage] = useState('EN/AR');
  const [outlet, setOutlet] = useState('Main Branch');
  const [isDefault, setIsDefault] = useState(false);
  const [viewMode, setViewMode] = useState<'desktop' | 'printer'>('desktop');
  const [sampleData, setSampleData] = useState('pos-invoice');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copies, setCopies] = useState(2);
  const [reprintWatermark, setReprintWatermark] = useState(true);

  // Comprehensive block library
  const blockLibrary: Block[] = [
    // Header Blocks
    { id: 'brand-header', category: 'header', type: 'brand-header', label: 'Brand Header', enabled: true, fields: ['logo', 'business_name', 'outlet', 'address', 'phone', 'email', 'trn'] },
    { id: 'outlet-info', category: 'header', type: 'outlet-info', label: 'Outlet/Terminal Info', enabled: true, fields: ['terminal', 'cashier', 'waiter'] },
    
    // Document Meta Blocks
    { id: 'doc-info', category: 'meta', type: 'doc-info', label: 'Document Info', enabled: true, fields: ['doc_no', 'date', 'reference', 'source', 'order_type', 'table'] },
    { id: 'customer-info', category: 'meta', type: 'customer-info', label: 'Customer Info', enabled: true, condition: 'Customer Selected', fields: ['name', 'company', 'phone', 'email', 'address', 'trn'] },
    { id: 'source-reference', category: 'meta', type: 'source-reference', label: 'Source Reference', enabled: false, condition: 'Return/CN Only', fields: ['original_doc', 'doc_date'] },
    
    // Line Items Blocks
    { id: 'items-table', category: 'items', type: 'items-table', label: 'Items Table', enabled: true, fields: ['item_name', 'sku', 'qty', 'uom', 'price', 'discount', 'tax', 'total'] },
    { id: 'charges', category: 'items', type: 'charges', label: 'Charges & Adjustments', enabled: true, fields: ['service_charge', 'delivery', 'packaging', 'tips'] },
    { id: 'return-reason', category: 'items', type: 'return-reason', label: 'Return Reason', enabled: false, condition: 'Return Only', fields: ['reason', 'notes'] },
    { id: 'credit-reason', category: 'items', type: 'credit-reason', label: 'Credit Reason', enabled: false, condition: 'CN Only', fields: ['reason', 'notes'] },
    
    // Totals & Tax Blocks
    { id: 'totals', category: 'totals', type: 'totals', label: 'Totals Summary', enabled: true, fields: ['subtotal', 'discount', 'taxable', 'vat', 'total', 'paid', 'balance', 'rounding'] },
    { id: 'vat-breakdown', category: 'totals', type: 'vat-breakdown', label: 'VAT Breakdown Table', enabled: true, condition: 'VAT Enabled', fields: ['rate', 'taxable', 'vat', 'total'] },
    { id: 'amount-words', category: 'totals', type: 'amount-words', label: 'Amount in Words', enabled: false, fields: ['amount_text'] },
    
    // Payments Blocks
    { id: 'payment-split', category: 'payments', type: 'payment-split', label: 'Payment Split', enabled: true, condition: 'If Paid', fields: ['method', 'amount', 'card_last4', 'auth_code', 'gateway_ref'] },
    { id: 'allocation-table', category: 'payments', type: 'allocation-table', label: 'Allocation Table', enabled: false, condition: 'Receipt Only', fields: ['invoice_no', 'outstanding', 'allocated'] },
    { id: 'refund-method', category: 'payments', type: 'refund-method', label: 'Refund Method', enabled: false, condition: 'Return Only', fields: ['refund_to', 'reference'] },
    
    // Compliance / QR Blocks
    { id: 'uae-qr', category: 'compliance', type: 'uae-qr', label: 'UAE Tax QR Code', enabled: true, condition: 'VAT Enabled', fields: ['qr_payload'] },
    { id: 'vat-note', category: 'compliance', type: 'vat-note', label: 'VAT Compliance Note', enabled: true, condition: 'VAT Enabled', fields: ['vat_notice'] },
    { id: 'terms', category: 'compliance', type: 'terms', label: 'Terms & Conditions', enabled: true, fields: ['terms_text'] },
    { id: 'signature', category: 'compliance', type: 'signature', label: 'Signature Blocks', enabled: false, fields: ['customer_sign', 'company_sign', 'stamp'] },
    
    // Footer Blocks
    { id: 'footer', category: 'footer', type: 'footer', label: 'Footer Message', enabled: true, fields: ['thank_you', 'website', 'social'] },
    { id: 'audit-footer', category: 'footer', type: 'audit-footer', label: 'Audit Footer', enabled: true, fields: ['print_time', 'version', 'reprint_count'] }
  ];

  const [blocks, setBlocks] = useState<Block[]>(blockLibrary);

  const blockCategories = [
    { id: 'all', label: 'All Blocks', icon: Package },
    { id: 'header', label: 'Header', icon: Type },
    { id: 'meta', label: 'Document Meta', icon: FileText },
    { id: 'items', label: 'Line Items', icon: Package },
    { id: 'totals', label: 'Totals & Tax', icon: DollarSign },
    { id: 'payments', label: 'Payments', icon: Receipt },
    { id: 'compliance', label: 'Compliance / QR', icon: QrCode },
    { id: 'footer', label: 'Footer', icon: AlignLeft }
  ];

  // Template presets per document type
  const templatePresets = {
    'tax-invoice': ['brand-header', 'doc-info', 'customer-info', 'items-table', 'charges', 'totals', 'vat-breakdown', 'payment-split', 'uae-qr', 'footer', 'audit-footer'],
    'sales-return': ['brand-header', 'doc-info', 'source-reference', 'customer-info', 'items-table', 'return-reason', 'totals', 'vat-breakdown', 'refund-method', 'footer', 'audit-footer'],
    'credit-note': ['brand-header', 'doc-info', 'source-reference', 'customer-info', 'items-table', 'credit-reason', 'totals', 'vat-breakdown', 'allocation-table', 'footer', 'audit-footer'],
    'receipt': ['brand-header', 'doc-info', 'customer-info', 'payment-split', 'allocation-table', 'totals', 'amount-words', 'signature', 'footer', 'audit-footer']
  };

  const handleApplyPreset = () => {
    const preset = templatePresets[docType as keyof typeof templatePresets];
    if (preset) {
      const updatedBlocks = blocks.map(block => ({
        ...block,
        enabled: preset.includes(block.id)
      }));
      setBlocks(updatedBlocks);
    }
  };

  const handleToggleBlock = (id: string) => {
    setBlocks(blocks.map(block => 
      block.id === id ? { ...block, enabled: !block.enabled } : block
    ));
  };

  const handlePublish = () => {
    console.log('Publishing template...');
    setStatus('review');
  };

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
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="text-xl font-bold text-black bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded px-2 -ml-2"
              />
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                Version 2.1
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'review' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {status.toUpperCase()}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Eye className="w-4 h-4" />
              Preview PDF
            </button>
            <button
              onClick={handlePublish}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              Publish
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Version History">
              <Clock className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* 3-Panel Editor */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Blocks Palette */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-black mb-3">Template Blocks</h3>
              <p className="text-xs text-gray-500 mb-4">Drag blocks to rearrange, toggle to show/hide</p>

              <div className="space-y-2">
                {blocks.map((block) => (
                  <div
                    key={block.id}
                    className={`bg-white border rounded-lg p-3 transition-all ${
                      block.enabled ? 'border-gray-200' : 'border-gray-100 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button className="cursor-move p-1 hover:bg-gray-100 rounded transition-colors">
                        <GripVertical className="w-4 h-4 text-gray-400" />
                      </button>
                      
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-black">{block.label}</div>
                        {block.condition && (
                          <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {block.condition}
                          </div>
                        )}
                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={block.enabled}
                          onChange={() => handleToggleBlock(block.id)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Plus className="w-3.5 h-3.5" />
                Add Custom Block
              </button>
            </div>
          </div>
        </div>

        {/* Center Panel - Live Canvas Preview */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden bg-gray-100 min-w-0">
          {/* Canvas Controls */}
          <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 font-medium">View:</span>
              <div className="flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded transition-colors flex items-center gap-1.5 ${
                    viewMode === 'desktop' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Desktop
                </button>
                <button
                  onClick={() => setViewMode('printer')}
                  className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded transition-colors flex items-center gap-1.5 ${
                    viewMode === 'printer' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Printer className="w-3.5 h-3.5" />
                  Printer
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600">Sample Data:</span>
                <select
                  value={sampleData}
                  onChange={(e) => setSampleData(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="pos-invoice">POS Invoice</option>
                  <option value="office-invoice">Back Office Invoice</option>
                  <option value="b2b-invoice">B2B Invoice</option>
                  <option value="return">Sales Return</option>
                  <option value="with-discount">With Discounts</option>
                  <option value="long-items">Long Item Names</option>
                </select>
              </div>

              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
                  50%
                </button>
                <button className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
                  100%
                </button>
                <button className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
                  Fit
                </button>
              </div>
            </div>
          </div>

          {/* Canvas Area */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
            <div className="mx-auto bg-white shadow-xl" style={{ 
              width: pageSize === 'A4' ? '595px' : pageSize === 'A5' ? '420px' : '300px',
              minHeight: pageSize === 'A4' ? '842px' : pageSize === 'A5' ? '595px' : '600px'
            }}>
              {/* Mock Invoice Preview */}
              <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                {/* Header Block */}
                {blocks.find(b => b.type === 'brand-header' && b.enabled) && (
                  <div className="border-b border-gray-200 pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h1 className="text-2xl font-bold text-black mb-1">DashDine Restaurant</h1>
                        <div className="text-sm text-gray-600">
                          <div>Dubai Silicon Oasis, Building 4</div>
                          <div>Phone: +971-4-123-4567</div>
                          <div>TRN: 100123456700003</div>
                        </div>
                      </div>
                      {blocks.find(b => b.type === 'logo' && b.enabled) && (
                        <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Document Title */}
                <div className="text-center">
                  <h2 className="text-xl font-bold text-black mb-1">TAX INVOICE</h2>
                  <div className="text-sm text-gray-600">
                    Invoice No: INV-2025-0542 | Date: {new Date().toLocaleDateString()}
                  </div>
                </div>

                {/* Customer Block */}
                {blocks.find(b => b.type === 'customer-info' && b.enabled) && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="text-xs font-semibold text-gray-700 uppercase mb-2">Bill To:</div>
                    <div className="text-sm">
                      <div className="font-medium text-black">Mohammed Al-Rahman</div>
                      <div className="text-gray-600">Al Reef Corporate Events</div>
                      <div className="text-gray-600">TRN: TRN12345678</div>
                    </div>
                  </div>
                )}

                {/* Items Table Block */}
                {blocks.find(b => b.type === 'items-table' && b.enabled) && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[575px]">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left p-2 text-xs font-semibold text-gray-700">#</th>
                          <th className="text-left p-2 text-xs font-semibold text-gray-700">Item</th>
                          <th className="text-right p-2 text-xs font-semibold text-gray-700">Qty</th>
                          <th className="text-right p-2 text-xs font-semibold text-gray-700">Price</th>
                          <th className="text-right p-2 text-xs font-semibold text-gray-700">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="p-2 text-gray-600">1</td>
                          <td className="p-2 text-black">Grilled Chicken Shawarma Plate</td>
                          <td className="p-2 text-right text-gray-600">2</td>
                          <td className="p-2 text-right text-gray-600">₹45.00</td>
                          <td className="p-2 text-right font-medium text-black">₹90.00</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="p-2 text-gray-600">2</td>
                          <td className="p-2 text-black">Fresh Orange Juice</td>
                          <td className="p-2 text-right text-gray-600">2</td>
                          <td className="p-2 text-right text-gray-600">₹15.00</td>
                          <td className="p-2 text-right font-medium text-black">₹30.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Totals Block */}
                {blocks.find(b => b.type === 'totals' && b.enabled) && (
                  <div className="border-t border-gray-200 pt-4">
                    <div className="ml-auto w-64 space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium text-black">₹120.00</span>
                      </div>
                      {blocks.find(b => b.type === 'vat-breakdown' && b.enabled) && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">VAT (5%)</span>
                          <span className="font-medium text-black">₹6.00</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <span className="font-semibold text-black">Total</span>
                        <span className="text-xl font-bold text-[#F59E0B]">₹126.00</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Details Block */}
                {blocks.find(b => b.type === 'payment-split' && b.enabled) && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="text-xs font-semibold text-green-700 uppercase mb-2">Payment Status</div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-700">Paid via Card</span>
                      <span className="font-medium text-green-800">₹126.00</span>
                    </div>
                  </div>
                )}

                {/* QR Code Block */}
                {blocks.find(b => b.type === 'uae-qr' && b.enabled) && (
                  <div className="flex items-center justify-center py-4">
                    <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                )}

                {/* Terms Block */}
                {blocks.find(b => b.type === 'terms' && b.enabled) && (
                  <div className="border-t border-gray-200 pt-4">
                    <div className="text-xs font-semibold text-gray-700 uppercase mb-2">Terms & Conditions</div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>• Goods once sold cannot be returned or exchanged</div>
                      <div>• Payment due within 30 days from invoice date</div>
                      <div>• For queries, contact: billing@dashdine.ae</div>
                    </div>
                  </div>
                )}

                {/* Footer Block */}
                {blocks.find(b => b.type === 'footer' && b.enabled) && (
                  <div className="text-center text-xs text-gray-500 border-t border-gray-200 pt-4 mt-4">
                    Thank you for your business! | www.dashdine.ae
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Properties */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Template Settings */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Template Settings</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Page Size</label>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="A4">A4 (210 × 297 mm)</option>
                    <option value="A5">A5 (148 × 210 mm)</option>
                    <option value="80mm">Thermal 80mm</option>
                    <option value="58mm">Thermal 58mm</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="EN">English Only</option>
                    <option value="AR">Arabic Only</option>
                    <option value="EN/AR">Bilingual (EN/AR)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Outlet Scope</label>
                  <select
                    value={outlet}
                    onChange={(e) => setOutlet(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="All Outlets">All Outlets</option>
                    <option value="Main Branch">Main Branch</option>
                    <option value="Branch 2">Branch 2</option>
                  </select>
                </div>

                <div className="pt-2 border-t border-gray-200">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <div className="text-xs font-medium text-gray-700">Set as Default</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        Use for all new invoices
                      </div>
                    </div>
                    <div className="relative inline-flex items-center">
                      <input
                        type="checkbox"
                        checked={isDefault}
                        onChange={(e) => setIsDefault(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Print Options */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Print Options</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Default Copies</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={copies}
                    onChange={(e) => setCopies(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <div className="text-[10px] text-gray-500 mt-1">Customer copy + Merchant copy</div>
                </div>

                <div className="pt-2 border-t border-gray-200">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <div className="text-xs font-medium text-gray-700">Reprint Watermark</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        Show "REPRINT" on reprints
                      </div>
                    </div>
                    <div className="relative inline-flex items-center">
                      <input
                        type="checkbox"
                        checked={reprintWatermark}
                        onChange={(e) => setReprintWatermark(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Conditional Sections */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Conditional Rules</h3>
              
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-blue-50 border border-blue-200 rounded flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-blue-700">
                    <div className="font-medium">VAT Section</div>
                    <div className="text-[10px]">Show only if VAT enabled</div>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 border border-blue-200 rounded flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-blue-700">
                    <div className="font-medium">Customer TRN</div>
                    <div className="text-[10px]">Show only for B2B invoices</div>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 border border-blue-200 rounded flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-blue-700">
                    <div className="font-medium">Payment Status</div>
                    <div className="text-[10px]">Show only when paid</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Version Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Version History</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Current Version</span>
                  <span className="font-medium text-black">v2.1</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Modified</span>
                  <span className="text-black">{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Modified By</span>
                  <span className="text-black">Admin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}