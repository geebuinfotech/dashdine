import { useState, useRef } from 'react';
import {
  ArrowLeft,
  Save,
  Play,
  Upload,
  Grid3x3,
  ZoomIn,
  ZoomOut,
  Move,
  Type,
  Calendar,
  DollarSign,
  FileText,
  History,
  Settings,
  Trash2,
  Copy,
  Eye,
  Download,
  Image as ImageIcon,
  Ruler,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChequePreviewModal } from './ChequePreviewModal';
import { TemplateManagerModal } from './TemplateManagerModal';

interface ChequeDesignerEnhancedProps {
  onBack: () => void;
}

interface ChequeField {
  id: string;
  type: 'payee' | 'date' | 'amount_numeric' | 'amount_words_en' | 'amount_words_ar' | 'ac_payee' | 'crossing' | 'memo' | 'signature' | 'bank_logo';
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontWeight: 'normal' | 'bold';
  align: 'left' | 'center' | 'right';
  fontFamily?: string;
  color?: string;
}

interface Template {
  id: string;
  name: string;
  bankName: string;
  chequeWidth: number;
  chequeHeight: number;
  fields: ChequeField[];
}

const DEFAULT_TEMPLATES: Template[] = [
  {
    id: 'enbd-standard',
    name: 'Emirates NBD - Standard',
    bankName: 'Emirates NBD',
    chequeWidth: 450,
    chequeHeight: 200,
    fields: [
      {
        id: 'payee',
        type: 'payee',
        label: 'Payee Name',
        x: 80,
        y: 50,
        width: 200,
        height: 20,
        fontSize: 12,
        fontWeight: 'normal',
        align: 'left'
      },
      {
        id: 'date',
        type: 'date',
        label: 'Date',
        x: 300,
        y: 30,
        width: 80,
        height: 15,
        fontSize: 11,
        fontWeight: 'normal',
        align: 'center'
      },
      {
        id: 'amount_numeric',
        type: 'amount_numeric',
        label: 'Amount (Numeric)',
        x: 320,
        y: 50,
        width: 100,
        height: 20,
        fontSize: 14,
        fontWeight: 'bold',
        align: 'right'
      },
      {
        id: 'amount_words_en',
        type: 'amount_words_en',
        label: 'Amount (Words) EN',
        x: 80,
        y: 75,
        width: 300,
        height: 30,
        fontSize: 11,
        fontWeight: 'normal',
        align: 'left'
      }
    ]
  },
  {
    id: 'adcb-standard',
    name: 'ADCB - Standard',
    bankName: 'Abu Dhabi Commercial Bank',
    chequeWidth: 450,
    chequeHeight: 200,
    fields: [
      {
        id: 'date',
        type: 'date',
        label: 'Date',
        x: 330,
        y: 25,
        width: 90,
        height: 18,
        fontSize: 12,
        fontWeight: 'normal',
        align: 'center'
      },
      {
        id: 'payee',
        type: 'payee',
        label: 'Payee Name',
        x: 90,
        y: 55,
        width: 220,
        height: 22,
        fontSize: 13,
        fontWeight: 'normal',
        align: 'left'
      },
      {
        id: 'amount_numeric',
        type: 'amount_numeric',
        label: 'Amount (Numeric)',
        x: 330,
        y: 55,
        width: 90,
        height: 22,
        fontSize: 15,
        fontWeight: 'bold',
        align: 'right'
      },
      {
        id: 'amount_words_en',
        type: 'amount_words_en',
        label: 'Amount (Words) EN',
        x: 90,
        y: 85,
        width: 280,
        height: 28,
        fontSize: 11,
        fontWeight: 'normal',
        align: 'left'
      }
    ]
  }
];

