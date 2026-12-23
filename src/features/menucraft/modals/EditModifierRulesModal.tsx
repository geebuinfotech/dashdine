import { X, Check } from 'lucide-react';
import { useState } from 'react';

interface EditModifierRulesModalProps {
  groupName: string;
  currentRules?: any;
  onClose: () => void;
  onSave: (rules: any) => void;
}

export default function EditModifierRulesModal({ groupName, currentRules, onClose, onSave }: EditModifierRulesModalProps) {
  const [rules, setRules] = useState({
    selectionType: currentRules?.selectionType || 'required' as 'required' | 'optional',
    minSelection: currentRules?.minSelection || 1,
    maxSelection: currentRules?.maxSelection || 1,
    replaceOnly: false,
    enableDefaultSelection: !!currentRules?.defaultOption,
    defaultOption: currentRules?.defaultOption || 'Medium',
    smartDefaults: true,
    freeUpToN: (currentRules?.freeCount || 0) > 0,
    freeCount: currentRules?.freeCount || 0
  });

  const [options, setOptions] = useState([
    { name: 'Rare', priceDelta: 0, isDefault: false, active: true },
    { name: 'Medium', priceDelta: 0, isDefault: true, active: true },
    { name: 'Medium Rare', priceDelta: 0, isDefault: false, active: true },
    { name: 'Well Done', priceDelta: 0, isDefault: false, active: true }
  ]);

  const handleSave = () => {
    onSave({ ...rules, options });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-scale-up">
        {/* Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Edit Rules — {groupName}</h2>
            <p className="text-sm text-dd-muted mt-1">Configure selection rules and defaults</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="space-y-6">
            {/* Rule Basics */}
            <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
              <h3 className="text-dd-text font-semibold mb-4">Rule Basics</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Type</label>
                  <select
                    value={rules.selectionType}
                    onChange={(e) => setRules({ ...rules, selectionType: e.target.value as 'required' | 'optional' })}
                    className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="required">Required</option>
                    <option value="optional">Optional</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">Min Select</label>
                    <input
                      type="number"
                      value={rules.minSelection}
                      onChange={(e) => setRules({ ...rules, minSelection: Number(e.target.value) })}
                      min="0"
                      className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">Max Select</label>
                    <input
                      type="number"
                      value={rules.maxSelection}
                      onChange={(e) => setRules({ ...rules, maxSelection: Number(e.target.value) })}
                      min="1"
                      className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>

                <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer">
                  <div>
                    <div className="text-sm text-dd-text font-medium">Replace Only</div>
                    <div className="text-xs text-dd-muted">Can only replace selection, not add</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={rules.replaceOnly}
                    onChange={(e) => setRules({ ...rules, replaceOnly: e.target.checked })}
                    className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                </label>
              </div>
            </div>

            {/* Defaults */}
            <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
              <h3 className="text-dd-text font-semibold mb-4">Defaults</h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer">
                  <div>
                    <div className="text-sm text-dd-text font-medium">Enable Default Selection</div>
                    <div className="text-xs text-dd-muted">Auto-select a default option</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={rules.enableDefaultSelection}
                    onChange={(e) => setRules({ ...rules, enableDefaultSelection: e.target.checked })}
                    className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                </label>

                {rules.enableDefaultSelection && (
                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">Default Option</label>
                    <select
                      value={rules.defaultOption}
                      onChange={(e) => setRules({ ...rules, defaultOption: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      {options.filter(opt => opt.active).map((opt) => (
                        <option key={opt.name} value={opt.name}>{opt.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer">
                  <div>
                    <div className="text-sm text-dd-text font-medium">Smart Defaults</div>
                    <div className="text-xs text-dd-muted">Remember customer preferences</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={rules.smartDefaults}
                    onChange={(e) => setRules({ ...rules, smartDefaults: e.target.checked })}
                    className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                </label>
              </div>
            </div>

            {/* Free Count */}
            <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
              <h3 className="text-dd-text font-semibold mb-4">Free Options</h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-3 rounded-lg bg-white cursor-pointer">
                  <div>
                    <div className="text-sm text-dd-text font-medium">Free Up To N</div>
                    <div className="text-xs text-dd-muted">First N selections are free</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={rules.freeUpToN}
                    onChange={(e) => setRules({ ...rules, freeUpToN: e.target.checked })}
                    className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                  />
                </label>

                {rules.freeUpToN && (
                  <div>
                    <label className="block text-sm text-dd-text font-medium mb-2">Free Count</label>
                    <input
                      type="number"
                      value={rules.freeCount}
                      onChange={(e) => setRules({ ...rules, freeCount: Number(e.target.value) })}
                      min="0"
                      className="w-full px-4 py-2.5 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Options Quick Edit */}
            <div className="bg-gray-50 rounded-xl border border-dd-border p-5">
              <h3 className="text-dd-text font-semibold mb-4">Options Quick Edit</h3>
              <div className="bg-white rounded-lg border border-dd-border overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50 border-b border-dd-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Option</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Price Delta (AED)</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Default</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Active</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {options.map((option, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-dd-text font-medium">{option.name}</td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={option.priceDelta}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[index].priceDelta = Number(e.target.value);
                              setOptions(newOptions);
                            }}
                            step="0.50"
                            className="w-24 px-3 py-1.5 bg-gray-50 border border-dd-border rounded text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="radio"
                            name="defaultOption"
                            checked={option.isDefault}
                            onChange={() => {
                              const newOptions = options.map((opt, i) => ({
                                ...opt,
                                isDefault: i === index
                              }));
                              setOptions(newOptions);
                            }}
                            className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={option.active}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[index].active = e.target.checked;
                              setOptions(newOptions);
                            }}
                            className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 border-t border-dd-border flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button onClick={onClose} className="px-6 py-2.5 text-dd-text hover:bg-gray-100 rounded-lg transition-colors font-medium whitespace-nowrap">
            Cancel
          </button>
          <button onClick={handleSave} className="px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
            <Check className="w-4 h-4" />
            Save Rules
          </button>
        </div>
      </div>
    </div>
  );
}