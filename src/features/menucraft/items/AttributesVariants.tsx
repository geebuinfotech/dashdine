import { Plus, GripVertical, Edit3, Trash2, AlertCircle, Package, Grid3x3, List, Search, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import NewAttributeModal from '../modals/NewAttributeModal';
import AddAttributeValueModal from '../modals/AddAttributeValueModal';
import GenerateVariantsModal from '../modals/GenerateVariantsModal';
import VariantEditorDrawer from '../drawers/VariantEditorDrawer';
import VariantBulkEditModal from '../modals/VariantBulkEditModal';
import AttributeLibraryDrawer from '../drawers/AttributeLibraryDrawer';

interface AttributesVariantsProps {
  itemData: any;
  onUpdate: (field: string, value: any) => void;
}

interface AttributeValue {
  name: string;
  code: string;
  sort: number;
  isDefault: boolean;
  active: boolean;
  useInVariantName: boolean;
  useInSKU: boolean;
}

interface Attribute {
  id: string;
  name: string;
  localName: string;
  type: 'dropdown' | 'color' | 'image' | 'text';
  reusableInLibrary: boolean;
  allowMultiSelect: boolean;
  useInSKU: boolean;
  useInVariantName: boolean;
  values: AttributeValue[];
}

interface Variant {
  id: string;
  name: string;
  sku: string;
  price: number | null;
  channelPrices: {
    pos?: number;
    qr?: number;
    delivery?: number;
    aggregator?: number;
  };
  station: string;
  active: boolean;
  attributeValues: Record<string, string>;
}

export default function AttributesVariants({ itemData, onUpdate }: AttributesVariantsProps) {
  const [showNewAttributeModal, setShowNewAttributeModal] = useState(false);
  const [showAddValueModal, setShowAddValueModal] = useState(false);
  const [showGenerateVariantsModal, setShowGenerateVariantsModal] = useState(false);
  const [showVariantEditor, setShowVariantEditor] = useState(false);
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  const [showAttributeLibrary, setShowAttributeLibrary] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState<Attribute | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'matrix'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Mock attributes data
  const [attributes, setAttributes] = useState<Attribute[]>([
    {
      id: '1',
      name: 'Size',
      localName: '',
      type: 'dropdown',
      reusableInLibrary: true,
      allowMultiSelect: false,
      useInSKU: true,
      useInVariantName: true,
      values: [
        { name: 'Small', code: 'S', sort: 1, isDefault: false, active: true, useInVariantName: true, useInSKU: true },
        { name: 'Medium', code: 'M', sort: 2, isDefault: true, active: true, useInVariantName: true, useInSKU: true },
        { name: 'Large', code: 'L', sort: 3, isDefault: false, active: true, useInVariantName: true, useInSKU: true }
      ]
    },
    {
      id: '2',
      name: 'Flavor',
      localName: '',
      type: 'dropdown',
      reusableInLibrary: true,
      allowMultiSelect: false,
      useInSKU: true,
      useInVariantName: true,
      values: [
        { name: 'Vanilla', code: 'VAN', sort: 1, isDefault: true, active: true, useInVariantName: true, useInSKU: true },
        { name: 'Chocolate', code: 'CHO', sort: 2, isDefault: false, active: true, useInVariantName: true, useInSKU: true },
        { name: 'Strawberry', code: 'STR', sort: 3, isDefault: false, active: true, useInVariantName: true, useInSKU: true }
      ]
    }
  ]);

  // Mock variants data
  const [variants, setVariants] = useState<Variant[]>([
    {
      id: '1',
      name: 'Small / Vanilla',
      sku: 'PIZZA-S-VAN',
      price: 35,
      channelPrices: { pos: 35, qr: 33 },
      station: 'Kitchen',
      active: true,
      attributeValues: { Size: 'Small', Flavor: 'Vanilla' }
    },
    {
      id: '2',
      name: 'Small / Chocolate',
      sku: 'PIZZA-S-CHO',
      price: 37,
      channelPrices: {},
      station: 'Kitchen',
      active: true,
      attributeValues: { Size: 'Small', Flavor: 'Chocolate' }
    },
    {
      id: '3',
      name: 'Medium / Vanilla',
      sku: 'PIZZA-M-VAN',
      price: 45,
      channelPrices: {},
      station: 'Kitchen',
      active: true,
      attributeValues: { Size: 'Medium', Flavor: 'Vanilla' }
    }
  ]);

  const handleAddAttribute = (attribute: Attribute) => {
    setAttributes([...attributes, { ...attribute, id: Date.now().toString() }]);
    setShowNewAttributeModal(false);
  };

  const handleRemoveAttribute = (id: string) => {
    setAttributes(attributes.filter(attr => attr.id !== id));
  };

  const handleEditAttribute = (attribute: Attribute) => {
    setSelectedAttribute(attribute);
    setShowAddValueModal(true);
  };

  const handleAddValue = (value: AttributeValue) => {
    if (selectedAttribute) {
      const updatedAttributes = attributes.map(attr => 
        attr.id === selectedAttribute.id 
          ? { ...attr, values: [...attr.values, value] }
          : attr
      );
      setAttributes(updatedAttributes);
    }
    setShowAddValueModal(false);
  };

  const handleGenerateVariants = (config: any) => {
    // Generate all combinations
    const newVariants: Variant[] = [];
    // Implementation would generate combinations here
    setShowGenerateVariantsModal(false);
  };

  const handleEditVariant = (variant: Variant) => {
    setSelectedVariant(variant);
    setShowVariantEditor(true);
  };

  const handleSaveVariant = (updatedVariant: Variant) => {
    setVariants(variants.map(v => v.id === updatedVariant.id ? updatedVariant : v));
    setShowVariantEditor(false);
  };

  const filteredVariants = variants.filter(variant => {
    const matchesSearch = variant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          variant.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'active' && variant.active) || 
                          (statusFilter === 'inactive' && !variant.active);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Intro Status Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-4 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-dd-text font-bold text-lg mb-2">Attributes & Variants</h3>
            <p className="text-sm text-dd-muted mb-4">
              Create attributes (Size/Flavor/Color) → generate variants → set price/SKU per variant.
            </p>
            <div className="flex gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => setShowNewAttributeModal(true)}
                className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-text rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Attribute
              </button>
              <button 
                onClick={() => setShowAttributeLibrary(true)}
                className="px-4 py-2 bg-white border border-dd-border text-sm text-dd-muted rounded-lg hover:bg-gray-50 transition-colors font-medium whitespace-nowrap"
              >
                Manage Attribute Library
              </button>
              <button 
                onClick={() => setShowGenerateVariantsModal(true)}
                className="px-4 py-2 bg-dd-saffron text-dd-navy text-sm rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
              >
                <Package className="w-4 h-4" />
                Generate Variants
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Attributes List Card */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h3 className="text-dd-text font-semibold text-lg">Attributes for this Item</h3>
            <p className="text-sm text-dd-muted mt-1">{attributes.length} attribute{attributes.length !== 1 ? 's' : ''} defined</p>
          </div>
          <button 
            onClick={() => setShowNewAttributeModal(true)}
            className="px-4 py-2 text-sm text-dd-saffron hover:bg-dd-saffron/5 rounded-lg transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        <div className="space-y-3">
          {attributes.map((attribute, index) => (
            <div key={attribute.id} className="bg-gray-50 rounded-xl border border-dd-border p-4">
              <div className="flex items-center gap-3">
                <GripVertical className="w-5 h-5 text-dd-muted cursor-move" />
                <h4 className="text-dd-text font-semibold flex-1 min-w-0">{attribute.name}</h4>
                <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium capitalize whitespace-nowrap">
                  {attribute.type}
                </span>
                <span className="px-2 py-1 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  {attribute.values.length} values
                </span>
                <button 
                  onClick={() => handleEditAttribute(attribute)}
                  className="text-sm text-dd-saffron hover:text-dd-saffron-hover font-medium"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleRemoveAttribute(attribute.id)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-dd-danger" />
                </button>
              </div>
            </div>
          ))}

          {attributes.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-dd-border">
              <Package className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
              <h4 className="text-dd-text font-semibold mb-2">No attributes yet</h4>
              <p className="text-sm text-dd-muted mb-4">Create attributes like Size, Flavor, Color to enable variants</p>
              <button 
                onClick={() => setShowNewAttributeModal(true)}
                className="px-5 py-2.5 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium whitespace-nowrap"
              >
                Create First Attribute
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Attribute Values Card (for selected attribute) */}
      {selectedAttribute && (
        <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-dd-text font-semibold text-lg">Values — {selectedAttribute.name}</h3>
              <p className="text-sm text-dd-muted mt-1">Manage attribute values</p>
            </div>
            <button 
              onClick={() => setShowAddValueModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy text-sm rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Value
            </button>
          </div>

          <div className="border border-dd-border rounded-xl overflow-x-auto">
            <table className="w-full min-w-[575px]">
              <thead className="bg-gray-50 border-b border-dd-border">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Value</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Code</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Sort</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Default</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dd-border">
                {selectedAttribute.values.map((value, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-dd-text font-medium">{value.name}</td>
                    <td className="px-4 py-3 text-sm text-dd-muted">{value.code}</td>
                    <td className="px-4 py-3 text-sm text-dd-muted">{value.sort}</td>
                    <td className="px-4 py-3 text-center">
                      {value.isDefault && (
                        <span className="px-2 py-1 bg-dd-saffron/10 text-dd-saffron rounded text-xs font-semibold whitespace-nowrap">
                          Default
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-semibold ${value.active ? 'bg-dd-success/10 text-dd-success' : 'bg-gray-100 text-dd-muted'}`}>
                        {value.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Variants Manager Card */}
      <div className="bg-white rounded-xl border border-dd-border p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-3">
            <h3 className="text-dd-text font-semibold text-lg">Variants</h3>
            <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded text-xs font-semibold whitespace-nowrap">
              {variants.length} variant{variants.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <select 
              value={viewMode} 
              onChange={(e) => setViewMode(e.target.value as 'list' | 'matrix')}
              className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="list">List View</option>
              <option value="matrix">Matrix View</option>
            </select>
            <button 
              onClick={() => setShowBulkEditModal(true)}
              className="px-4 py-2 text-sm text-dd-text bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors font-medium whitespace-nowrap"
            >
              Bulk Edit
            </button>
          </div>
        </div>

        {/* Quick Tools */}
        <div className="flex items-center gap-3 mb-6 max-2xl:flex-wrap">
          <div className="flex-1 relative max-sm:basis-full min-w-0">
            <Search className="w-4 h-4 text-dd-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search variants by name or SKU..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button className="px-4 py-2.5 text-sm text-dd-text bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* List View */}
        {viewMode === 'list' && (
          <div className="border border-dd-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full min-w-[805px]">
              <thead className="bg-gray-50 border-b border-dd-border">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Variant</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">SKU</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Channel Prices</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text">Station</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-dd-text">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dd-border">
                {filteredVariants.map((variant) => (
                  <tr key={variant.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-dd-text font-medium">{variant.name}</td>
                    <td className="px-4 py-3 text-sm text-dd-muted font-mono">{variant.sku}</td>
                    <td className="px-4 py-3 text-sm text-dd-text font-semibold">
                      AED {variant.price?.toFixed(2) || '—'}
                    </td>
                    <td className="px-4 py-3">
                      {Object.keys(variant.channelPrices).length > 0 ? (
                        <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                          {Object.keys(variant.channelPrices).map(ch => ch.toUpperCase()).join('+')}
                        </span>
                      ) : (
                        <span className="text-xs text-dd-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-dd-muted">{variant.station}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-semibold ${variant.active ? 'bg-dd-success/10 text-dd-success' : 'bg-gray-100 text-dd-muted'}`}>
                        {variant.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button 
                        onClick={() => handleEditVariant(variant)}
                        className="text-sm text-dd-saffron hover:text-dd-saffron-hover font-medium"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>

            {filteredVariants.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-30" />
                <p className="text-sm text-dd-muted">No variants found</p>
              </div>
            )}
          </div>
        )}

        {/* Matrix View */}
        {viewMode === 'matrix' && attributes.length >= 2 && (
          <div className="bg-gray-50 rounded-xl border border-dd-border p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Grid3x3 className="w-5 h-5 text-dd-muted" />
              <p className="text-sm text-dd-muted">
                Matrix shows {attributes[0]?.name} (rows) × {attributes[1]?.name} (cols)
              </p>
            </div>
            <div className="bg-white rounded-lg border border-dd-border overflow-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-dd-text border-r border-dd-border">
                      {attributes[0]?.name} / {attributes[1]?.name}
                    </th>
                    {attributes[1]?.values.map((colValue) => (
                      <th key={colValue.name} className="px-4 py-3 text-center text-xs font-semibold text-dd-text">
                        {colValue.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attributes[0]?.values.map((rowValue) => (
                    <tr key={rowValue.name} className="border-t border-dd-border">
                      <td className="px-4 py-3 text-sm font-semibold text-dd-text bg-gray-50 border-r border-dd-border">
                        {rowValue.name}
                      </td>
                      {attributes[1]?.values.map((colValue) => {
                        const variant = variants.find(v => 
                          v.attributeValues[attributes[0].name] === rowValue.name &&
                          v.attributeValues[attributes[1].name] === colValue.name
                        );
                        return (
                          <td 
                            key={colValue.name} 
                            onClick={() => variant && handleEditVariant(variant)}
                            className="px-4 py-3 text-center cursor-pointer hover:bg-gray-100 transition-colors"
                          >
                            {variant ? (
                              <div>
                                <div className="text-sm font-semibold text-dd-text">
                                  AED {variant.price?.toFixed(2) || '—'}
                                </div>
                                <div className="text-xs text-dd-muted font-mono">{variant.sku}</div>
                                <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${variant.active ? 'bg-dd-success' : 'bg-gray-300'}`} />
                              </div>
                            ) : (
                              <div className="text-xs text-dd-muted">—</div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {viewMode === 'matrix' && attributes.length < 2 && (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-dd-border">
            <Grid3x3 className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
            <h4 className="text-dd-text font-semibold mb-2">Matrix view requires 2+ attributes</h4>
            <p className="text-sm text-dd-muted">Add more attributes to enable matrix view</p>
          </div>
        )}
      </div>

      {/* Modals */}
      {showNewAttributeModal && (
        <NewAttributeModal
          onClose={() => setShowNewAttributeModal(false)}
          onSave={handleAddAttribute}
        />
      )}

      {showAddValueModal && selectedAttribute && (
        <AddAttributeValueModal
          attribute={selectedAttribute}
          onClose={() => setShowAddValueModal(false)}
          onSave={handleAddValue}
        />
      )}

      {showGenerateVariantsModal && (
        <GenerateVariantsModal
          attributes={attributes}
          existingVariants={variants}
          itemCode={itemData.itemCode || ''}
          onClose={() => setShowGenerateVariantsModal(false)}
          onGenerate={handleGenerateVariants}
        />
      )}

      {showBulkEditModal && (
        <VariantBulkEditModal
          variants={variants}
          attributes={attributes}
          onClose={() => setShowBulkEditModal(false)}
          onSave={(updatedVariants) => {
            setVariants(updatedVariants);
            setShowBulkEditModal(false);
          }}
        />
      )}

      {/* Drawers */}
      {showVariantEditor && selectedVariant && (
        <VariantEditorDrawer
          variant={selectedVariant}
          attributes={attributes}
          onClose={() => setShowVariantEditor(false)}
          onSave={handleSaveVariant}
        />
      )}

      {showAttributeLibrary && (
        <AttributeLibraryDrawer
          onClose={() => setShowAttributeLibrary(false)}
          onSelect={(selectedAttributes) => {
            setAttributes([...attributes, ...selectedAttributes]);
            setShowAttributeLibrary(false);
          }}
        />
      )}
    </div>
  );
}