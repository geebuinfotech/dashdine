import { 
  Search, 
  Plus, 
  MoreVertical, 
  Upload, 
  Download, 
  Check, 
  Clock, 
  AlertCircle,
  GripVertical,
  Grid3x3,
  List,
  Edit,
  Copy,
  Eye,
  EyeOff,
  Settings,
  ChevronRight,
  ChevronDown,
  Package,
  Utensils,
  Coffee,
  Salad
} from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { hasServerLogin } from '../servepos/lib/posApi';
import { menuApi, type ServerMenuItem, type ServerMenuCategory } from './lib/menuApi';
import AddMenuModal from './modals/AddMenuModal';
import EditCategoryModal from './modals/EditCategoryModal';
import AttachModifierGroupModal from './modals/AttachModifierGroupModal';
import NewModifierGroupModal from './modals/NewModifierGroupModal';
import BulkEditModal from './modals/BulkEditModal';
import ModifierGroupsTab from './tabs/ModifierGroupsTab';
import CombosBundlesTab from './tabs/CombosBundlesTab';
import PricingSchedulesTab from './tabs/PricingSchedulesTab';
import VariantsTab from './tabs/VariantsTab';
import PublishingVersionsTab from './tabs/PublishingVersionsTab';
import ItemEditorNew from './items/ItemEditorNew';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  station: string;
  status: 'active' | 'draft' | 'hidden';
  image?: string;
  modifiers: number;
  gp: number;
  channels: string[];
  tags: string[];
  categoryCode?: string;
}

const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: 45,
    category: 'Mains',
    station: 'Kitchen',
    status: 'active',
    modifiers: 3,
    gp: 68,
    channels: ['POS', 'QR', 'Delivery'],
    tags: ['Bestseller', 'Vegetarian']
  },
  {
    id: '2',
    name: 'Chicken Burger',
    price: 38,
    category: 'Mains',
    station: 'Kitchen',
    status: 'active',
    modifiers: 4,
    gp: 62,
    channels: ['POS', 'QR', 'Delivery'],
    tags: ['Popular']
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 32,
    category: 'Starters',
    station: 'Kitchen',
    status: 'active',
    modifiers: 2,
    gp: 72,
    channels: ['POS', 'QR', 'Delivery'],
    tags: ['Healthy']
  },
  {
    id: '4',
    name: 'Fresh Orange Juice',
    price: 18,
    category: 'Beverages',
    station: 'Bar',
    status: 'active',
    modifiers: 0,
    gp: 80,
    channels: ['POS', 'QR', 'Delivery'],
    tags: []
  },
  {
    id: '5',
    name: 'Chocolate Lava Cake',
    price: 28,
    category: 'Desserts',
    station: 'Dessert',
    status: 'draft',
    modifiers: 1,
    gp: 75,
    channels: ['POS', 'QR'],
    tags: ['New']
  },
  {
    id: '6',
    name: 'Pasta Carbonara',
    price: 42,
    category: 'Mains',
    station: 'Kitchen',
    status: 'active',
    modifiers: 2,
    gp: 65,
    channels: ['POS', 'QR', 'Delivery'],
    tags: []
  }
];

interface MenuCraftStudioProps {
  onBack?: () => void;
}

