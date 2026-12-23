import { useState } from 'react';
import { X, Circle as CircleIcon, Square, RectangleHorizontal, Grid3x3 } from 'lucide-react';

interface FastAddTablesModalProps {
  onClose: () => void;
}

export default function FastAddTablesModal({ onClose }: FastAddTablesModalProps) {
  const [shape, setShape] = useState<'round' | 'square' | 'rectangle' | 'booth'>('round');
  const [tableCount, setTableCount] = useState(10);
  const [startingNumber, setStartingNumber] = useState(1);
  const [defaultCapacity, setDefaultCapacity] = useState(4);
  const [autoArrange, setAutoArrange] = useState<'grid' | 'rows' | 'circle' | 'random'>('grid');
  const [section, setSection] = useState('');

  const handleCreate = () => {
    console.log('Creating tables:', { shape, tableCount, startingNumber, defaultCapacity, autoArrange, section });
    onClose();
  };

  const generatePreviewTables = () => {
    return Array.from({ length: Math.min(tableCount, 12) }, (_, i) => ({
      id: i,
      code: `T${String(startingNumber + i).padStart(2, '0')}`
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal FastAdd */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Fast Add Tables</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* F/Select TableShape */}
          <div>
            <label className="block text-sm text-dd-muted mb-2">Table Shape</label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={() => setShape('round')}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  shape === 'round'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/30'
                }`}
              >
                <CircleIcon className="w-8 h-8 text-dd-muted" />
                <span className="text-sm text-dd-text">Round</span>
              </button>
              <button
                onClick={() => setShape('square')}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  shape === 'square'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/30'
                }`}
              >
                <Square className="w-8 h-8 text-dd-muted" />
                <span className="text-sm text-dd-text">Square</span>
              </button>
              <button
                onClick={() => setShape('rectangle')}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  shape === 'rectangle'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/30'
                }`}
              >
                <RectangleHorizontal className="w-8 h-8 text-dd-muted" />
                <span className="text-sm text-dd-text">Rectangle</span>
              </button>
              <button
                onClick={() => setShape('booth')}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  shape === 'booth'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-dd-border hover:border-dd-saffron/30'
                }`}
              >
                <Grid3x3 className="w-8 h-8 text-dd-muted" />
                <span className="text-sm text-dd-text">Booth</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* F/Number TableCount */}
            <div>
              <label className="block text-sm text-dd-muted mb-2">Table Count</label>
              <input
                type="number"
                value={tableCount}
                onChange={(e) => setTableCount(parseInt(e.target.value) || 0)}
                min="1"
                max="100"
                className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>

            {/* F/Number StartingNumber */}
            <div>
              <label className="block text-sm text-dd-muted mb-2">Starting Number</label>
              <input
                type="number"
                value={startingNumber}
                onChange={(e) => setStartingNumber(parseInt(e.target.value) || 1)}
                min="1"
                className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>

          {/* F/Number DefaultCapacity */}
          <div>
            <label className="block text-sm text-dd-muted mb-2">Default Capacity (persons)</label>
            <input
              type="number"
              value={defaultCapacity}
              onChange={(e) => setDefaultCapacity(parseInt(e.target.value) || 1)}
              min="1"
              max="20"
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          {/* F/Select AutoArrange */}
          <div>
            <label className="block text-sm text-dd-muted mb-2">Auto Arrange</label>
            <select
              value={autoArrange}
              onChange={(e) => setAutoArrange(e.target.value as any)}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="grid">Grid Layout</option>
              <option value="rows">Rows Layout</option>
              <option value="circle">Circle Layout</option>
              <option value="random">Random Placement</option>
            </select>
          </div>

          {/* F/Select SectionAssign */}
          <div>
            <label className="block text-sm text-dd-muted mb-2">Section (Optional)</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="">None - Assign Later</option>
              <option value="main-hall">Main Hall</option>
              <option value="window-side">Window Side</option>
              <option value="vip-zone">VIP Zone</option>
              <option value="outdoor">Outdoor</option>
            </select>
          </div>

          {/* Preview/Card */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm text-dd-text font-medium">Preview</h3>
              <span className="text-xs text-dd-muted">
                {tableCount} table{tableCount !== 1 ? 's' : ''} • {shape} • {defaultCapacity} pax
              </span>
            </div>
            
            {/* Preview/Thumbnails */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {generatePreviewTables().map((table) => (
                <div
                  key={table.id}
                  className={`aspect-square flex items-center justify-center rounded-lg text-xs font-medium text-white ${
                    shape === 'round' ? 'rounded-full' : ''
                  } bg-dd-navy`}
                >
                  {table.code}
                </div>
              ))}
              {tableCount > 12 && (
                <div className="aspect-square flex items-center justify-center rounded-lg text-xs text-dd-muted border-2 border-dashed border-dd-border">
                  +{tableCount - 12}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border max-2xl:flex-wrap">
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
            Create Tables
          </button>
        </div>
      </div>
    </div>
  );
}
