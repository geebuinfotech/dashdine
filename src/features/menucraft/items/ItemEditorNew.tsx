import { 
  ChevronRight, 
  Save, 
  Upload, 
  Plus, 
  Check,
  AlertCircle,
  Image as ImageIcon,
  DollarSign,
  Settings,
  Eye,
  Package,
  X,
  Boxes
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { hasServerLogin } from '../../servepos/lib/posApi';
import { menuApi, type ServerMenuItem, type MenuItemInput } from '../lib/menuApi';
import ItemCustomization from './ItemCustomization';
import AttributesVariants from './AttributesVariants';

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
  serialNumber: number;
  itemCode: string;
  barcode: string;
  name: string;
  localName: string;
  unit: string;
  menuCategory: string;
  menuType: string;
  station: string;
  basePrice: number | null;
  cost: number | null;
  status: 'draft' | 'active' | 'hidden';
  channels: {
    pos: boolean;
    qr: boolean;
    delivery: boolean;
    aggregator: boolean;
  };
  description: string;
  category: string;
  subCategory: string;
  tags: string[];
  dietaryTags: string[];
}

export default function ItemEditor({ itemId, menuId, categoryId, outletScope, onBack, onSaved }: ItemEditorProps) {
  const [activeTab, setActiveTab] = useState('pricing');
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);
  const [showNewSubCategoryModal, setShowNewSubCategoryModal] = useState(false);
  const [showNewMenuCategoryModal, setShowNewMenuCategoryModal] = useState(false);
  const [showNewMenuTypeModal, setShowNewMenuTypeModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newSubCategoryName, setNewSubCategoryName] = useState('');
  const [newSubCategoryParent, setNewSubCategoryParent] = useState('');
  const [newMenuCategoryName, setNewMenuCategoryName] = useState('');
  const [newMenuTypeName, setNewMenuTypeName] = useState('');
  
  // Categories and Sub-categories lists
  const [categories, setCategories] = useState<string[]>(['Starters', 'Mains', 'Beverages', 'Desserts']);
  const [subCategories, setSubCategories] = useState<string[]>(['Hot', 'Cold', 'Grilled', 'Fried', 'Baked']);
  const [menuCategories, setMenuCategories] = useState<string[]>(['Food', 'Beverages', 'Add-ons']);
  const [menuTypes, setMenuTypes] = useState<string[]>(['Breakfast', 'Brunch', 'Lunch', 'Dinner', 'All Day', 'Happy Hour', 'Late Night']);
  
  // Item data
  const [itemData, setItemData] = useState<ItemData>({
    id: itemId || `draft-${Date.now()}`,
    serialNumber: 1,
    itemCode: '',
    barcode: '',
    name: '',
    localName: '',
    unit: 'Piece',
    menuCategory: 'Food',
    menuType: 'All Day',
    station: 'Kitchen',
    basePrice: null,
    cost: null,
    status: 'draft',
    channels: {
      pos: true,
      qr: true,
      delivery: true,
      aggregator: false
    },
    description: '',
    category: categoryId || '',
    subCategory: '',
    tags: [],
    dietaryTags: []
  });

  const serverMode = hasServerLogin();
  const [saveError, setSaveError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const fromServer = (m: ServerMenuItem): ItemData => ({
    id: m.id,
    serialNumber: m.serialNumber,
    itemCode: m.itemCode ?? '',
    barcode: m.barcode ?? '',
    name: m.name,
    localName: m.localName ?? '',
    unit: m.unit,
    menuCategory: m.menuCategory ?? 'Food',
    menuType: m.menuType ?? 'All Day',
    station: m.station,
    basePrice: m.price,
    cost: m.cost,
    status: m.status,
    channels: { pos: m.channelPos, qr: m.channelQr, delivery: m.channelDelivery, aggregator: m.channelAggregator },
    description: m.description ?? '',
    category: m.category,
    subCategory: m.subCategory ?? '',
    tags: m.tags,
    dietaryTags: m.dietaryTags,
  });

  const toInput = (status: ItemData['status']): MenuItemInput => ({
    name: itemData.name.trim(),
    itemCode: itemData.itemCode.trim() || undefined,
    barcode: itemData.barcode,
    localName: itemData.localName,
    description: itemData.description,
    unit: itemData.unit,
    menuType: itemData.menuType,
    menuCategory: itemData.menuCategory,
    category: itemData.category.trim(),
    subCategory: itemData.subCategory,
    station: itemData.station,
    price: itemData.basePrice ?? 0,
    cost: itemData.cost ?? 0,
    status,
    channelPos: itemData.channels.pos,
    channelQr: itemData.channels.qr,
    channelDelivery: itemData.channels.delivery,
    channelAggregator: itemData.channels.aggregator,
    tags: itemData.tags,
    dietaryTags: itemData.dietaryTags,
  });

  // Server accounts: load the real item (edit) or the next serial number and categories (new)
  useEffect(() => {
    if (!serverMode) return;
    let alive = true;
    (async () => {
      try {
        const [cats, all] = await Promise.all([menuApi.categories(), menuApi.items()]);
        if (!alive) return;
        setCategories(cats.map(c => c.name));
        const subs = Array.from(new Set(all.map(i => i.subCategory).filter((x): x is string => !!x)));
        if (subs.length) setSubCategories(prev => Array.from(new Set([...prev, ...subs])));
        if (itemId) {
          const found = all.find(i => i.id === itemId);
          if (found) setItemData(fromServer(found));
        } else {
          const next = all.reduce((mx, i) => Math.max(mx, i.serialNumber), 0) + 1;
          setItemData(prev => ({
            ...prev,
            serialNumber: next,
            category: prev.category
              ? (cats.find(c => c.id === prev.category || c.name === prev.category)?.name ?? '')
              : '',
          }));
        }
      } catch (e) {
        if (alive) setSaveError(e instanceof Error ? e.message : 'Could not load the menu.');
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId, serverMode]);

  // Get next serial number on mount (for new items)
  useEffect(() => {
    if (!serverMode && !itemId) {
      // In production, this would fetch the count of existing items from the database
      // For now, simulate getting the next serial number from localStorage
      const savedItems = localStorage.getItem('menucraft_items_count');
      const nextSerialNumber = savedItems ? parseInt(savedItems) + 1 : 1;
      setItemData(prev => ({ ...prev, serialNumber: nextSerialNumber }));
    }
  }, [itemId]);

  // Auto-save timer
  useEffect(() => {
    if (!serverMode && hasUnsavedChanges && itemData.name.trim() !== '') {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [itemData, hasUnsavedChanges]);

  const handleAutoSave = async () => {
    setSaveState('saving');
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

  const persist = async (status: ItemData['status']) => {
    if (serverMode) {
      if (!isValid || itemData.category.trim() === '') {
        setSaveError('Enter a name, category, station and a price above 0 first.');
        return;
      }
      setSaveError(null);
      setBusy(true);
      setSaveState('saving');
      try {
        const saved = itemId
          ? await menuApi.update(itemId, toInput(status))
          : await menuApi.create(toInput(status));
        setHasUnsavedChanges(false);
        setSaveState('saved');
        onSaved?.(saved.id);
        onBack();
      } catch (e) {
        setSaveState('unsaved');
        setSaveError(e instanceof Error ? e.message : 'Could not save the item.');
      } finally {
        setBusy(false);
      }
      return;
    }
    setSaveState('saving');
    await new Promise(resolve => setTimeout(resolve, 500));
    if (!itemId) {
      localStorage.setItem('menucraft_items_count', itemData.serialNumber.toString());
    }
    setSaveState('saved');
    setHasUnsavedChanges(false);
    onSaved?.(itemData.id);
    onBack();
  };

  // Save Draft keeps an active item active (it only saves the edits); a new item stays a draft.
  const handleSaveDraft = () => persist(itemData.status === 'active' ? 'active' : itemData.status);
  const handlePublish = () => persist('active');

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
      {/* Header */}
      <header className="bg-white border-b border-dd-border h-16 flex-shrink-0">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <button onClick={handleBackClick} className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden">
              Console
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <button onClick={handleBackClick} className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden">
              MenuCraft
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <span className="text-dd-text font-medium truncate">{itemData.name || 'New Item'}</span>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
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
              {saveState === 'unsaved' && <span className="text-sm text-dd-warning">Unsaved changes</span>}
            </div>

            <div className="flex items-center gap-3 px-3 py-1.5 bg-gray-50 rounded-lg border border-dd-border max-2xl:flex-wrap">
              <span className="text-sm text-dd-text font-medium">Status:</span>
              <button
                onClick={() => updateField('status', itemData.status === 'active' ? 'draft' : 'active')}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${itemData.status === 'active' ? 'bg-dd-saffron' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${itemData.status === 'active' ? 'translate-x-5' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-semibold ${itemData.status === 'active' ? 'text-dd-success' : 'text-dd-muted'}`}>
                {itemData.status === 'active' ? 'Active' : 'Draft'}
              </span>
            </div>

            <button onClick={handleBackClick} className="px-4 py-2 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium whitespace-nowrap">
              Cancel
            </button>
            <button onClick={handleSaveDraft} disabled={busy} className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button onClick={handlePublish} disabled={!isValid || busy} className={`whitespace-nowrap px-4 py-2 text-sm rounded-lg transition-colors font-medium flex items-center gap-2 ${isValid ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover' : 'bg-gray-200 text-dd-muted cursor-not-allowed'}`}>
              <Check className="w-4 h-4" />
              Publish
            </button>
          </div>
        </div>
      </header>
      {saveError && (
        <div className="bg-dd-danger/10 text-dd-danger text-sm px-6 py-2">{saveError}</div>
      )}

      {/* Body */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Essential Info Card */}
          <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col xl:flex-row gap-8">
              {/* Image Upload */}
              <div className="w-full xl:w-80 flex-shrink-0">
                <label className="block text-dd-text font-semibold mb-3">Item Image</label>
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-dd-border cursor-pointer hover:border-dd-saffron transition-colors group">
                  <ImageIcon className="w-16 h-16 text-dd-muted mb-3 group-hover:text-dd-saffron transition-colors" />
                  <p className="text-sm text-dd-text font-medium mb-1">Drop image here</p>
                  <p className="text-xs text-dd-muted mb-4">1200x1200px recommended</p>
                  <button className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
                    <Upload className="w-4 h-4" />
                    Upload
                  </button>
                </div>

                {/* Dietary Tags */}
                <div className="mt-6">
                  <label className="block text-dd-text font-medium mb-2">Dietary Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {['Vegetarian', 'Vegan', 'Gluten Free', 'Halal', 'Spicy', 'Dairy Free', 'Nut Free', 'Organic'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          const newTags = itemData.dietaryTags.includes(tag) ? itemData.dietaryTags.filter(t => t !== tag) : [...itemData.dietaryTags, tag];
                          updateField('dietaryTags', newTags);
                        }}
                        className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${itemData.dietaryTags.includes(tag) ? 'bg-dd-saffron text-dd-navy' : 'bg-gray-100 text-dd-muted hover:bg-gray-200'}`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Tags */}
                <div className="mt-6">
                  <label className="block text-dd-text font-medium mb-2">Custom Tags</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {itemData.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1.5 bg-dd-info/10 text-dd-info rounded-lg text-xs font-medium flex items-center gap-2 whitespace-nowrap">
                        {tag}
                        <button onClick={() => updateField('tags', itemData.tags.filter((_, i) => i !== index))} className="hover:text-dd-danger">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Type tag and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                        updateField('tags', [...itemData.tags, e.currentTarget.value.trim()]);
                        e.currentTarget.value = '';
                      }
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              {/* Essential Fields */}
              <div className="flex-none xl:flex-1 space-y-6 min-w-0">
                {/* Row 1: Sl.#, Item Code, Barcode */}
                <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Sl.#</label>
                    <input
                      type="text"
                      value={itemData.serialNumber}
                      readOnly
                      className="w-full px-4 py-3.5 bg-gray-100 border border-dd-border rounded-xl text-dd-text font-bold text-center cursor-not-allowed"
                      title="Auto-generated serial number"
                    />
                  </div>

                  <div className="sm:col-span-full xl:col-span-2">
                    <label className="block text-dd-text font-semibold mb-3">Item Code</label>
                    <input
                      type="text"
                      value={itemData.itemCode}
                      onChange={(e) => updateField('itemCode', e.target.value)}
                      placeholder="e.g., PIZZA-001"
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>

                  <div className="sm:col-span-full xl:col-span-2">
                    <label className="block text-dd-text font-semibold mb-3">Barcode</label>
                    <input
                      type="text"
                      value={itemData.barcode}
                      onChange={(e) => updateField('barcode', e.target.value)}
                      placeholder="e.g., 1234567890123"
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>

                {/* Row 2: Item Name */}
                <div>
                  <label className="block text-dd-text font-semibold mb-3">
                    Item Name <span className="text-dd-danger">*</span>
                  </label>
                  <input
                    type="text"
                    value={itemData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g., Margherita Pizza"
                    className={`w-full px-4 py-3.5 bg-gray-50 border rounded-xl text-lg text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron ${itemData.name.trim() === '' ? 'border-dd-danger' : 'border-dd-border'}`}
                  />
                  {itemData.name.trim() === '' && (
                    <p className="text-sm text-dd-danger mt-2 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      Item name is required
                    </p>
                  )}
                </div>

                {/* Row 3: Local Name */}
                <div>
                  <label className="block text-dd-text font-semibold mb-3">Local Name</label>
                  <input
                    type="text"
                    value={itemData.localName}
                    onChange={(e) => updateField('localName', e.target.value)}
                    placeholder="e.g., بيتزا مارجريتا"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-lg text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>

                {/* Row 4: Description */}
                <div>
                  <label className="block text-dd-text font-semibold mb-3">Description</label>
                  <textarea
                    value={itemData.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Describe your item... (visible on QR menu and delivery apps)"
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-dd-border rounded-xl text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                  />
                </div>

                {/* Row 5: Unit, Menu Category, Menu Type, Category, Sub Category */}
                <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Unit</label>
                    <select
                      value={itemData.unit}
                      onChange={(e) => updateField('unit', e.target.value)}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="Piece">Piece (PCS)</option>
                      <option value="Kilogram">Kilogram (Kg)</option>
                      <option value="Gram">Gram (g)</option>
                      <option value="Liter">Liter (L)</option>
                      <option value="Milliliter">Milliliter (ml)</option>
                      <option value="Box">Box</option>
                      <option value="Pack">Pack</option>
                      <option value="Serving">Serving</option>
                      <option value="Portion">Portion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Menu Category</label>
                    <select
                      value={itemData.menuCategory}
                      onChange={(e) => {
                        if (e.target.value === '+new') {
                          setShowNewMenuCategoryModal(true);
                        } else {
                          updateField('menuCategory', e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="">Unassigned</option>
                      {menuCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                      <option value="+new" className="text-dd-saffron font-semibold">+ Create New Category</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Menu Type</label>
                    <select
                      value={itemData.menuType}
                      onChange={(e) => {
                        if (e.target.value === '+new') {
                          setShowNewMenuTypeModal(true);
                        } else {
                          updateField('menuType', e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="">Unassigned</option>
                      {menuTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                      <option value="+new" className="text-dd-saffron font-semibold">+ Create New Type</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Category</label>
                    <select
                      value={itemData.category}
                      onChange={(e) => {
                        if (e.target.value === '+new') {
                          setShowNewCategoryModal(true);
                        } else {
                          updateField('category', e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="">Unassigned</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                      <option value="+new" className="text-dd-saffron font-semibold">+ Create New Category</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Sub Category</label>
                    <select
                      value={itemData.subCategory}
                      onChange={(e) => {
                        if (e.target.value === '+new') {
                          setShowNewSubCategoryModal(true);
                        } else {
                          updateField('subCategory', e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="">None</option>
                      {subCategories.map((subCategory) => (
                        <option key={subCategory} value={subCategory}>{subCategory}</option>
                      ))}
                      <option value="+new" className="text-dd-saffron font-semibold">+ Create New Sub Category</option>
                    </select>
                  </div>
                </div>

                {/* Row 6: Kitchen Station, Base Price, Cost */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-dd-text font-semibold mb-3">
                      Kitchen Station <span className="text-dd-danger">*</span>
                    </label>
                    <select
                      value={itemData.station}
                      onChange={(e) => updateField('station', e.target.value)}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="Kitchen">Kitchen</option>
                      <option value="Bar">Bar</option>
                      <option value="Dessert">Dessert</option>
                      <option value="Grill">Grill</option>
                      <option value="Salad">Salad</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">
                      Base Price (AED) <span className="text-dd-danger">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dd-muted font-medium">AED</span>
                      <input
                        type="number"
                        value={itemData.basePrice || ''}
                        onChange={(e) => updateField('basePrice', e.target.value ? Number(e.target.value) : null)}
                        placeholder="0.00"
                        step="0.50"
                        min="0"
                        className={`w-full pl-16 pr-4 py-3.5 bg-gray-50 border rounded-xl text-lg font-semibold text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron ${itemData.basePrice === null || itemData.basePrice <= 0 ? 'border-dd-danger' : 'border-dd-border'}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-dd-text font-semibold mb-3">Cost</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dd-muted font-medium">AED</span>
                      <input
                        type="number"
                        value={itemData.cost || ''}
                        onChange={(e) => updateField('cost', e.target.value ? Number(e.target.value) : null)}
                        placeholder="0.00"
                        step="0.50"
                        min="0"
                        className="w-full pl-16 pr-4 py-3.5 bg-gray-50 border border-dd-border rounded-xl text-lg font-semibold text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
            <div className="flex items-center border-b border-dd-border px-4 sm:px-6 overflow-x-auto">
              {[
                { id: 'pricing', label: 'Pricing Hierarchy', icon: DollarSign },
                { id: 'attributesVariants', label: 'Attributes & Variants', icon: Boxes },
                { id: 'customization', label: 'Modifiers & Customization', icon: Settings },
                { id: 'channels', label: 'Channels & Visibility', icon: Eye }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === tab.id ? 'border-dd-saffron text-dd-saffron' : 'border-transparent text-dd-muted hover:text-dd-text'}`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 lg:p-8">
              {/* Pricing Tab */}
              {activeTab === 'pricing' && (
                <div className="space-y-8">
                  {/* Channel Pricing Overrides */}
                  <div>
                    <h3 className="text-lg text-dd-text font-semibold mb-2">Channel Pricing Overrides</h3>
                    <p className="text-sm text-dd-muted mb-6">Set different prices for specific channels (optional)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'pos', label: 'POS', desc: 'ServePOS terminals' },
                        { id: 'qr', label: 'QR Menu', desc: 'Digital QR ordering' },
                        { id: 'delivery', label: 'Delivery', desc: 'Direct delivery' }
                      ].map((channel) => (
                        <div key={channel.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-dd-text font-semibold">{channel.label}</div>
                            <div className="text-xs text-dd-muted">{channel.desc}</div>
                          </div>
                          <div className="relative w-32">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-dd-muted">AED</span>
                            <input
                              type="number"
                              placeholder={itemData.basePrice ? `${itemData.basePrice}` : '0.00'}
                              step="0.50"
                              className="w-full pl-12 pr-3 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Type Pricing */}
                  <div>
                    <h3 className="text-lg text-dd-text font-semibold mb-2">Order Type Pricing</h3>
                    <p className="text-sm text-dd-muted mb-6">Set different prices for order types (optional)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'dineIn', label: 'Dine In', desc: 'In-restaurant service' },
                        { id: 'takeAway', label: 'Take Away', desc: 'Pickup orders' }
                      ].map((orderType) => (
                        <div key={orderType.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-dd-text font-semibold">{orderType.label}</div>
                            <div className="text-xs text-dd-muted">{orderType.desc}</div>
                          </div>
                          <div className="relative w-32">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-dd-muted">AED</span>
                            <input
                              type="number"
                              placeholder={itemData.basePrice ? `${itemData.basePrice}` : '0.00'}
                              step="0.50"
                              className="w-full pl-12 pr-3 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aggregator Pricing */}
                  <div>
                    <h3 className="text-lg text-dd-text font-semibold mb-2">Aggregator Pricing</h3>
                    <p className="text-sm text-dd-muted mb-6">Set different prices for food aggregators (optional)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'talabat', label: 'Talabat', desc: 'Talabat platform' },
                        { id: 'deliveroo', label: 'Deliveroo', desc: 'Deliveroo platform' },
                        { id: 'zomato', label: 'Zomato', desc: 'Zomato platform' },
                        { id: 'noonFood', label: 'Noon Food', desc: 'Noon Food platform' },
                        { id: 'careem', label: 'Careem Now', desc: 'Careem Now platform' },
                        { id: 'chatFood', label: 'ChatFood', desc: 'ChatFood platform' }
                      ].map((aggregator) => (
                        <div key={aggregator.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-dd-text font-semibold">{aggregator.label}</div>
                            <div className="text-xs text-dd-muted">{aggregator.desc}</div>
                          </div>
                          <div className="relative w-32">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-dd-muted">AED</span>
                            <input
                              type="number"
                              placeholder={itemData.basePrice ? `${itemData.basePrice}` : '0.00'}
                              step="0.50"
                              className="w-full pl-12 pr-3 py-2.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Attributes & Variants Tab */}
              {activeTab === 'attributesVariants' && (
                <AttributesVariants itemData={itemData} onUpdate={updateField} />
              )}

              {/* Customization Tab */}
              {activeTab === 'customization' && (
                <ItemCustomization itemData={itemData} onUpdate={updateField} />
              )}

              {/* Channels Tab */}
              {activeTab === 'channels' && (
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg text-dd-text font-semibold mb-6">Channel Visibility</h3>
                    <p className="text-sm text-dd-muted mb-6">Control where this item appears</p>
                    <div className="space-y-3">
                      {Object.entries(itemData.channels).map(([channel, enabled]) => (
                        <label key={channel} className="flex items-center justify-between p-5 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-4">
                            <input
                              type="checkbox"
                              checked={enabled}
                              onChange={(e) => updateField('channels', { ...itemData.channels, [channel]: e.target.checked })}
                              className="w-5 h-5 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                            />
                            <div>
                              <div className="text-dd-text font-semibold capitalize">
                                {channel === 'pos' ? 'POS' : channel === 'qr' ? 'QR Menu' : channel}
                              </div>
                              <div className="text-sm text-dd-muted">
                                {channel === 'pos' && 'ServePOS terminals'}
                                {channel === 'qr' && 'Digital QR ordering'}
                                {channel === 'delivery' && 'Direct delivery orders'}
                                {channel === 'aggregator' && 'Talabat, Deliveroo, Zomato'}
                              </div>
                            </div>
                          </div>
                          {enabled && <span className="px-3 py-1 bg-dd-success/10 text-dd-success rounded-lg text-xs font-semibold whitespace-nowrap">Active</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Unsaved Modal */}
      {showUnsavedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowUnsavedModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Unsaved Changes</h2>
              <p className="text-sm text-dd-muted mt-1">You have unsaved changes. What would you like to do?</p>
            </div>
            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <button onClick={() => { setShowUnsavedModal(false); handleSaveDraft(); }} className="w-full px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium">
                Save and Exit
              </button>
              <button onClick={() => { setShowUnsavedModal(false); setHasUnsavedChanges(false); onBack(); }} className="w-full px-6 py-2.5 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Discard Changes
              </button>
              <button onClick={() => setShowUnsavedModal(false)} className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium">
                Keep Editing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Category Modal */}
      {showNewCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewCategoryModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Add New Category</h2>
              <p className="text-sm text-dd-muted mt-1">Enter the name of the new category:</p>
            </div>
            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="e.g., Appetizers"
                className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
              <button onClick={() => {
                if (newCategoryName.trim()) {
                  if (!categories.some(c => c.toLowerCase() === newCategoryName.trim().toLowerCase())) {
                    setCategories([...categories, newCategoryName.trim()]);
                  }
                  updateField('category', newCategoryName.trim());
                  setNewCategoryName('');
                  setShowNewCategoryModal(false);
                }
              }} className="w-full px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium">
                Add Category
              </button>
              <button onClick={() => setShowNewCategoryModal(false)} className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Sub Category Modal */}
      {showNewSubCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewSubCategoryModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Add New Sub Category</h2>
              <p className="text-sm text-dd-muted mt-1">Choose a parent category and enter the sub category name:</p>
            </div>
            <div className="p-4 sm:p-6 flex flex-col gap-4">
              <div>
                <label className="block text-dd-text font-medium mb-2">Parent Category</label>
                <select
                  value={newSubCategoryParent}
                  onChange={(e) => setNewSubCategoryParent(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-dd-text font-medium mb-2">Sub Category Name</label>
                <input
                  type="text"
                  value={newSubCategoryName}
                  onChange={(e) => setNewSubCategoryName(e.target.value)}
                  placeholder="e.g., Hot"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <button 
                onClick={() => {
                  if (newSubCategoryName.trim() && newSubCategoryParent) {
                    setSubCategories([...subCategories, newSubCategoryName.trim()]);
                    updateField('subCategory', newSubCategoryName.trim());
                    // Also update category to match parent
                    updateField('category', newSubCategoryParent);
                    setNewSubCategoryName('');
                    setNewSubCategoryParent('');
                    setShowNewSubCategoryModal(false);
                  }
                }} 
                disabled={!newSubCategoryName.trim() || !newSubCategoryParent}
                className={`w-full px-6 py-2.5 rounded-lg transition-colors font-medium ${newSubCategoryName.trim() && newSubCategoryParent ? 'bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover' : 'bg-gray-200 text-dd-muted cursor-not-allowed'}`}
              >
                Add Sub Category
              </button>
              <button onClick={() => {
                setShowNewSubCategoryModal(false);
                setNewSubCategoryName('');
                setNewSubCategoryParent('');
              }} className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Menu Category Modal */}
      {showNewMenuCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewMenuCategoryModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Add New Menu Category</h2>
              <p className="text-sm text-dd-muted mt-1">Enter the name of the new menu category:</p>
            </div>
            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <input
                type="text"
                value={newMenuCategoryName}
                onChange={(e) => setNewMenuCategoryName(e.target.value)}
                placeholder="e.g., Food"
                className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
              <button onClick={() => {
                if (newMenuCategoryName.trim()) {
                  setMenuCategories([...menuCategories, newMenuCategoryName.trim()]);
                  updateField('menuCategory', newMenuCategoryName.trim());
                  setNewMenuCategoryName('');
                  setShowNewMenuCategoryModal(false);
                }
              }} className="w-full px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium">
                Add Menu Category
              </button>
              <button onClick={() => setShowNewMenuCategoryModal(false)} className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Menu Type Modal */}
      {showNewMenuTypeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewMenuTypeModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
              <h2 className="text-xl text-dd-text font-bold">Add New Menu Type</h2>
              <p className="text-sm text-dd-muted mt-1">Enter the name of the new menu type:</p>
            </div>
            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <input
                type="text"
                value={newMenuTypeName}
                onChange={(e) => setNewMenuTypeName(e.target.value)}
                placeholder="e.g., Breakfast"
                className="w-full px-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
              <button onClick={() => {
                if (newMenuTypeName.trim()) {
                  setMenuTypes([...menuTypes, newMenuTypeName.trim()]);
                  updateField('menuType', newMenuTypeName.trim());
                  setNewMenuTypeName('');
                  setShowNewMenuTypeModal(false);
                }
              }} className="w-full px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium">
                Add Menu Type
              </button>
              <button onClick={() => setShowNewMenuTypeModal(false)} className="w-full px-6 py-2.5 text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}