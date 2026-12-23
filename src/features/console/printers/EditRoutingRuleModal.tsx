import { useState } from 'react';
import { X } from 'lucide-react';

interface EditRoutingRuleModalProps {
  onClose: () => void;
}

export default function EditRoutingRuleModal({ onClose }: EditRoutingRuleModalProps) {
  const [isActive, setIsActive] = useState(true);
  const [matchAllConditions, setMatchAllConditions] = useState(true);
  const [combineSingleTicket, setCombineSingleTicket] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal EditRule */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Routing Rule</h2>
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
                  placeholder="e.g., Beverages → Bar"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Active</span>
              </label>
            </div>
          </div>

          {/* Card/MatchConditions */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Match Conditions</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Categories</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Beverages</option>
                    <option>Hot Drinks</option>
                    <option>Appetizers</option>
                    <option>Main Course</option>
                    <option>Desserts</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Item Tags</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Alcoholic</option>
                    <option>Non-Alcoholic</option>
                    <option>Spicy</option>
                    <option>Vegan</option>
                    <option>Chef Special</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Service Modes</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                    <option>Catering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Modifier Groups</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                  >
                    <option>Extras</option>
                    <option>Sauces</option>
                    <option>Cooking Style</option>
                    <option>Size</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Course (Optional)</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Any Course</option>
                  <option>Appetizer</option>
                  <option>Main</option>
                  <option>Dessert</option>
                  <option>Drinks</option>
                </select>
              </div>

              <div className="pt-4 border-t border-dd-border">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={matchAllConditions}
                    onChange={(e) => setMatchAllConditions(e.target.checked)}
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Match All Conditions (AND)</span>
                    <span className="text-xs text-dd-muted">
                      If unchecked, any matching condition will trigger (OR)
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Card/Output */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Output</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Station</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>None</option>
                  <option>Kitchen</option>
                  <option>Bar</option>
                  <option>Dessert</option>
                  <option>Grill</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Printers</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Kitchen Main</option>
                  <option>Bar Printer</option>
                  <option>Receipt Front Desk</option>
                  <option>Expo Printer</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Copies</label>
                  <input
                    type="number"
                    defaultValue={1}
                    min={1}
                    max={5}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Print on "Send to Kitchen"</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Print on Item Add (optional)</span>
                </label>
              </div>

              <div className="pt-4 border-t border-dd-border">
                <label className="block text-sm text-dd-muted mb-3">Ticket Grouping</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="grouping"
                      checked={combineSingleTicket}
                      onChange={() => setCombineSingleTicket(true)}
                      className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Combine in Single Ticket</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="grouping"
                      checked={!combineSingleTicket}
                      onChange={() => setCombineSingleTicket(false)}
                      className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Split by Category</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Behavior */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Behavior</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Reprint on Change</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Print Cancel Ticket on Void</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Include Modifiers</span>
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
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Save as Draft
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
