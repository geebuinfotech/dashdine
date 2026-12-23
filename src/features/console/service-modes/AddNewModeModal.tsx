import { useState } from 'react';
import { X, Utensils, ShoppingBag, Truck, Globe, Settings } from 'lucide-react';

interface AddNewModeModalProps {
  onClose: () => void;
}

export default function AddNewModeModal({ onClose }: AddNewModeModalProps) {
  const [modeName, setModeName] = useState('');
  const [shortLabel, setShortLabel] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('utensils');
  const [selectedColor, setSelectedColor] = useState('#F59E0B');
  const [baseTemplate, setBaseTemplate] = useState('blank');

  const handleCreate = () => {
    console.log('Creating mode:', { modeName, shortLabel, selectedIcon, selectedColor, baseTemplate });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddMode */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Add New Service Mode</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          <div>
            <label className="block text-sm text-dd-muted mb-2">Mode Name</label>
            <input
              type="text"
              value={modeName}
              onChange={(e) => setModeName(e.target.value)}
              placeholder="e.g., Quick Service"
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div>
            <label className="block text-sm text-dd-muted mb-2">Short Label</label>
            <input
              type="text"
              value={shortLabel}
              onChange={(e) => setShortLabel(e.target.value)}
              placeholder="3-4 characters (e.g., QSR)"
              maxLength={4}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Icon Picker */}
            <div>
              <label className="block text-sm text-dd-muted mb-2">Icon</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'utensils', Icon: Utensils },
                  { id: 'shopping-bag', Icon: ShoppingBag },
                  { id: 'truck', Icon: Truck },
                  { id: 'globe', Icon: Globe },
                  { id: 'settings', Icon: Settings }
                ].map(({ id, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedIcon(id)}
                    className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center ${
                      selectedIcon === id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-dd-muted" />
                  </button>
                ))}
              </div>
            </div>

            {/* Color Tag */}
            <div>
              <label className="block text-sm text-dd-muted mb-2">Color Tag</label>
              <div className="space-y-2">
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full h-12 bg-white border border-dd-border rounded-xl cursor-pointer"
                />
                <div className="flex gap-2 max-2xl:flex-wrap">
                  {['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-lg border-2 transition-all ${
                        selectedColor === color ? 'border-dd-navy scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-dd-muted mb-2">Base Template</label>
            <select
              value={baseTemplate}
              onChange={(e) => setBaseTemplate(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="blank">Blank - Start from scratch</option>
              <option value="dine-in">Dine-In Template</option>
              <option value="takeaway">Takeaway Template</option>
              <option value="delivery">Delivery Template</option>
              <option value="online">Online Template</option>
            </select>
          </div>

          {/* Card/QuickDefaults */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-sm text-dd-text font-medium mb-3">Quick Defaults</h3>
            <div className="space-y-2">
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
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Visible in Live Filters</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Pay First</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Requires Table</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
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
            Create Mode
          </button>
        </div>
      </div>
    </div>
  );
}
