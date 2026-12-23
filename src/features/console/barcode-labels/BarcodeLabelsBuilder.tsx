import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Package,
  Tag,
  Apple,
  GripVertical,
  Settings
} from 'lucide-react';

interface BarcodeLabelsBuilderProps {
  onBack: () => void;
}

export default function BarcodeLabelsBuilder({ onBack }: BarcodeLabelsBuilderProps) {
  const [selectedLabelType, setSelectedLabelType] = useState('item-barcode');
  const [selectedTemplate, setSelectedTemplate] = useState('default-item-barcode');

  const labelTypes = [
    { id: 'item-barcode', icon: Tag, label: 'Item Barcode', count: 2, description: 'SKU/Product barcodes' },
    { id: 'packing-label', icon: Package, label: 'Packing Label', count: 1, description: 'Delivery/takeaway labels' },
    { id: 'nutrition-label', icon: Apple, label: 'Nutrition Label', count: 2, description: 'Calories & nutritional info' }
  ];

  const templates = {
    'item-barcode': [
      { id: 'default-item-barcode', name: 'Default Item Barcode', size: '40×30mm', format: 'Code128' },
      { id: 'compact-barcode', name: 'Compact Barcode', size: '30×20mm', format: 'EAN13' }
    ],
    'packing-label': [
      { id: 'delivery-packing', name: 'Delivery Packing Label', size: '100×150mm', format: 'QR + Text' }
    ],
    'nutrition-label': [
      { id: 'standard-nutrition', name: 'Standard Nutrition Facts', size: '80×100mm', format: 'Table' },
      { id: 'compact-calories', name: 'Compact Calories', size: '40×30mm', format: 'Simplified' }
    ]
  };

  const itemBarcodeFields = [
    { id: 'barcode', title: 'Barcode', summary: 'Code128/EAN13', enabled: true },
    { id: 'item-name', title: 'Item Name', summary: 'Full product name', enabled: true },
    { id: 'sku', title: 'SKU Code', summary: 'Printed below barcode', enabled: true },
    { id: 'price', title: 'Price', summary: 'Current price', enabled: true },
    { id: 'batch-date', title: 'Batch/Expiry Date', summary: 'Optional MFG/EXP', enabled: false }
  ];

  const packingLabelFields = [
    { id: 'order-number', title: 'Order Number', summary: 'Order # / Token #', enabled: true },
    { id: 'qr-code', title: 'QR Code', summary: 'Scan for tracking', enabled: true },
    { id: 'customer-name', title: 'Customer Name', summary: 'Delivery recipient', enabled: true },
    { id: 'customer-phone', title: 'Customer Phone', summary: 'Contact number', enabled: true },
    { id: 'address', title: 'Delivery Address', summary: 'Full address', enabled: true },
    { id: 'items-summary', title: 'Items Summary', summary: 'Item count & total', enabled: true },
    { id: 'special-instructions', title: 'Special Instructions', summary: 'Notes/allergies', enabled: false },
    { id: 'outlet-info', title: 'Outlet Info', summary: 'From outlet details', enabled: true }
  ];

  const nutritionLabelFields = [
    { id: 'item-name', title: 'Item Name', summary: 'Product name', enabled: true },
    { id: 'serving-size', title: 'Serving Size', summary: 'Portion details', enabled: true },
    { id: 'calories', title: 'Calories', summary: 'Total calories per serving', enabled: true },
    { id: 'macros', title: 'Macros', summary: 'Fat, Carbs, Protein', enabled: true },
    { id: 'allergens', title: 'Allergens', summary: 'Allergen warnings', enabled: true },
    { id: 'ingredients', title: 'Ingredients', summary: 'Full ingredient list', enabled: false },
    { id: 'nutritional-table', title: 'Nutritional Table', summary: 'Vitamins, minerals, etc.', enabled: false }
  ];

  const getCurrentFields = () => {
    switch (selectedLabelType) {
      case 'item-barcode':
        return itemBarcodeFields;
      case 'packing-label':
        return packingLabelFields;
      case 'nutrition-label':
        return nutritionLabelFields;
      default:
        return itemBarcodeFields;
    }
  };

  const getCurrentTemplates = () => {
    return templates[selectedLabelType as keyof typeof templates] || [];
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
                Outlet Configuration
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Receipt & Invoices
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Barcode & Labels</span>
            </div>
          </div>

          {/* Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Plus className="w-4 h-4" />
              New Template
            </button>
            <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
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
        {/* LeftPanel/LabelTypes */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/LabelTypes */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Label Types</h3>
              <div className="space-y-2">
                {labelTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedLabelType(type.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all ${
                        selectedLabelType === type.id
                          ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                          : 'border-2 border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        selectedLabelType === type.id ? 'text-dd-saffron' : 'text-dd-muted'
                      }`} />
                      <div className="flex-1 text-left">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-sm font-medium ${
                            selectedLabelType === type.id ? 'text-dd-saffron' : 'text-dd-text'
                          }`}>
                            {type.label}
                          </span>
                          <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                            {type.count}
                          </span>
                        </div>
                        <p className="text-xs text-dd-muted">{type.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/Templates */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Templates</h3>
              <div className="space-y-2">
                {getCurrentTemplates().map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedTemplate === template.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-dd-text font-medium">{template.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {template.size}
                      </span>
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                        {template.format}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center/Designer */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/TemplateSettings */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Template Settings</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Template Name</label>
                  <input
                    type="text"
                    defaultValue={getCurrentTemplates().find(t => t.id === selectedTemplate)?.name}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Label Type</label>
                  <input
                    type="text"
                    value={labelTypes.find(t => t.id === selectedLabelType)?.label || ''}
                    readOnly
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-muted cursor-not-allowed"
                  />
                </div>
              </div>

              {selectedLabelType === 'item-barcode' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Label Size</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>40×30mm</option>
                      <option>30×20mm</option>
                      <option>50×25mm</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Barcode Format</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Code128</option>
                      <option>EAN13</option>
                      <option>QR Code</option>
                      <option>UPC</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Barcode Height</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Normal</option>
                      <option>Compact</option>
                      <option>Tall</option>
                    </select>
                  </div>
                </div>
              )}

              {selectedLabelType === 'packing-label' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Label Size</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>100×150mm (Standard)</option>
                      <option>80×120mm (Compact)</option>
                      <option>120×180mm (Large)</option>
                      <option>A4 (Full Page)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">QR Code Size</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Medium (30mm)</option>
                      <option>Small (20mm)</option>
                      <option>Large (40mm)</option>
                    </select>
                  </div>
                </div>
              )}

              {selectedLabelType === 'nutrition-label' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Label Size</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>80×100mm (Standard)</option>
                      <option>40×30mm (Compact Calories)</option>
                      <option>100×150mm (Full Nutrition)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Format</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Table (FDA Style)</option>
                      <option>Simplified</option>
                      <option>Pictorial</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Unit</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Per Serving</option>
                      <option>Per 100g</option>
                      <option>Per Item</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Font Size</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Small</option>
                    <option>Normal</option>
                    <option>Large</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Orientation</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Portrait</option>
                    <option>Landscape</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Fields */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-medium">Fields</h3>
              <button className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron rounded-lg text-sm hover:bg-dd-saffron/20 transition-colors whitespace-nowrap">
                + Add Custom Field
              </button>
            </div>

            <div className="space-y-3">
              {getCurrentFields().map((field) => (
                <div
                  key={field.id}
                  className={`border-2 rounded-xl transition-all ${
                    field.enabled
                      ? 'border-dd-border bg-white'
                      : 'border-dd-border bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 p-3">
                    <button className="cursor-grab active:cursor-grabbing">
                      <GripVertical className="w-4 h-4 text-dd-muted" />
                    </button>
                    <h4 className="flex-1 text-sm text-dd-text font-medium min-w-0">{field.title}</h4>
                    <input
                      type="checkbox"
                      checked={field.enabled}
                      onChange={() => {}}
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                      <Settings className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                  <div className="px-3 pb-3">
                    <p className="text-xs text-dd-muted">{field.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card/PrinterSettings */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Printer Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Default Printer</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Label Printer - Kitchen</option>
                  <option>Barcode Printer - Counter</option>
                  <option>None (Manual)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Auto Print on Item Create</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Print on Order Pack</span>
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

        {/* RightPanel/Preview */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/LivePreview */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Live Preview</h3>
              
              {/* Preview Window */}
              <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border-2 border-dashed border-dd-border min-h-[400px] flex items-center justify-center">
                <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg border border-dd-border max-w-[200px]">
                  {selectedLabelType === 'item-barcode' && (
                    <div className="text-center space-y-2">
                      <div className="text-xs text-dd-text font-medium">Margherita Pizza</div>
                      <div className="h-12 bg-gray-900 flex items-center justify-center">
                        <div className="flex gap-px h-full">
                          {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i} className={`w-0.5 bg-white ${i % 3 === 0 ? 'h-full' : 'h-3/4 my-auto'}`} />
                          ))}
                        </div>
                      </div>
                      <div className="text-xs text-dd-muted font-mono">SKU-001-MARG</div>
                      <div className="text-sm text-dd-saffron font-bold">AED 45.00</div>
                    </div>
                  )}

                  {selectedLabelType === 'packing-label' && (
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-xs text-dd-muted mb-1">Order #</div>
                        <div className="text-lg text-dd-text font-bold">#1234</div>
                      </div>
                      <div className="w-20 h-20 bg-gray-900 mx-auto rounded"></div>
                      <div className="text-xs space-y-1">
                        <div className="text-dd-text font-medium">John Doe</div>
                        <div className="text-dd-muted">+971 50 123 4567</div>
                        <div className="text-dd-muted text-[10px]">Marina Tower, Dubai</div>
                      </div>
                      <div className="pt-2 border-t border-dd-border text-xs text-dd-muted">
                        5 items • AED 125.00
                      </div>
                    </div>
                  )}

                  {selectedLabelType === 'nutrition-label' && (
                    <div className="space-y-2">
                      <div className="text-xs text-dd-text font-bold text-center border-b-2 border-dd-navy pb-1">
                        Nutrition Facts
                      </div>
                      <div className="text-[10px] space-y-1">
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-dd-muted">Serving Size</span>
                          <span className="text-dd-text font-medium">1 slice (125g)</span>
                        </div>
                        <div className="flex justify-between pt-1 pb-1 border-b-2 border-dd-navy">
                          <span className="text-dd-text font-bold">Calories</span>
                          <span className="text-dd-saffron font-bold text-sm">285</span>
                        </div>
                        <div className="space-y-0.5 pt-1">
                          <div className="flex justify-between">
                            <span className="text-dd-muted">Total Fat</span>
                            <span className="text-dd-text">10g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-dd-muted">Carbohydrates</span>
                            <span className="text-dd-text">36g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-dd-muted">Protein</span>
                            <span className="text-dd-text">12g</span>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-gray-200 text-[9px] text-dd-danger">
                          ⚠ Contains: Wheat, Dairy
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Sample Item</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Margherita Pizza</option>
                    <option>Chicken Burger</option>
                    <option>Caesar Salad</option>
                    <option>Mojito</option>
                  </select>
                </div>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                  Print Test Label
                </button>
              </div>
            </div>

            {/* Card/AssignToItems */}
            {selectedLabelType === 'item-barcode' && (
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Auto-Assign Rules</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Categories</label>
                    <select
                      multiple
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                    >
                      <option>All Items</option>
                      <option>Retail Products</option>
                      <option>Packaged Goods</option>
                      <option>Bakery</option>
                    </select>
                  </div>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Auto-generate barcode if missing</span>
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
            )}

            {/* Card/Validation */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Label size compatible</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Printer configured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">Font may be small for 30mm labels</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
