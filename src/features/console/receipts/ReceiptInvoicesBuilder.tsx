import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Receipt,
  FileText,
  CreditCard,
  Wallet,
  DollarSign,
  FileBarChart,
  Settings,
  GripVertical,
  Barcode
} from 'lucide-react';
import AddTemplateModal from './AddTemplateModal';
import SectionSettingsModal from './SectionSettingsModal';
import PublishReceiptTemplatesModal from './PublishReceiptTemplatesModal';
import ReceiptPrintPreviewDrawer from './ReceiptPrintPreviewDrawer';
import BarcodeLabelsBuilder from '../barcode-labels/BarcodeLabelsBuilder';

interface ReceiptInvoicesBuilderProps {
  onBack: () => void;
}

export default function ReceiptInvoicesBuilder({ onBack }: ReceiptInvoicesBuilderProps) {
  const [selectedTemplate, setSelectedTemplate] = useState('default-80mm');
  const [showAddTemplateModal, setShowAddTemplateModal] = useState(false);
  const [showSectionSettingsModal, setShowSectionSettingsModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showPrintPreviewDrawer, setShowPrintPreviewDrawer] = useState(false);
  const [showBarcodeBuilder, setShowBarcodeBuilder] = useState(false);
  const [selectedTemplateType, setSelectedTemplateType] = useState('customer-receipt');

  // If Barcode Builder is shown, render it
  if (showBarcodeBuilder) {
    return <BarcodeLabelsBuilder onBack={() => setShowBarcodeBuilder(false)} />;
  }

  const templateTypes = [
    { id: 'customer-receipt', icon: Receipt, label: 'Customer Receipt', count: 3 },
    { id: 'tax-invoice', icon: FileText, label: 'Tax Invoice', count: 2 },
    { id: 'credit-note', icon: CreditCard, label: 'Credit Note/Refund', count: 1 },
    { id: 'cash-drop', icon: DollarSign, label: 'Cash Drop/Out', count: 1 },
    { id: 'advance', icon: Wallet, label: 'Customer Advance', count: 1 },
    { id: 'statement', icon: FileText, label: 'Customer Statement', count: 1 },
    { id: 'barcode', icon: Barcode, label: 'Barcode & Labels', count: 3 },
    { id: 'x-report', icon: FileBarChart, label: 'X Report', count: 1 },
    { id: 'z-report', icon: FileBarChart, label: 'Z Report', count: 1 }
  ];

  // Template configurations by type
  const getTemplatesByType = (typeId: string) => {
    switch (typeId) {
      case 'customer-receipt':
        return [
          { id: 'default-80mm', name: 'Default 80mm', paperSize: '80mm', language: 'EN', usedBy: '4 outlets', updatedAt: 'Today' },
          { id: 'minimal-58mm', name: 'Minimal 58mm', paperSize: '58mm', language: 'EN', usedBy: '2 outlets', updatedAt: 'Yesterday' },
          { id: 'bilingual-receipt', name: 'Bilingual Receipt', paperSize: '80mm', language: 'EN/AR', usedBy: '3 outlets', updatedAt: '2 days ago' }
        ];
      case 'tax-invoice':
        return [
          { id: 'tax-invoice-a4', name: 'Tax Invoice A4', paperSize: 'A4', language: 'EN', usedBy: '4 outlets', updatedAt: 'Today' },
          { id: 'tax-invoice-80mm', name: 'Tax Invoice 80mm', paperSize: '80mm', language: 'EN', usedBy: '2 outlets', updatedAt: 'Yesterday' }
        ];
      case 'credit-note':
        return [
          { id: 'credit-note-a4', name: 'Credit Note A4', paperSize: 'A4', language: 'EN', usedBy: '4 outlets', updatedAt: 'Today' }
        ];
      case 'cash-drop':
        return [
          { id: 'cash-drop-80mm', name: 'Cash Drop 80mm', paperSize: '80mm', language: 'EN', usedBy: '4 outlets', updatedAt: 'Today' }
        ];
      default:
        return [
          { id: 'default-80mm', name: 'Default 80mm', paperSize: '80mm', language: 'EN', usedBy: '4 outlets', updatedAt: 'Today' }
        ];
    }
  };

  const getSectionsByType = (typeId: string) => {
    switch (typeId) {
      case 'customer-receipt':
        return [
          { id: 'header', title: 'Header', summary: 'Logo + Outlet name + Address', enabled: true },
          { id: 'outlet-details', title: 'Outlet Details', summary: 'Contact info + TRN', enabled: true },
          { id: 'invoice-meta', title: 'Invoice Meta', summary: 'Invoice #, Date, Cashier, Table/Token', enabled: true },
          { id: 'customer-details', title: 'Customer Details', summary: 'Name, Phone, Email (if available)', enabled: false },
          { id: 'items-table', title: 'Items Table', summary: 'Item name, Qty, Price, Tax', enabled: true },
          { id: 'totals-taxes', title: 'Totals & Taxes', summary: 'Subtotal, Service, VAT, Total', enabled: true },
          { id: 'payments', title: 'Payments', summary: 'Payment method, Amount, Change', enabled: true },
          { id: 'loyalty', title: 'Loyalty', summary: 'Points earned, Balance', enabled: false },
          { id: 'footer', title: 'Footer', summary: 'Thank you message + URL', enabled: true },
          { id: 'qr-barcode', title: 'QR Code & Barcode', summary: 'QR for verification', enabled: true }
        ];
      case 'tax-invoice':
        return [
          { id: 'header', title: 'Header', summary: 'Logo + Company name + Address', enabled: true },
          { id: 'outlet-details', title: 'Tax Details', summary: 'TRN, Tax Registration Details', enabled: true },
          { id: 'invoice-meta', title: 'Invoice Meta', summary: 'Tax Invoice #, Date, Due Date', enabled: true },
          { id: 'customer-details', title: 'Customer Details', summary: 'Full customer info + TRN (if B2B)', enabled: true },
          { id: 'items-table', title: 'Items Table', summary: 'Item, HSN/SAC, Qty, Rate, Tax, Amount', enabled: true },
          { id: 'tax-breakdown', title: 'Tax Breakdown', summary: 'Taxable amount, CGST, SGST, IGST', enabled: true },
          { id: 'totals-taxes', title: 'Grand Total', summary: 'Total before tax, Tax amount, Grand total', enabled: true },
          { id: 'payments', title: 'Payment Details', summary: 'Payment terms, Method, Status', enabled: true },
          { id: 'bank-details', title: 'Bank Details', summary: 'Bank account for payment', enabled: true },
          { id: 'terms', title: 'Terms & Conditions', summary: 'Invoice terms, notes', enabled: true },
          { id: 'signature', title: 'Signature', summary: 'Authorized signatory', enabled: true },
          { id: 'qr-barcode', title: 'QR Code', summary: 'Invoice verification QR', enabled: true }
        ];
      case 'credit-note':
        return [
          { id: 'header', title: 'Header', summary: 'Logo + CREDIT NOTE title', enabled: true },
          { id: 'outlet-details', title: 'Company Details', summary: 'Company info + TRN', enabled: true },
          { id: 'credit-note-meta', title: 'Credit Note Meta', summary: 'Credit Note #, Date, Original Invoice #', enabled: true },
          { id: 'customer-details', title: 'Customer Details', summary: 'Full customer info', enabled: true },
          { id: 'reason', title: 'Refund Reason', summary: 'Reason for credit note', enabled: true },
          { id: 'original-items', title: 'Original Items', summary: 'Items from original invoice', enabled: true },
          { id: 'refund-items', title: 'Refund Items', summary: 'Items being refunded', enabled: true },
          { id: 'tax-breakdown', title: 'Tax Breakdown', summary: 'Tax refund calculation', enabled: true },
          { id: 'totals', title: 'Refund Total', summary: 'Total refund amount', enabled: true },
          { id: 'refund-method', title: 'Refund Method', summary: 'How refund will be processed', enabled: true },
          { id: 'approval', title: 'Approval', summary: 'Manager approval signature', enabled: true },
          { id: 'footer', title: 'Footer', summary: 'Terms and conditions', enabled: true }
        ];
      case 'cash-drop':
        return [
          { id: 'header', title: 'Header', summary: 'CASH DROP/OUT slip title', enabled: true },
          { id: 'outlet-details', title: 'Outlet Details', summary: 'Outlet name, Register ID', enabled: true },
          { id: 'transaction-meta', title: 'Transaction Meta', summary: 'Slip #, Date, Time, Cashier', enabled: true },
          { id: 'drop-type', title: 'Drop Type', summary: 'Cash Drop / Cash Out', enabled: true },
          { id: 'denominations', title: 'Denominations', summary: 'Cash breakdown by denomination', enabled: true },
          { id: 'total-amount', title: 'Total Amount', summary: 'Total cash dropped/out', enabled: true },
          { id: 'reason', title: 'Reason', summary: 'Reason for cash drop/out', enabled: true },
          { id: 'manager-approval', title: 'Manager Approval', summary: 'Manager name + signature', enabled: true },
          { id: 'cashier-signature', title: 'Cashier Signature', summary: 'Cashier signature', enabled: true },
          { id: 'footer', title: 'Footer', summary: 'Instructions/notes', enabled: true }
        ];
      default:
        return [
          { id: 'header', title: 'Header', summary: 'Logo + Outlet name', enabled: true },
          { id: 'content', title: 'Content', summary: 'Main content', enabled: true },
          { id: 'footer', title: 'Footer', summary: 'Footer message', enabled: true }
        ];
    }
  };

  const templates = getTemplatesByType(selectedTemplateType);
  const sections = getSectionsByType(selectedTemplateType);

  const outlets = [
    { id: 'dubai-marina', name: 'Dubai Marina', assigned: true, isDefault: true },
    { id: 'downtown', name: 'Downtown Outlet', assigned: true, isDefault: false },
    { id: 'mall', name: 'Mall Outlet', assigned: false, isDefault: false }
  ];

  const handleOpenSectionSettings = (sectionId: string) => {
    setSelectedSection(sectionId);
    setShowSectionSettingsModal(true);
  };

  const currentTemplate = templates.find(t => t.id === selectedTemplate);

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
                Outlet Configuration
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Receipt & Invoices</span>
            </div>
          </div>

          {/* Selector/Outlet + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddTemplateModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              + New Template
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Duplicate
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
        {/* LeftPanel/TemplateLibrary */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/TemplateTypes */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Template Types</h3>
              <div className="space-y-2">
                {templateTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedTemplateType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => {
                        if (type.id === 'barcode') {
                          setShowBarcodeBuilder(true);
                        } else {
                          setSelectedTemplateType(type.id);
                          // Reset to first template when changing type
                          const newTemplates = getTemplatesByType(type.id);
                          if (newTemplates.length > 0) {
                            setSelectedTemplate(newTemplates[0].id);
                          }
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                        isSelected
                          ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                          : 'border-2 border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-dd-saffron' : 'text-dd-muted'}`} />
                      <span className={`flex-1 text-left text-sm ${isSelected ? 'text-dd-saffron font-medium' : 'text-dd-text'}`}>
                        {type.label}
                      </span>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {type.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/TemplatesList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Templates</h3>
              <div className="space-y-3">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedTemplate === template.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm text-dd-text font-medium">{template.name}</h4>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {template.paperSize}
                      </span>
                    </div>

                    {/* Row/Meta */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                        {template.language}
                      </span>
                    </div>

                    <div className="text-xs text-dd-muted mb-1">{template.usedBy}</div>
                    
                    {/* Row/Time */}
                    <div className="text-xs text-dd-muted">Updated: {template.updatedAt}</div>
                  </div>
                ))}
              </div>

              {/* Footer/Actions */}
              <div className="mt-4 pt-4 border-t border-dd-border">
                <button className="text-sm text-dd-info hover:underline">
                  Set default for new outlets
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/TemplateEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/TemplateBasics */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Template Basics</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Template Name</label>
                  <input
                    type="text"
                    defaultValue={currentTemplate?.name}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Template Type</label>
                  <input
                    type="text"
                    value="Customer Receipt"
                    readOnly
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-muted cursor-not-allowed"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>80mm</option>
                    <option>58mm</option>
                    <option>A4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Language</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>EN</option>
                    <option>AR</option>
                    <option>Bilingual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Font Scale</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Normal</option>
                    <option>Small</option>
                    <option>Large</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Show Logo</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Show QR</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">QR Content</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Order link</option>
                  <option>Invoice verify</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div className="pt-3 border-t border-dd-border">
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Insert Field
                </button>
              </div>
            </div>
          </div>

          {/* Card/SectionsBuilder */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-medium">Sections</h3>
              <button className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron rounded-lg text-sm hover:bg-dd-saffron/20 transition-colors whitespace-nowrap">
                + Add Section
              </button>
            </div>

            <div className="space-y-3">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className={`border-2 rounded-xl transition-all ${
                    section.enabled
                      ? 'border-dd-border bg-white'
                      : 'border-dd-border bg-gray-50 opacity-60'
                  }`}
                >
                  {/* Row/Top */}
                  <div className="flex items-center gap-3 p-3">
                    <button className="cursor-grab active:cursor-grabbing">
                      <GripVertical className="w-4 h-4 text-dd-muted" />
                    </button>
                    <h4 className="flex-1 text-sm text-dd-text font-medium min-w-0">{section.title}</h4>
                    <input
                      type="checkbox"
                      checked={section.enabled}
                      onChange={() => {}}
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                    <button
                      onClick={() => handleOpenSectionSettings(section.id)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Settings className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>

                  {/* Row/Summary */}
                  <div className="px-3 pb-3">
                    <p className="text-xs text-dd-muted">{section.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card/ConditionalRules */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Conditional Rules</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Service Modes</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Dine-In</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Takeaway</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Delivery</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Online</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Payment Types</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Cash</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Card</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Wallet</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Credit</span>
                  </label>
                </div>
              </div>
              <div className="pt-3 border-t border-dd-border space-y-2">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Hide prices (internal copy)</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Hide customer details if empty</span>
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
        </div>

        {/* RightPanel/PreviewAssignChecks */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/PreviewControls */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Live Preview</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Sample Doc Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Receipt</option>
                    <option>Invoice</option>
                    <option>X Report</option>
                    <option>Z Report</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Sample Order Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                    <option>Online</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">With Customer</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">With Taxes</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">With Discount</span>
                  </label>
                </div>
                <button
                  onClick={() => setShowPrintPreviewDrawer(true)}
                  className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
                >
                  Open Print Preview
                </button>
              </div>
            </div>

            {/* Card/PrinterFitChecks */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Fit Checks</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Header fits 80mm</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">QR size appropriate</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">Tax lines may overflow (6 lines)</span>
                </div>
              </div>
            </div>

            {/* Card/AssignToOutlets */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Assign to Outlets</h3>
              <div className="space-y-2 mb-3">
                {outlets.map((outlet) => (
                  <div key={outlet.id} className="flex items-center gap-3 p-2 border border-dd-border rounded-lg">
                    <input
                      type="checkbox"
                      checked={outlet.assigned}
                      onChange={() => {}}
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="flex-1 text-sm text-dd-text min-w-0">{outlet.name}</span>
                    {outlet.isDefault && (
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                        Default
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-dd-border">
                <label className="flex items-center justify-between mb-2">
                  <span className="text-sm text-dd-text">Set as default for type</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <p className="text-xs text-dd-muted">Each outlet needs a default Receipt + Invoice.</p>
              </div>
            </div>

            {/* Card/ValidationStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Template configured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">1 outlet missing default</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddTemplateModal && (
        <AddTemplateModal onClose={() => setShowAddTemplateModal(false)} />
      )}
      {showSectionSettingsModal && selectedSection && (
        <SectionSettingsModal
          sectionId={selectedSection}
          onClose={() => {
            setShowSectionSettingsModal(false);
            setSelectedSection(null);
          }}
        />
      )}
      {showPublishModal && (
        <PublishReceiptTemplatesModal onClose={() => setShowPublishModal(false)} />
      )}
      {showPrintPreviewDrawer && (
        <ReceiptPrintPreviewDrawer onClose={() => setShowPrintPreviewDrawer(false)} />
      )}
    </div>
  );
}