import { useState } from 'react';
import { X, Save, Plus, AlertCircle, Tag } from 'lucide-react';

interface NewAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (account: any) => void;
  editAccount?: any;
}

export default function NewAccountModal({ isOpen, onClose, onSave, editAccount }: NewAccountModalProps) {
  const [formData, setFormData] = useState({
    code: editAccount?.code || '',
    name: editAccount?.name || '',
    group: editAccount?.group || 'Assets',
    parent: editAccount?.parent || '',
    type: editAccount?.type || 'Bank',
    postingAllowed: editAccount?.postingAllowed ?? true,
    taxEligible: editAccount?.taxEligible ?? false,
    outletScope: editAccount?.outletScope || 'All',
    notes: editAccount?.notes || '',
    autoCode: !editAccount
  });

  const [selectedTags, setSelectedTags] = useState<string[]>(editAccount?.tags || []);
  const [showTagInput, setShowTagInput] = useState(false);
  const [newTag, setNewTag] = useState('');

  const availableTags = [
    'Cash Sales',
    'Card Sales',
    'Bank Sales',
    'Card Clearing',
    'Gateway Fees',
    'VAT Output',
    'VAT Input',
    'Sales Returns',
    'Discounts',
    'Inventory',
    'COGS',
    'Wastage'
  ];

  const accountTypes = [
    'Bank',
    'Cash',
    'AR',
    'AP',
    'Tax',
    'Revenue',
    'Expense',
    'COGS',
    'Asset',
    'Liability',
    'Equity',
    'Group'
  ];

  const outlets = ['All', 'Main Branch', 'Marina Mall', 'JBR', 'City Walk'];

  const handleSave = () => {
    onSave({ ...formData, tags: selectedTags });
    onClose();
  };

  const addTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter(t => t !== tag));
  };

  const handleAddCustomTag = () => {
    if (newTag.trim() && !selectedTags.includes(newTag.trim())) {
      setSelectedTags([...selectedTags, newTag.trim()]);
      setNewTag('');
      setShowTagInput(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-black">
                {editAccount ? 'Edit Account' : 'New Account'}
              </h2>
              <p className="text-sm text-gray-500">
                {editAccount ? 'Update account details' : 'Create a new GL account'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-sm font-bold text-black mb-4">Basic Information</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Code *
                    </label>
                    {formData.autoCode && !editAccount ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value="Auto-generated"
                          disabled
                          className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 min-w-0"
                        />
                        <button
                          onClick={() => setFormData({ ...formData, autoCode: false, code: '' })}
                          className="px-3 py-2 bg-white border border-gray-200 text-sm text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                        >
                          Manual
                        </button>
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                        placeholder="e.g., 1101"
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Emirates NBD - Current Account"
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>

              {/* Classification */}
              <div>
                <h3 className="text-sm font-bold text-black mb-4">Classification</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Group *
                    </label>
                    <select
                      value={formData.group}
                      onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="Assets">Assets</option>
                      <option value="Liabilities">Liabilities</option>
                      <option value="Income">Income</option>
                      <option value="Expense">Expense</option>
                      <option value="Equity">Equity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Parent Account
                    </label>
                    <select
                      value={formData.parent}
                      onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="">No Parent (Top Level)</option>
                      <option value="1000">1000 - Assets</option>
                      <option value="1100">1100 - Current Assets</option>
                      <option value="2000">2000 - Liabilities</option>
                      <option value="2100">2100 - Current Liabilities</option>
                      <option value="4000">4000 - Income</option>
                      <option value="5000">5000 - Expenses</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Outlet Scope
                    </label>
                    <select
                      value={formData.outletScope}
                      onChange={(e) => setFormData({ ...formData, outletScope: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {outlets.map((outlet) => (
                        <option key={outlet} value={outlet}>
                          {outlet}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div>
                <h3 className="text-sm font-bold text-black mb-4">Settings</h3>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.postingAllowed}
                      onChange={(e) => setFormData({ ...formData, postingAllowed: e.target.checked })}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-black">Posting Allowed</div>
                      <div className="text-xs text-gray-500">Allow transactions to be posted directly to this account</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.taxEligible}
                      onChange={(e) => setFormData({ ...formData, taxEligible: e.target.checked })}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-black">Tax Eligible</div>
                      <div className="text-xs text-gray-500">Transactions on this account are subject to tax</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Auto-posting Tags */}
              <div>
                <h3 className="text-sm font-bold text-black mb-2">Auto-posting Tags</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Tags help automatically map transactions from BillPro, ServePOS, and StockIQ to this account
                </p>

                {/* Selected Tags */}
                {selectedTags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedTags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-2 px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-sm rounded-full"
                      >
                        {tag}
                        <button
                          onClick={() => removeTag(tag)}
                          className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Available Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {availableTags
                    .filter(tag => !selectedTags.includes(tag))
                    .map((tag) => (
                      <button
                        key={tag}
                        onClick={() => addTag(tag)}
                        className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap"
                      >
                        + {tag}
                      </button>
                    ))}
                </div>

                {/* Custom Tag Input */}
                {showTagInput ? (
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <input
                      type="text"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCustomTag()}
                      placeholder="Enter custom tag..."
                      className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] max-sm:basis-full min-w-0"
                      autoFocus
                    />
                    <button
                      onClick={handleAddCustomTag}
                      className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowTagInput(false);
                        setNewTag('');
                      }}
                      className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowTagInput(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    <Tag className="w-4 h-4" />
                    Add Custom Tag
                  </button>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Additional notes or description..."
                  rows={3}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>

              {/* Validation Warning */}
              {!formData.code && !formData.autoCode && (
                <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-orange-900 mb-1">
                      Account code required
                    </div>
                    <div className="text-sm text-orange-700">
                      Please enter an account code or enable auto-generation
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-between flex-shrink-0 max-2xl:flex-wrap gap-y-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                Save & New
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
