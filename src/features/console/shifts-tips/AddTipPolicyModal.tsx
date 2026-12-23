import { useState } from 'react';
import { X } from 'lucide-react';

interface AddTipPolicyModalProps {
  onClose: () => void;
}

export default function AddTipPolicyModal({ onClose }: AddTipPolicyModalProps) {
  const [policyName, setPolicyName] = useState('');
  const [baseTemplate, setBaseTemplate] = useState('blank');

  const handleCreate = () => {
    console.log('Creating tip policy:', { policyName, baseTemplate });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddTipPolicy */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Tip Policy</h2>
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
            <label className="block text-sm text-dd-muted mb-2">Policy Name</label>
            <input
              type="text"
              value={policyName}
              onChange={(e) => setPolicyName(e.target.value)}
              placeholder="e.g., Weekend Pool Tips"
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div>
            <label className="block text-sm text-dd-muted mb-2">Base Template</label>
            <select
              value={baseTemplate}
              onChange={(e) => setBaseTemplate(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="blank">Blank - Start from scratch</option>
              <option value="no-tips">No Tips</option>
              <option value="direct">Direct (no pooling)</option>
              <option value="pool-hours">Pool by Hours</option>
              <option value="pool-points">Pool by Points</option>
              <option value="role-split">Role Split</option>
            </select>
          </div>

          {/* Card/Sources */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-sm text-dd-text font-medium mb-3">Tip Sources</h3>
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Cash tips</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Card tips</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Online tips</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Service charge as tips</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Distribution */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-sm text-dd-text font-medium mb-3">Distribution</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Distribution Method</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Direct (no pooling)</option>
                  <option>Pool by Hours</option>
                  <option>Pool by Points</option>
                  <option>Role Split</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Include Roles</label>
                <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                  <option>Waiter</option>
                  <option>Runner</option>
                  <option>Kitchen Staff</option>
                  <option>Cashier</option>
                </select>
              </div>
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
            Create Policy
          </button>
        </div>
      </div>
    </div>
  );
}
