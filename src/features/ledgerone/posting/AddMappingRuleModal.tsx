import { useState } from 'react';
import { X, Save, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AddMappingRuleModal({ onClose }: { onClose: () => void }) {
  const [ruleName, setRuleName] = useState('');
  const [ruleType, setRuleType] = useState('Transaction');
  const [sourceSystem, setSourceSystem] = useState('ServePOS');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-xl font-semibold text-gray-900 min-w-0">Add Mapping Rule</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
            <X className="size-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rule Name</label>
            <input
              type="text"
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              placeholder="e.g., POS Cash Sales"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rule Type</label>
              <select
                value={ruleType}
                onChange={(e) => setRuleType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="Transaction">Transaction</option>
                <option value="Category">Category</option>
                <option value="Tax">Tax</option>
                <option value="Account">Account</option>
                <option value="Outlet">Outlet</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Source System</label>
              <select
                value={sourceSystem}
                onChange={(e) => setSourceSystem(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="ServePOS">ServePOS</option>
                <option value="BillPro">BillPro</option>
                <option value="WaiterGo">WaiterGo</option>
                <option value="StockIQ">StockIQ</option>
                <option value="All">All Systems</option>
              </select>
            </div>
          </div>

          {/* More fields would go here */}
        </div>

        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy">
            <Save className="size-4 mr-2" />
            Create Rule
          </Button>
        </div>
      </div>
    </div>
  );
}
