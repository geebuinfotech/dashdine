import { X, Search, Plus, Check, Eye } from 'lucide-react';
import { useState } from 'react';

interface ModifierGroup {
  id: string;
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  options: Array<{
    id: string;
    name: string;
    priceDelta: number;
  }>;
}

const mockModifierGroups: ModifierGroup[] = [
  {
    id: '1',
    name: 'Choose Size',
    required: true,
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: '1', name: 'Regular', priceDelta: 0 },
      { id: '2', name: 'Large', priceDelta: 3 },
      { id: '3', name: 'Extra Large', priceDelta: 6 }
    ]
  },
  {
    id: '2',
    name: 'Add Toppings',
    required: false,
    minSelect: 0,
    maxSelect: 3,
    options: [
      { id: '4', name: 'Extra Cheese', priceDelta: 2 },
      { id: '5', name: 'Bacon', priceDelta: 4 },
      { id: '6', name: 'Mushrooms', priceDelta: 3 },
      { id: '7', name: 'Olives', priceDelta: 2 },
      { id: '8', name: 'Jalapeños', priceDelta: 2 },
      { id: '9', name: 'Avocado', priceDelta: 5 }
    ]
  },
  {
    id: '3',
    name: 'Cooking Level',
    required: true,
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: '10', name: 'Rare', priceDelta: 0 },
      { id: '11', name: 'Medium', priceDelta: 0 },
      { id: '12', name: 'Well Done', priceDelta: 0 }
    ]
  },
  {
    id: '4',
    name: 'Add Sauce',
    required: false,
    minSelect: 0,
    maxSelect: 2,
    options: [
      { id: '13', name: 'Ketchup', priceDelta: 0 },
      { id: '14', name: 'Mayo', priceDelta: 0 },
      { id: '15', name: 'BBQ Sauce', priceDelta: 1 },
      { id: '16', name: 'Hot Sauce', priceDelta: 1 }
    ]
  }
];

interface AttachModifierGroupModalProps {
  onClose: () => void;
  onAttach: (groupIds: string[], enableSmartDefaults: boolean) => void;
  onCreateNew: () => void;
}

export default function AttachModifierGroupModal({ onClose, onAttach, onCreateNew }: AttachModifierGroupModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [previewGroup, setPreviewGroup] = useState<ModifierGroup | null>(null);
  const [enableSmartDefaults, setEnableSmartDefaults] = useState(true);

  const filteredGroups = mockModifierGroups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleGroup = (groupId: string) => {
    setSelectedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const handleAttach = () => {
    onAttach(selectedGroups, enableSmartDefaults);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl text-dd-text font-bold mb-2">Attach Modifier Groups</h2>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 flex flex-col xl:flex-row gap-4 p-4 sm:p-6 overflow-y-auto xl:overflow-hidden">
          {/* Left/GroupsList */}
          <div className="flex-none xl:flex-1 flex flex-col gap-3 xl:overflow-y-auto min-w-0">
            <div className="bg-white rounded-xl border border-dd-border">
              <div className="p-4 border-b border-dd-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-dd-text font-semibold">Available Groups</h3>
                  <span className="px-2 py-1 bg-dd-saffron/10 text-dd-saffron rounded-lg text-xs font-medium whitespace-nowrap">
                    {selectedGroups.length} selected
                  </span>
                </div>
              </div>

              <div className="divide-y divide-dd-border">
                {filteredGroups.map((group) => (
                  <div
                    key={group.id}
                    className={`p-4 transition-colors ${
                      selectedGroups.includes(group.id) ? 'bg-dd-saffron/5' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={selectedGroups.includes(group.id)}
                        onChange={() => toggleGroup(group.id)}
                        className="mt-1 w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 max-sm:flex-wrap">
                          <h4 className="font-medium text-dd-text">{group.name}</h4>
                          {group.required ? (
                            <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                              Required
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                              Optional
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-dd-muted">
                          {group.required ? 'Pick' : 'Up to'} {group.maxSelect} • {group.options.length} options
                        </p>
                      </div>
                      <button
                        onClick={() => setPreviewGroup(group)}
                        className="p-2 text-dd-muted hover:text-dd-saffron hover:bg-dd-saffron/10 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right/Preview */}
          <div className="w-full xl:w-[360px] flex-shrink-0 space-y-3">
            {/* Card/GroupPreview */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-semibold mb-3">Preview</h3>
              
              {previewGroup ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium text-dd-text">{previewGroup.name}</h4>
                      {previewGroup.required ? (
                        <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                          Required
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                          Optional
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-dd-muted">
                      {previewGroup.required ? 'Pick' : 'Choose up to'} {previewGroup.maxSelect}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-dd-border">
                    <h5 className="text-sm text-dd-text font-medium mb-2">Options</h5>
                    <div className="space-y-2">
                      {previewGroup.options.map((option) => (
                        <div
                          key={option.id}
                          className="flex items-center justify-between p-2 rounded-lg bg-gray-50"
                        >
                          <span className="text-sm text-dd-text">{option.name}</span>
                          <span className="text-sm text-dd-muted">
                            {option.priceDelta > 0 ? `+${option.priceDelta.toFixed(2)}` : '+0'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Eye className="w-8 h-8 text-dd-muted mx-auto mb-2 opacity-50" />
                  <p className="text-sm text-dd-muted">Click preview icon to see group details</p>
                </div>
              )}
            </div>

            {/* Card/SmartDefaults */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-semibold mb-3">Smart Defaults</h3>
              <label className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer">
                <div>
                  <div className="text-sm text-dd-text font-medium">Enable smart defaults</div>
                  <div className="text-xs text-dd-muted">Auto-select common required options</div>
                </div>
                <button
                  onClick={() => setEnableSmartDefaults(!enableSmartDefaults)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    enableSmartDefaults ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    enableSmartDefaults ? 'translate-x-6' : 'translate-x-1'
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
            onClick={onCreateNew}
            className="px-6 py-2 bg-white border border-dd-border text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Group
          </button>
          <button
            onClick={handleAttach}
            disabled={selectedGroups.length === 0}
            className={`whitespace-nowrap flex-1 px-8 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              selectedGroups.length > 0
                ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Attach Selected ({selectedGroups.length})
          </button>
        </div>
      </div>
    </div>
  );
}
