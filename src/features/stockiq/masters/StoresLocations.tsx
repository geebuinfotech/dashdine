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
  Warehouse,
  MapPin,
  Box,
  Info,
  Grid3x3,
  Building2,
  Layers,
  Package,
  Map
} from 'lucide-react';

interface StoresLocationsProps {
  onNavigate: (screen: string) => void;
}

interface Bin {
  id: number;
  code: string;
  name: string;
  type: 'Shelf' | 'Rack' | 'Pallet' | 'Cooler' | 'Freezer' | 'Floor';
  capacity: string;
  currentStock: number;
  utilization: number;
  status: 'Active' | 'Inactive' | 'Maintenance';
}

interface Zone {
  id: number;
  code: string;
  name: string;
  type: 'Dry Storage' | 'Cold Storage' | 'Freezer' | 'Receiving' | 'Production' | 'Dispatch';
  temperature: string;
  binCount: number;
  bins: Bin[];
  expanded?: boolean;
}

interface Store {
  id: number;
  code: string;
  name: string;
  type: 'Main Kitchen' | 'Central Kitchen' | 'Warehouse' | 'Outlet Store' | 'Bar Store';
  address: string;
  manager: string;
  phone: string;
  totalArea: string;
  zoneCount: number;
  binCount: number;
  itemCount: number;
  status: 'Active' | 'Inactive';
  zones: Zone[];
  expanded?: boolean;
}

