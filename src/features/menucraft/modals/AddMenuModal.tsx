import { X, Calendar, Check } from 'lucide-react';
import { useState } from 'react';

interface AddMenuModalProps {
  onClose: () => void;
  onSave: (menuData: any) => void;
}

export default function AddMenuModal({ onClose, onSave }: AddMenuModalProps) {
  const [menuName, setMenuName] = useState('');
  const [menuCode, setMenuCode] = useState('');
  const [scope, setScope] = useState<'all' | 'specific'>('all');
  const [selectedOutlet, setSelectedOutlet] = useState('');
  const [channels, setChannels] = useState({
    pos: true,
    qr: true,
    delivery: true,
    aggregator: false
  });
  const [enableSchedule, setEnableSchedule] = useState(false);
  const [createDefaultCategories, setCreateDefaultCategories] = useState(true);
  const [setAsActiveNow, setSetAsActiveNow] = useState(true);

  const handleSubmit = () => {
    const menuData = {
      name: menuName,
      code: menuCode,
      scope,
      outlet: scope === 'specific' ? selectedOutlet : null,
      channels,
      enableSchedule,
      createDefaultCategories,
      setAsActiveNow
    };
    onSave(menuData);
    onClose();
  };

  const isValid = menuName.trim() !== '' && (scope === 'all' || selectedOutlet !== '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-start justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold mb-1">Add Menu</h2>
            <p className="text-sm text-dd-muted">Create a menu collection and define scope.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Card/Basics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-text font-medium mb-2">
                  Menu Name <span className="text-dd-danger">*</span>
                </label>
                <input
                  type="text"
                  value={menuName}
                  onChange={(e) => setMenuName(e.target.value)}
                  placeholder="e.g., Breakfast, Lunch, Dinner"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-text font-medium mb-2">
                  Menu Code <span className="text-dd-muted">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={menuCode}
                  onChange={(e) => setMenuCode(e.target.value)}
                  placeholder="e.g., BRK, LNC, DIN"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/Scope */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Scope</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50"
                style={{ borderColor: scope === 'all' ? 'var(--dd-saffron)' : 'transparent' }}>
                <input
                  type="radio"
                  name="scope"
                  checked={scope === 'all'}
                  onChange={() => setScope('all')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">All Outlets</div>
                  <div className="text-xs text-dd-muted">Apply this menu to all outlets</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50"
                style={{ borderColor: scope === 'specific' ? 'var(--dd-saffron)' : 'transparent' }}>
                <input
                  type="radio"
                  name="scope"
                  checked={scope === 'specific'}
                  onChange={() => setScope('specific')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div className="flex-1">
                  <div className="text-sm text-dd-text font-medium">Specific Outlet</div>
                  <div className="text-xs text-dd-muted">Apply to selected outlet only</div>
                </div>
              </label>

              {scope === 'specific' && (
                <div className="ml-7 mt-2">
                  <select
                    value={selectedOutlet}
                    onChange={(e) => setSelectedOutlet(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="">Select Outlet</option>
                    <option value="dubai-marina">Dubai Marina</option>
                    <option value="downtown">Downtown</option>
                    <option value="jbr">JBR</option>
                    <option value="deira">Deira</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Card/Channels */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Channels</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={channels.pos}
                    onChange={(e) => setChannels({ ...channels, pos: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">POS</div>
                    <div className="text-xs text-dd-muted">ServePOS terminals</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={channels.qr}
                    onChange={(e) => setChannels({ ...channels, qr: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">QR Menu</div>
                    <div className="text-xs text-dd-muted">Digital QR ordering</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={channels.delivery}
                    onChange={(e) => setChannels({ ...channels, delivery: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Delivery</div>
                    <div className="text-xs text-dd-muted">Direct delivery orders</div>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={channels.aggregator}
                    onChange={(e) => setChannels({ ...channels, aggregator: e.target.checked })}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Aggregator</div>
                    <div className="text-xs text-dd-muted">Talabat, Deliveroo, Zomato</div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Card/Schedule */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-semibold min-w-0">Schedule</h3>
              <button
                onClick={() => setEnableSchedule(!enableSchedule)}
                className={`flex-shrink-0 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enableSchedule ? 'bg-dd-saffron' : 'bg-gray-300'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  enableSchedule ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>

            {enableSchedule && (
              <div className="space-y-3 pt-3 border-t border-dd-border">
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Time Windows</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="time"
                      className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      defaultValue="06:00"
                    />
                    <input
                      type="time"
                      className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      defaultValue="11:00"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Active Days</label>
                  <div className="flex gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <button
                        key={day}
                        className="flex-1 px-2 py-1.5 bg-dd-saffron/10 text-dd-saffron border-2 border-dd-saffron rounded-lg text-xs font-medium hover:bg-dd-saffron hover:text-white transition-colors min-w-0"
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card/Defaults */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Defaults</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Create default categories</div>
                  <div className="text-xs text-dd-muted">Starters, Mains, Beverages, Desserts</div>
                </div>
                <button
                  onClick={() => setCreateDefaultCategories(!createDefaultCategories)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    createDefaultCategories ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    createDefaultCategories ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Set as active now</div>
                  <div className="text-xs text-dd-muted">Immediately activate this menu</div>
                </div>
                <button
                  onClick={() => setSetAsActiveNow(!setAsActiveNow)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    setAsActiveNow ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    setAsActiveNow ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </label>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center gap-3 flex-shrink-0 max-sm:flex-wrap">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm text-dd-text hover:bg-gray-100 rounded-lg transition-colors font-medium whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              // Save as draft logic
              onClose();
            }}
            className="px-6 py-2 bg-white border border-dd-border text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className={`whitespace-nowrap flex-1 px-8 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              isValid
                ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Create Menu
          </button>
        </div>
      </div>
    </div>
  );
}
