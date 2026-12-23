import { X, Plus, Trash2, Check } from 'lucide-react';
import { useState } from 'react';

interface ModifierOption {
  id: string;
  name: string;
  priceDelta: number;
  isDefault: boolean;
}

interface NewModifierGroupModalProps {
  onClose: () => void;
  onSave: (groupData: any) => void;
}

export default function NewModifierGroupModal({ onClose, onSave }: NewModifierGroupModalProps) {
  const [groupName, setGroupName] = useState('');
  const [requiredOptional, setRequiredOptional] = useState<'required' | 'optional'>('required');
  const [minSelect, setMinSelect] = useState(1);
  const [maxSelect, setMaxSelect] = useState(1);
  const [options, setOptions] = useState<ModifierOption[]>([
    { id: '1', name: '', priceDelta: 0, isDefault: false }
  ]);
  const [freeUpToN, setFreeUpToN] = useState(false);
  const [freeCount, setFreeCount] = useState(1);
  const [replaceOnly, setReplaceOnly] = useState(false);
  const [smartDefaults, setSmartDefaults] = useState(true);

  const addOption = () => {
    setOptions([
      ...options,
      { id: Date.now().toString(), name: '', priceDelta: 0, isDefault: false }
    ]);
  };

  const removeOption = (id: string) => {
    if (options.length > 1) {
      setOptions(options.filter(opt => opt.id !== id));
    }
  };

  const updateOption = (id: string, field: keyof ModifierOption, value: any) => {
    setOptions(options.map(opt =>
      opt.id === id ? { ...opt, [field]: value } : opt
    ));
  };

  const handleSubmit = () => {
    const groupData = {
      name: groupName,
      required: requiredOptional === 'required',
      minSelect,
      maxSelect,
      options: options.filter(opt => opt.name.trim() !== ''),
      freeUpToN,
      freeCount,
      replaceOnly,
      smartDefaults
    };
    onSave(groupData);
    onClose();
  };

  const isValid = groupName.trim() !== '' && options.some(opt => opt.name.trim() !== '');

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-start justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">New Modifier Group</h2>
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
                  Group Name <span className="text-dd-danger">*</span>
                </label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="e.g., Choose Size, Add Toppings"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-text font-medium mb-2">Selection Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      requiredOptional === 'required'
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="requiredOptional"
                      checked={requiredOptional === 'required'}
                      onChange={() => setRequiredOptional('required')}
                      className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <div className="text-sm text-dd-text font-medium">Required</div>
                  </label>

                  <label
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      requiredOptional === 'optional'
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="requiredOptional"
                      checked={requiredOptional === 'optional'}
                      onChange={() => setRequiredOptional('optional')}
                      className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <div className="text-sm text-dd-text font-medium">Optional</div>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Min Select</label>
                  <input
                    type="number"
                    value={minSelect}
                    onChange={(e) => setMinSelect(Number(e.target.value))}
                    min={requiredOptional === 'required' ? 1 : 0}
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Max Select</label>
                  <input
                    type="number"
                    value={maxSelect}
                    onChange={(e) => setMaxSelect(Number(e.target.value))}
                    min={minSelect}
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card/Options */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-semibold">Options</h3>
              <button
                onClick={addOption}
                className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron hover:bg-dd-saffron hover:text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Option
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead className="bg-gray-50 border-b border-dd-border">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                      Option Name
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                      Price Delta
                    </th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-dd-muted uppercase tracking-wider">
                      Default
                    </th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-dd-muted uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dd-border">
                  {options.map((option) => (
                    <tr key={option.id}>
                      <td className="px-3 py-2">
                        <input
                          type="text"
                          value={option.name}
                          onChange={(e) => updateOption(option.id, 'name', e.target.value)}
                          placeholder="Option name"
                          className="w-full px-2 py-1.5 bg-gray-50 border border-dd-border rounded text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          value={option.priceDelta}
                          onChange={(e) => updateOption(option.id, 'priceDelta', Number(e.target.value))}
                          step="0.5"
                          className="w-full px-2 py-1.5 bg-gray-50 border border-dd-border rounded text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </td>
                      <td className="px-3 py-2 text-center">
                        <input
                          type="checkbox"
                          checked={option.isDefault}
                          onChange={(e) => updateOption(option.id, 'isDefault', e.target.checked)}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                        />
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          onClick={() => removeOption(option.id)}
                          disabled={options.length === 1}
                          className={`p-1.5 rounded transition-colors ${
                            options.length === 1
                              ? 'text-dd-muted cursor-not-allowed opacity-50'
                              : 'text-dd-danger hover:bg-dd-danger/10'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card/Advanced */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Advanced Rules</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Free up to N</div>
                  <div className="text-xs text-dd-muted">First N options are free</div>
                </div>
                <button
                  onClick={() => setFreeUpToN(!freeUpToN)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    freeUpToN ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    freeUpToN ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </label>

              {freeUpToN && (
                <div className="ml-3">
                  <label className="block text-sm text-dd-text font-medium mb-2">Free Count</label>
                  <input
                    type="number"
                    value={freeCount}
                    onChange={(e) => setFreeCount(Number(e.target.value))}
                    min={1}
                    max={maxSelect}
                    className="w-32 px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              )}

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Replace only</div>
                  <div className="text-xs text-dd-muted">Options replace instead of add</div>
                </div>
                <button
                  onClick={() => setReplaceOnly(!replaceOnly)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    replaceOnly ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    replaceOnly ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Smart defaults</div>
                  <div className="text-xs text-dd-muted">Auto-select common options</div>
                </div>
                <button
                  onClick={() => setSmartDefaults(!smartDefaults)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    smartDefaults ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    smartDefaults ? 'translate-x-6' : 'translate-x-1'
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
            onClick={handleSubmit}
            disabled={!isValid}
            className={`whitespace-nowrap flex-1 px-8 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              isValid
                ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Create and Attach
          </button>
        </div>
      </div>
    </div>
  );
}
