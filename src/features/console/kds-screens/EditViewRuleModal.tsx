import { X } from 'lucide-react';

interface EditViewRuleModalProps {
  onClose: () => void;
}

export default function EditViewRuleModal({ onClose }: EditViewRuleModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal EditViewRule */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">View Rule</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Card/RuleBasics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Rule Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Rule Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Food → Kitchen"
                  defaultValue="Food → Kitchen"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Active</span>
                  <span className="text-xs text-dd-muted">Rule is applied to incoming tickets</span>
                </div>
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

          {/* Card/IncludeExclude */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">What to Show</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Service Modes</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Dine-In</option>
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Online</option>
                </select>
                <p className="text-xs text-dd-muted mt-1">
                  Hold Ctrl/Cmd to select multiple
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Include Categories</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
                  >
                    <option>Food</option>
                    <option>Beverages</option>
                    <option>Desserts</option>
                    <option>Appetizers</option>
                    <option>Main Course</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Exclude Categories</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
                  >
                    <option>Beverages</option>
                    <option>Alcohol</option>
                    <option>Cold Drinks</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Include Tags</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Hot</option>
                    <option>Spicy</option>
                    <option>Vegetarian</option>
                    <option>Vegan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Exclude Tags</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Cold</option>
                    <option>Frozen</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/DisplayRules */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Display</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Sent Items Only</span>
                  <span className="text-xs text-dd-muted">Show only items sent to kitchen</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Split Tickets By</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Table</option>
                  <option>Order</option>
                  <option>Course</option>
                  <option>None</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-dd-text">Show Pickup Time</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-dd-text">Show Customer Details</span>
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

          {/* Card/Priority */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Priority</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Priority Level</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Normal</option>
                  <option>High</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Pin Online Orders</span>
                  <span className="text-xs text-dd-muted">Keep online orders at top of queue</span>
                </div>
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
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Save Rule
          </button>
        </div>
      </div>
    </div>
  );
}
