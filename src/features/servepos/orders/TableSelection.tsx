import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Users,
  Clock,
  MapPin,
  ChevronDown
} from 'lucide-react';

interface TableSelectionProps {
  onClose: () => void;
  onSelectTable: (table: Table) => void;
}

interface Table {
  id: string;
  number: string;
  seats: number;
  zone: string;
  floor: string;
  status: 'empty' | 'occupied' | 'reserved';
  lastUsed?: Date;
  currentOrder?: {
    amount: number;
    duration: number;
  };
}

export default function TableSelection({ onClose, onSelectTable }: TableSelectionProps) {
  const [selectedFloor, setSelectedFloor] = useState('ground');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyEmpty, setShowOnlyEmpty] = useState(true);
  const [guestCount, setGuestCount] = useState(2);
  const [assignedWaiter, setAssignedWaiter] = useState('');

  // Mock tables data
  const tables: Table[] = [
    { id: '1', number: 'T01', seats: 2, zone: 'Window', floor: 'ground', status: 'empty' },
    { id: '2', number: 'T02', seats: 4, zone: 'Window', floor: 'ground', status: 'empty' },
    { id: '3', number: 'T03', seats: 4, zone: 'Main', floor: 'ground', status: 'occupied', currentOrder: { amount: 145.50, duration: 25 } },
    { id: '4', number: 'T04', seats: 2, zone: 'Main', floor: 'ground', status: 'empty' },
    { id: '5', number: 'T05', seats: 6, zone: 'Main', floor: 'ground', status: 'empty' },
    { id: '6', number: 'T06', seats: 4, zone: 'Corner', floor: 'ground', status: 'reserved' },
    { id: '7', number: 'T07', seats: 2, zone: 'Bar', floor: 'ground', status: 'empty' },
    { id: '8', number: 'T08', seats: 8, zone: 'Private', floor: 'ground', status: 'occupied', currentOrder: { amount: 320.00, duration: 45 } },
    { id: '9', number: 'T09', seats: 4, zone: 'Main', floor: 'ground', status: 'empty' },
    { id: '10', number: 'T10', seats: 2, zone: 'Window', floor: 'ground', status: 'empty' },
    { id: '11', number: 'T11', seats: 4, zone: 'Outdoor', floor: 'outdoor', status: 'empty' },
    { id: '12', number: 'T12', seats: 6, zone: 'Outdoor', floor: 'outdoor', status: 'empty' },
    { id: '13', number: 'VIP1', seats: 8, zone: 'VIP', floor: 'first', status: 'empty' },
    { id: '14', number: 'VIP2', seats: 6, zone: 'VIP', floor: 'first', status: 'reserved' }
  ];

  const filteredTables = tables.filter(table => {
    const matchesFloor = table.floor === selectedFloor;
    const matchesStatus = !showOnlyEmpty || table.status === 'empty';
    const matchesSearch = !searchQuery || 
      table.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      table.zone.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFloor && matchesStatus && matchesSearch;
  });

  const handleTableSelect = (table: Table) => {
    if (table.status === 'empty') {
      onSelectTable({
        ...table,
        currentOrder: {
          amount: 0,
          duration: 0
        }
      });
    }
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* Header */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div>
              <h1 className="text-2xl text-dd-text">Select Table</h1>
              <p className="text-sm text-dd-muted">Choose an available table for dine-in</p>
            </div>
          </div>

          {/* Floor Selector */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text bg-white"
              >
                <option value="ground">Ground Floor</option>
                <option value="outdoor">Outdoor</option>
                <option value="first">First Floor (VIP)</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between gap-4 max-2xl:flex-wrap gap-y-2">
          {/* Search */}
          <div className="flex-1 max-w-md max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search table number or zone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
              />
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Empty Only Toggle */}
            <button
              onClick={() => setShowOnlyEmpty(!showOnlyEmpty)}
              className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                showOnlyEmpty
                  ? 'bg-dd-success text-white'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <span className="text-sm">Empty Only</span>
              {showOnlyEmpty && <span className="text-xs">✓</span>}
            </button>

            {/* Guest Count */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl border border-dd-border">
              <Users className="w-4 h-4 text-dd-muted" />
              <span className="text-sm text-dd-muted">Guests:</span>
              <input
                type="number"
                min="1"
                max="20"
                value={guestCount}
                onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                className="w-12 text-center bg-transparent border-none focus:outline-none text-dd-text"
              />
            </div>

            {/* Waiter Assignment */}
            <select
              value={assignedWaiter}
              onChange={(e) => setAssignedWaiter(e.target.value)}
              className="px-4 py-2 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
            >
              <option value="">Assign Waiter</option>
              <option value="john">John</option>
              <option value="sarah">Sarah</option>
              <option value="mike">Mike</option>
              <option value="lisa">Lisa</option>
            </select>
          </div>
        </div>
      </header>

      {/* Tables Grid */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredTables.map((table) => (
            <button
              key={table.id}
              onClick={() => handleTableSelect(table)}
              disabled={table.status !== 'empty'}
              className={`p-6 rounded-2xl border-2 transition-all ${
                table.status === 'empty'
                  ? 'bg-dd-card border-dd-border hover:border-dd-saffron hover:shadow-lg cursor-pointer'
                  : table.status === 'occupied'
                  ? 'bg-dd-danger/5 border-dd-danger/20 opacity-60 cursor-not-allowed'
                  : 'bg-dd-warning/5 border-dd-warning/20 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="text-center">
                {/* Table Number */}
                <div className={`text-2xl sm:text-3xl mb-2 ${
                  table.status === 'empty' ? 'text-dd-text' :
                  table.status === 'occupied' ? 'text-dd-danger' :
                  'text-dd-warning'
                }`}>
                  {table.number}
                </div>

                {/* Seats */}
                <div className="flex items-center justify-center gap-1 mb-2">
                  <Users className="w-4 h-4 text-dd-muted" />
                  <span className="text-sm text-dd-muted">{table.seats} seats</span>
                </div>

                {/* Zone */}
                <div className="flex items-center justify-center gap-1 mb-3">
                  <MapPin className="w-3 h-3 text-dd-muted" />
                  <span className="text-xs text-dd-muted">{table.zone}</span>
                </div>

                {/* Status Badge */}
                <div className={`inline-block px-3 py-1 rounded-full text-xs ${
                  table.status === 'empty' 
                    ? 'bg-dd-success/20 text-dd-success' :
                  table.status === 'occupied' 
                    ? 'bg-dd-danger/20 text-dd-danger' :
                    'bg-dd-warning/20 text-dd-warning'
                }`}>
                  {table.status === 'empty' ? 'Available' :
                   table.status === 'occupied' ? 'Occupied' :
                   'Reserved'}
                </div>

                {/* Current Order Info (if occupied) */}
                {table.status === 'occupied' && table.currentOrder && (
                  <div className="mt-3 pt-3 border-t border-dd-border">
                    <div className="text-sm text-dd-text mb-1">
                      AED {table.currentOrder.amount.toFixed(2)}
                    </div>
                    <div className="flex items-center justify-center gap-1 text-xs text-dd-muted">
                      <Clock className="w-3 h-3" />
                      <span>{table.currentOrder.duration}m</span>
                    </div>
                  </div>
                )}

                {/* Last Used (if empty) */}
                {table.status === 'empty' && table.lastUsed && (
                  <div className="mt-2 text-xs text-dd-muted">
                    Last: {new Date(table.lastUsed).toLocaleTimeString()}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {filteredTables.length === 0 && (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-dd-muted mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-dd-text">No Tables Found</h3>
            <p className="text-dd-muted">Try adjusting your filters or search query</p>
          </div>
        )}
      </main>

      {/* Stats Footer */}
      <footer className="bg-dd-card border-t border-dd-border px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-dd-success"></div>
              <span className="text-dd-muted">
                Available: <span className="text-dd-text">{tables.filter(t => t.floor === selectedFloor && t.status === 'empty').length}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-dd-danger"></div>
              <span className="text-dd-muted">
                Occupied: <span className="text-dd-text">{tables.filter(t => t.floor === selectedFloor && t.status === 'occupied').length}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-dd-warning"></div>
              <span className="text-dd-muted">
                Reserved: <span className="text-dd-text">{tables.filter(t => t.floor === selectedFloor && t.status === 'reserved').length}</span>
              </span>
            </div>
          </div>

          <div className="text-sm text-dd-muted">
            Floor: <span className="text-dd-text capitalize">{selectedFloor.replace('-', ' ')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}