export default function MenuCraftStudio({ onBack }: MenuCraftStudioProps) {
  const [scopeMode, setScopeMode] = useState<'all' | 'outlet'>('all');
  const [selectedOutlet, setSelectedOutlet] = useState('');
  const [selectedMenu, setSelectedMenu] = useState('lunch');
  const [activeTab, setActiveTab] = useState('items');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['starters', 'mains', 'beverages']);
  
  // Modal states
  const [showAddMenuModal, setShowAddMenuModal] = useState(false);
  const [showEditCategoryModal, setShowEditCategoryModal] = useState(false);
  const [showAttachModifierModal, setShowAttachModifierModal] = useState(false);
  const [showNewModifierGroupModal, setShowNewModifierGroupModal] = useState(false);
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  
  // Navigation state
  const [showItemEditor, setShowItemEditor] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | undefined>();

  // Real menu for server accounts; demo accounts keep the sample data.
  const serverMode = hasServerLogin();
  const [serverItems, setServerItems] = useState<MenuItem[]>([]);
  const [serverCats, setServerCats] = useState<ServerMenuCategory[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const toViewItem = (m: ServerMenuItem): MenuItem => ({
    id: m.id,
    name: m.name,
    price: m.price,
    category: m.category,
    categoryCode: m.categoryCode,
    station: m.station,
    status: m.status,
    modifiers: 0,
    gp: Math.round(m.gp),
    channels: [
      m.channelPos && 'POS',
      m.channelQr && 'QR',
      m.channelDelivery && 'Delivery',
      m.channelAggregator && 'Aggregator',
    ].filter((c): c is string => !!c),
    tags: [...m.tags, ...m.dietaryTags],
  });

  const reload = useCallback(async () => {
    if (!serverMode) return;
    try {
      const [items, cats] = await Promise.all([menuApi.items(), menuApi.categories()]);
      setServerItems(items.map(toViewItem));
      setServerCats(cats);
      setLoadError(null);
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : 'Could not load the menu.');
    }
  }, [serverMode]);

  useEffect(() => { reload(); }, [reload]);

  const allItems = serverMode ? serverItems : mockMenuItems;
  const draftCount = allItems.filter(i => i.status === 'draft').length;

  const iconFor = (i: number) => [Salad, Utensils, Coffee, Package][i % 4];
  const colorFor = (i: number) => ['text-dd-success', 'text-dd-warning', 'text-dd-info', 'text-dd-teal'][i % 4];
  const categories = serverMode
    ? serverCats.map((c, i) => ({ id: c.id, name: c.name, icon: iconFor(i), count: c.count, color: colorFor(i) }))
    : [
        { id: 'starters', name: 'Starters', icon: Salad, count: 8, color: 'text-dd-success' },
        { id: 'mains', name: 'Mains', icon: Utensils, count: 15, color: 'text-dd-warning' },
        { id: 'beverages', name: 'Beverages', icon: Coffee, count: 12, color: 'text-dd-info' },
        { id: 'desserts', name: 'Desserts', icon: Package, count: 6, color: 'text-dd-teal' }
      ];

  const publishChanges = async () => {
    if (!serverMode) { setNotice('Demo account: sign in with a real account to publish.'); return; }
    setBusy(true);
    try {
      const r = await menuApi.publishAll();
      await reload();
      setNotice(r.published > 0 ? `Published ${r.published} draft item${r.published === 1 ? '' : 's'}. They are now on sale in POS.` : 'No drafts to publish.');
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Could not publish.');
    } finally {
      setBusy(false);
    }
  };

  const toggleItemStatus = async (item: MenuItem) => {
    if (!serverMode) return;
    setBusy(true);
    try {
      const next = item.status === 'active' ? 'hidden' : 'active';
      const updated = await menuApi.setStatus(item.id, next);
      setSelectedItem(toViewItem(updated));
      await reload();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Could not change the item.');
    } finally {
      setBusy(false);
    }
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const getStationColor = (station: string) => {
    switch (station) {
      case 'Kitchen':
        return 'bg-dd-info/10 text-dd-info';
      case 'Bar':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'Dessert':
        return 'bg-dd-teal/10 text-dd-teal';
      default:
        return 'bg-gray-100 text-dd-muted';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-dd-success/10 text-dd-success';
      case 'draft':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'hidden':
        return 'bg-gray-100 text-dd-muted';
      default:
        return 'bg-gray-100 text-dd-muted';
    }
  };

  const getGPColor = (gp: number) => {
    if (gp >= 70) return 'text-dd-success';
    if (gp >= 60) return 'text-dd-warning';
    return 'text-dd-danger';
  };

  const filteredItems = allItems.filter(item => {
    if (selectedCategory !== 'all' && (item.categoryCode ?? item.category.toLowerCase()) !== selectedCategory) {
      return false;
    }
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Show ItemEditor if in create/edit mode
  if (showItemEditor) {
    return (
      <ItemEditorNew
        itemId={editingItemId}
        menuId={selectedMenu}
        categoryId={selectedCategory !== 'all' ? selectedCategory : undefined}
        outletScope={scopeMode === 'all' ? 'all' : selectedOutlet}
        onBack={() => {
          setShowItemEditor(false);
          setEditingItemId(undefined);
          setSelectedItem(null);
          reload();
        }}
        onSaved={() => { /* list refreshes on return */ }}
      />
    );
  }

  return (
    <div className="flex flex-col h-dvh bg-dd-bg">
      {/* Header/TopBar */}
      <header className="bg-white border-b border-dd-border h-16 flex-shrink-0">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm min-w-0">
            <button 
              onClick={onBack}
              className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden"
            >
              ServePOS
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <button 
              onClick={onBack}
              className="text-dd-muted hover:text-dd-saffron transition-colors max-sm:hidden"
            >
              Console
            </button>
            <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
            <span className="text-dd-text font-medium truncate">MenuCraft</span>
          </div>

          {/* Selector/Scope */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Scope Segment */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setScopeMode('all')}
                className={`whitespace-nowrap px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  scopeMode === 'all'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                All Outlets
              </button>
              <button
                onClick={() => setScopeMode('outlet')}
                className={`whitespace-nowrap px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  scopeMode === 'outlet'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                Outlet
              </button>
            </div>

            {/* Outlet Select (conditional) */}
            {scopeMode === 'outlet' && (
              <select
                value={selectedOutlet}
                onChange={(e) => setSelectedOutlet(e.target.value)}
                className="px-3 py-2 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="">Select Outlet</option>
                <option value="dubai-marina">Dubai Marina</option>
                <option value="downtown">Downtown</option>
                <option value="jbr">JBR</option>
              </select>
            )}
          </div>

          {/* Status & Actions */}
          <div className="flex items-center gap-3">
            {/* Status Chips */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-dd-warning/10 text-dd-warning rounded-lg text-xs font-medium whitespace-nowrap">
                Draft: {serverMode ? draftCount : 3}
              </span>
              <span className="px-3 py-1 bg-dd-success/10 text-dd-success rounded-lg text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                <Check className="w-3 h-3" />
                Live
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
                <Upload className="w-4 h-4" />
                Import
              </button>
              <button className="px-4 py-2 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button 
                onClick={() => {
                  setEditingItemId(undefined); // Create mode (no ID)
                  setShowItemEditor(true);
                }}
                className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New Item
              </button>
              <button onClick={publishChanges} disabled={busy} className="px-4 py-2 bg-dd-saffron text-dd-navy text-sm hover:bg-dd-saffron-hover rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap disabled:opacity-60">
                <Check className="w-4 h-4" />
                Publish Changes
              </button>
              <button className="p-2 text-dd-muted hover:bg-gray-50 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>
      {(loadError || notice) && (
        <div className={`px-6 py-2 text-sm flex items-center justify-between ${loadError ? 'bg-dd-danger/10 text-dd-danger' : 'bg-dd-success/10 text-dd-success'}`}>
          <span>{loadError ?? notice}</span>
          {notice && !loadError && (
            <button onClick={() => setNotice(null)} className="underline">Dismiss</button>
          )}
        </div>
      )}

      {/* Body/Content */}
      <div className="flex-1 flex flex-col xl:flex-row gap-4 p-4 overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/MenuStructure */}
        <div className="w-full xl:w-80 flex flex-col gap-3 overflow-y-auto flex-shrink-0">
          {/* Card/Menus */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-semibold min-w-0">Menus</h3>
              <button 
                onClick={() => setShowAddMenuModal(true)}
                className="p-1 text-dd-muted hover:text-dd-saffron hover:bg-dd-saffron/10 rounded transition-colors flex-shrink-0"
                title="Add New Menu"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {/* MenuCard/Breakfast */}
              <div
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedMenu === 'breakfast'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-transparent bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedMenu('breakfast')}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-dd-text">Breakfast</h4>
                  <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded text-xs font-medium whitespace-nowrap">
                    Published
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-dd-teal/10 text-dd-teal rounded text-xs font-medium whitespace-nowrap">
                    Active now
                  </span>
                </div>
              </div>

              {/* MenuCard/Lunch */}
              <div
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedMenu === 'lunch'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-transparent bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedMenu('lunch')}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-dd-text">Lunch</h4>
                  <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded text-xs font-medium whitespace-nowrap">
                    Draft
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-dd-teal/10 text-dd-teal rounded text-xs font-medium whitespace-nowrap">
                    Active now
                  </span>
                  <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                    2 overrides
                  </span>
                </div>
              </div>

              {/* MenuCard/Dinner */}
              <div
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedMenu === 'dinner'
                    ? 'border-dd-saffron bg-dd-saffron/5'
                    : 'border-transparent bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedMenu('dinner')}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-dd-text">Dinner</h4>
                  <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded text-xs font-medium whitespace-nowrap">
                    Published
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    6:00 PM - 11:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card/CategoriesTree */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-semibold min-w-0">Categories</h3>
              <button className="p-1 text-dd-muted hover:text-dd-saffron hover:bg-dd-saffron/10 rounded transition-colors flex-shrink-0" onClick={() => setShowEditCategoryModal(true)}>
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              {/* All Categories */}
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-dd-saffron/10 text-dd-saffron'
                    : 'text-dd-text hover:bg-gray-50'
                }`}
              >
                <Package className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left text-sm font-medium">All Items</span>
                <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  {allItems.length}
                </span>
              </button>

              {categories.map((category) => (
                <div key={category.id}>
                  <button
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-dd-saffron/10 text-dd-saffron'
                        : 'text-dd-text hover:bg-gray-50'
                    }`}
                  >
                    <GripVertical className="w-4 h-4 flex-shrink-0 text-dd-muted" />
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCategory(category.id);
                      }}
                      className="flex-shrink-0 cursor-pointer"
                    >
                      {expandedCategories.includes(category.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </div>
                    <category.icon className={`w-4 h-4 flex-shrink-0 ${category.color}`} />
                    <span className="flex-1 text-left text-sm font-medium">{category.name}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                      {category.count}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Filters */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Filters</h3>
            
            <div className="space-y-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              {/* Channel */}
              <div>
                <label className="block text-xs text-dd-muted font-medium mb-1">Channel</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All Channels</option>
                  <option>POS</option>
                  <option>QR</option>
                  <option>Delivery</option>
                  <option>Aggregator</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs text-dd-muted font-medium mb-1">Status</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Hidden</option>
                  <option>Draft</option>
                  <option>Out of Stock</option>
                </select>
              </div>

              {/* Dietary Tags */}
              <div>
                <label className="block text-xs text-dd-muted font-medium mb-1">Dietary Tags</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron" multiple>
                  <option>Vegan</option>
                  <option>Halal</option>
                  <option>Gluten Free</option>
                  <option>Vegetarian</option>
                </select>
              </div>

              {/* Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm text-dd-text font-medium">Low Margin Alerts</label>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-dd-saffron">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Center/Workspace */}
        <div className="flex-none xl:flex-1 flex flex-col gap-3 xl:overflow-hidden min-w-0">
          {/* Tabs */}
          <div className="bg-white rounded-xl border border-dd-border">
            <div className="flex items-center border-b border-dd-border px-4 overflow-x-auto">
              {['items', 'modifierGroups', 'combos', 'pricing', 'variants', 'versions'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-dd-saffron text-dd-saffron'
                      : 'border-transparent text-dd-muted hover:text-dd-text'
                  }`}
                >
                  {tab === 'items' && 'Items'}
                  {tab === 'modifierGroups' && 'Modifier Groups'}
                  {tab === 'combos' && 'Combos & Bundles'}
                  {tab === 'pricing' && 'Pricing Schedules'}
                  {tab === 'variants' && 'Variants'}
                  {tab === 'versions' && 'Publishing & Versions'}
                </button>
              ))}
            </div>

            {/* Toolbar */}
            <div className="p-4 border-b border-dd-border">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h2 className="text-lg text-dd-text font-semibold">
                  {selectedCategory === 'all' ? 'All Items' : categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  {/* View Mode */}
                  <div className="flex items-center bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded transition-all ${
                        viewMode === 'grid'
                          ? 'bg-white text-dd-text shadow-sm'
                          : 'text-dd-muted hover:text-dd-text'
                      }`}
                    >
                      <Grid3x3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded transition-all ${
                        viewMode === 'list'
                          ? 'bg-white text-dd-text shadow-sm'
                          : 'text-dd-muted hover:text-dd-text'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Sort */}
                  <select className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Popular</option>
                    <option>A-Z</option>
                    <option>Low GP</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Bulk Actions */}
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors font-medium flex items-center gap-1 whitespace-nowrap" onClick={() => setShowBulkEditModal(true)}>
                  <Edit className="w-3 h-3" />
                  Bulk Edit
                </button>
                <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors font-medium flex items-center gap-1 whitespace-nowrap">
                  <Copy className="w-3 h-3" />
                  Duplicate
                </button>
                <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors font-medium flex items-center gap-1 whitespace-nowrap">
                  <Eye className="w-3 h-3" />
                  Enable/Disable
                </button>
                <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors font-medium flex items-center gap-1 whitespace-nowrap" onClick={() => setShowAttachModifierModal(true)}>
                  <Settings className="w-3 h-3" />
                  Assign Modifiers
                </button>
                <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors font-medium flex items-center gap-1 whitespace-nowrap">
                  <Clock className="w-3 h-3" />
                  Apply Schedule
                </button>
              </div>
            </div>
          </div>

          {/* Grid/List Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'items' && (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {filteredItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={`bg-white rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg ${
                          selectedItem?.id === item.id
                            ? 'border-dd-saffron'
                            : 'border-dd-border hover:border-dd-saffron/50'
                        }`}
                      >
                        {/* Image */}
                        <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-xl relative">
                          <div className="absolute top-2 right-2 flex gap-1">
                            <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </div>
                          {item.tags.length > 0 && (
                            <div className="absolute bottom-2 left-2 flex gap-1">
                              {item.tags.map((tag) => (
                                <span key={tag} className="px-2 py-1 bg-dd-saffron text-dd-navy rounded-lg text-xs font-medium whitespace-nowrap">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <h3 className="font-semibold text-dd-text mb-1">{item.name}</h3>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-bold text-dd-text">AED {item.price}</span>
                            <span className={`text-sm font-semibold ${getGPColor(item.gp)}`}>
                              GP {item.gp}%
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-3">
                            <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStationColor(item.station)}`}>
                              {item.station}
                            </span>
                            {item.modifiers > 0 && (
                              <span className="px-2 py-1 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                                {item.modifiers} modifiers
                              </span>
                            )}
                          </div>

                          <div className="flex gap-1 flex-wrap">
                            {item.channels.map((channel) => (
                              <span key={channel} className="px-2 py-0.5 bg-dd-teal/10 text-dd-teal rounded text-xs whitespace-nowrap">
                                {channel}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
                    <table className="w-full min-w-[805px]">
                      <thead className="bg-gray-50 border-b border-dd-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Item
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Price
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Station
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            GP%
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Channels
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-dd-muted uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dd-border">
                        {filteredItems.map((item) => (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedItem(item)}
                            className={`cursor-pointer transition-colors ${
                              selectedItem?.id === item.id
                                ? 'bg-dd-saffron/5'
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex-shrink-0" />
                                <div>
                                  <div className="font-medium text-dd-text">{item.name}</div>
                                  <div className="text-xs text-dd-muted">{item.category}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-dd-text font-semibold">
                              AED {item.price}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStationColor(item.station)}`}>
                                {item.station}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`font-semibold ${getGPColor(item.gp)}`}>
                                {item.gp}%
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-1 flex-wrap">
                                {item.channels.map((channel) => (
                                  <span key={channel} className="px-2 py-0.5 bg-dd-teal/10 text-dd-teal rounded text-xs whitespace-nowrap">
                                    {channel}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button className="p-1 text-dd-muted hover:text-dd-saffron hover:bg-dd-saffron/10 rounded transition-colors">
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
            
            {activeTab === 'modifierGroups' && <ModifierGroupsTab />}
            {activeTab === 'combos' && <CombosBundlesTab />}
            {activeTab === 'pricing' && <PricingSchedulesTab />}
            {activeTab === 'variants' && <VariantsTab />}
            {activeTab === 'versions' && <PublishingVersionsTab />}
          </div>
        </div>

        {/* RightPanel/EditorPreviewValidation */}
        <div className="w-full xl:w-[420px] flex flex-col gap-3 overflow-y-auto flex-shrink-0">
          {selectedItem ? (
            <>
              {/* Card/QuickPreview */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-dd-text font-semibold">Preview</h3>
                  <select className="px-3 py-1.5 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>POS</option>
                    <option>QR Menu</option>
                    <option>Delivery</option>
                  </select>
                </div>

                {/* POS Preview */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-dd-border">
                  <div className="bg-white rounded-lg p-4 shadow-lg">
                    <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-3" />
                    <h3 className="font-semibold text-dd-text mb-1">{selectedItem.name}</h3>
                    <p className="text-xl font-bold text-dd-text mb-3">AED {selectedItem.price}</p>
                    <div className="flex gap-2 flex-wrap">
                      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStationColor(selectedItem.station)}`}>
                        {selectedItem.station}
                      </span>
                      {selectedItem.modifiers > 0 && (
                        <span className="px-2 py-1 bg-dd-saffron/10 text-dd-saffron rounded text-xs font-medium whitespace-nowrap">
                          {selectedItem.modifiers} modifiers
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card/Validation */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-semibold mb-3">Validation</h3>
                
                <div className="space-y-2">
                  {/* Warning checks */}
                  <div className="flex items-start gap-2 p-2 bg-dd-warning/5 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dd-text font-medium">Missing image</p>
                      <p className="text-xs text-dd-muted">Add a high-quality image for better presentation</p>
                    </div>
                  </div>

                  {selectedItem.gp < 60 && (
                    <div className="flex items-start gap-2 p-2 bg-dd-danger/5 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dd-text font-medium">Low margin alert</p>
                        <p className="text-xs text-dd-muted">GP% is below recommended threshold (60%)</p>
                      </div>
                    </div>
                  )}

                  {selectedItem.status === 'draft' && (
                    <div className="flex items-start gap-2 p-2 bg-dd-info/5 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dd-text font-medium">Draft status</p>
                        <p className="text-xs text-dd-muted">Item is not visible to customers</p>
                      </div>
                    </div>
                  )}

                  {selectedItem.modifiers === 0 && (
                    <div className="flex items-start gap-2 p-2 bg-dd-warning/5 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dd-text font-medium">No modifiers attached</p>
                        <p className="text-xs text-dd-muted">Consider adding size or customization options</p>
                      </div>
                    </div>
                  )}
                </div>

                <button className="mt-3 text-sm text-dd-saffron hover:text-dd-saffron-hover font-medium">
                  View Version History →
                </button>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-semibold mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button 
                    onClick={() => {
                      setEditingItemId(selectedItem.id);
                      setShowItemEditor(true);
                    }}
                    className="w-full px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium"
                  >
                    Edit Item
                  </button>
                  <button className="w-full px-4 py-2 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    Duplicate Item
                  </button>
                  <button onClick={() => toggleItemStatus(selectedItem)} disabled={busy} className="w-full px-4 py-2 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-60">
                    {selectedItem.status === 'active' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {selectedItem.status === 'active' ? 'Hide Item' : 'Activate Item'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6 lg:p-8 text-center">
              <Package className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
              <h3 className="text-lg text-dd-text font-semibold mb-1">Select an item to edit</h3>
              <p className="text-sm text-dd-muted">Or create a new one using the "New Item" button</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddMenuModal && (
        <AddMenuModal 
          onClose={() => setShowAddMenuModal(false)} 
          onSave={(menuData) => {
            console.log('Menu saved:', menuData);
            setShowAddMenuModal(false);
          }} 
        />
      )}
      {showEditCategoryModal && (
        <EditCategoryModal 
          onClose={() => setShowEditCategoryModal(false)} 
          onSave={(categoryData) => {
            console.log('Category saved:', categoryData);
            setShowEditCategoryModal(false);
          }} 
        />
      )}
      {showAttachModifierModal && (
        <AttachModifierGroupModal 
          onClose={() => setShowAttachModifierModal(false)} 
          onAttach={(groupIds, enableSmartDefaults) => {
            console.log('Modifiers attached:', groupIds, enableSmartDefaults);
            setShowAttachModifierModal(false);
          }}
          onCreateNew={() => {
            setShowAttachModifierModal(false);
            setShowNewModifierGroupModal(true);
          }}
        />
      )}
      {showNewModifierGroupModal && (
        <NewModifierGroupModal 
          onClose={() => setShowNewModifierGroupModal(false)} 
          onSave={(groupData) => {
            console.log('Modifier group saved:', groupData);
            setShowNewModifierGroupModal(false);
          }}
        />
      )}
      {showBulkEditModal && (
        <BulkEditModal 
          selectedItemsCount={filteredItems.length}
          onClose={() => setShowBulkEditModal(false)} 
          onApply={(changes) => {
            console.log('Bulk changes applied:', changes);
            setShowBulkEditModal(false);
          }}
        />
      )}
    </div>
  );
}