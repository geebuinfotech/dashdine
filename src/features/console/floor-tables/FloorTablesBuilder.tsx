import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Upload,
  Settings,
  Grid3x3,
  Square,
  Circle as CircleIcon,
  RectangleHorizontal,
  Minus,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Lock,
  Move,
  Type,
  AlertCircle,
  Trash2,
  Download,
  Printer
} from 'lucide-react';
import FastAddTablesModal from './FastAddTablesModal';
import PublishValidationModal from '../shared/PublishValidationModal';
import QRPrintModal from './QRPrintModal';

interface Floor {
  id: string;
  name: string;
  tables: number;
  sections: number;
  visible: boolean;
  default?: boolean;
}

interface Table {
  id: string;
  code: string;
  displayName: string;
  capacity: number;
  section: string;
  shape: 'round' | 'square' | 'rectangle' | 'booth';
  x: number;
  y: number;
  width: number;
  height: number;
  routingMode: string;
  printerZone: string;
  qrEnabled: boolean;
}

interface FloorTablesBuilderProps {
  onBack: () => void;
}

export default function FloorTablesBuilder({ onBack }: FloorTablesBuilderProps) {
  const [selectedFloor, setSelectedFloor] = useState<string>('floor-1');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [showFastAddModal, setShowFastAddModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [gridEnabled, setGridEnabled] = useState(true);
  const [snapEnabled, setSnapEnabled] = useState(true);

  const floors: Floor[] = [
    { id: 'floor-1', name: 'Ground Floor', tables: 24, sections: 4, visible: true, default: true },
    { id: 'floor-2', name: 'First Floor', tables: 18, sections: 3, visible: true },
    { id: 'floor-3', name: 'Rooftop', tables: 12, sections: 2, visible: false }
  ];

  const mockTables: Table[] = [
    {
      id: 't-01',
      code: 'T01',
      displayName: 'Table 01',
      capacity: 4,
      section: 'Main Hall',
      shape: 'round',
      x: 100,
      y: 100,
      width: 64,
      height: 64,
      routingMode: 'Auto by item',
      printerZone: 'Main Kitchen',
      qrEnabled: true
    },
    {
      id: 't-02',
      code: 'T02',
      displayName: 'Table 02',
      capacity: 2,
      section: 'Window Side',
      shape: 'square',
      x: 200,
      y: 100,
      width: 56,
      height: 56,
      routingMode: 'Auto by item',
      printerZone: 'Main Kitchen',
      qrEnabled: true
    }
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
              <span className="text-dd-text font-medium truncate">Floors & Tables</span>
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
            <button
              onClick={() => setShowFastAddModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Floor
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Upload className="w-4 h-4" />
              Import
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
        {/* LeftPanel/FloorsList */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            {/* Card/Floors */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Floors</h3>
              
              {/* List/FloorItems */}
              <div className="space-y-3">
                {floors.map((floor) => (
                  <div
                    key={floor.id}
                    onClick={() => setSelectedFloor(floor.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedFloor === floor.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-start justify-between mb-2 gap-y-2">
                      <div className="flex items-center gap-2 max-sm:flex-wrap min-w-0">
                        <span className="text-dd-text font-medium">{floor.name}</span>
                        {floor.default && (
                          <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap">
                            Default
                          </span>
                        )}
                        {!floor.visible && (
                          <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs whitespace-nowrap">
                            Hidden
                          </span>
                        )}
                      </div>
                      <button className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0">
                        <MoreVertical className="w-4 h-4 text-dd-muted" />
                      </button>
                    </div>
                    
                    {/* Row/Meta */}
                    <div className="flex items-center gap-4 text-xs text-dd-muted">
                      <span>Tables: {floor.tables}</span>
                      <span>Sections: {floor.sections}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider/Line */}
              <div className="border-t border-dd-border my-4" />

              {/* Footer/Actions */}
              <div className="flex gap-2 max-sm:flex-wrap">
                <button className="flex-1 px-3 py-2 text-sm text-dd-muted hover:bg-gray-50 rounded-lg transition-colors whitespace-nowrap">
                  Reorder
                </button>
                <button className="flex-1 px-3 py-2 text-sm text-dd-muted hover:bg-gray-50 rounded-lg transition-colors whitespace-nowrap">
                  Duplicate
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Canvas/FloorPlanEditor */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          <div className="flex-1 p-4 overflow-hidden">
            {/* Card/Editor */}
            <div className="h-full bg-white rounded-2xl border border-dd-border flex flex-col max-lg:block max-lg:overflow-y-auto">
              {/* Toolbar/Top */}
              <div className="border-b border-dd-border px-4 py-3">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  {/* LeftTools/ */}
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Undo">
                      <Undo className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Redo">
                      <Redo className="w-4 h-4 text-dd-muted" />
                    </button>
                    <div className="w-px h-6 bg-dd-border mx-1" />
                    <button
                      onClick={() => setGridEnabled(!gridEnabled)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-sm transition-colors ${
                        gridEnabled
                          ? 'bg-dd-saffron/10 text-dd-saffron'
                          : 'text-dd-muted hover:bg-gray-50'
                      }`}
                    >
                      Grid
                    </button>
                    <button
                      onClick={() => setSnapEnabled(!snapEnabled)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-sm transition-colors ${
                        snapEnabled
                          ? 'bg-dd-saffron/10 text-dd-saffron'
                          : 'text-dd-muted hover:bg-gray-50'
                      }`}
                    >
                      Snap
                    </button>
                  </div>

                  {/* CenterTools/Zoom */}
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button
                      onClick={() => setZoom(Math.max(25, zoom - 25))}
                      className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4 text-dd-muted" />
                    </button>
                    <span className="text-sm text-dd-text min-w-[60px] text-center">{zoom}%</span>
                    <button
                      onClick={() => setZoom(Math.min(200, zoom + 25))}
                      className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button
                      onClick={() => setZoom(100)}
                      className="px-3 py-1.5 text-sm text-dd-muted hover:bg-gray-50 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Fit
                    </button>
                  </div>

                  {/* RightTools/Align */}
                  <div className="flex items-center gap-1 max-2xl:flex-wrap">
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Align Left">
                      <AlignLeft className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Align Center">
                      <AlignCenter className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Align Right">
                      <AlignRight className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Distribute">
                      <AlignJustify className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors" title="Lock">
                      <Lock className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                </div>
              </div>

              {/* EditorArea/Body */}
              <div className="flex-1 flex overflow-hidden">
                {/* Palette/Left */}
                <div className="w-20 border-r border-dd-border p-2">
                  <div className="space-y-2">
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <CircleIcon className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Round</span>
                    </button>
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <Square className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Square</span>
                    </button>
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <RectangleHorizontal className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Rect</span>
                    </button>
                    <div className="border-t border-dd-border my-2" />
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <Move className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Wall</span>
                    </button>
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <Settings className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Station</span>
                    </button>
                    <button className="w-full aspect-square flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors group">
                      <Type className="w-6 h-6 text-dd-muted group-hover:text-dd-saffron" />
                      <span className="text-[10px] text-dd-muted">Label</span>
                    </button>
                  </div>
                </div>

                {/* Stage/Canvas */}
                <div className="flex-1 overflow-auto bg-gray-50 min-w-0">
                  <div
                    className="relative m-8 bg-white border-2 border-dashed border-dd-border rounded-lg"
                    style={{ width: '800px', height: '600px', transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}
                  >
                    {/* Stage/Grid */}
                    {gridEnabled && (
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    )}

                    {/* Objects/Tables */}
                    {mockTables.map((table) => (
                      <button
                        key={table.id}
                        onClick={() => setSelectedTable(table)}
                        className={`absolute flex items-center justify-center transition-all ${
                          table.shape === 'round' ? 'rounded-full' : 'rounded-lg'
                        } ${
                          selectedTable?.id === table.id
                            ? 'bg-dd-saffron text-dd-navy ring-4 ring-dd-saffron/30'
                            : 'bg-dd-navy text-white hover:bg-dd-navy/90'
                        }`}
                        style={{
                          left: `${table.x}px`,
                          top: `${table.y}px`,
                          width: `${table.width}px`,
                          height: `${table.height}px`
                        }}
                      >
                        <span className="text-sm font-medium">{table.code}</span>
                      </button>
                    ))}

                    {/* Objects/Labels */}
                    <div className="absolute left-8 top-8 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-dd-border rounded-lg text-sm text-dd-muted">
                      VIP Zone
                    </div>
                  </div>
                </div>
              </div>

              {/* StatusBar/Bottom */}
              <div className="border-t border-dd-border px-4 py-2.5 max-lg:sticky max-lg:bottom-0 max-lg:z-10">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-4 max-2xl:flex-wrap">
                    {selectedTable ? (
                      <>
                        <span className="text-dd-text">Selected: {selectedTable.displayName}</span>
                        <span className="text-dd-muted">X: {selectedTable.x}  Y: {selectedTable.y}</span>
                        <span className="text-dd-muted">W: {selectedTable.width}  H: {selectedTable.height}</span>
                      </>
                    ) : (
                      <span className="text-dd-muted">No selection</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      <span>Duplicate table number</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RightPanel/Inspector */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {selectedTable ? (
              <>
                {/* Card/TableIdentity */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Table</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Table Code</label>
                      <input
                        type="text"
                        defaultValue={selectedTable.code}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Display Name</label>
                      <input
                        type="text"
                        defaultValue={selectedTable.displayName}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Capacity</label>
                      <input
                        type="number"
                        defaultValue={selectedTable.capacity}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Section</label>
                      <select
                        defaultValue={selectedTable.section}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option>Main Hall</option>
                        <option>Window Side</option>
                        <option>VIP Zone</option>
                        <option>Outdoor</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Shape</label>
                      <select
                        defaultValue={selectedTable.shape}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value="round">Round</option>
                        <option value="square">Square</option>
                        <option value="rectangle">Rectangle</option>
                        <option value="booth">Booth</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card/Routing */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Routing</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Routing Mode</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Auto by item</option>
                        <option>Fixed zone</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Printer Zone</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Main Kitchen</option>
                        <option>Bar</option>
                        <option>Grill Station</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card/QR */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">QR / Ordering</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-dd-text">QR Enabled</span>
                      <input
                        type="checkbox"
                        defaultChecked={selectedTable.qrEnabled}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">QR Template</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Compact</option>
                        <option>Table Tent</option>
                        <option>Sticker</option>
                      </select>
                    </div>
                    <div className="flex gap-2 pt-2 max-sm:flex-wrap">
                      <button
                        onClick={() => setShowQRModal(true)}
                        className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <Printer className="w-4 h-4" />
                        Print QR
                      </button>
                      <button className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card/Advanced */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Advanced</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-dd-text">Allow Split Bill</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-dd-text">Allow Merge</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-dd-text">Reservation Allowed</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Notes</label>
                      <textarea
                        rows={3}
                        placeholder="Add notes..."
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Card/FloorSettings */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Floor Settings</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Floor Name</label>
                      <input
                        type="text"
                        defaultValue="Ground Floor"
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Floor Type</label>
                      <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                        <option>Indoor</option>
                        <option>Outdoor</option>
                        <option>Rooftop</option>
                      </select>
                    </div>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-dd-text">Visible in POS</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    <div>
                      <label className="block text-xs text-dd-muted mb-1.5">Background Image</label>
                      <button className="w-full px-3 py-2 bg-white border border-dashed border-dd-border rounded-xl text-sm text-dd-muted hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                        <Upload className="w-4 h-4" />
                        Upload Image
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-dd-muted mb-1.5">Canvas Width</label>
                        <input
                          type="number"
                          defaultValue="800"
                          className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-dd-muted mb-1.5">Canvas Height</label>
                        <input
                          type="number"
                          defaultValue="600"
                          className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card/Sections */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-4">Sections</h3>
                  <div className="space-y-2 mb-3">
                    {['Main Hall', 'Window Side', 'VIP Zone', 'Outdoor'].map((section, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg max-2xl:flex-wrap">
                        <div className="w-4 h-4 rounded bg-dd-saffron" />
                        <input
                          type="text"
                          defaultValue={section}
                          className="flex-1 bg-transparent text-sm text-dd-text focus:outline-none max-sm:basis-full min-w-0"
                        />
                        <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                          <Trash2 className="w-4 h-4 text-dd-muted" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Section
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showFastAddModal && (
        <FastAddTablesModal onClose={() => setShowFastAddModal(false)} />
      )}
      {showPublishModal && (
        <PublishValidationModal onClose={() => setShowPublishModal(false)} />
      )}
      {showQRModal && (
        <QRPrintModal
          table={selectedTable}
          onClose={() => setShowQRModal(false)}
        />
      )}
    </div>
  );
}