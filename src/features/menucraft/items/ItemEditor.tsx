import { 
  ChevronRight, 
  Save, 
  Upload, 
  Plus, 
  Trash2, 
  Check,
  AlertCircle,
  Image as ImageIcon,
  DollarSign,
  Settings,
  Eye,
  Clock,
  Package,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface ItemEditorProps {
  itemId?: string;
  menuId?: string;
  categoryId?: string;
  outletScope?: string;
  onBack: () => void;
  onSaved?: (itemId: string) => void;
}

interface ItemData {
  id: string;
  name: string;
  localName: string;
  station: string;
  basePrice: number | null;
  status: 'draft' | 'active' | 'hidden';
  channels: {
    pos: boolean;
    qr: boolean;
    delivery: boolean;
    aggregator: boolean;
  };
  description: string;
  category: string;
  tags: string[];
  dietaryTags: string[];
}

export default function ItemEditor({ itemId, menuId, categoryId, outletScope, onBack, onSaved }: ItemEditorProps) {
  const [activeTab, setActiveTab] = useState('basics');
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  // Item data
  const [itemData, setItemData] = useState<ItemData>({
    id: itemId || `draft-${Date.now()}`,
    name: '',
    localName: '',
    station: 'Kitchen',
    basePrice: null,
    status: 'draft',
    channels: {
      pos: true,
      qr: true,
      delivery: true,
      aggregator: false
    },
    description: '',
    category: categoryId || '',
    tags: [],
    dietaryTags: []
  });

  // Auto-save timer
  useEffect(() => {
    if (hasUnsavedChanges && itemData.name.trim() !== '') {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [itemData, hasUnsavedChanges]);

  const handleAutoSave = async () => {
    setSaveState('saving');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Auto-saving item:', itemData);
    setSaveState('saved');
    setHasUnsavedChanges(false);
  };

  const updateField = (field: keyof ItemData, value: any) => {
    setItemData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
    setSaveState('unsaved');
  };

  const handleSaveDraft = async () => {
    setSaveState('saving');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Saving draft:', itemData);
    setSaveState('saved');
    setHasUnsavedChanges(false);
    if (onSaved) {
      onSaved(itemData.id);
    }
    onBack();
  };

  const handleBackClick = () => {
    if (hasUnsavedChanges && saveState === 'unsaved') {
      setShowUnsavedModal(true);
    } else {
      onBack();
    }
  };

  const isValid = itemData.name.trim() !== '' && itemData.station !== '' && itemData.basePrice !== null && itemData.basePrice > 0;

  return (
    <div className="flex flex-col h-dvh bg-dd-bg">
      {/* Header/TopBar */}
      <header className="bg-white border-b border-dd-border h-16 flex-shrink-0">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm min-w-0">
            <button 
              onClick={handleBackClick}
              className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden"
            >
              Console
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <button 
              onClick={handleBackClick}
              className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden"
            >
              MenuCraft
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <span className="text-dd-text font-medium truncate">
              {itemData.name || 'New Item'}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Save State */}
            <div className="flex items-center gap-2">
              {saveState === 'saving' && (
                <span className="text-sm text-dd-muted flex items-center gap-1">
                  <div className="w-3 h-3 border-2 border-dd-saffron border-t-transparent rounded-full animate-spin" />
                  Saving...
                </span>
              )}
              {saveState === 'saved' && (
                <span className="text-sm text-dd-success flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Saved
                </span>
              )}
              {saveState === 'unsaved' && (
                <span className="text-sm text-dd-warning">Unsaved changes</span>
              )}
            </div>

            <button 
              onClick={handleBackClick}
              className="px-4 py-2 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium whitespace-nowrap"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveDraft}
              className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button 
              disabled={!isValid}
              className={`whitespace-nowrap px-4 py-2 text-sm rounded-lg transition-colors font-medium flex items-center gap-2 ${
                isValid
                  ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover'
                  : 'bg-gray-200 text-dd-muted cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              Publish
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <div className="flex-1 flex flex-col xl:flex-row gap-4 p-4 overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Preview */}
        <div className="w-full xl:w-80 flex flex-col gap-3 overflow-y-auto flex-shrink-0">
          {/* Card/ImageUpload */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Item Image</h3>
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-dd-border cursor-pointer hover:border-dd-saffron transition-colors">
              <ImageIcon className="w-12 h-12 text-dd-muted mb-2" />
              <p className="text-sm text-dd-muted mb-1">Drop image here or click</p>
              <p className="text-xs text-dd-muted">Recommended: 1200x1200px</p>
            </div>
            <button className="w-full mt-3 px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              Upload Image
            </button>
          </div>

          {/* Card/QuickCreate */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Quick Setup</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted font-medium mb-1">Station</label>
                <select
                  value={itemData.station}
                  onChange={(e) => updateField('station', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="Kitchen">Kitchen</option>
                  <option value="Bar">Bar</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Grill">Grill</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-dd-muted font-medium mb-1">Base Price (AED)</label>
                <input
                  type="number"
                  value={itemData.basePrice || ''}
                  onChange={(e) => updateField('basePrice', e.target.value ? Number(e.target.value) : null)}
                  placeholder="0.00"
                  step="0.50"
                  min="0"
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <div className="text-sm text-dd-text font-medium">Active</div>
                  <div className="text-xs text-dd-muted">Visible to customers</div>
                </div>
                <button
                  onClick={() => updateField('status', itemData.status === 'active' ? 'draft' : 'active')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    itemData.status === 'active' ? 'bg-dd-saffron' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    itemData.status === 'active' ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* Card/Status */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Status</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Item ID</span>
                <span className="text-sm text-dd-text font-mono">{itemData.id.slice(0, 8)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Status</span>
                <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${
                  itemData.status === 'active' ? 'bg-dd-success/10 text-dd-success' :
                  itemData.status === 'draft' ? 'bg-dd-warning/10 text-dd-warning' :
                  'bg-gray-100 text-dd-muted'
                }`}>
                  {itemData.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Category</span>
                <span className="text-sm text-dd-text">{itemData.category || 'Unassigned'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center/Editor */}
        <div className="flex-none xl:flex-1 flex flex-col gap-3 xl:overflow-hidden min-w-0">
          {/* Tabs */}
          <div className="bg-white rounded-xl border border-dd-border">
            <div className="flex items-center border-b border-dd-border px-4 overflow-x-auto">
              {[
                { id: 'basics', label: 'Basics', icon: Package },
                { id: 'pricing', label: 'Pricing', icon: DollarSign },
                { id: 'modifiers', label: 'Modifiers', icon: Settings },
                { id: 'visibility', label: 'Visibility', icon: Eye },
                { id: 'schedule', label: 'Schedule', icon: Clock }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-dd-saffron text-dd-saffron'
                      : 'border-transparent text-dd-muted hover:text-dd-text'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Tab/Basics */}
            {activeTab === 'basics' && (
              <div className="space-y-4">
                {/* Card/Basics */}
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Basic Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">
                        Item Name <span className="text-dd-danger">*</span>
                      </label>
                      <input
                        type="text"
                        value={itemData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g., Margherita Pizza"
                        className={`w-full px-3 py-2 bg-gray-50 border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron ${
                          itemData.name.trim() === '' ? 'border-dd-danger' : 'border-dd-border'
                        }`}
                      />
                      {itemData.name.trim() === '' && (
                        <p className="text-xs text-dd-danger mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Item name is required
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">
                        Local Name <span className="text-dd-muted">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={itemData.localName}
                        onChange={(e) => updateField('localName', e.target.value)}
                        placeholder="e.g., بيتزا مارجريتا"
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Description</label>
                      <textarea
                        value={itemData.description}
                        onChange={(e) => updateField('description', e.target.value)}
                        placeholder="Describe your item..."
                        rows={4}
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Category</label>
                      <select
                        value={itemData.category}
                        onChange={(e) => updateField('category', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value="">Unassigned</option>
                        <option value="Starters">Starters</option>
                        <option value="Mains">Mains</option>
                        <option value="Beverages">Beverages</option>
                        <option value="Desserts">Desserts</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">
                        Kitchen Station <span className="text-dd-danger">*</span>
                      </label>
                      <select
                        value={itemData.station}
                        onChange={(e) => updateField('station', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value="Kitchen">Kitchen</option>
                        <option value="Bar">Bar</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Grill">Grill</option>
                        <option value="Salad">Salad Station</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card/Tags */}
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Tags & Labels</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Dietary Tags</label>
                      <div className="flex flex-wrap gap-2">
                        {['Vegetarian', 'Vegan', 'Gluten Free', 'Halal', 'Spicy', 'Dairy Free'].map((tag) => (
                          <button
                            key={tag}
                            onClick={() => {
                              const newTags = itemData.dietaryTags.includes(tag)
                                ? itemData.dietaryTags.filter(t => t !== tag)
                                : [...itemData.dietaryTags, tag];
                              updateField('dietaryTags', newTags);
                            }}
                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                              itemData.dietaryTags.includes(tag)
                                ? 'bg-dd-saffron text-dd-navy'
                                : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">Custom Tags</label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {itemData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-dd-info/10 text-dd-info rounded-lg text-sm font-medium flex items-center gap-2"
                          >
                            {tag}
                            <button
                              onClick={() => {
                                const newTags = itemData.tags.filter((_, i) => i !== index);
                                updateField('tags', newTags);
                              }}
                              className="hover:text-dd-danger"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <input
                        type="text"
                        placeholder="Type and press Enter"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            updateField('tags', [...itemData.tags, e.currentTarget.value.trim()]);
                            e.currentTarget.value = '';
                          }
                        }}
                        className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Pricing */}
            {activeTab === 'pricing' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Base Pricing</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-dd-text font-medium mb-2">
                        Base Price (AED) <span className="text-dd-danger">*</span>
                      </label>
                      <input
                        type="number"
                        value={itemData.basePrice || ''}
                        onChange={(e) => updateField('basePrice', e.target.value ? Number(e.target.value) : null)}
                        placeholder="0.00"
                        step="0.50"
                        min="0"
                        className={`w-full px-3 py-2 bg-gray-50 border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron ${
                          itemData.basePrice === null || itemData.basePrice <= 0 ? 'border-dd-danger' : 'border-dd-border'
                        }`}
                      />
                      {(itemData.basePrice === null || itemData.basePrice <= 0) && (
                        <p className="text-xs text-dd-danger mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Base price is required
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Channel Pricing</h3>
                  <p className="text-sm text-dd-muted mb-4">Override base price for specific channels</p>
                  <div className="space-y-3">
                    {['POS', 'QR Menu', 'Delivery', 'Aggregator'].map((channel) => (
                      <div key={channel} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <span className="flex-1 text-sm text-dd-text font-medium min-w-0">{channel}</span>
                        <input
                          type="number"
                          placeholder="Same as base"
                          step="0.50"
                          className="w-32 px-3 py-1.5 bg-white border border-dd-border rounded text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Modifiers */}
            {activeTab === 'modifiers' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-dd-text font-semibold">Attached Modifier Groups</h3>
                    <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium text-sm flex items-center gap-2 whitespace-nowrap">
                      <Plus className="w-4 h-4" />
                      Attach Group
                    </button>
                  </div>
                  <div className="text-center py-12">
                    <Settings className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
                    <p className="text-sm text-dd-muted mb-1">No modifier groups attached</p>
                    <p className="text-xs text-dd-muted">Add size options, toppings, or customizations</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Visibility */}
            {activeTab === 'visibility' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Channel Visibility</h3>
                  <p className="text-sm text-dd-muted mb-4">Control where this item appears</p>
                  <div className="space-y-3">
                    {Object.entries(itemData.channels).map(([channel, enabled]) => (
                      <label key={channel} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={(e) => updateField('channels', { ...itemData.channels, [channel]: e.target.checked })}
                            className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                          />
                          <div>
                            <div className="text-sm text-dd-text font-medium capitalize">
                              Show on {channel === 'pos' ? 'POS' : channel === 'qr' ? 'QR Menu' : channel}
                            </div>
                            <div className="text-xs text-dd-muted">
                              {channel === 'pos' && 'ServePOS terminals'}
                              {channel === 'qr' && 'Digital QR ordering'}
                              {channel === 'delivery' && 'Direct delivery orders'}
                              {channel === 'aggregator' && 'Talabat, Deliveroo, Zomato'}
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Schedule */}
            {activeTab === 'schedule' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-semibold mb-4">Availability Schedule</h3>
                  <div className="text-center py-12">
                    <Clock className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
                    <p className="text-sm text-dd-muted mb-1">Always available</p>
                    <p className="text-xs text-dd-muted">Configure time-based availability if needed</p>
                    <button className="mt-3 px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium whitespace-nowrap">
                      Add Schedule
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RightPanel/Validation */}
        <div className="w-full xl:w-80 flex flex-col gap-3 overflow-y-auto flex-shrink-0">
          {/* Card/Validation */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Validation</h3>
            
            <div className="space-y-2">
              {itemData.name.trim() === '' && (
                <div className="flex items-start gap-2 p-2 bg-dd-danger/5 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dd-text font-medium">Item name required</p>
                    <p className="text-xs text-dd-muted">Add a unique item name</p>
                  </div>
                </div>
              )}

              {(itemData.basePrice === null || itemData.basePrice <= 0) && (
                <div className="flex items-start gap-2 p-2 bg-dd-danger/5 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dd-text font-medium">Base price required</p>
                    <p className="text-xs text-dd-muted">Set a valid price for this item</p>
                  </div>
                </div>
              )}

              {itemData.channels.qr && !itemData.description && (
                <div className="flex items-start gap-2 p-2 bg-dd-warning/5 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dd-text font-medium">Missing description</p>
                    <p className="text-xs text-dd-muted">QR menu works better with descriptions</p>
                  </div>
                </div>
              )}

              {isValid && (
                <div className="flex items-start gap-2 p-2 bg-dd-success/5 rounded-lg">
                  <Check className="w-4 h-4 text-dd-success flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dd-text font-medium">Ready to publish</p>
                    <p className="text-xs text-dd-muted">All required fields are complete</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card/Tips */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Tips</h3>
            <div className="space-y-2 text-sm text-dd-muted">
              <p>• Add high-quality images for better sales</p>
              <p>• Use dietary tags for filtering</p>
              <p>• Attach modifiers for customization</p>
              <p>• Set channel-specific prices if needed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Unsaved Changes Modal */}
      {showUnsavedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowUnsavedModal(false)} />
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Unsaved Changes</h2>
              <p className="text-sm text-dd-muted mt-1">You have unsaved changes. What would you like to do?</p>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  setShowUnsavedModal(false);
                  handleSaveDraft();
                }}
                className="w-full px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium"
              >
                Save and Exit
              </button>
              <button
                onClick={() => {
                  setShowUnsavedModal(false);
                  setHasUnsavedChanges(false);
                  onBack();
                }}
                className="w-full px-6 py-2.5 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Discard Changes
              </button>
              <button
                onClick={() => setShowUnsavedModal(false)}
                className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Keep Editing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
