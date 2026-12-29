import { useEffect, useState } from 'react';
import { X, Search, Users, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { hasServerLogin } from '../lib/posApi';
import { minutesLabel, orderApi } from '../lib/orderApi';

interface TableSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTable: (table: TableInfo) => void;
  onOpenExistingOrder: (orderId: string) => void;
  selectedZone?: string | null; // NEW: Filter tables by zone
}

interface TableInfo {
  id?: number; // set for saved tables
  number: string;
  floor: string;
  capacity: number;
  status: 'occupied' | 'empty';
  orderId?: string;
  customerName?: string;
  orderTime?: string;
  amount?: number;
  pax?: number;
  zone?: string; // NEW: Zone information
}

export default function TableSelectionModal({ isOpen, onClose, onSelectTable, onOpenExistingOrder, selectedZone }: TableSelectionModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFloor, setSelectedFloor] = useState('all');
  const [serverTables, setServerTables] = useState<TableInfo[] | null>(null);

  // Real accounts see the real tables and which of them have an open bill.
  useEffect(() => {
    if (!isOpen || !hasServerLogin()) return;
    orderApi
      .tables()
      .then((list) =>
        setServerTables(
          list.map((t) => ({
            id: t.id,
            number: t.number,
            floor: t.floor,
            zone: t.zone,
            capacity: t.capacity,
            status: t.status,
            orderId: t.orderId ?? undefined,
            customerName: t.customerName ?? undefined,
            orderTime: minutesLabel(t.orderTime),
            amount: t.amount ?? undefined,
            pax: t.pax ?? undefined,
          })),
        ),
      )
      .catch((e) => alert(e instanceof Error ? e.message : 'Could not load the tables.'));
  }, [isOpen]);

  if (!isOpen) return null;

  // Mock table data
  const mockTables: TableInfo[] = [
    // Occupied tables - Family Area
    { number: 'T5', floor: 'Ground Floor', zone: 'family-area', capacity: 4, status: 'occupied', orderId: 'DD-10293', customerName: 'Ahmed Ali', orderTime: '35 min', amount: 245.50, pax: 3 },
    { number: 'T12', floor: 'Ground Floor', zone: 'family-area', capacity: 6, status: 'occupied', orderId: 'DD-10298', customerName: 'Sarah Khan', orderTime: '12 min', amount: 132.00, pax: 4 },
    
    // Occupied tables - Main Area
    { number: 'T3', floor: 'Ground Floor', zone: 'main-area', capacity: 2, status: 'occupied', orderId: 'DD-10301', customerName: 'Walk-in', orderTime: '8 min', amount: 78.50, pax: 2 },
    { number: 'T21', floor: 'First Floor', zone: 'main-area', capacity: 4, status: 'occupied', orderId: 'DD-10295', customerName: 'Mohammed Hassan', orderTime: '22 min', amount: 189.00, pax: 2 },
    
    // Occupied tables - Upstairs
    { number: 'T24', floor: 'First Floor', zone: 'upstairs', capacity: 8, status: 'occupied', orderId: 'DD-10299', customerName: 'Ali Family', orderTime: '18 min', amount: 425.75, pax: 6 },
    
    // Occupied tables - Outdoor
    { number: 'T32', floor: 'Terrace', zone: 'outdoor', capacity: 4, status: 'occupied', orderId: 'DD-10302', customerName: 'Omar Khalid', orderTime: '5 min', amount: 95.00, pax: 3 },
    
    // Empty tables - Family Area
    { number: 'T1', floor: 'Ground Floor', zone: 'family-area', capacity: 2, status: 'empty' },
    { number: 'T2', floor: 'Ground Floor', zone: 'family-area', capacity: 2, status: 'empty' },
    { number: 'T6', floor: 'Ground Floor', zone: 'family-area', capacity: 4, status: 'empty' },
    { number: 'T7', floor: 'Ground Floor', zone: 'family-area', capacity: 4, status: 'empty' },
    { number: 'T8', floor: 'Ground Floor', zone: 'family-area', capacity: 6, status: 'empty' },
    
    // Empty tables - Main Area
    { number: 'T4', floor: 'Ground Floor', zone: 'main-area', capacity: 4, status: 'empty' },
    { number: 'T9', floor: 'Ground Floor', zone: 'main-area', capacity: 6, status: 'empty' },
    { number: 'T10', floor: 'Ground Floor', zone: 'main-area', capacity: 2, status: 'empty' },
    { number: 'T11', floor: 'Ground Floor', zone: 'main-area', capacity: 4, status: 'empty' },
    { number: 'T20', floor: 'First Floor', zone: 'main-area', capacity: 2, status: 'empty' },
    { number: 'T22', floor: 'First Floor', zone: 'main-area', capacity: 4, status: 'empty' },
    { number: 'T23', floor: 'First Floor', zone: 'main-area', capacity: 6, status: 'empty' },
    { number: 'T26', floor: 'First Floor', zone: 'main-area', capacity: 4, status: 'empty' },
    
    // Empty tables - Upstairs
    { number: 'T25', floor: 'First Floor', zone: 'upstairs', capacity: 8, status: 'empty' },
    { number: 'T27', floor: 'First Floor', zone: 'upstairs', capacity: 2, status: 'empty' },
    { number: 'T28', floor: 'First Floor', zone: 'upstairs', capacity: 4, status: 'empty' },
    { number: 'T29', floor: 'First Floor', zone: 'upstairs', capacity: 6, status: 'empty' },
    
    // Empty tables - Outdoor
    { number: 'T30', floor: 'Terrace', zone: 'outdoor', capacity: 4, status: 'empty' },
    { number: 'T31', floor: 'Terrace', zone: 'outdoor', capacity: 4, status: 'empty' },
    { number: 'T33', floor: 'Terrace', zone: 'outdoor', capacity: 6, status: 'empty' },
    { number: 'T34', floor: 'Terrace', zone: 'outdoor', capacity: 6, status: 'empty' },
    { number: 'T35', floor: 'Terrace', zone: 'outdoor', capacity: 2, status: 'empty' },
  ];

  const allTables: TableInfo[] = hasServerLogin() ? (serverTables ?? []) : mockTables;
  const floors = ['all', 'Ground Floor', 'First Floor', 'Terrace'];

  // Zone name mapping
  const getZoneName = (zoneId: string | null) => {
    const zoneMap: { [key: string]: string } = {
      'family-area': 'Family Area',
      'main-area': 'Main Area',
      'upstairs': 'Upstairs',
      'outdoor': 'Outdoor'
    };
    return zoneId ? zoneMap[zoneId] : null;
  };

  // Filter tables
  const filteredTables = allTables.filter(table => {
    const matchesFloor = selectedFloor === 'all' || table.floor === selectedFloor;
    const matchesSearch = table.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         table.customerName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesZone = !selectedZone || table.zone === selectedZone;
    return matchesFloor && matchesSearch && matchesZone;
  });

  const occupiedTables = filteredTables.filter(t => t.status === 'occupied');
  const emptyTables = filteredTables.filter(t => t.status === 'empty');

  const handleTableClick = (table: TableInfo) => {
    if (table.status === 'occupied' && table.orderId) {
      onOpenExistingOrder(table.orderId);
    } else {
      onSelectTable(table);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-white border-b border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-dd-text">Select Table - Dine In</h2>
              {selectedZone && getZoneName(selectedZone) && (
                <span className="px-3 py-1 bg-dd-saffron text-dd-navy rounded-full text-sm font-semibold">
                  📍 {getZoneName(selectedZone)}
                </span>
              )}
            </div>
            <p className="text-dd-muted">
              {occupiedTables.length} occupied · {emptyTables.length} available
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-dd-muted" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="bg-gray-50 border-b border-dd-border p-4 flex-shrink-0">
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Search */}
            <div className="flex-1 relative max-sm:basis-full min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dd-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by table number or customer..."
                className="w-full pl-10 pr-4 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron focus:border-transparent"
                style={{ minHeight: '52px' }}
              />
            </div>

            {/* Floor Filter */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              {floors.map((floor) => (
                <button
                  key={floor}
                  onClick={() => setSelectedFloor(floor)}
                  className={`whitespace-nowrap px-4 py-3 rounded-xl font-medium transition-all ${
                    selectedFloor === floor
                      ? 'bg-dd-saffron text-dd-navy shadow-lg'
                      : 'bg-white text-dd-text border-2 border-dd-border hover:border-dd-saffron/50'
                  }`}
                  style={{ minHeight: '52px' }}
                >
                  {floor === 'all' ? 'All Floors' : floor}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tables List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* Occupied Tables Section */}
          {occupiedTables.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-dd-text">Occupied Tables</h3>
                <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-semibold whitespace-nowrap">
                  {occupiedTables.length}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {occupiedTables.map((table) => (
                  <button
                    key={table.number}
                    onClick={() => handleTableClick(table)}
                    className="bg-white border-2 border-red-200 rounded-2xl p-4 hover:border-red-400 hover:shadow-lg transition-all text-left group"
                  >
                    {/* Table Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{table.number}</span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-dd-text">{table.number}</div>
                          <div className="text-xs text-dd-muted">{table.floor}</div>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-semibold whitespace-nowrap">
                        Occupied
                      </span>
                    </div>

                    {/* Order Info */}
                    <div className="bg-red-50 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-dd-muted">Order ID:</span>
                        <span className="font-semibold text-dd-text">{table.orderId}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-dd-muted">Customer:</span>
                        <span className="font-medium text-dd-text">{table.customerName}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-dd-muted flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Duration:
                        </span>
                        <span className="font-medium text-dd-text">{table.orderTime}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-dd-muted flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          Guests:
                        </span>
                        <span className="font-medium text-dd-text">{table.pax} / {table.capacity}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs pt-2 border-t border-red-200">
                        <span className="text-dd-muted flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          Amount:
                        </span>
                        <span className="font-bold text-dd-navy">AED {table.amount?.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Hover Action */}
                    <div className="mt-3 text-center text-xs text-dd-info font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to open order →
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty Tables Section */}
          {emptyTables.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-dd-text">Available Tables</h3>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-semibold whitespace-nowrap">
                  {emptyTables.length}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-3">
                {emptyTables.map((table) => (
                  <button
                    key={table.number}
                    onClick={() => handleTableClick(table)}
                    className="bg-white border-2 border-green-200 rounded-2xl p-4 hover:border-dd-saffron hover:shadow-lg transition-all group"
                    style={{ minHeight: '140px' }}
                  >
                    <div className="flex flex-col items-center gap-2 h-full">
                      {/* Table Icon */}
                      <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-dd-saffron/10 transition-colors">
                        <span className="text-dd-navy font-bold text-lg">{table.number}</span>
                      </div>

                      {/* Table Info */}
                      <div className="text-center flex-1">
                        <div className="text-xs font-semibold text-dd-text">{table.number}</div>
                        <div className="text-xs text-dd-muted mt-1">{table.floor}</div>
                      </div>

                      {/* Capacity */}
                      <div className="flex items-center gap-1 text-xs text-dd-muted">
                        <Users className="w-3 h-3" />
                        <span>{table.capacity} seats</span>
                      </div>

                      {/* Status Badge */}
                      <span className="px-2 py-1 bg-green-100 text-green-600 rounded-full text-xs font-semibold flex items-center gap-1 group-hover:bg-dd-saffron group-hover:text-white transition-colors whitespace-nowrap">
                        <CheckCircle className="w-3 h-3" />
                        Available
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {filteredTables.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-dd-muted" />
              </div>
              <h3 className="text-lg font-semibold text-dd-text mb-2">No Tables Found</h3>
              <p className="text-sm text-dd-muted">Try adjusting your search or filter</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0">
          <div className="text-sm text-dd-muted">
            Select an available table to create a new order, or click an occupied table to view the order
          </div>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron-hover transition-colors font-semibold shadow-md shadow-dd-saffron/20 whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}