export default function ChequeDesignerEnhanced({ onBack }: ChequeDesignerEnhancedProps) {
  const [templates] = useState<Template[]>(DEFAULT_TEMPLATES);
  const [selectedTemplateId, setSelectedTemplateId] = useState('enbd-standard');
  const [zoom, setZoom] = useState(100);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(true);
  const [selectedField, setSelectedField] = useState<ChequeField | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showPreview, setShowPreview] = useState(false);
  const [showTemplateManager, setShowTemplateManager] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const [calibration, setCalibration] = useState({
    printer: 'HP LaserJet Pro',
    offsetX: 0,
    offsetY: 0
  });

  const [globalSettings, setGlobalSettings] = useState({
    lineHeight: 1.2,
    localeMode: 'EN',
    dateFormat: 'DD/MM/YYYY',
    acPayeeDefault: true
  });

  const selectedTemplate = templates.find(t => t.id === selectedTemplateId) || templates[0];
  const [fields, setFields] = useState<ChequeField[]>(selectedTemplate.fields);

  const fieldPalette = [
    { type: 'payee', label: 'Payee Name', icon: FileText, color: 'blue' },
    { type: 'date', label: 'Date', icon: Calendar, color: 'emerald' },
    { type: 'amount_numeric', label: 'Amount (Numeric)', icon: DollarSign, color: 'amber' },
    { type: 'amount_words_en', label: 'Amount (Words) EN', icon: Type, color: 'purple' },
    { type: 'amount_words_ar', label: 'Amount (Words) AR', icon: Type, color: 'indigo' },
    { type: 'ac_payee', label: 'A/C Payee Mark', icon: FileText, color: 'red' },
    { type: 'memo', label: 'Memo/Reference', icon: FileText, color: 'gray' },
    { type: 'signature', label: 'Signature Line', icon: Type, color: 'rose' }
  ];

  const updateField = (fieldId: string, updates: Partial<ChequeField>) => {
    setFields(fields.map(f => f.id === fieldId ? { ...f, ...updates } : f));
    if (selectedField?.id === fieldId) {
      setSelectedField({ ...selectedField, ...updates });
    }
  };

  const addField = (type: string) => {
    const paletteItem = fieldPalette.find(f => f.type === type);
    if (!paletteItem) return;

    const newField: ChequeField = {
      id: `${type}_${Date.now()}`,
      type: type as any,
      label: paletteItem.label,
      x: 100,
      y: 100,
      width: 150,
      height: 20,
      fontSize: 12,
      fontWeight: 'normal',
      align: 'left'
    };

    setFields([...fields, newField]);
    setSelectedField(newField);
  };

  const deleteField = (fieldId: string) => {
    setFields(fields.filter(f => f.id !== fieldId));
    if (selectedField?.id === fieldId) {
      setSelectedField(null);
    }
  };

  const duplicateField = (field: ChequeField) => {
    const newField: ChequeField = {
      ...field,
      id: `${field.type}_${Date.now()}`,
      x: field.x + 20,
      y: field.y + 20
    };
    setFields([...fields, newField]);
    setSelectedField(newField);
  };

  const handleMouseDown = (e: React.MouseEvent, field: ChequeField) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    
    setSelectedField(field);
    setIsDragging(true);
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const scale = zoom / 100;
    
    setDragOffset({
      x: (e.clientX - rect.left) / scale - field.x,
      y: (e.clientY - rect.top) / scale - field.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !selectedField) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const scale = zoom / 100;
    
    let newX = (e.clientX - rect.left) / scale - dragOffset.x;
    let newY = (e.clientY - rect.top) / scale - dragOffset.y;
    
    // Snap to grid
    if (snapToGrid) {
      const gridSize = 5;
      newX = Math.round(newX / gridSize) * gridSize;
      newY = Math.round(newY / gridSize) * gridSize;
    }
    
    // Boundary constraints
    newX = Math.max(0, Math.min(newX, selectedTemplate.chequeWidth - selectedField.width));
    newY = Math.max(0, Math.min(newY, selectedTemplate.chequeHeight - selectedField.height));
    
    updateField(selectedField.id, { x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getSampleText = (field: ChequeField) => {
    switch (field.type) {
      case 'payee': return 'Al Manara Suppliers LLC';
      case 'date': return '07/01/2025';
      case 'amount_numeric': return 'AED 45,000.00';
      case 'amount_words_en': return 'Forty-Five Thousand Dirhams Only';
      case 'amount_words_ar': return 'خمسة وأربعون ألف درهم فقط';
      case 'ac_payee': return 'A/C PAYEE ONLY';
      case 'memo': return 'REF: INV-2024-1234';
      case 'signature': return '___________________';
      default: return 'Sample Text';
    }
  };

  const handleTemplateChange = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplateId(templateId);
      setFields([...template.fields]);
      setSelectedField(null);
    }
  };

  const handleSaveTemplate = () => {
    // In a real app, this would save to backend
    console.log('Saving template:', {
      template: selectedTemplate,
      fields,
      calibration,
      globalSettings
    });
    alert('Template saved successfully!');
  };

  return (
    <div className="h-full bg-gray-50 overflow-hidden flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm flex-shrink-0">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Cheque Designer</h1>
                <p className="text-sm text-gray-500">Design & calibrate cheque printing templates</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <select
                value={selectedTemplateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                {templates.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTemplateManager(true)}
              >
                <Settings className="w-4 h-4 mr-2" />
                Manage Templates
              </Button>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <Button variant="outline" size="sm" onClick={handleSaveTemplate}>
                <Save className="w-4 h-4 mr-2" />
                Save Template
              </Button>
              <Button
                size="sm"
                onClick={() => setShowPreview(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                size="sm"
                className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
              >
                <Play className="w-4 h-4 mr-2" />
                Test Print
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-1 xl:grid-cols-12 gap-0">
          {/* Left Panel - Field Palette */}
          <div className="xl:col-span-3 bg-white border-r overflow-y-auto p-4 sm:p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-black mb-4">Fields Palette</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Click to add fields to the cheque template
                </p>
                
                <div className="space-y-2">
                  {fieldPalette.map((field) => {
                    const Icon = field.icon;
                    return (
                      <button
                        key={field.type}
                        onClick={() => addField(field.type)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 bg-${field.color}-50 border border-${field.color}-200 rounded-lg hover:bg-${field.color}-100 transition-colors text-left group`}
                      >
                        <Icon className={`w-4 h-4 text-${field.color}-600`} />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">
                          {field.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Global Settings */}
              <div className="pt-6 border-t border-gray-200">
                <h4 className="text-sm font-bold text-black mb-4">Global Settings</h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-600 mb-2">Locale Mode</label>
                    <select
                      value={globalSettings.localeMode}
                      onChange={(e) => setGlobalSettings({ ...globalSettings, localeMode: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="EN">EN Only</option>
                      <option value="AR">AR Only</option>
                      <option value="DUAL">EN + AR (Dual)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-600 mb-2">Date Format</label>
                    <select
                      value={globalSettings.dateFormat}
                      onChange={(e) => setGlobalSettings({ ...globalSettings, dateFormat: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={globalSettings.acPayeeDefault}
                      onChange={(e) => setGlobalSettings({ ...globalSettings, acPayeeDefault: e.target.checked })}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-xs text-gray-700">"A/C Payee" Default ON</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel - Canvas */}
          <div className="xl:col-span-6 bg-gray-100 overflow-auto">
            <div className="p-4 sm:p-6">
              {/* Canvas Controls */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <button
                      onClick={() => setZoom(Math.max(50, zoom - 25))}
                      className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4 text-gray-600" />
                    </button>
                    <span className="text-sm font-medium text-gray-700 min-w-[60px] text-center">
                      {zoom}%
                    </span>
                    <button
                      onClick={() => setZoom(Math.min(150, zoom + 25))}
                      className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 max-2xl:flex-wrap">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showGrid}
                        onChange={(e) => setShowGrid(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <Grid3x3 className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-700">Show Grid</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={snapToGrid}
                        onChange={(e) => setSnapToGrid(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Snap to Grid</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showRulers}
                        onChange={(e) => setShowRulers(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <Ruler className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-700">Rulers</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Canvas */}
              <div className="bg-white border-2 border-gray-300 rounded-lg p-4 sm:p-6 lg:p-8 shadow-lg inline-block">
                <div
                  ref={canvasRef}
                  className="bg-white border border-gray-400 shadow-xl relative cursor-crosshair"
                  style={{
                    width: `${selectedTemplate.chequeWidth * (zoom / 100)}px`,
                    height: `${selectedTemplate.chequeHeight * (zoom / 100)}px`,
                    backgroundImage: showGrid
                      ? 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)'
                      : 'none',
                    backgroundSize: showGrid ? `${10 * (zoom / 100)}px ${10 * (zoom / 100)}px` : 'auto'
                  }}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onClick={() => setSelectedField(null)}
                >
                  {/* Bank Header Watermark */}
                  <div className="absolute top-3 left-4 text-lg font-bold text-gray-200 select-none pointer-events-none">
                    {selectedTemplate.bankName.toUpperCase()}
                  </div>

                  {/* Render Fields */}
                  {fields.map((field) => (
                    <div
                      key={field.id}
                      onMouseDown={(e) => handleMouseDown(e, field)}
                      className={`absolute cursor-move border-2 transition-all ${
                        selectedField?.id === field.id
                          ? 'border-[#F59E0B] bg-orange-50/50 shadow-lg z-10'
                          : 'border-blue-300 bg-blue-50/30 hover:border-blue-400'
                      }`}
                      style={{
                        left: `${field.x * (zoom / 100)}px`,
                        top: `${field.y * (zoom / 100)}px`,
                        width: `${field.width * (zoom / 100)}px`,
                        height: `${field.height * (zoom / 100)}px`
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedField(field);
                      }}
                    >
                      <div
                        className="text-gray-700 flex items-center px-2 h-full overflow-hidden"
                        style={{
                          fontSize: `${field.fontSize * (zoom / 100)}px`,
                          fontWeight: field.fontWeight,
                          textAlign: field.align,
                          fontFamily: field.fontFamily || 'inherit'
                        }}
                      >
                        {getSampleText(field)}
                      </div>
                      
                      {/* Field Label */}
                      {selectedField?.id === field.id && (
                        <div className="absolute -top-6 left-0 bg-[#F59E0B] text-dd-navy text-xs px-2 py-0.5 rounded whitespace-nowrap">
                          {field.label}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Safe Print Margins Overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 border-2 border-dashed border-red-300 m-4" />
                  </div>

                  {/* Coordinates Display */}
                  {selectedField && (
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded pointer-events-none">
                      X: {Math.round(selectedField.x)}mm, Y: {Math.round(selectedField.y)}mm
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Properties */}
          <div className="xl:col-span-3 bg-white border-l overflow-y-auto p-4 sm:p-6">
            {selectedField ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-black mb-4">Field Properties</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Field Type</label>
                      <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-black">
                        {selectedField.label}
                      </div>
                    </div>

                    {/* Position */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Position (mm)</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">X</label>
                          <input
                            type="number"
                            value={Math.round(selectedField.x)}
                            onChange={(e) => updateField(selectedField.id, { x: parseFloat(e.target.value) || 0 })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Y</label>
                          <input
                            type="number"
                            value={Math.round(selectedField.y)}
                            onChange={(e) => updateField(selectedField.id, { y: parseFloat(e.target.value) || 0 })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Size */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Size (mm)</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Width</label>
                          <input
                            type="number"
                            value={Math.round(selectedField.width)}
                            onChange={(e) => updateField(selectedField.id, { width: parseFloat(e.target.value) || 0 })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Height</label>
                          <input
                            type="number"
                            value={Math.round(selectedField.height)}
                            onChange={(e) => updateField(selectedField.id, { height: parseFloat(e.target.value) || 0 })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Font Size */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Font Size (pt)</label>
                      <input
                        type="number"
                        value={selectedField.fontSize}
                        onChange={(e) => updateField(selectedField.id, { fontSize: parseFloat(e.target.value) || 12 })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>

                    {/* Font Weight */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Font Weight</label>
                      <select
                        value={selectedField.fontWeight}
                        onChange={(e) => updateField(selectedField.id, { fontWeight: e.target.value as any })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="normal">Normal</option>
                        <option value="bold">Bold</option>
                      </select>
                    </div>

                    {/* Alignment */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Alignment</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: 'left', icon: AlignLeft },
                          { value: 'center', icon: AlignCenter },
                          { value: 'right', icon: AlignRight }
                        ].map(({ value, icon: Icon }) => (
                          <button
                            key={value}
                            onClick={() => updateField(selectedField.id, { align: value as any })}
                            className={`p-2 rounded-lg border transition-colors ${
                              selectedField.align === value
                                ? 'bg-[#F59E0B] text-dd-navy border-[#F59E0B]'
                                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <Icon className="w-4 h-4 mx-auto" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => duplicateField(selectedField)}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate Field
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => deleteField(selectedField.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Field
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Printer Calibration */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Settings className="w-4 h-4 text-gray-600" />
                    <h4 className="text-sm font-bold text-black">Printer Calibration</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Printer</label>
                      <select
                        value={calibration.printer}
                        onChange={(e) => setCalibration({ ...calibration, printer: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option>HP LaserJet Pro</option>
                        <option>Canon PIXMA</option>
                        <option>Epson WorkForce</option>
                        <option>Brother HL-L2350DW</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-2">Offset X (mm)</label>
                        <input
                          type="number"
                          value={calibration.offsetX}
                          onChange={(e) => setCalibration({ ...calibration, offsetX: parseFloat(e.target.value) || 0 })}
                          step="0.5"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-2">Offset Y (mm)</label>
                        <input
                          type="number"
                          value={calibration.offsetY}
                          onChange={(e) => setCalibration({ ...calibration, offsetY: parseFloat(e.target.value) || 0 })}
                          step="0.5"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Save Calibration
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Move className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-sm font-semibold text-gray-700 mb-2">No Field Selected</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Click on a field in the canvas or add a new field from the palette
                </p>
                <div className="text-xs text-gray-400 space-y-1">
                  <div>• Click to select a field</div>
                  <div>• Drag to move</div>
                  <div>• Use properties panel to adjust</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPreview && (
        <ChequePreviewModal
          template={selectedTemplate}
          fields={fields}
          onClose={() => setShowPreview(false)}
        />
      )}

      {showTemplateManager && (
        <TemplateManagerModal
          templates={templates}
          onClose={() => setShowTemplateManager(false)}
        />
      )}
    </div>
  );
}
