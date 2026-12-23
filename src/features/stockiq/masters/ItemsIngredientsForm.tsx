import { useState } from 'react';
import { 
  ArrowLeft,
  Save,
  FileText,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  X,
  Package,
  Eye,
  BarChart3,
  ClipboardList,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  Paperclip,
  Info,
  Barcode
} from 'lucide-react';

interface ItemsIngredientsFormProps {
  itemId?: number;
  onBack: () => void;
  onSave: () => void;
}

export default function ItemsIngredientsForm({ itemId, onBack, onSave }: ItemsIngredientsFormProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [itemName, setItemName] = useState('Fresh Tomatoes');
  const [localName, setLocalName] = useState('طماطم طازجة');
  const [itemType, setItemType] = useState('Ingredient');
  const [sku, setSku] = useState('ING-001');
  const [barcode, setBarcode] = useState('8901234567890');
  const [status, setStatus] = useState('Active');

  // Overview tab state
  const [category, setCategory] = useState('Vegetables');
  const [subcategory, setSubcategory] = useState('Fresh Produce');
  const [brand, setBrand] = useState('');
  const [stockTracked, setStockTracked] = useState(true);
  const [allowNegative, setAllowNegative] = useState(false);
  const [issueMethod, setIssueMethod] = useState('FEFO');
  const [salesItem, setSalesItem] = useState(false);
  const [criticalItem, setCriticalItem] = useState(false);

  // Units & Conversions tab state
  const [purchaseUOM, setPurchaseUOM] = useState('kg');
  const [storeUOM, setStoreUOM] = useState('kg');
  const [recipeUOM, setRecipeUOM] = useState('g');
  const [baseUOM, setBaseUOM] = useState('kg');
  const [unitPrecision, setUnitPrecision] = useState('2');
  
  // UOM-specific barcodes
  const [purchaseUOMBarcode, setPurchaseUOMBarcode] = useState('');
  const [storeUOMBarcode, setStoreUOMBarcode] = useState('');
  const [recipeUOMBarcode, setRecipeUOMBarcode] = useState('');

  // Conversion table
  const [conversions, setConversions] = useState([
    { id: 1, fromUOM: 'kg', toUOM: 'g', factor: 1000, rounding: 'Round', defaultUse: 'Recipe' }
  ]);

  // UOM-specific costs
  const [uomCosts, setUomCosts] = useState([
    { id: 1, uom: 'kg', cost: '3.20', isPrimary: true }
  ]);

  // Batch/Expiry tab state
  const [batchTracking, setBatchTracking] = useState(true);
  const [expiryTracking, setExpiryTracking] = useState(true);
  const [batchFormat, setBatchFormat] = useState('LOT-YYYYMM-####');
  const [shelfLifeDays, setShelfLifeDays] = useState('14');
  const [expiryAlertDays, setExpiryAlertDays] = useState(['7', '14']);
  const [fefoEnabled, setFefoEnabled] = useState(true);
  const [allowNoExpiry, setAllowNoExpiry] = useState(false);

  // Storage & Handling tab state
  const [defaultLocation, setDefaultLocation] = useState('Cold Storage');
  const [secondaryLocations, setSecondaryLocations] = useState(['Kitchen', 'Prep Area']);
  const [minTemp, setMinTemp] = useState('2');
  const [maxTemp, setMaxTemp] = useState('8');
  const [storageZone, setStorageZone] = useState('Chiller');
  const [handlingNotes, setHandlingNotes] = useState('Keep refrigerated at all times. Use within 3 days of opening.');

  // Vendors & Purchasing tab state
  const [defaultVendor, setDefaultVendor] = useState('Fresh Farms Ltd');
  const [vendorItemCode, setVendorItemCode] = useState('FFM-TOM-001');
  const [leadTime, setLeadTime] = useState('2');
  const [minOrderQty, setMinOrderQty] = useState('10');
  const [reorderLevel, setReorderLevel] = useState('10');
  const [parLevel, setParLevel] = useState('50');
  const [maxLevel, setMaxLevel] = useState('100');

  // Costing & Valuation tab state
  const [costingMethod, setCostingMethod] = useState('Weighted Avg');
  const [currentAvgCost, setCurrentAvgCost] = useState('3.20');
  const [lastGRNCost, setLastGRNCost] = useState('3.15');
  const [standardCost, setStandardCost] = useState('3.00');
  const [landedCostAllocation, setLandedCostAllocation] = useState(true);
  const [costVarianceThreshold, setCostVarianceThreshold] = useState('10');

  // Recipe/BOM tab state (for Menu Items)
  const [linkedRecipe, setLinkedRecipe] = useState('');
  const [yieldPercent, setYieldPercent] = useState('100');
  const [portionSize, setPortionSize] = useState('');

  // Accounting & Tax tab state
  const [inventoryAccount, setInventoryAccount] = useState('1400 - Inventory');
  const [cogsAccount, setCogsAccount] = useState('5100 - COGS');
  const [wastageAccount, setWastageAccount] = useState('5300 - Wastage');
  const [adjustmentAccount, setAdjustmentAccount] = useState('5400 - Stock Adjustments');
  const [taxCode, setTaxCode] = useState('VAT-5');
  const [postingRequired, setPostingRequired] = useState(true);

  // Allergen & dietary labels
  const [allergens, setAllergens] = useState<string[]>([]);
  const [dietaryLabels, setDietaryLabels] = useState<string[]>([]);

  // Attachments
  const [attachments, setAttachments] = useState<string[]>([]);
  const [images, setImages] = useState<string[]>([]);

  // Health checks
  const healthChecks = {
    uomConversions: conversions.length > 0,
    vendorSet: defaultVendor !== '',
    parLevelsSet: reorderLevel && parLevel,
    batchExpiryOk: batchTracking && expiryTracking,
    accountingMapped: inventoryAccount && cogsAccount
  };

  const allHealthy = Object.values(healthChecks).every(v => v);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'units', label: 'Units & Conversions', icon: BarChart3 },
    { id: 'batch', label: 'Batch / Expiry', icon: ClipboardList },
    { id: 'storage', label: 'Storage & Handling', icon: Package },
    { id: 'vendors', label: 'Vendors & Purchasing', icon: FileText },
    { id: 'costing', label: 'Costing & Valuation', icon: BarChart3 },
    { id: 'recipe', label: 'Recipe / BOM', icon: ClipboardList },
    { id: 'accounting', label: 'Accounting & Tax', icon: FileText }
  ];

  const addConversion = () => {
    setConversions([...conversions, { 
      id: conversions.length + 1, 
      fromUOM: '', 
      toUOM: '', 
      factor: 1, 
      rounding: 'Round', 
      defaultUse: ''
    }]);
  };

  const removeConversion = (id: number) => {
    setConversions(conversions.filter(c => c.id !== id));
  };

  const generateBarcode = (type: 'purchase' | 'store' | 'recipe') => {
    // Generate a simple barcode (in production, this would be more sophisticated)
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    const prefix = type === 'purchase' ? '890' : type === 'store' ? '891' : '892';
    const barcode = `${prefix}${timestamp.toString().slice(-7)}${random.toString().padStart(3, '0')}`;
    
    if (type === 'purchase') {
      setPurchaseUOMBarcode(barcode);
    } else if (type === 'store') {
      setStoreUOMBarcode(barcode);
    } else {
      setRecipeUOMBarcode(barcode);
    }
  };

  // Quick Actions handlers
  const handleViewStockOnHand = () => {
    alert(`📦 Stock on Hand for "${itemName}"\n\nOutlet: Main Kitchen\n• Available: 45.5 ${storeUOM}\n• Reserved: 5.0 ${storeUOM}\n• On Order: 20.0 ${purchaseUOM}\n\nOutlet: Prep Area\n• Available: 12.3 ${storeUOM}\n• Reserved: 2.0 ${storeUOM}\n\nTotal Available: 57.8 ${storeUOM}`);
  };

  const handleViewStockLedger = () => {
    alert(`📊 Stock Ledger for "${itemName}"\n\nRecent Transactions:\n━━━━━━━━━━━━━━━━━━━━━\n\n2026-01-10 | GRN #1234\n  IN: +25 ${purchaseUOM} | Bal: 57.8 ${storeUOM}\n\n2026-01-09 | Issue #5678\n  OUT: -8.5 ${storeUOM} | Bal: 45.3 ${storeUOM}\n\n2026-01-08 | GRN #1220\n  IN: +30 ${purchaseUOM} | Bal: 53.8 ${storeUOM}\n\n2026-01-07 | Adjustment #890\n  ADJ: -2.0 ${storeUOM} | Bal: 23.8 ${storeUOM}\n\nView full ledger in Stock Reports module.`);
  };

  const handleStartCount = () => {
    const confirmed = confirm(`🔍 Start Physical Count for "${itemName}"?\n\nThis will create a new stock count record for this item across all outlets.\n\nCurrent system quantity: 57.8 ${storeUOM}\n\nDo you want to proceed?`);
    
    if (confirmed) {
      alert(`✅ Stock Count Started!\n\nCount ID: CNT-${Date.now().toString().slice(-6)}\nItem: ${itemName}\nStatus: In Progress\n\nPlease complete the physical count in StockIQ → Stock Count module.`);
    }
  };

  const handleCreateGRN = () => {
    const confirmed = confirm(`📥 Create Goods Receipt Note (GRN) for "${itemName}"?\n\nThis will open a new GRN form with this item pre-selected.\n\nVendor: ${defaultVendor || 'Not Set'}\nPurchase UOM: ${purchaseUOM}\n\nDo you want to proceed?`);
    
    if (confirmed) {
      alert(`✅ GRN Created!\n\nGRN ID: GRN-${Date.now().toString().slice(-6)}\nItem: ${itemName} (pre-filled)\nVendor: ${defaultVendor || 'To be selected'}\n\nPlease complete the GRN in StockIQ → Goods Receipt module.`);
    }
  };

  const handleMarkUnavailable = () => {
    const confirmed = confirm(`⚠️ Mark "${itemName}" as Unavailable?\n\nThis will:\n• Set item status to "Unavailable"\n• Prevent new stock transactions\n• Hide from active item lists\n• Notify relevant modules\n\nExisting stock will remain in the system.\n\nDo you want to proceed?`);
    
    if (confirmed) {
      setStatus('Unavailable');
      alert(`✅ Item Marked as Unavailable\n\n"${itemName}" has been set to Unavailable status.\n\nYou can reactivate it later from the item list.`);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 — Sticky Header (72px) */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-black">Item Master</h1>
            <p className="text-xs text-gray-500 mt-0.5">{itemId ? 'Edit Item' : 'Create New Item'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <span className="text-sm font-medium text-gray-700">{itemName || 'New Item'}</span>
          {itemType && (
            <span className="px-2 py-1 text-xs font-medium rounded border bg-blue-100 text-blue-700 border-blue-200 whitespace-nowrap">
              {itemType}
            </span>
          )}
          {status && (
            <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded border ${
              status === 'Active' 
                ? 'bg-green-100 text-green-700 border-green-200' 
                : 'bg-gray-100 text-gray-500 border-gray-200'
            }`}>
              {status}
            </span>
          )}
          <div className="w-px h-8 bg-gray-200 mx-2"></div>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
            Save Draft
          </button>
          <button 
            onClick={onSave}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Row 1 — Quick identity strip (112px) */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Item Name (EN) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              placeholder="Item name in English"
            />
            <input
              type="text"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent mt-2"
              placeholder="Local name (optional)"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Item Type <span className="text-red-500">*</span>
            </label>
            <select
              value={itemType}
              onChange={(e) => setItemType(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            >
              <option value="Ingredient">Ingredient</option>
              <option value="Menu Item">Menu Item (costed)</option>
              <option value="Packaging">Packaging</option>
              <option value="Consumable">Consumable</option>
              <option value="Asset">Asset</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              SKU / Code <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              placeholder="SKU/Code"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Barcode
            </label>
            <input
              type="text"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              placeholder="Barcode (optional)"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 2 — Main workspace */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* Left tabs col-span-9 */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Tab navigation */}
          <div className="border-b border-gray-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-1 overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                      activeTab === tab.id
                        ? 'border-[#F59E0B] text-[#F59E0B]'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Classification</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Item Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={itemType}
                        onChange={(e) => setItemType(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Ingredient">Ingredient</option>
                        <option value="Menu Item">Menu Item (costed)</option>
                        <option value="Packaging">Packaging</option>
                        <option value="Consumable">Consumable</option>
                        <option value="Asset">Asset</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Vegetables">Vegetables</option>
                        <option value="Proteins">Proteins</option>
                        <option value="Dairy">Dairy</option>
                        <option value="Beverages">Beverages</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Subcategory
                      </label>
                      <input
                        type="text"
                        value={subcategory}
                        onChange={(e) => setSubcategory(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        placeholder="e.g., Fresh Produce"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Brand
                      </label>
                      <input
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        placeholder="Brand name (optional)"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Tags (Allergen/Dietary)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut Allergy', 'Halal', 'Alcohol'].map(tag => (
                        <label key={tag} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="checkbox"
                            checked={dietaryLabels.includes(tag)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setDietaryLabels([...dietaryLabels, tag]);
                              } else {
                                setDietaryLabels(dietaryLabels.filter(l => l !== tag));
                              }
                            }}
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">{tag}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Stock Behavior</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={stockTracked}
                        onChange={(e) => setStockTracked(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Stock Tracked</div>
                        <div className="text-xs text-gray-500">Enable inventory tracking for this item</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={allowNegative}
                        onChange={(e) => setAllowNegative(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Allow Negative Stock</div>
                        <div className="text-xs text-gray-500">Permit stock levels to go below zero (Admin only)</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={salesItem}
                        onChange={(e) => setSalesItem(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Sales Item</div>
                        <div className="text-xs text-gray-500">Available for direct sale (vs ingredient-only)</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={criticalItem}
                        onChange={(e) => setCriticalItem(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Critical Item</div>
                        <div className="text-xs text-gray-500">Requires extra alerts and approvals</div>
                      </div>
                    </label>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Issue Method
                      </label>
                      <select
                        value={issueMethod}
                        onChange={(e) => setIssueMethod(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="FIFO">FIFO (First In, First Out)</option>
                        <option value="FEFO">FEFO (First Expired, First Out) - Recommended for perishables</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Units & Conversions */}
            {activeTab === 'units' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Units</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Purchase UOM <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={purchaseUOM}
                        onChange={(e) => setPurchaseUOM(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="kg">kg</option>
                        <option value="carton">Carton</option>
                        <option value="box">Box</option>
                        <option value="bottle">Bottle</option>
                      </select>
                      <div className="mt-3">
                        <label className="block text-xs text-gray-500 mb-1 flex items-center gap-1">
                          <Barcode className="w-3 h-3" />
                          Barcode
                        </label>
                        <input
                          type="text"
                          value={purchaseUOMBarcode}
                          onChange={(e) => setPurchaseUOMBarcode(e.target.value)}
                          placeholder="Enter barcode"
                          className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                        <button
                          onClick={() => generateBarcode('purchase')}
                          className="w-full mt-1.5 px-2 py-1.5 bg-white border border-[#F59E0B] text-[#F59E0B] text-xs font-medium rounded hover:bg-[#FFF7ED] transition-colors"
                        >
                          Auto Generate
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Store UOM <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={storeUOM}
                        onChange={(e) => setStoreUOM(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="kg">kg</option>
                        <option value="bottle">Bottle</option>
                        <option value="can">Can</option>
                      </select>
                      <div className="mt-3">
                        <label className="block text-xs text-gray-500 mb-1 flex items-center gap-1">
                          <Barcode className="w-3 h-3" />
                          Barcode
                        </label>
                        <input
                          type="text"
                          value={storeUOMBarcode}
                          onChange={(e) => setStoreUOMBarcode(e.target.value)}
                          placeholder="Enter barcode"
                          className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                        <button
                          onClick={() => generateBarcode('store')}
                          className="w-full mt-1.5 px-2 py-1.5 bg-white border border-[#F59E0B] text-[#F59E0B] text-xs font-medium rounded hover:bg-[#FFF7ED] transition-colors"
                        >
                          Auto Generate
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Recipe UOM <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={recipeUOM}
                        onChange={(e) => setRecipeUOM(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="g">g</option>
                        <option value="ml">ml</option>
                        <option value="pcs">pcs</option>
                      </select>
                      <div className="mt-3">
                        <label className="block text-xs text-gray-500 mb-1 flex items-center gap-1">
                          <Barcode className="w-3 h-3" />
                          Barcode
                        </label>
                        <input
                          type="text"
                          value={recipeUOMBarcode}
                          onChange={(e) => setRecipeUOMBarcode(e.target.value)}
                          placeholder="Enter barcode"
                          className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                        <button
                          onClick={() => generateBarcode('recipe')}
                          className="w-full mt-1.5 px-2 py-1.5 bg-white border border-[#F59E0B] text-[#F59E0B] text-xs font-medium rounded hover:bg-[#FFF7ED] transition-colors"
                        >
                          Auto Generate
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-xs font-medium text-green-900 flex items-center gap-1">
                      <Barcode className="w-3 h-3" />
                      UOM-Specific Barcodes
                    </div>
                    <div className="text-xs text-green-700 mt-0.5">
                      Each UOM can have its own barcode (e.g., carton barcode for Purchase UOM, single unit barcode for Store UOM). This enables accurate scanning at receiving and issuing.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">\n                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Primary Base UOM
                      </label>
                      <select
                        value={baseUOM}
                        onChange={(e) => setBaseUOM(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="kg">kg (for costing)</option>
                        <option value="g">g</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Unit Precision
                      </label>
                      <select
                        value={unitPrecision}
                        onChange={(e) => setUnitPrecision(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="0">0 decimals</option>
                        <option value="2">2 decimals</option>
                        <option value="3">3 decimals</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-sm font-bold text-black">Conversion Table</h3>
                    <button
                      onClick={addConversion}
                      className="px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-xs font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <Plus className="w-3 h-3" />
                      Add Conversion
                    </button>
                  </div>

                  <div className="space-y-3 overflow-x-auto">
                    {conversions.map(conversion => (
                      <div key={conversion.id} className="bg-white border border-gray-200 rounded-lg p-3 min-w-[760px]">
                        <div className="grid grid-cols-12 gap-3 items-center mb-3">
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-500 mb-1">From UOM</label>
                            <input
                              type="text"
                              value={conversion.fromUOM}
                              onChange={(e) => {
                                const updated = conversions.map(c => 
                                  c.id === conversion.id ? { ...c, fromUOM: e.target.value } : c
                                );
                                setConversions(updated);
                              }}
                              className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-500 mb-1">To UOM</label>
                            <input
                              type="text"
                              value={conversion.toUOM}
                              onChange={(e) => {
                                const updated = conversions.map(c => 
                                  c.id === conversion.id ? { ...c, toUOM: e.target.value } : c
                                );
                                setConversions(updated);
                              }}
                              className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-500 mb-1">Factor</label>
                            <input
                              type="number"
                              value={conversion.factor}
                              onChange={(e) => {
                                const updated = conversions.map(c => 
                                  c.id === conversion.id ? { ...c, factor: parseFloat(e.target.value) || 1 } : c
                                );
                                setConversions(updated);
                              }}
                              className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-500 mb-1">Rounding</label>
                            <select 
                              value={conversion.rounding}
                              onChange={(e) => {
                                const updated = conversions.map(c => 
                                  c.id === conversion.id ? { ...c, rounding: e.target.value } : c
                                );
                                setConversions(updated);
                              }}
                              className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded bg-white"
                            >
                              <option>Round</option>
                              <option>Floor</option>
                              <option>Ceiling</option>
                            </select>
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500 mb-1">Default Use</label>
                            <select 
                              value={conversion.defaultUse}
                              onChange={(e) => {
                                const updated = conversions.map(c => 
                                  c.id === conversion.id ? { ...c, defaultUse: e.target.value } : c
                                );
                                setConversions(updated);
                              }}
                              className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded bg-white"
                            >
                              <option>Purchase</option>
                              <option>Store</option>
                              <option>Recipe</option>
                            </select>
                          </div>
                          <div className="col-span-1 flex justify-center">
                            <button
                              onClick={() => removeConversion(conversion.id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-xs font-medium text-blue-900">Example: 1 kg = 1000 g</div>
                      <div className="text-xs text-blue-700 mt-0.5">This allows automatic conversion between purchase, store, and recipe units</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Yield Conversion (for cooked items)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Raw to Cooked Yield %
                      </label>
                      <input
                        type="number"
                        placeholder="e.g., 75 (1kg raw = 0.75kg cooked)"
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Batch / Expiry */}
            {activeTab === 'batch' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Batch & Lot Tracking</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={batchTracking}
                        onChange={(e) => setBatchTracking(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Enable Batch/Lot Tracking</div>
                        <div className="text-xs text-gray-500">Track inventory by batch or lot number</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={expiryTracking}
                        onChange={(e) => setExpiryTracking(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Enable Expiry Tracking</div>
                        <div className="text-xs text-gray-500">Track expiration dates for batches</div>
                      </div>
                    </label>

                    {batchTracking && (
                      <>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Batch Format (auto-generated)
                          </label>
                          <input
                            type="text"
                            value={batchFormat}
                            onChange={(e) => setBatchFormat(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                            placeholder="e.g., LOT-YYYYMM-####"
                          />
                          <div className="text-xs text-gray-500 mt-1">Example: LOT-202501-0001</div>
                        </div>
                      </>
                    )}

                    {expiryTracking && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              Default Shelf Life (days)
                            </label>
                            <input
                              type="number"
                              value={shelfLifeDays}
                              onChange={(e) => setShelfLifeDays(e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Expiry Alert Days (multi-select)
                          </label>
                          <div className="flex gap-2">
                            {['7', '14', '30'].map(days => (
                              <label key={days} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                                <input
                                  type="checkbox"
                                  checked={expiryAlertDays.includes(days)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setExpiryAlertDays([...expiryAlertDays, days]);
                                    } else {
                                      setExpiryAlertDays(expiryAlertDays.filter(d => d !== days));
                                    }
                                  }}
                                  className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                                />
                                <span className="text-sm text-gray-700">{days} days</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={fefoEnabled}
                            onChange={(e) => setFefoEnabled(e.target.checked)}
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">FEFO Pick Preference</div>
                            <div className="text-xs text-gray-500">Auto-suggest oldest expiry when picking stock</div>
                          </div>
                        </label>

                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={allowNoExpiry}
                            onChange={(e) => setAllowNoExpiry(e.target.checked)}
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">Allow Receive Without Expiry Date</div>
                            <div className="text-xs text-gray-500">Permit GRN without mandatory expiry (policy exception)</div>
                          </div>
                        </label>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Storage & Handling */}
            {activeTab === 'storage' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Default Storage</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Default Location <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={defaultLocation}
                        onChange={(e) => setDefaultLocation(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Main Store">Main Store</option>
                        <option value="Cold Storage">Cold Storage</option>
                        <option value="Freezer">Freezer</option>
                        <option value="Bar">Bar</option>
                        <option value="Kitchen">Kitchen</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Storage Zone Type
                      </label>
                      <select
                        value={storageZone}
                        onChange={(e) => setStorageZone(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Dry">Dry Storage</option>
                        <option value="Chiller">Chiller (0-4°C)</option>
                        <option value="Freezer">Freezer (-18°C)</option>
                        <option value="Hot">Hot Holding (60°C+)</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Secondary Locations Allowed
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Kitchen', 'Prep Area', 'Bar', 'Service Counter'].map(loc => (
                        <label key={loc} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="checkbox"
                            checked={secondaryLocations.includes(loc)}
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">{loc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Min Temperature (°C)
                      </label>
                      <input
                        type="number"
                        value={minTemp}
                        onChange={(e) => setMinTemp(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Max Temperature (°C)
                      </label>
                      <input
                        type="number"
                        value={maxTemp}
                        onChange={(e) => setMaxTemp(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Handling Notes
                    </label>
                    <textarea
                      value={handlingNotes}
                      onChange={(e) => setHandlingNotes(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      placeholder="e.g., Keep sealed, avoid sunlight, refrigerate after opening"
                    />
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      HACCP / Food Safety Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      placeholder="Food safety requirements, cross-contamination risks, etc."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab 5: Vendors & Purchasing */}
            {activeTab === 'vendors' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Default Vendor</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Default Vendor
                      </label>
                      <select
                        value={defaultVendor}
                        onChange={(e) => setDefaultVendor(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select vendor...</option>
                        <option value="Fresh Farms Ltd">Fresh Farms Ltd</option>
                        <option value="Prime Meats Co">Prime Meats Co</option>
                        <option value="Dairy Best LLC">Dairy Best LLC</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Vendor Item Code
                      </label>
                      <input
                        type="text"
                        value={vendorItemCode}
                        onChange={(e) => setVendorItemCode(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Lead Time (days)
                      </label>
                      <input
                        type="number"
                        value={leadTime}
                        onChange={(e) => setLeadTime(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Minimum Order Qty
                      </label>
                      <input
                        type="number"
                        value={minOrderQty}
                        onChange={(e) => setMinOrderQty(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Last Purchase Price</div>
                      <div className="text-sm font-bold text-black">AED 3.15</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Last Purchase Date</div>
                      <div className="text-sm font-medium text-gray-900">Jan 8, 2026</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Alternative Vendors</h3>
                  <div className="space-y-2">
                    <div className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-900">Backup Supplier Co</div>
                        <div className="text-xs text-gray-500">Rank: 2 • Lead time: 3 days</div>
                      </div>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="w-full px-3 py-2 border-2 border-dashed border-gray-300 text-gray-600 text-sm rounded-lg hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Add Alternative Vendor
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Reorder / Par Levels</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Reorder Level (Min)
                      </label>
                      <input
                        type="number"
                        value={reorderLevel}
                        onChange={(e) => setReorderLevel(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Par Level (Target)
                      </label>
                      <input
                        type="number"
                        value={parLevel}
                        onChange={(e) => setParLevel(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Max Level (Optional)
                      </label>
                      <input
                        type="number"
                        value={maxLevel}
                        onChange={(e) => setMaxLevel(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-xs font-medium text-blue-900">Per Outlet/Location Overrides</div>
                    <div className="text-xs text-blue-700 mt-0.5">Click to set different par levels for each outlet</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 6: Costing & Valuation */}
            {activeTab === 'costing' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Costing Method & Valuation</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Costing Method
                      </label>
                      <select
                        value={costingMethod}
                        onChange={(e) => setCostingMethod(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="Weighted Avg">Weighted Average (Recommended)</option>
                        <option value="FIFO">FIFO</option>
                        <option value="Standard">Standard Cost</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Current Avg Cost</div>
                      <div className="text-lg font-bold text-black">AED {currentAvgCost}</div>
                      <div className="text-xs text-gray-400 mt-0.5">(Read-only)</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Last GRN Cost</div>
                      <div className="text-lg font-bold text-green-600">AED {lastGRNCost}</div>
                      <div className="text-xs text-gray-400 mt-0.5">(Read-only)</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Standard Cost</div>
                      <input
                        type="number"
                        value={standardCost}
                        onChange={(e) => setStandardCost(e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-200 rounded"
                        placeholder="Optional"
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={landedCostAllocation}
                        onChange={(e) => setLandedCostAllocation(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Landed Cost Allocation</div>
                        <div className="text-xs text-gray-500">Include freight, handling, and duties in item cost</div>
                      </div>
                    </label>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Cost Variance Alert Threshold (%)
                      </label>
                      <input
                        type="number"
                        value={costVarianceThreshold}
                        onChange={(e) => setCostVarianceThreshold(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        placeholder="e.g., 10 for 10% variance alert"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-black">UOM-Specific Costs</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Set different costs for each unit of measure</p>
                    </div>
                  </div>

                  <div className="space-y-3 overflow-x-auto">
                    {uomCosts.map(uomCost => (
                      <div key={uomCost.id} className="bg-white border border-gray-200 rounded-lg p-4 min-w-[760px]">
                        <div className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-4">
                            <label className="block text-xs text-gray-500 mb-1">UOM</label>
                            <select 
                              value={uomCost.uom}
                              onChange={(e) => {
                                const updated = uomCosts.map(u => 
                                  u.id === uomCost.id ? { ...u, uom: e.target.value } : u
                                );
                                setUomCosts(updated);
                              }}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"
                            >
                              <option value="kg">kg (Kilogram)</option>
                              <option value="g">g (Gram)</option>
                              <option value="carton">Carton</option>
                              <option value="bottle">Bottle</option>
                              <option value="can">Can</option>
                            </select>
                          </div>
                          <div className="col-span-4">
                            <label className="block text-xs text-gray-500 mb-1">Cost (AED)</label>
                            <input
                              type="number"
                              value={uomCost.cost}
                              onChange={(e) => {
                                const updated = uomCosts.map(u => 
                                  u.id === uomCost.id ? { ...u, cost: e.target.value } : u
                                );
                                setUomCosts(updated);
                              }}
                              step="0.01"
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg"
                              placeholder="0.00"
                            />
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500 mb-1">Primary</label>
                            <div className="flex items-center h-[38px]">
                              <input
                                type="checkbox"
                                checked={uomCost.isPrimary}
                                onChange={(e) => {
                                  const updated = uomCosts.map(u => 
                                    u.id === uomCost.id ? { ...u, isPrimary: e.target.checked } : u
                                  );
                                  setUomCosts(updated);
                                }}
                                className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                              />
                              <span className="ml-2 text-xs text-gray-600">Use for costing</span>
                            </div>
                          </div>
                          <div className="col-span-1 flex items-end justify-center h-full pb-2">
                            {!uomCost.isPrimary && (
                              <button className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <button className="w-full px-3 py-2 border-2 border-dashed border-gray-300 text-gray-600 text-sm rounded-lg hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Add UOM Cost
                    </button>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-xs font-medium text-blue-900">How it works</div>
                    <div className="text-xs text-blue-700 mt-1">
                      When purchasing in different UOMs, the system will use the specific cost for that UOM. Example: 1 carton = AED 38.40, 1 bottle = AED 3.20, 1000ml = AED 3.20
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-amber-900">Cost Lock (Permission Required)</div>
                      <div className="text-xs text-amber-700 mt-0.5">
                        Cost edits are restricted to Inventory Manager and Finance Admin roles. Contact your system administrator to modify costing settings.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 7: Recipe / BOM */}
            {activeTab === 'recipe' && (
              <div className="max-w-4xl space-y-6">
                {itemType === 'Menu Item' ? (
                  <>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                      <h3 className="text-sm font-bold text-black mb-4">Recipe Mapping</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Linked Recipe/BOM (from PrepLab)
                          </label>
                          <select
                            value={linkedRecipe}
                            onChange={(e) => setLinkedRecipe(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select recipe...</option>
                            <option value="recipe-001">Margherita Pizza Recipe</option>
                            <option value="recipe-002">Pepperoni Pizza Recipe</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              Yield % (Cooked Yield)
                            </label>
                            <input
                              type="number"
                              value={yieldPercent}
                              onChange={(e) => setYieldPercent(e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                              placeholder="e.g., 85"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              Portion Size
                            </label>
                            <input
                              type="text"
                              value={portionSize}
                              onChange={(e) => setPortionSize(e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                              placeholder="e.g., 1 pizza, 250g"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">Theoretical vs Actual Variance Tracking</div>
                              <div className="text-xs text-gray-500">Track differences between recipe cost and actual consumption</div>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="text-sm font-medium text-blue-900">PrepLab Integration</div>
                      <div className="text-xs text-blue-700 mt-1">
                        Recipes are managed in PrepLab module. Link existing recipes here for automatic cost calculation and consumption tracking.
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                    <div className="text-center py-8">
                      <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <div className="text-sm font-medium text-gray-900">Recipe/BOM Not Applicable</div>
                      <div className="text-xs text-gray-500 mt-1">
                        Recipe mapping is only available for "Menu Item (costed)" type items.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 8: Accounting & Tax */}
            {activeTab === 'accounting' && (
              <div className="max-w-4xl space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="text-sm font-medium text-blue-900">LedgerOne Integration</div>
                  <div className="text-xs text-blue-700 mt-1">
                    Map this item to GL accounts for automatic financial posting from inventory transactions.
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">GL Account Mapping</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Inventory GL Account <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={inventoryAccount}
                        onChange={(e) => setInventoryAccount(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="1400 - Inventory">1400 - Inventory</option>
                        <option value="1410 - Raw Materials">1410 - Raw Materials</option>
                        <option value="1420 - Finished Goods">1420 - Finished Goods</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        COGS GL Account <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={cogsAccount}
                        onChange={(e) => setCogsAccount(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="5100 - COGS">5100 - COGS - Cost of Goods Sold</option>
                        <option value="5110 - Food Cost">5110 - Food Cost</option>
                        <option value="5120 - Beverage Cost">5120 - Beverage Cost</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Wastage Expense Account
                      </label>
                      <select
                        value={wastageAccount}
                        onChange={(e) => setWastageAccount(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="5300 - Wastage">5300 - Wastage Expense</option>
                        <option value="5310 - Spoilage">5310 - Spoilage & Damage</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Stock Adjustment Account
                      </label>
                      <select
                        value={adjustmentAccount}
                        onChange={(e) => setAdjustmentAccount(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="5400 - Stock Adjustments">5400 - Stock Adjustments</option>
                        <option value="5410 - Stock Variances">5410 - Stock Count Variances</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Tax Configuration</h3>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Tax Code (VAT Code Mapping)
                    </label>
                    <select
                      value={taxCode}
                      onChange={(e) => setTaxCode(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="">Select tax code...</option>
                      <option value="VAT-5">VAT-5% (Standard)</option>
                      <option value="VAT-0">VAT-0% (Zero-rated)</option>
                      <option value="VAT-EX">VAT-Exempt</option>
                    </select>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Posting Controls</h3>
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={postingRequired}
                      onChange={(e) => setPostingRequired(e.target.checked)}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">Posting Required</div>
                      <div className="text-xs text-gray-500">Block receipts and issues if GL accounts not mapped</div>
                    </div>
                  </label>

                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-xs font-medium text-blue-900">Outlet-wise Account Mapping Override</div>
                    <div className="text-xs text-blue-700 mt-0.5">Different outlets can use different GL accounts for this item</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right "Health & Quick Actions" panel col-span-3 */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-white flex flex-col flex-shrink-0">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Card 1: Item Health */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-black">Item Health</h3>
                {allHealthy ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">UOM Conversions</span>
                  {healthChecks.uomConversions ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Vendor Set</span>
                  {healthChecks.vendorSet ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Par Levels Set</span>
                  {healthChecks.parLevelsSet ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Batch/Expiry Policy</span>
                  {healthChecks.batchExpiryOk ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Accounting Mapped</span>
                  {healthChecks.accountingMapped ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>
              </div>
            </div>

            {/* Card 2: Quick Actions */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <h3 className="text-sm font-bold text-black mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button 
                  onClick={handleViewStockOnHand}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Stock on Hand
                </button>
                <button 
                  onClick={handleViewStockLedger}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  View Stock Ledger
                </button>
                <button 
                  onClick={handleStartCount}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <ClipboardList className="w-4 h-4" />
                  Start Count
                </button>
                <button 
                  onClick={handleCreateGRN}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create GRN
                </button>
                <button 
                  onClick={handleMarkUnavailable}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Mark Unavailable
                </button>
              </div>
            </div>

            {/* Card 3: Attachments & Images */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <h3 className="text-sm font-bold text-black mb-3">Attachments & Images</h3>
              
              <div className="mb-4">
                <div className="text-xs font-medium text-gray-700 mb-2">Images</div>
                <button className="w-full px-3 py-2 border-2 border-dashed border-gray-300 text-gray-600 text-sm rounded-lg hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors flex items-center justify-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Upload Image
                </button>
              </div>

              <div>
                <div className="text-xs font-medium text-gray-700 mb-2">Documents</div>
                <button className="w-full px-3 py-2 border-2 border-dashed border-gray-300 text-gray-600 text-sm rounded-lg hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors flex items-center justify-center gap-2">
                  <Paperclip className="w-4 h-4" />
                  Attach File
                </button>
                <div className="text-xs text-gray-500 mt-1">Spec sheets, certificates, invoices</div>
              </div>
            </div>

            {/* Card 4: Audit Info */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Audit Trail</h3>
              <div className="text-xs text-gray-600 space-y-1">
                <div>Created: Jan 5, 2026 by Admin</div>
                <div>Last Modified: Jan 10, 2026</div>
                <div>Cost Changes: 3 revisions</div>
                <button className="text-[#F59E0B] hover:underline mt-2">View Full History →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
