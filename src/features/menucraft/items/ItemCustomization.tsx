import { Plus, GripVertical, Trash2, ChefHat, Coffee, Check, AlertCircle, Printer, Monitor } from 'lucide-react';
import { useState } from 'react';
import EditModifierRulesModal from '../modals/EditModifierRulesModal';
import AttachModifierGroupModal from '../modals/AttachModifierGroupModal';
import NewModifierGroupModal from '../modals/NewModifierGroupModal';

interface ItemCustomizationProps {
  itemData: any;
  onUpdate: (field: string, value: any) => void;
}

interface ModifierOption {
  id: string;
  name: string;
  priceDelta: number;
  isDefault: boolean;
  active: boolean;
}

interface ModifierGroup {
  id: string;
  name: string;
  type: 'required' | 'optional';
  rule: string;
  defaultOption: string | null;
  minSelection: number;
  maxSelection: number;
  freeCount: number;
  options: ModifierOption[];
  sortOrder: number;
}

export default function ItemCustomization({ itemData, onUpdate }: ItemCustomizationProps) {
  const [showEditRulesModal, setShowEditRulesModal] = useState(false);
  const [showAttachModifierModal, setShowAttachModifierModal] = useState(false);
  const [showNewModifierModal, setShowNewModifierModal] = useState(false);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number>(0);
  const [previewMode, setPreviewMode] = useState('ServePOS');

  // Settings
  const [printModifiersOnKOT, setPrintModifiersOnKOT] = useState(true);
  const [sendModifiersToKDS, setSendModifiersToKDS] = useState(true);
  const [groupNotesAllowed, setGroupNotesAllowed] = useState(false);
  const [forceModifiersFirst, setForceModifiersFirst] = useState(false);

  // Modifier Groups State (cooking + toppings only)
  const [modifierGroups, setModifierGroups] = useState<ModifierGroup[]>([
    {
      id: '1',
      name: 'Cooking Level',
      type: 'required',
      rule: 'Required • Pick 1',
      defaultOption: 'Medium',
      minSelection: 1,
      maxSelection: 1,
      freeCount: 0,
      sortOrder: 1,
      options: [
        { id: '1', name: 'Rare', priceDelta: 0, isDefault: false, active: true },
        { id: '2', name: 'Medium Rare', priceDelta: 0, isDefault: false, active: true },
        { id: '3', name: 'Medium', priceDelta: 0, isDefault: true, active: true },
        { id: '4', name: 'Well Done', priceDelta: 0, isDefault: false, active: true }
      ]
    },
    {
      id: '2',
      name: 'Toppings',
      type: 'optional',
      rule: 'Optional • Max 3 • Free 1',
      defaultOption: null,
      minSelection: 0,
      maxSelection: 3,
      freeCount: 1,
      sortOrder: 2,
      options: [
        { id: '1', name: 'Extra Cheese', priceDelta: 2, isDefault: false, active: true },
        { id: '2', name: 'Mushrooms', priceDelta: 1.5, isDefault: false, active: true },
        { id: '3', name: 'Olives', priceDelta: 1, isDefault: false, active: true },
        { id: '4', name: 'Peppers', priceDelta: 1, isDefault: false, active: true },
        { id: '5', name: 'Onions', priceDelta: 0.5, isDefault: false, active: true }
      ]
    }
  ]);

  // Quick Add Presets
  const quickPresets = [
    {
      id: 'cooking',
      icon: ChefHat,
      title: 'Cooking Preference',
      subtitle: 'Required • Pick 1',
      color: 'from-orange-500 to-orange-600',
      template: {
        name: 'Cooking Level',
        type: 'required' as const,
        rule: 'Required • Pick 1',
        defaultOption: 'Medium',
        minSelection: 1,
        maxSelection: 1,
        freeCount: 0,
        options: [
          { id: '1', name: 'Rare', priceDelta: 0, isDefault: false, active: true },
          { id: '2', name: 'Medium Rare', priceDelta: 0, isDefault: false, active: true },
          { id: '3', name: 'Medium', priceDelta: 0, isDefault: true, active: true },
          { id: '4', name: 'Well Done', priceDelta: 0, isDefault: false, active: true }
        ]
      }
    },
    {
      id: 'toppings',
      icon: Coffee,
      title: 'Toppings',
      subtitle: 'Optional • Max 3',
      color: 'from-green-500 to-green-600',
      template: {
        name: 'Toppings',
        type: 'optional' as const,
        rule: 'Optional • Max 3 • Free 1',
        defaultOption: null,
        minSelection: 0,
        maxSelection: 3,
        freeCount: 1,
        options: [
          { id: '1', name: 'Extra Cheese', priceDelta: 2, isDefault: false, active: true },
          { id: '2', name: 'Mushrooms', priceDelta: 1.5, isDefault: false, active: true },
          { id: '3', name: 'Olives', priceDelta: 1, isDefault: false, active: true }
        ]
      }
    }
  ];

  const handleAddPreset = (presetId: string) => {
    const preset = quickPresets.find(p => p.id === presetId);
    if (!preset) return;

    const newGroup: ModifierGroup = {
      ...preset.template,
      id: Date.now().toString(),
      sortOrder: modifierGroups.length + 1
    };

    setModifierGroups([...modifierGroups, newGroup]);
  };

  const handleRemoveGroup = (index: number) => {
    setModifierGroups(modifierGroups.filter((_, i) => i !== index));
  };

  const handleEditRules = (index: number) => {
    setSelectedGroupIndex(index);
    setShowEditRulesModal(true);
  };

  const handleSaveRules = (rules: any) => {
    const updatedGroups = [...modifierGroups];
    updatedGroups[selectedGroupIndex] = {
      ...updatedGroups[selectedGroupIndex],
      type: rules.selectionType,
      minSelection: rules.minSelection,
      maxSelection: rules.maxSelection,
      freeCount: rules.freeCount,
      defaultOption: rules.defaultOption,
      rule: generateRuleText(rules)
    };
    setModifierGroups(updatedGroups);
    setShowEditRulesModal(false);
  };

  const generateRuleText = (rules: any) => {
    let text = rules.selectionType === 'required' ? 'Required' : 'Optional';
    if (rules.minSelection > 0 || rules.maxSelection > 0) {
      if (rules.minSelection === rules.maxSelection && rules.minSelection > 0) {
        text += ` • Pick ${rules.minSelection}`;
      } else {
        if (rules.minSelection > 0) text += ` • Min ${rules.minSelection}`;
        if (rules.maxSelection > 0) text += ` • Max ${rules.maxSelection}`;
      }
    }
    if (rules.freeCount > 0) {
      text += ` • Free ${rules.freeCount}`;
    }
    return text;
  };

  const handleAttachGroups = (groupIds: string[], enableSmartDefaults: boolean) => {
    // In production, fetch groups from library by IDs
    console.log('Attaching groups:', groupIds, 'Smart defaults:', enableSmartDefaults);
    setShowAttachModifierModal(false);
  };

  const handleCreateNewGroup = (group: any) => {
    const newGroup: ModifierGroup = {
      ...group,
      id: Date.now().toString(),
      sortOrder: modifierGroups.length + 1
    };
    setModifierGroups([...modifierGroups, newGroup]);
    setShowNewModifierModal(false);
  };

  const selectedGroup = modifierGroups[selectedGroupIndex];

  return (
    <div className="space-y-6">
      {/* Quick Add Presets */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <h3 className="text-dd-text font-semibold mb-4">Quick Add</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {quickPresets.map((preset) => (
            <div 
              key={preset.id} 
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-dd-border hover:border-dd-saffron transition-all group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${preset.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <preset.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-dd-text font-semibold mb-1">{preset.title}</h4>
              <p className="text-xs text-dd-muted mb-3">{preset.subtitle}</p>
              <button 
                onClick={() => handleAddPreset(preset.id)}
                className="w-full px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Add Preset
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2 p-3 bg-dd-info/5 rounded-lg border border-dd-info/20">
          <AlertCircle className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
          <p className="text-sm text-dd-muted">Presets create editable groups for this item.</p>
        </div>
      </div>

      {/* Attached Modifier Groups */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text font-semibold text-lg">Modifier Groups</h3>
          <div className="flex gap-2 max-2xl:flex-wrap">
            <button 
              onClick={() => setShowAttachModifierModal(true)}
              className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Attach Group
            </button>
            <button 
              onClick={() => setShowNewModifierModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy text-sm rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Group
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {modifierGroups.map((group, index) => (
            <div key={group.id} className="bg-gray-50 rounded-xl border border-dd-border p-4">
              <div className="flex items-center gap-3 max-sm:flex-wrap">
                <GripVertical className="w-5 h-5 text-dd-muted cursor-move" />
                <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
                  <h4 className="text-dd-text font-semibold">{group.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${group.type === 'required' ? 'bg-dd-danger/10 text-dd-danger' : 'bg-dd-info/10 text-dd-info'}`}>
                      {group.rule}
                    </span>
                    {group.defaultOption && (
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded text-xs font-medium whitespace-nowrap">
                        Default: {group.defaultOption}
                      </span>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => handleEditRules(index)}
                  className="text-sm text-dd-saffron hover:text-dd-saffron-hover font-medium"
                >
                  Edit Rules
                </button>
                <button 
                  onClick={() => handleRemoveGroup(index)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-dd-danger" />
                </button>
              </div>
            </div>
          ))}

          {modifierGroups.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-dd-border">
              <ChefHat className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
              <h4 className="text-dd-text font-semibold mb-2">No modifier groups</h4>
              <p className="text-sm text-dd-muted mb-4">Add cooking preferences or toppings to customize orders</p>
              <button 
                onClick={() => handleAddPreset('cooking')}
                className="px-5 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium whitespace-nowrap"
              >
                Add Your First Modifier
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Group Options Peek */}
      {selectedGroup && (
        <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
          <h3 className="text-dd-text font-semibold text-lg mb-4">Options — {selectedGroup.name}</h3>
          <div className="space-y-2 mb-4">
            {selectedGroup.options.map((option) => (
              <div key={option.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-dd-text font-medium">{option.name}</span>
                  {option.isDefault && (
                    <span className="px-2 py-0.5 bg-dd-saffron/10 text-dd-saffron rounded text-xs font-semibold whitespace-nowrap">
                      Default
                    </span>
                  )}
                </div>
                <span className={`text-sm font-medium ${option.priceDelta > 0 ? 'text-dd-success' : 'text-dd-muted'}`}>
                  {option.priceDelta > 0 ? '+' : ''}{option.priceDelta.toFixed(2)} AED
                </span>
              </div>
            ))}
          </div>
          <button className="w-full px-4 py-2 bg-white border border-dd-border text-sm text-dd-saffron rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Open Full Group Editor
          </button>
        </div>
      )}

      {/* ServePOS Preview */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text font-semibold">ServePOS Preview</h3>
          <select
            value={previewMode}
            onChange={(e) => setPreviewMode(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
          >
            <option value="ServePOS">ServePOS</option>
            <option value="QR">QR Menu</option>
          </select>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4 sm:p-6 min-h-[320px] flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-4 sm:p-6">
            <h4 className="text-lg text-dd-text font-bold mb-1">{itemData.name || 'Item Name'}</h4>
            <p className="text-sm text-dd-muted mb-4">AED {itemData.basePrice?.toFixed(2) || '0.00'}</p>
            
            <div className="space-y-4">
              {/* Cooking Level - Required */}
              {modifierGroups.find(g => g.type === 'required') && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text font-semibold">
                      {modifierGroups.find(g => g.type === 'required')?.name}
                    </span>
                    <span className="text-xs text-dd-danger font-medium">Required</span>
                  </div>
                  <select className="w-full px-3 py-2 bg-gray-100 border border-dd-border rounded-lg text-sm text-dd-text">
                    {modifierGroups.find(g => g.type === 'required')?.options.map((opt) => (
                      <option key={opt.id} selected={opt.isDefault}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Toppings - Optional */}
              {modifierGroups.find(g => g.type === 'optional') && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text font-semibold">
                      {modifierGroups.find(g => g.type === 'optional')?.name}
                    </span>
                    <span className="text-xs text-dd-info font-medium">Optional • Max 3</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {modifierGroups.find(g => g.type === 'optional')?.options.slice(0, 4).map((opt) => (
                      <button 
                        key={opt.id}
                        className="px-3 py-2 bg-gray-100 rounded-lg text-xs text-dd-text hover:bg-dd-saffron hover:text-white transition-colors whitespace-nowrap"
                      >
                        {opt.name}
                        {opt.priceDelta > 0 && <span className="ml-1">+{opt.priceDelta}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-dd-border">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-dd-success" />
                <p className="text-sm text-dd-success font-medium">Ready to add to cart</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 p-3 bg-dd-success/5 rounded-lg border border-dd-success/20">
          <Check className="w-4 h-4 text-dd-success flex-shrink-0" />
          <p className="text-sm text-dd-muted">
            {modifierGroups.find(g => g.type === 'required')?.name} required — default set to {modifierGroups.find(g => g.type === 'required')?.defaultOption}.
          </p>
        </div>
      </div>

      {/* Rules & Printing */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-6">
          <Printer className="w-5 h-5 text-dd-muted" />
          <h3 className="text-dd-text font-semibold text-lg">Kitchen & Printing</h3>
        </div>

        <div className="space-y-3">
          <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <div>
              <div className="text-sm text-dd-text font-medium">Print Modifiers on KOT</div>
              <div className="text-xs text-dd-muted">Include modifiers on kitchen order tickets</div>
            </div>
            <input
              type="checkbox"
              checked={printModifiersOnKOT}
              onChange={(e) => setPrintModifiersOnKOT(e.target.checked)}
              className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <div>
              <div className="text-sm text-dd-text font-medium">Send Modifiers to KDS</div>
              <div className="text-xs text-dd-muted">Display modifiers on kitchen display system</div>
            </div>
            <input
              type="checkbox"
              checked={sendModifiersToKDS}
              onChange={(e) => setSendModifiersToKDS(e.target.checked)}
              className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <div>
              <div className="text-sm text-dd-text font-medium">Allow Special Instructions</div>
              <div className="text-xs text-dd-muted">Enable custom note field for this item</div>
            </div>
            <input
              type="checkbox"
              checked={groupNotesAllowed}
              onChange={(e) => setGroupNotesAllowed(e.target.checked)}
              className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <div>
              <div className="text-sm text-dd-text font-medium">Force Modifiers First</div>
              <div className="text-xs text-dd-muted">Show modifiers before adding to cart</div>
            </div>
            <input
              type="checkbox"
              checked={forceModifiersFirst}
              onChange={(e) => setForceModifiersFirst(e.target.checked)}
              className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
            />
          </label>
        </div>
      </div>

      {/* Modals */}
      {showEditRulesModal && selectedGroup && (
        <EditModifierRulesModal
          groupName={selectedGroup.name}
          currentRules={{
            selectionType: selectedGroup.type,
            minSelection: selectedGroup.minSelection,
            maxSelection: selectedGroup.maxSelection,
            freeCount: selectedGroup.freeCount,
            defaultOption: selectedGroup.defaultOption
          }}
          onClose={() => setShowEditRulesModal(false)}
          onSave={handleSaveRules}
        />
      )}

      {showAttachModifierModal && (
        <AttachModifierGroupModal
          onClose={() => setShowAttachModifierModal(false)}
          onAttach={handleAttachGroups}
          onCreateNew={() => {
            setShowAttachModifierModal(false);
            setShowNewModifierModal(true);
          }}
        />
      )}

      {showNewModifierModal && (
        <NewModifierGroupModal
          onClose={() => setShowNewModifierModal(false)}
          onSave={handleCreateNewGroup}
        />
      )}
    </div>
  );
}
