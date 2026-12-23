import { useState } from 'react';
import { 
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  Tag,
  Info,
  Grid3x3,
  Package
} from 'lucide-react';

interface CategoriesProps {
  onNavigate: (screen: string) => void;
}

interface SubCategory {
  id: number;
  name: string;
  code: string;
  description: string;
  itemCount: number;
  status: 'Active' | 'Inactive';
}

interface Category {
  id: number;
  name: string;
  code: string;
  description: string;
  color: string;
  icon: string;
  itemCount: number;
  subcategoryCount: number;
  status: 'Active' | 'Inactive';
  subcategories: SubCategory[];
  expanded?: boolean;
}

export default function Categories({ onNavigate }: CategoriesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false);
  const [showCreateSubcategoryModal, setShowCreateSubcategoryModal] = useState(false);
  const [selectedParentCategory, setSelectedParentCategory] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'tree' | 'flat'>('tree');

  // Mock data for Categories with Subcategories
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: 'Vegetables',
      code: 'VEG',
      description: 'Fresh and frozen vegetables',
      color: '#10B981',
      icon: '🥬',
      itemCount: 45,
      subcategoryCount: 4,
      status: 'Active',
      expanded: true,
      subcategories: [
        { id: 101, name: 'Fresh Produce', code: 'VEG-FP', description: 'Fresh vegetables', itemCount: 25, status: 'Active' },
        { id: 102, name: 'Frozen Vegetables', code: 'VEG-FZ', description: 'Frozen vegetable items', itemCount: 12, status: 'Active' },
        { id: 103, name: 'Leafy Greens', code: 'VEG-LG', description: 'Lettuce, spinach, herbs', itemCount: 5, status: 'Active' },
        { id: 104, name: 'Root Vegetables', code: 'VEG-RT', description: 'Potatoes, carrots, onions', itemCount: 3, status: 'Active' }
      ]
    },
    {
      id: 2,
      name: 'Proteins',
      code: 'PROT',
      description: 'Meat, poultry, seafood',
      color: '#EF4444',
      icon: '🍖',
      itemCount: 67,
      subcategoryCount: 5,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 201, name: 'Chicken', code: 'PROT-CHK', description: 'Chicken products', itemCount: 18, status: 'Active' },
        { id: 202, name: 'Beef', code: 'PROT-BF', description: 'Beef products', itemCount: 15, status: 'Active' },
        { id: 203, name: 'Seafood', code: 'PROT-SF', description: 'Fish and seafood', itemCount: 22, status: 'Active' },
        { id: 204, name: 'Lamb', code: 'PROT-LMB', description: 'Lamb products', itemCount: 8, status: 'Active' },
        { id: 205, name: 'Processed Meats', code: 'PROT-PM', description: 'Sausages, deli meats', itemCount: 4, status: 'Active' }
      ]
    },
    {
      id: 3,
      name: 'Dairy & Eggs',
      code: 'DAIRY',
      description: 'Milk, cheese, eggs, butter',
      color: '#F59E0B',
      icon: '🧀',
      itemCount: 34,
      subcategoryCount: 4,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 301, name: 'Milk & Cream', code: 'DAIRY-MK', description: 'Liquid dairy products', itemCount: 8, status: 'Active' },
        { id: 302, name: 'Cheese', code: 'DAIRY-CH', description: 'All cheese varieties', itemCount: 15, status: 'Active' },
        { id: 303, name: 'Eggs', code: 'DAIRY-EG', description: 'Fresh eggs', itemCount: 3, status: 'Active' },
        { id: 304, name: 'Butter & Spreads', code: 'DAIRY-BT', description: 'Butter and margarine', itemCount: 8, status: 'Active' }
      ]
    },
    {
      id: 4,
      name: 'Beverages',
      code: 'BEV',
      description: 'Drinks, juices, sodas',
      color: '#3B82F6',
      icon: '🥤',
      itemCount: 89,
      subcategoryCount: 6,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 401, name: 'Soft Drinks', code: 'BEV-SD', description: 'Carbonated beverages', itemCount: 25, status: 'Active' },
        { id: 402, name: 'Juices', code: 'BEV-JU', description: 'Fruit juices', itemCount: 18, status: 'Active' },
        { id: 403, name: 'Coffee & Tea', code: 'BEV-CT', description: 'Hot beverages', itemCount: 22, status: 'Active' },
        { id: 404, name: 'Water', code: 'BEV-WT', description: 'Still and sparkling water', itemCount: 12, status: 'Active' },
        { id: 405, name: 'Energy Drinks', code: 'BEV-ED', description: 'Energy and sports drinks', itemCount: 8, status: 'Active' },
        { id: 406, name: 'Syrups & Concentrates', code: 'BEV-SY', description: 'Beverage bases', itemCount: 4, status: 'Active' }
      ]
    },
    {
      id: 5,
      name: 'Dry Goods',
      code: 'DRY',
      description: 'Rice, flour, pasta, grains',
      color: '#A855F7',
      icon: '🌾',
      itemCount: 56,
      subcategoryCount: 5,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 501, name: 'Rice & Grains', code: 'DRY-RG', description: 'Rice varieties and grains', itemCount: 15, status: 'Active' },
        { id: 502, name: 'Flour & Baking', code: 'DRY-FL', description: 'Flours and baking mixes', itemCount: 12, status: 'Active' },
        { id: 503, name: 'Pasta & Noodles', code: 'DRY-PS', description: 'Pasta varieties', itemCount: 18, status: 'Active' },
        { id: 504, name: 'Pulses & Legumes', code: 'DRY-PL', description: 'Beans, lentils, chickpeas', itemCount: 8, status: 'Active' },
        { id: 505, name: 'Cereals', code: 'DRY-CR', description: 'Breakfast cereals', itemCount: 3, status: 'Active' }
      ]
    },
    {
      id: 6,
      name: 'Condiments & Sauces',
      code: 'COND',
      description: 'Sauces, dressings, spices',
      color: '#EC4899',
      icon: '🍯',
      itemCount: 78,
      subcategoryCount: 4,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 601, name: 'Sauces', code: 'COND-SC', description: 'Cooking and table sauces', itemCount: 32, status: 'Active' },
        { id: 602, name: 'Spices & Herbs', code: 'COND-SP', description: 'Dried spices and herbs', itemCount: 28, status: 'Active' },
        { id: 603, name: 'Oils & Vinegars', code: 'COND-OV', description: 'Cooking oils and vinegars', itemCount: 12, status: 'Active' },
        { id: 604, name: 'Dressings', code: 'COND-DR', description: 'Salad dressings', itemCount: 6, status: 'Active' }
      ]
    },
    {
      id: 7,
      name: 'Packaging',
      code: 'PKG',
      description: 'Disposables, containers, wraps',
      color: '#6B7280',
      icon: '📦',
      itemCount: 42,
      subcategoryCount: 3,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 701, name: 'Food Containers', code: 'PKG-FC', description: 'Takeaway containers', itemCount: 18, status: 'Active' },
        { id: 702, name: 'Wraps & Films', code: 'PKG-WF', description: 'Cling film, foil, paper', itemCount: 12, status: 'Active' },
        { id: 703, name: 'Disposable Cutlery', code: 'PKG-DC', description: 'Plates, cups, utensils', itemCount: 12, status: 'Active' }
      ]
    },
    {
      id: 8,
      name: 'Cleaning Supplies',
      code: 'CLEAN',
      description: 'Detergents, sanitizers, chemicals',
      color: '#14B8A6',
      icon: '🧼',
      itemCount: 23,
      subcategoryCount: 2,
      status: 'Active',
      expanded: false,
      subcategories: [
        { id: 801, name: 'Detergents', code: 'CLEAN-DT', description: 'Dishwashing and cleaning', itemCount: 15, status: 'Active' },
        { id: 802, name: 'Sanitizers', code: 'CLEAN-SN', description: 'Hand sanitizers and disinfectants', itemCount: 8, status: 'Active' }
      ]
    }
  ]);

  const toggleCategory = (categoryId: number) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? { ...cat, expanded: !cat.expanded } : cat
    ));
  };

  const filteredCategories = categories.filter(category => {
    const matchesCategory = category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           category.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubcategory = category.subcategories.some(sub =>
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesCategory || matchesSubcategory;
  });

  const totalCategories = categories.filter(c => c.status === 'Active').length;
  const totalSubcategories = categories.reduce((sum, cat) => 
    sum + cat.subcategories.filter(sub => sub.status === 'Active').length, 0
  );
  const totalItems = categories.reduce((sum, cat) => sum + cat.itemCount, 0);

  const handleCreateCategory = () => {
    alert('✅ Category Created!\n\nName: Bakery\nCode: BAKE\nColor: #F97316\nStatus: Active\n\nThe new category is now available for use.');
    setShowCreateCategoryModal(false);
  };

  const handleCreateSubcategory = () => {
    alert('✅ Subcategory Created!\n\nName: Bread & Rolls\nCode: BAKE-BR\nParent: Bakery\nStatus: Active\n\nThe new subcategory is now available for use.');
    setShowCreateSubcategoryModal(false);
  };

  const handleAddSubcategory = (categoryId: number) => {
    setSelectedParentCategory(categoryId);
    setShowCreateSubcategoryModal(true);
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Categories</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage item categories and subcategories</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg max-2xl:flex-wrap">
            <button
              onClick={() => setViewMode('tree')}
              className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded transition-colors ${
                viewMode === 'tree' ? 'bg-white text-[#F59E0B] shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tree View
            </button>
            <button
              onClick={() => setViewMode('flat')}
              className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded transition-colors ${
                viewMode === 'flat' ? 'bg-white text-[#F59E0B] shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Flat View
            </button>
          </div>
          <button
            onClick={() => setShowCreateCategoryModal(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Create Category
          </button>
        </div>
      </div>

      {/* Search and Stats Bar */}
      <div className="border-b border-gray-200 bg-white flex-shrink-0">
        <div className="px-4 sm:px-6 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories or subcategories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-start sm:gap-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalCategories}</div>
              <div className="text-xs text-gray-500">Categories</div>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalSubcategories}</div>
              <div className="text-xs text-gray-500">Subcategories</div>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalItems}</div>
              <div className="text-xs text-gray-500">Total Items</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          {/* Info Card */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-blue-900">About Categories & Subcategories</div>
              <div className="text-xs text-blue-700 mt-1">
                Organize your inventory with a two-level hierarchy. Categories group related items (e.g., "Vegetables"), while subcategories provide finer classification (e.g., "Fresh Produce", "Frozen Vegetables"). This structure helps with reporting, searching, and menu organization.
              </div>
            </div>
          </div>

          {/* Tree View */}
          {viewMode === 'tree' && (
            <div className="space-y-3">
              {filteredCategories.map(category => (
                <div key={category.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  {/* Category Header */}
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <div className="flex items-center gap-3 flex-1 min-w-0 max-2xl:flex-wrap max-lg:basis-full">
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        {category.expanded ? (
                          <ChevronDown className="w-4 h-4 text-gray-600" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
                      
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        {category.icon}
                      </div>

                      <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-7.5rem)]">
                        <div className="flex items-center gap-2 max-sm:flex-wrap">
                          <h3 className="text-sm font-bold text-black">{category.name}</h3>
                          <span className="px-2 py-0.5 text-xs font-mono text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                            {category.code}
                          </span>
                          {category.status === 'Active' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{category.description}</p>
                      </div>

                      <div className="flex items-center gap-6 mr-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">{category.subcategoryCount}</div>
                          <div className="text-xs text-gray-500">Subcategories</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">{category.itemCount}</div>
                          <div className="text-xs text-gray-500">Items</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 max-2xl:flex-wrap">
                      <button
                        onClick={() => handleAddSubcategory(category.id)}
                        className="px-3 py-1.5 text-xs font-medium text-[#F59E0B] bg-[#FFF7ED] border border-[#F59E0B] rounded-lg hover:bg-[#FED7AA] transition-colors flex items-center gap-1 whitespace-nowrap"
                      >
                        <Plus className="w-3 h-3" />
                        Add Subcategory
                      </button>
                      <button className="p-2 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Subcategories */}
                  {category.expanded && category.subcategories.length > 0 && (
                    <div className="border-t border-gray-200 bg-gray-50">
                      {category.subcategories.map((subcategory, index) => (
                        <div
                          key={subcategory.id}
                          className={`max-sm:flex-wrap gap-y-2 flex items-center justify-between px-4 py-3 pl-6 sm:pl-16 hover:bg-gray-100 transition-colors ${
                            index !== category.subcategories.length - 1 ? 'border-b border-gray-200' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0 max-2xl:flex-wrap max-lg:basis-full">
                            <Tag className="w-4 h-4 text-gray-400" />
                            <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-7.5rem)]">
                              <div className="flex items-center gap-2 max-sm:flex-wrap">
                                <span className="text-sm font-semibold text-gray-900">{subcategory.name}</span>
                                <span className="px-2 py-0.5 text-xs font-mono text-gray-600 bg-white border border-gray-200 rounded whitespace-nowrap">
                                  {subcategory.code}
                                </span>
                                {subcategory.status === 'Active' ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded whitespace-nowrap">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Active
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-200 rounded whitespace-nowrap">
                                    <XCircle className="w-3 h-3" />
                                    Inactive
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-0.5">{subcategory.description}</p>
                            </div>

                            <div className="text-center mr-4">
                              <div className="text-sm font-bold text-gray-900">{subcategory.itemCount}</div>
                              <div className="text-xs text-gray-500">Items</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 max-2xl:flex-wrap">
                            <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="p-12 text-center bg-white border border-gray-200 rounded-lg">
                  <Folder className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No categories found matching your search</p>
                </div>
              )}
            </div>
          )}

          {/* Flat View */}
          {viewMode === 'flat' && (
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto"><table className="w-full min-w-[805px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Items</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredCategories.map(category => (
                    <>
                      {/* Category Row */}
                      <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-8 h-8 rounded flex items-center justify-center text-lg flex-shrink-0"
                              style={{ backgroundColor: `${category.color}20` }}
                            >
                              {category.icon}
                            </div>
                            <span className="text-sm font-bold text-black">{category.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 text-xs font-mono text-gray-700 bg-gray-100 rounded whitespace-nowrap">{category.code}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-700 bg-blue-50 rounded whitespace-nowrap">
                            <Folder className="w-3 h-3" />
                            Category
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-gray-600">{category.description}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-semibold text-gray-900">{category.itemCount}</span>
                        </td>
                        <td className="px-4 py-3">
                          {category.status === 'Active' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {/* Subcategory Rows */}
                      {category.subcategories.map(subcategory => (
                        <tr key={subcategory.id} className="bg-gray-50 hover:bg-gray-100 transition-colors">
                          <td className="px-4 py-3 pl-12">
                            <div className="flex items-center gap-2">
                              <Tag className="w-4 h-4 text-gray-400" />
                              <span className="text-sm font-semibold text-gray-900">{subcategory.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 text-xs font-mono text-gray-700 bg-white border border-gray-200 rounded whitespace-nowrap">{subcategory.code}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-purple-700 bg-purple-50 rounded whitespace-nowrap">
                              <Tag className="w-3 h-3" />
                              Subcategory
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-600">{subcategory.description}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm font-semibold text-gray-900">{subcategory.itemCount}</span>
                          </td>
                          <td className="px-4 py-3">
                            {subcategory.status === 'Active' ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                                <CheckCircle2 className="w-3 h-3" />
                                Active
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                                <XCircle className="w-3 h-3" />
                                Inactive
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-2">
                              <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table></div>

              {filteredCategories.length === 0 && (
                <div className="p-12 text-center">
                  <Folder className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No categories found matching your search</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create Category Modal */}
      {showCreateCategoryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Category</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Bakery"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., BAKE"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  placeholder="Brief description of this category"
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Color
                  </label>
                  <input
                    type="color"
                    defaultValue="#F59E0B"
                    className="w-full h-10 px-1 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Icon (Emoji)
                  </label>
                  <input
                    type="text"
                    placeholder="🍞"
                    maxLength={2}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreateCategoryModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCategory}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Subcategory Modal */}
      {showCreateSubcategoryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Subcategory</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Parent Category <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select parent category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id} selected={cat.id === selectedParentCategory}>
                      {cat.name} ({cat.code})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Subcategory Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Bread & Rolls"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., BAKE-BR"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  placeholder="Brief description of this subcategory"
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => {
                  setShowCreateSubcategoryModal(false);
                  setSelectedParentCategory(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSubcategory}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Subcategory
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
