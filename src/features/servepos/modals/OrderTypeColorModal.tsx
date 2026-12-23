import { useState } from 'react';
import { X, Palette, Check } from 'lucide-react';

interface OrderTypeColorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (colors: any) => void;
}

export default function OrderTypeColorModal({ isOpen, onClose, onSave }: OrderTypeColorModalProps) {
  const [colors, setColors] = useState({
    'Dine In': '#3B82F6',      // Blue
    'Take Away': '#F59E0B',    // Saffron
    'Delivery': '#8B5CF6',     // Purple
    'Online': '#14B8A6'        // Teal
  });

  if (!isOpen) return null;

  const colorPalette = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Saffron', value: '#F59E0B' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Teal', value: '#14B8A6' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Green', value: '#10B981' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Indigo', value: '#6366F1' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Lime', value: '#84CC16' },
    { name: 'Cyan', value: '#06B6D4' },
    { name: 'Rose', value: '#F43F5E' }
  ];

  const orderTypes = ['Dine In', 'Take Away', 'Delivery', 'Online'];

  const handleSave = () => {
    onSave(colors);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-dd-saffron/10 rounded-xl flex items-center justify-center">
              <Palette className="w-5 h-5 text-dd-saffron" />
            </div>
            <div>
              <h2 className="text-xl text-dd-text">Order Type Colors</h2>
              <p className="text-sm text-dd-muted">Customize background colors for order types</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          {orderTypes.map((type) => (
            <div key={type}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg shadow-sm"
                    style={{ backgroundColor: colors[type as keyof typeof colors] }}
                  />
                  <div>
                    <p className="text-sm text-dd-text font-medium">{type}</p>
                    <p className="text-xs text-dd-muted">Current: {colors[type as keyof typeof colors]}</p>
                  </div>
                </div>
              </div>

              {/* Color Grid */}
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                {colorPalette.map((color) => (
                  <button
                    key={`${type}-${color.value}`}
                    onClick={() => setColors({ ...colors, [type]: color.value })}
                    className={`w-10 h-10 rounded-lg shadow-sm transition-all hover:scale-110 relative ${
                      colors[type as keyof typeof colors] === color.value
                        ? 'ring-2 ring-offset-2 ring-dd-navy'
                        : ''
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  >
                    {colors[type as keyof typeof colors] === color.value && (
                      <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Preview */}
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-dd-muted mb-3">Preview</p>
            <div className="grid grid-cols-2 gap-3">
              {orderTypes.map((type) => (
                <div
                  key={type}
                  className="p-3 rounded-lg shadow-sm"
                  style={{ 
                    backgroundColor: colors[type as keyof typeof colors] + '20',
                    borderLeft: `4px solid ${colors[type as keyof typeof colors]}`
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dd-text font-medium">{type}</span>
                    <span 
                      className="px-2 py-1 rounded text-xs font-medium whitespace-nowrap"
                      style={{ 
                        backgroundColor: colors[type as keyof typeof colors] + '30',
                        color: colors[type as keyof typeof colors]
                      }}
                    >
                      ORDER
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-dd-border flex items-center justify-between rounded-b-2xl max-2xl:flex-wrap gap-y-2">
          <button
            onClick={() => setColors({
              'Dine In': '#3B82F6',
              'Take Away': '#F59E0B',
              'Delivery': '#8B5CF6',
              'Online': '#14B8A6'
            })}
            className="text-sm text-dd-muted hover:text-dd-text transition-colors"
          >
            Reset to Default
          </button>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-dd-border rounded-xl hover:bg-white transition-colors text-dd-text whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              Save Colors
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
