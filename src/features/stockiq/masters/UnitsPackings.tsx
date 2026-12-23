import { useState } from 'react';
import { 
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Package,
  Scale,
  Box,
  Layers,
  ArrowRight,
  Info
} from 'lucide-react';

interface UnitsPackingsProps {
  onNavigate: (screen: string) => void;
}

interface UnitOfMeasure {
  id: number;
  code: string;
  name: string;
  category: 'Weight' | 'Volume' | 'Count' | 'Length';
  baseUnit: string;
  conversionFactor: number;
  decimals: number;
  status: 'Active' | 'Inactive';
  usageCount: number;
}

interface Packing {
  id: number;
  packingName: string;
  fromUOM: string;
  toUOM: string;
  quantity: number;
  barcode: string;
  packType: 'Standard' | 'Vendor Specific' | 'Custom';
  status: 'Active' | 'Inactive';
}

export default function UnitsPackings({ onNavigate }: UnitsPackingsProps) {
  const [activeTab, setActiveTab] = useState<'units' | 'packings'>('units');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateUnitModal, setShowCreateUnitModal] = useState(false);
  const [showCreatePackingModal, setShowCreatePackingModal] = useState(false);

  // Mock data for Units of Measure
  const [units] = useState<UnitOfMeasure[]>([
    { id: 1, code: 'KG', name: 'Kilogram', category: 'Weight', baseUnit: 'g', conversionFactor: 1000, decimals: 3, status: 'Active', usageCount: 245 },
    { id: 2, code: 'G', name: 'Gram', category: 'Weight', baseUnit: 'g', conversionFactor: 1, decimals: 2, status: 'Active', usageCount: 312 },
    { id: 3, code: 'LB', name: 'Pound', category: 'Weight', baseUnit: 'g', conversionFactor: 453.592, decimals: 2, status: 'Active', usageCount: 45 },
    { id: 4, code: 'L', name: 'Liter', category: 'Volume', baseUnit: 'ml', conversionFactor: 1000, decimals: 2, status: 'Active', usageCount: 189 },
    { id: 5, code: 'ML', name: 'Milliliter', category: 'Volume', baseUnit: 'ml', conversionFactor: 1, decimals: 0, status: 'Active', usageCount: 267 },
    { id: 6, code: 'GAL', name: 'Gallon', category: 'Volume', baseUnit: 'ml', conversionFactor: 3785.41, decimals: 2, status: 'Active', usageCount: 23 },
    { id: 7, code: 'PCS', name: 'Pieces', category: 'Count', baseUnit: 'pcs', conversionFactor: 1, decimals: 0, status: 'Active', usageCount: 567 },
    { id: 8, code: 'DZ', name: 'Dozen', category: 'Count', baseUnit: 'pcs', conversionFactor: 12, decimals: 0, status: 'Active', usageCount: 34 },
    { id: 9, code: 'BOX', name: 'Box', category: 'Count', baseUnit: 'pcs', conversionFactor: 1, decimals: 0, status: 'Active', usageCount: 128 },
    { id: 10, code: 'OZ', name: 'Ounce', category: 'Weight', baseUnit: 'g', conversionFactor: 28.3495, decimals: 2, status: 'Inactive', usageCount: 12 }
  ]);

  // Mock data for Packings
  const [packings] = useState<Packing[]>([
    { id: 1, packingName: 'Carton of Tomatoes', fromUOM: 'Carton', toUOM: 'KG', quantity: 10, barcode: '8901234001', packType: 'Standard', status: 'Active' },
    { id: 2, packingName: 'Case of Olive Oil', fromUOM: 'Case', toUOM: 'L', quantity: 12, barcode: '8901234002', packType: 'Standard', status: 'Active' },
    { id: 3, packingName: 'Tray of Eggs', fromUOM: 'Tray', toUOM: 'PCS', quantity: 30, barcode: '8901234003', packType: 'Standard', status: 'Active' },
    { id: 4, packingName: 'Box of Chicken Wings', fromUOM: 'Box', toUOM: 'KG', quantity: 5, barcode: '8901234004', packType: 'Vendor Specific', status: 'Active' },
    { id: 5, packingName: 'Sack of Rice', fromUOM: 'Sack', toUOM: 'KG', quantity: 25, barcode: '8901234005', packType: 'Standard', status: 'Active' },
    { id: 6, packingName: 'Bottle of Sauce', fromUOM: 'Bottle', toUOM: 'ML', quantity: 500, barcode: '8901234006', packType: 'Standard', status: 'Active' },
    { id: 7, packingName: 'Pallet of Flour', fromUOM: 'Pallet', toUOM: 'KG', quantity: 500, barcode: '8901234007', packType: 'Custom', status: 'Active' }
  ]);

  const categoryColors = {
    'Weight': 'bg-blue-50 text-blue-700 border-blue-200',
    'Volume': 'bg-purple-50 text-purple-700 border-purple-200',
    'Count': 'bg-green-50 text-green-700 border-green-200',
    'Length': 'bg-orange-50 text-orange-700 border-orange-200'
  };

  const packTypeColors = {
    'Standard': 'bg-blue-50 text-blue-700',
    'Vendor Specific': 'bg-purple-50 text-purple-700',
    'Custom': 'bg-amber-50 text-amber-700'
  };

  const filteredUnits = units.filter(unit =>
    unit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    unit.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPackings = packings.filter(packing =>
    packing.packingName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    packing.barcode.includes(searchQuery)
  );

  const handleCreateUnit = () => {
    alert('✅ Unit of Measure Created!\n\nCode: CTN\nName: Carton\nCategory: Count\nStatus: Active\n\nThe new UOM is now available for use.');
    setShowCreateUnitModal(false);
  };

  const handleCreatePacking = () => {
    alert('✅ Packing Configuration Created!\n\nPacking: Carton of Potatoes\n10 Cartons = 50 KG\nBarcode: 8901234008\n\nThe packing is now available for use in GRN and stock transactions.');
    setShowCreatePackingModal(false);
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Units & Packings</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage units of measure and packing configurations</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => activeTab === 'units' ? setShowCreateUnitModal(true) : setShowCreatePackingModal(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Create {activeTab === 'units' ? 'UOM' : 'Packing'}
          </button>
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="border-b border-gray-200 bg-white flex-shrink-0">
        <div className="px-4 sm:px-6 pt-4 pb-0 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('units')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'units'
                  ? 'text-[#F59E0B] border-[#F59E0B]'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4" />
                Units of Measure
                <span className={`whitespace-nowrap px-2 py-0.5 text-xs rounded-full ${
                  activeTab === 'units' ? 'bg-[#FFF7ED] text-[#F59E0B]' : 'bg-gray-100 text-gray-600'
                }`}>
                  {units.length}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('packings')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'packings'
                  ? 'text-[#F59E0B] border-[#F59E0B]'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4" />
                Packings
                <span className={`whitespace-nowrap px-2 py-0.5 text-xs rounded-full ${
                  activeTab === 'packings' ? 'bg-[#FFF7ED] text-[#F59E0B]' : 'bg-gray-100 text-gray-600'
                }`}>
                  {packings.length}
                </span>
              </div>
            </button>
          </div>
          
          <div className="relative w-80 max-w-[calc(100vw-2rem)]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'units' ? 'units' : 'packings'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'units' && (
          <div className="p-4 sm:p-6">
            {/* Info Card */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-blue-900">About Units of Measure (UOM)</div>
                <div className="text-xs text-blue-700 mt-1">
                  Define all units used in your operations (purchase, storage, recipe). Each UOM has a base unit and conversion factor for automatic calculations. Active UOMs are available across StockIQ modules.
                </div>
              </div>
            </div>

            {/* Units Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto"><table className="w-full min-w-[900px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Base Unit</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Conversion</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Decimals</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Usage</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredUnits.map(unit => (
                    <tr key={unit.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-semibold text-black">{unit.code}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">{unit.name}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border ${categoryColors[unit.category]}`}>
                          {unit.category === 'Weight' && <Scale className="w-3 h-3" />}
                          {unit.category === 'Volume' && <Package className="w-3 h-3" />}
                          {unit.category === 'Count' && <Layers className="w-3 h-3" />}
                          {unit.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-700">{unit.baseUnit}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-700 font-mono">
                          1 {unit.code} = {unit.conversionFactor.toLocaleString()} {unit.baseUnit}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-700">{unit.decimals}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-600">{unit.usageCount} items</div>
                      </td>
                      <td className="px-4 py-3">
                        {unit.status === 'Active' ? (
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
                </tbody>
              </table></div>

              {filteredUnits.length === 0 && (
                <div className="p-12 text-center">
                  <Scale className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No units found matching your search</p>
                </div>
              )}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Scale className="w-4 h-4 text-blue-600" />
                  <div className="text-xs font-medium text-blue-900">Weight Units</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900">
                  {units.filter(u => u.category === 'Weight' && u.status === 'Active').length}
                </div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Package className="w-4 h-4 text-purple-600" />
                  <div className="text-xs font-medium text-purple-900">Volume Units</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900">
                  {units.filter(u => u.category === 'Volume' && u.status === 'Active').length}
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Layers className="w-4 h-4 text-green-600" />
                  <div className="text-xs font-medium text-green-900">Count Units</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-900">
                  {units.filter(u => u.category === 'Count' && u.status === 'Active').length}
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <XCircle className="w-4 h-4 text-gray-600" />
                  <div className="text-xs font-medium text-gray-900">Inactive</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  {units.filter(u => u.status === 'Inactive').length}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'packings' && (
          <div className="p-4 sm:p-6">
            {/* Info Card */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-blue-900">About Packing Configurations</div>
                <div className="text-xs text-blue-700 mt-1">
                  Define vendor-specific or standard packing sizes (e.g., "1 Carton = 10 KG"). Each packing can have its own barcode for scanning at GRN. Use packings to streamline receiving and stock tracking.
                </div>
              </div>
            </div>

            {/* Packings Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto"><table className="w-full min-w-[690px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Packing Name</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Conversion</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Barcode</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Pack Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPackings.map(packing => (
                    <tr key={packing.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-semibold text-black">{packing.packingName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-gray-900">{packing.quantity} {packing.fromUOM}</span>
                          <ArrowRight className="w-3 h-3 text-gray-400" />
                          <span className="font-medium text-[#F59E0B]">{packing.toUOM}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm font-mono text-gray-700">{packing.barcode}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-medium rounded ${packTypeColors[packing.packType]}`}>
                          {packing.packType}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {packing.status === 'Active' ? (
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
                </tbody>
              </table></div>

              {filteredPackings.length === 0 && (
                <div className="p-12 text-center">
                  <Box className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No packings found matching your search</p>
                </div>
              )}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Box className="w-4 h-4 text-blue-600" />
                  <div className="text-xs font-medium text-blue-900">Standard Packings</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900">
                  {packings.filter(p => p.packType === 'Standard' && p.status === 'Active').length}
                </div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Package className="w-4 h-4 text-purple-600" />
                  <div className="text-xs font-medium text-purple-900">Vendor Specific</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900">
                  {packings.filter(p => p.packType === 'Vendor Specific' && p.status === 'Active').length}
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Layers className="w-4 h-4 text-amber-600" />
                  <div className="text-xs font-medium text-amber-900">Custom Packings</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-amber-900">
                  {packings.filter(p => p.packType === 'Custom' && p.status === 'Active').length}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Unit Modal */}
      {showCreateUnitModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Unit of Measure</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., CTN"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Carton"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Category <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Select category</option>
                  <option>Weight</option>
                  <option>Volume</option>
                  <option>Count</option>
                  <option>Length</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Base Unit <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., pcs"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Conversion Factor <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="e.g., 1"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Decimal Places
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>0</option>
                  <option>2</option>
                  <option>3</option>
                </select>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreateUnitModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateUnit}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create UOM
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Packing Modal */}
      {showCreatePackingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Packing Configuration</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Packing Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Carton of Potatoes"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="10"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    From UOM <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option>Carton</option>
                    <option>Box</option>
                    <option>Case</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    To UOM <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option>KG</option>
                    <option>G</option>
                    <option>L</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Barcode
                </label>
                <input
                  type="text"
                  placeholder="Enter or auto-generate"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Pack Type <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Standard</option>
                  <option>Vendor Specific</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreatePackingModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePacking}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Packing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