export default function StoresLocations({ onNavigate }: StoresLocationsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateStoreModal, setShowCreateStoreModal] = useState(false);
  const [showCreateZoneModal, setShowCreateZoneModal] = useState(false);
  const [showCreateBinModal, setShowCreateBinModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState<number | null>(null);
  const [selectedZone, setSelectedZone] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'tree' | 'flat'>('tree');

  // Mock data for Stores with Zones and Bins
  const [stores, setStores] = useState<Store[]>([
    {
      id: 1,
      code: 'CK-01',
      name: 'Central Kitchen',
      type: 'Central Kitchen',
      address: '123 Main Street, Dubai',
      manager: 'Ahmed Hassan',
      phone: '+971-50-123-4567',
      totalArea: '5,000 sq ft',
      zoneCount: 5,
      binCount: 24,
      itemCount: 567,
      status: 'Active',
      expanded: true,
      zones: [
        {
          id: 101,
          code: 'CK-01-DRY',
          name: 'Dry Storage Zone',
          type: 'Dry Storage',
          temperature: '20-25°C',
          binCount: 8,
          expanded: true,
          bins: [
            { id: 1001, code: 'CK-01-DRY-A1', name: 'Shelf A1', type: 'Shelf', capacity: '500 kg', currentStock: 350, utilization: 70, status: 'Active' },
            { id: 1002, code: 'CK-01-DRY-A2', name: 'Shelf A2', type: 'Shelf', capacity: '500 kg', currentStock: 425, utilization: 85, status: 'Active' },
            { id: 1003, code: 'CK-01-DRY-B1', name: 'Rack B1', type: 'Rack', capacity: '1,000 kg', currentStock: 650, utilization: 65, status: 'Active' },
            { id: 1004, code: 'CK-01-DRY-B2', name: 'Rack B2', type: 'Rack', capacity: '1,000 kg', currentStock: 890, utilization: 89, status: 'Active' },
            { id: 1005, code: 'CK-01-DRY-C1', name: 'Pallet C1', type: 'Pallet', capacity: '2,000 kg', currentStock: 1200, utilization: 60, status: 'Active' },
            { id: 1006, code: 'CK-01-DRY-C2', name: 'Pallet C2', type: 'Pallet', capacity: '2,000 kg', currentStock: 1650, utilization: 83, status: 'Active' }
          ]
        },
        {
          id: 102,
          code: 'CK-01-COLD',
          name: 'Cold Storage Zone',
          type: 'Cold Storage',
          temperature: '2-4°C',
          binCount: 6,
          expanded: false,
          bins: [
            { id: 1007, code: 'CK-01-COLD-A1', name: 'Cooler A1', type: 'Cooler', capacity: '300 kg', currentStock: 245, utilization: 82, status: 'Active' },
            { id: 1008, code: 'CK-01-COLD-A2', name: 'Cooler A2', type: 'Cooler', capacity: '300 kg', currentStock: 210, utilization: 70, status: 'Active' },
            { id: 1009, code: 'CK-01-COLD-B1', name: 'Cooler B1', type: 'Cooler', capacity: '500 kg', currentStock: 380, utilization: 76, status: 'Active' },
            { id: 1010, code: 'CK-01-COLD-B2', name: 'Cooler B2', type: 'Cooler', capacity: '500 kg', currentStock: 425, utilization: 85, status: 'Active' }
          ]
        },
        {
          id: 103,
          code: 'CK-01-FRZ',
          name: 'Freezer Zone',
          type: 'Freezer',
          temperature: '-18°C',
          binCount: 4,
          expanded: false,
          bins: [
            { id: 1011, code: 'CK-01-FRZ-A1', name: 'Freezer A1', type: 'Freezer', capacity: '400 kg', currentStock: 320, utilization: 80, status: 'Active' },
            { id: 1012, code: 'CK-01-FRZ-A2', name: 'Freezer A2', type: 'Freezer', capacity: '400 kg', currentStock: 280, utilization: 70, status: 'Active' },
            { id: 1013, code: 'CK-01-FRZ-B1', name: 'Freezer B1', type: 'Freezer', capacity: '600 kg', currentStock: 450, utilization: 75, status: 'Active' }
          ]
        },
        {
          id: 104,
          code: 'CK-01-RCV',
          name: 'Receiving Area',
          type: 'Receiving',
          temperature: 'Ambient',
          binCount: 3,
          expanded: false,
          bins: [
            { id: 1014, code: 'CK-01-RCV-F1', name: 'Receiving Floor 1', type: 'Floor', capacity: '1,500 kg', currentStock: 450, utilization: 30, status: 'Active' },
            { id: 1015, code: 'CK-01-RCV-F2', name: 'Receiving Floor 2', type: 'Floor', capacity: '1,500 kg', currentStock: 0, utilization: 0, status: 'Active' }
          ]
        },
        {
          id: 105,
          code: 'CK-01-PROD',
          name: 'Production Zone',
          type: 'Production',
          temperature: 'Ambient',
          binCount: 3,
          expanded: false,
          bins: [
            { id: 1016, code: 'CK-01-PROD-S1', name: 'Production Shelf 1', type: 'Shelf', capacity: '300 kg', currentStock: 180, utilization: 60, status: 'Active' },
            { id: 1017, code: 'CK-01-PROD-S2', name: 'Production Shelf 2', type: 'Shelf', capacity: '300 kg', currentStock: 220, utilization: 73, status: 'Active' }
          ]
        }
      ]
    },
    {
      id: 2,
      code: 'WH-01',
      name: 'Main Warehouse',
      type: 'Warehouse',
      address: '456 Industrial Area, Jebel Ali',
      manager: 'Mohammed Ali',
      phone: '+971-50-234-5678',
      totalArea: '10,000 sq ft',
      zoneCount: 4,
      binCount: 32,
      itemCount: 1234,
      status: 'Active',
      expanded: false,
      zones: [
        {
          id: 201,
          code: 'WH-01-DRY-A',
          name: 'Dry Storage A',
          type: 'Dry Storage',
          temperature: '20-25°C',
          binCount: 12,
          expanded: false,
          bins: [
            { id: 2001, code: 'WH-01-DRY-A-R1', name: 'Rack A-R1', type: 'Rack', capacity: '1,500 kg', currentStock: 1200, utilization: 80, status: 'Active' },
            { id: 2002, code: 'WH-01-DRY-A-R2', name: 'Rack A-R2', type: 'Rack', capacity: '1,500 kg', currentStock: 1350, utilization: 90, status: 'Active' },
            { id: 2003, code: 'WH-01-DRY-A-P1', name: 'Pallet A-P1', type: 'Pallet', capacity: '3,000 kg', currentStock: 2400, utilization: 80, status: 'Active' }
          ]
        },
        {
          id: 202,
          code: 'WH-01-DRY-B',
          name: 'Dry Storage B',
          type: 'Dry Storage',
          temperature: '20-25°C',
          binCount: 10,
          expanded: false,
          bins: [
            { id: 2004, code: 'WH-01-DRY-B-R1', name: 'Rack B-R1', type: 'Rack', capacity: '1,500 kg', currentStock: 980, utilization: 65, status: 'Active' },
            { id: 2005, code: 'WH-01-DRY-B-R2', name: 'Rack B-R2', type: 'Rack', capacity: '1,500 kg', currentStock: 1100, utilization: 73, status: 'Active' }
          ]
        },
        {
          id: 203,
          code: 'WH-01-COLD',
          name: 'Cold Storage',
          type: 'Cold Storage',
          temperature: '2-4°C',
          binCount: 6,
          expanded: false,
          bins: [
            { id: 2006, code: 'WH-01-COLD-C1', name: 'Cold Room 1', type: 'Cooler', capacity: '800 kg', currentStock: 650, utilization: 81, status: 'Active' },
            { id: 2007, code: 'WH-01-COLD-C2', name: 'Cold Room 2', type: 'Cooler', capacity: '800 kg', currentStock: 720, utilization: 90, status: 'Active' }
          ]
        },
        {
          id: 204,
          code: 'WH-01-FRZ',
          name: 'Deep Freeze',
          type: 'Freezer',
          temperature: '-25°C',
          binCount: 4,
          expanded: false,
          bins: [
            { id: 2008, code: 'WH-01-FRZ-F1', name: 'Deep Freezer 1', type: 'Freezer', capacity: '1,000 kg', currentStock: 850, utilization: 85, status: 'Active' },
            { id: 2009, code: 'WH-01-FRZ-F2', name: 'Deep Freezer 2', type: 'Freezer', capacity: '1,000 kg', currentStock: 900, utilization: 90, status: 'Active' }
          ]
        }
      ]
    },
    {
      id: 3,
      code: 'OUT-MR',
      name: 'Marina Outlet Store',
      type: 'Outlet Store',
      address: 'Dubai Marina Mall',
      manager: 'Sara Ahmed',
      phone: '+971-50-345-6789',
      totalArea: '800 sq ft',
      zoneCount: 3,
      binCount: 8,
      itemCount: 156,
      status: 'Active',
      expanded: false,
      zones: [
        {
          id: 301,
          code: 'OUT-MR-DRY',
          name: 'Dry Storage',
          type: 'Dry Storage',
          temperature: '20-25°C',
          binCount: 4,
          expanded: false,
          bins: [
            { id: 3001, code: 'OUT-MR-DRY-S1', name: 'Shelf 1', type: 'Shelf', capacity: '150 kg', currentStock: 95, utilization: 63, status: 'Active' },
            { id: 3002, code: 'OUT-MR-DRY-S2', name: 'Shelf 2', type: 'Shelf', capacity: '150 kg', currentStock: 125, utilization: 83, status: 'Active' }
          ]
        },
        {
          id: 302,
          code: 'OUT-MR-COLD',
          name: 'Walk-in Cooler',
          type: 'Cold Storage',
          temperature: '2-4°C',
          binCount: 2,
          expanded: false,
          bins: [
            { id: 3003, code: 'OUT-MR-COLD-C1', name: 'Cooler Section 1', type: 'Cooler', capacity: '200 kg', currentStock: 165, utilization: 83, status: 'Active' }
          ]
        },
        {
          id: 303,
          code: 'OUT-MR-FRZ',
          name: 'Freezer',
          type: 'Freezer',
          temperature: '-18°C',
          binCount: 2,
          expanded: false,
          bins: [
            { id: 3004, code: 'OUT-MR-FRZ-F1', name: 'Freezer Section 1', type: 'Freezer', capacity: '150 kg', currentStock: 120, utilization: 80, status: 'Active' }
          ]
        }
      ]
    },
    {
      id: 4,
      code: 'BAR-01',
      name: 'Main Bar Store',
      type: 'Bar Store',
      address: 'Ground Floor, Main Building',
      manager: 'John Smith',
      phone: '+971-50-456-7890',
      totalArea: '500 sq ft',
      zoneCount: 2,
      binCount: 6,
      itemCount: 289,
      status: 'Active',
      expanded: false,
      zones: [
        {
          id: 401,
          code: 'BAR-01-DRY',
          name: 'Liquor Storage',
          type: 'Dry Storage',
          temperature: '18-22°C',
          binCount: 4,
          expanded: false,
          bins: [
            { id: 4001, code: 'BAR-01-DRY-S1', name: 'Spirits Shelf 1', type: 'Shelf', capacity: '200 kg', currentStock: 145, utilization: 73, status: 'Active' },
            { id: 4002, code: 'BAR-01-DRY-S2', name: 'Spirits Shelf 2', type: 'Shelf', capacity: '200 kg', currentStock: 178, utilization: 89, status: 'Active' }
          ]
        },
        {
          id: 402,
          code: 'BAR-01-COLD',
          name: 'Beverage Cooler',
          type: 'Cold Storage',
          temperature: '2-6°C',
          binCount: 2,
          expanded: false,
          bins: [
            { id: 4003, code: 'BAR-01-COLD-C1', name: 'Beer Cooler 1', type: 'Cooler', capacity: '300 kg', currentStock: 240, utilization: 80, status: 'Active' }
          ]
        }
      ]
    }
  ]);

  const toggleStore = (storeId: number) => {
    setStores(stores.map(store =>
      store.id === storeId ? { ...store, expanded: !store.expanded } : store
    ));
  };

  const toggleZone = (storeId: number, zoneId: number) => {
    setStores(stores.map(store =>
      store.id === storeId
        ? {
            ...store,
            zones: store.zones.map(zone =>
              zone.id === zoneId ? { ...zone, expanded: !zone.expanded } : zone
            )
          }
        : store
    ));
  };

  const filteredStores = stores.filter(store => {
    const matchesStore = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        store.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesZone = store.zones.some(zone =>
      zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesBin = store.zones.some(zone =>
      zone.bins.some(bin =>
        bin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bin.code.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
    return matchesStore || matchesZone || matchesBin;
  });

  const totalStores = stores.filter(s => s.status === 'Active').length;
  const totalZones = stores.reduce((sum, store) => sum + store.zoneCount, 0);
  const totalBins = stores.reduce((sum, store) => sum + store.binCount, 0);
  const totalItems = stores.reduce((sum, store) => sum + store.itemCount, 0);

  const storeTypeColors = {
    'Main Kitchen': 'bg-blue-50 text-blue-700 border-blue-200',
    'Central Kitchen': 'bg-purple-50 text-purple-700 border-purple-200',
    'Warehouse': 'bg-green-50 text-green-700 border-green-200',
    'Outlet Store': 'bg-amber-50 text-amber-700 border-amber-200',
    'Bar Store': 'bg-pink-50 text-pink-700 border-pink-200'
  };

  const zoneTypeColors = {
    'Dry Storage': 'bg-amber-50 text-amber-700',
    'Cold Storage': 'bg-blue-50 text-blue-700',
    'Freezer': 'bg-cyan-50 text-cyan-700',
    'Receiving': 'bg-green-50 text-green-700',
    'Production': 'bg-purple-50 text-purple-700',
    'Dispatch': 'bg-orange-50 text-orange-700'
  };

  const binTypeColors = {
    'Shelf': 'bg-gray-100 text-gray-700',
    'Rack': 'bg-blue-100 text-blue-700',
    'Pallet': 'bg-green-100 text-green-700',
    'Cooler': 'bg-cyan-100 text-cyan-700',
    'Freezer': 'bg-indigo-100 text-indigo-700',
    'Floor': 'bg-amber-100 text-amber-700'
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600 bg-red-50';
    if (utilization >= 75) return 'text-amber-600 bg-amber-50';
    return 'text-green-600 bg-green-50';
  };

  const handleCreateStore = () => {
    alert('✅ Store Created!\n\nCode: OUT-JLT\nName: JLT Outlet\nType: Outlet Store\nStatus: Active\n\nThe new store is now available for use.');
    setShowCreateStoreModal(false);
  };

  const handleCreateZone = () => {
    alert('✅ Zone Created!\n\nCode: CK-01-DISP\nName: Dispatch Area\nType: Dispatch\nTemperature: Ambient\n\nThe new zone is now available for use.');
    setShowCreateZoneModal(false);
  };

  const handleCreateBin = () => {
    alert('✅ Bin/Locator Created!\n\nCode: CK-01-DRY-D1\nName: Shelf D1\nType: Shelf\nCapacity: 500 kg\n\nThe new bin is now available for stock transactions.');
    setShowCreateBinModal(false);
  };

  const handleAddZone = (storeId: number) => {
    setSelectedStore(storeId);
    setShowCreateZoneModal(true);
  };

  const handleAddBin = (storeId: number, zoneId: number) => {
    setSelectedStore(storeId);
    setSelectedZone(zoneId);
    setShowCreateBinModal(true);
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Stores / Locations</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage warehouses, zones, and bin locations</p>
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
            onClick={() => setShowCreateStoreModal(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Create Store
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
              placeholder="Search stores, zones, or bins..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-start sm:gap-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalStores}</div>
              <div className="text-xs text-gray-500">Stores</div>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalZones}</div>
              <div className="text-xs text-gray-500">Zones</div>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-black">{totalBins}</div>
              <div className="text-xs text-gray-500">Bins/Locators</div>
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
              <div className="text-sm font-semibold text-blue-900">About Stores, Zones & Bins</div>
              <div className="text-xs text-blue-700 mt-1">
                Organize your physical inventory with a 3-level hierarchy: <strong>Stores</strong> (warehouses/kitchens) contain <strong>Zones</strong> (dry/cold/freezer areas) which contain <strong>Bins/Locators</strong> (specific shelves/racks). This structure enables precise stock tracking, FEFO picking, and efficient warehouse operations.
              </div>
            </div>
          </div>

          {/* Tree View */}
          {viewMode === 'tree' && (
            <div className="space-y-4">
              {filteredStores.map(store => (
                <div key={store.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  {/* Store Header */}
                  <div className="bg-gray-50 border-b border-gray-200">
                    <div className="flex items-center justify-between p-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <div className="flex items-center gap-3 flex-1 min-w-0 max-2xl:flex-wrap max-lg:basis-full">
                        <button
                          onClick={() => toggleStore(store.id)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          {store.expanded ? (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                        
                        <div className="w-12 h-12 bg-[#F59E0B]/10 border border-[#F59E0B] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Warehouse className="w-6 h-6 text-[#F59E0B]" />
                        </div>

                        <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-7.5rem)]">
                          <div className="flex items-center gap-2 mb-1 max-sm:flex-wrap">
                            <h3 className="text-base font-bold text-black">{store.name}</h3>
                            <span className="px-2 py-0.5 text-xs font-mono text-gray-600 bg-white border border-gray-300 rounded whitespace-nowrap">
                              {store.code}
                            </span>
                            <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${storeTypeColors[store.type]}`}>
                              {store.type}
                            </span>
                            {store.status === 'Active' ? (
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
                          <div className="flex items-center gap-4 text-xs text-gray-600 max-sm:flex-wrap">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {store.address}
                            </span>
                            <span>👤 {store.manager}</span>
                            <span>📞 {store.phone}</span>
                            <span>📐 {store.totalArea}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 mr-4 max-sm:flex-wrap">
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">{store.zoneCount}</div>
                            <div className="text-xs text-gray-500">Zones</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">{store.binCount}</div>
                            <div className="text-xs text-gray-500">Bins</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">{store.itemCount}</div>
                            <div className="text-xs text-gray-500">Items</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 max-2xl:flex-wrap">
                        <button
                          onClick={() => handleAddZone(store.id)}
                          className="px-3 py-1.5 text-xs font-medium text-[#F59E0B] bg-[#FFF7ED] border border-[#F59E0B] rounded-lg hover:bg-[#FED7AA] transition-colors flex items-center gap-1 whitespace-nowrap"
                        >
                          <Plus className="w-3 h-3" />
                          Add Zone
                        </button>
                        <button className="p-2 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Zones */}
                  {store.expanded && store.zones.length > 0 && (
                    <div className="bg-white">
                      {store.zones.map((zone, zoneIndex) => (
                        <div key={zone.id} className={`${zoneIndex !== 0 ? 'border-t border-gray-200' : ''}`}>
                          {/* Zone Header */}
                          <div className="flex items-center justify-between px-4 py-3 pl-6 sm:pl-16 hover:bg-gray-50 transition-colors max-2xl:flex-wrap gap-y-2">
                            <div className="flex items-center gap-3 flex-1 min-w-0 max-2xl:flex-wrap max-lg:basis-full">
                              <button
                                onClick={() => toggleZone(store.id, zone.id)}
                                className="p-1 hover:bg-gray-200 rounded transition-colors"
                              >
                                {zone.expanded ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                              </button>
                              
                              <Layers className="w-5 h-5 text-gray-400" />

                              <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-7.5rem)]">
                                <div className="flex items-center gap-2 max-sm:flex-wrap">
                                  <span className="text-sm font-bold text-gray-900">{zone.name}</span>
                                  <span className="px-2 py-0.5 text-xs font-mono text-gray-600 bg-gray-100 border border-gray-200 rounded whitespace-nowrap">
                                    {zone.code}
                                  </span>
                                  <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${zoneTypeColors[zone.type]}`}>
                                    {zone.type}
                                  </span>
                                  <span className="text-xs text-gray-500">🌡️ {zone.temperature}</span>
                                </div>
                              </div>

                              <div className="text-center mr-4">
                                <div className="text-sm font-bold text-gray-900">{zone.binCount}</div>
                                <div className="text-xs text-gray-500">Bins</div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 max-2xl:flex-wrap">
                              <button
                                onClick={() => handleAddBin(store.id, zone.id)}
                                className="px-2 py-1 text-xs font-medium text-[#F59E0B] bg-[#FFF7ED] rounded hover:bg-[#FED7AA] transition-colors flex items-center gap-1 whitespace-nowrap"
                              >
                                <Plus className="w-3 h-3" />
                                Add Bin
                              </button>
                              <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Bins */}
                          {zone.expanded && zone.bins.length > 0 && (
                            <div className="bg-gray-50">
                              {zone.bins.map((bin, binIndex) => (
                                <div
                                  key={bin.id}
                                  className={`max-sm:flex-wrap gap-y-2 flex items-center justify-between px-4 py-2.5 pl-6 sm:pl-28 hover:bg-gray-100 transition-colors ${
                                    binIndex !== zone.bins.length - 1 ? 'border-b border-gray-200' : ''
                                  }`}
                                >
                                  <div className="flex items-center gap-3 flex-1 min-w-0 max-2xl:flex-wrap max-lg:basis-full">
                                    <Box className="w-4 h-4 text-gray-400" />
                                    <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-7.5rem)]">
                                      <div className="flex items-center gap-2 max-sm:flex-wrap">
                                        <span className="text-sm font-semibold text-gray-900">{bin.name}</span>
                                        <span className="px-2 py-0.5 text-xs font-mono text-gray-600 bg-white border border-gray-300 rounded whitespace-nowrap">
                                          {bin.code}
                                        </span>
                                        <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${binTypeColors[bin.type]}`}>
                                          {bin.type}
                                        </span>
                                        {bin.status === 'Active' ? (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded whitespace-nowrap">
                                            <CheckCircle2 className="w-3 h-3" />
                                            Active
                                          </span>
                                        ) : bin.status === 'Maintenance' ? (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-amber-700 bg-amber-100 rounded whitespace-nowrap">
                                            ⚠️ Maintenance
                                          </span>
                                        ) : (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-200 rounded whitespace-nowrap">
                                            <XCircle className="w-3 h-3" />
                                            Inactive
                                          </span>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-4 text-xs text-gray-600 mt-0.5 max-sm:flex-wrap">
                                        <span>Capacity: {bin.capacity}</span>
                                        <span>Current: {bin.currentStock} kg</span>
                                        <span className={`px-2 py-0.5 rounded font-medium ${getUtilizationColor(bin.utilization)}`}>
                                          {bin.utilization}% utilized
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                                    <button className="p-1.5 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {filteredStores.length === 0 && (
                <div className="p-12 text-center bg-white border border-gray-200 rounded-lg">
                  <Warehouse className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No stores found matching your search</p>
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
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Level</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Details</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredStores.map(store => (
                    <>
                      {/* Store Row */}
                      <tr key={store.id} className="bg-white hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Warehouse className="w-5 h-5 text-[#F59E0B]" />
                            <span className="text-sm font-bold text-black">{store.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 text-xs font-mono text-gray-700 bg-gray-100 rounded whitespace-nowrap">{store.code}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-700 bg-blue-50 rounded whitespace-nowrap">
                            <Building2 className="w-3 h-3" />
                            Store
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-medium rounded border ${storeTypeColors[store.type]}`}>
                            {store.type}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs text-gray-600">
                            {store.zoneCount} zones · {store.binCount} bins · {store.itemCount} items
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {store.status === 'Active' ? (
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
                      {/* Zone Rows */}
                      {store.zones.map(zone => (
                        <>
                          <tr key={zone.id} className="bg-gray-50 hover:bg-gray-100 transition-colors">
                            <td className="px-4 py-3 pl-12">
                              <div className="flex items-center gap-2">
                                <Layers className="w-4 h-4 text-gray-500" />
                                <span className="text-sm font-semibold text-gray-900">{zone.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 text-xs font-mono text-gray-700 bg-white border border-gray-200 rounded whitespace-nowrap">{zone.code}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-purple-700 bg-purple-50 rounded whitespace-nowrap">
                                <Layers className="w-3 h-3" />
                                Zone
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`whitespace-nowrap inline-flex items-center px-2 py-1 text-xs font-medium rounded ${zoneTypeColors[zone.type]}`}>
                                {zone.type}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-xs text-gray-600">
                                {zone.temperature} · {zone.binCount} bins
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                                <CheckCircle2 className="w-3 h-3" />
                                Active
                              </span>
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
                          {/* Bin Rows */}
                          {zone.bins.map(bin => (
                            <tr key={bin.id} className="bg-gray-100 hover:bg-gray-200 transition-colors">
                              <td className="px-4 py-2.5 pl-6 sm:pl-20">
                                <div className="flex items-center gap-2">
                                  <Box className="w-3.5 h-3.5 text-gray-400" />
                                  <span className="text-sm font-semibold text-gray-900">{bin.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-2.5">
                                <span className="px-2 py-0.5 text-xs font-mono text-gray-700 bg-white border border-gray-300 rounded whitespace-nowrap">{bin.code}</span>
                              </td>
                              <td className="px-4 py-2.5">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                                  <Box className="w-3 h-3" />
                                  Bin
                                </span>
                              </td>
                              <td className="px-4 py-2.5">
                                <span className={`whitespace-nowrap inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${binTypeColors[bin.type]}`}>
                                  {bin.type}
                                </span>
                              </td>
                              <td className="px-4 py-2.5">
                                <div className="text-xs text-gray-600">
                                  {bin.capacity} · {bin.currentStock} kg · <span className={`font-medium ${getUtilizationColor(bin.utilization).split(' ')[0]}`}>{bin.utilization}%</span>
                                </div>
                              </td>
                              <td className="px-4 py-2.5">
                                {bin.status === 'Active' ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-700 bg-green-50 rounded whitespace-nowrap">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Active
                                  </span>
                                ) : bin.status === 'Maintenance' ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-amber-700 bg-amber-100 rounded whitespace-nowrap">
                                    ⚠️ Maintenance
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 rounded whitespace-nowrap">
                                    <XCircle className="w-3 h-3" />
                                    Inactive
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-2.5">
                                <div className="flex items-center justify-end gap-2">
                                  <button className="p-1 text-gray-600 hover:text-[#F59E0B] hover:bg-[#FFF7ED] rounded transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </>
                      ))}
                    </>
                  ))}
                </tbody>
              </table></div>

              {filteredStores.length === 0 && (
                <div className="p-12 text-center">
                  <Warehouse className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No locations found matching your search</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create Store Modal */}
      {showCreateStoreModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-black">Create Store / Location</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Store Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., OUT-JLT"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Store Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., JLT Outlet"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Store Type <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select store type</option>
                  <option>Main Kitchen</option>
                  <option>Central Kitchen</option>
                  <option>Warehouse</option>
                  <option>Outlet Store</option>
                  <option>Bar Store</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Address
                </label>
                <textarea
                  placeholder="Full address"
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Store Manager
                  </label>
                  <input
                    type="text"
                    placeholder="Manager name"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+971-XX-XXX-XXXX"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Total Area
                </label>
                <input
                  type="text"
                  placeholder="e.g., 5,000 sq ft"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 sticky bottom-0 bg-white max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreateStoreModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateStore}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Store
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Zone Modal */}
      {showCreateZoneModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Zone</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Parent Store <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select parent store</option>
                  {stores.map(store => (
                    <option key={store.id} value={store.id} selected={store.id === selectedStore}>
                      {store.name} ({store.code})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Zone Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., CK-01-DISP"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Zone Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Dispatch Area"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Zone Type <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select zone type</option>
                  <option>Dry Storage</option>
                  <option>Cold Storage</option>
                  <option>Freezer</option>
                  <option>Receiving</option>
                  <option>Production</option>
                  <option>Dispatch</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Temperature Range
                </label>
                <input
                  type="text"
                  placeholder="e.g., 20-25°C or Ambient"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => {
                  setShowCreateZoneModal(false);
                  setSelectedStore(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateZone}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Zone
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Bin Modal */}
      {showCreateBinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">Create Bin / Locator</h2>
            </div>
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Parent Zone <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select parent zone</option>
                  {stores
                    .filter(s => s.id === selectedStore)
                    .flatMap(s => s.zones)
                    .map(zone => (
                      <option key={zone.id} value={zone.id} selected={zone.id === selectedZone}>
                        {zone.name} ({zone.code})
                      </option>
                    ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Bin Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., CK-01-DRY-D1"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Bin Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Shelf D1"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Bin Type <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="">Select bin type</option>
                  <option>Shelf</option>
                  <option>Rack</option>
                  <option>Pallet</option>
                  <option>Cooler</option>
                  <option>Freezer</option>
                  <option>Floor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Capacity
                </label>
                <input
                  type="text"
                  placeholder="e.g., 500 kg or 1000 L"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => {
                  setShowCreateBinModal(false);
                  setSelectedStore(null);
                  setSelectedZone(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateBin}
                className="px-4 py-2 text-sm font-medium text-dd-navy bg-[#F59E0B] rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
              >
                Create Bin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
