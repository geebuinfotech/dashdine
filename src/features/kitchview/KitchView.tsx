import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Bell,
  BellOff,
  Settings,
  Filter,
  Zap,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Grid3x3,
  List,
  LayoutGrid,
  AlertTriangle,
  Clock,
  Smartphone,
  Home as HomeIcon,
  ShoppingBag,
  Truck,
  AlertCircle
} from 'lucide-react';
import KitchViewCard from './KitchViewCard';

type DensityMode = 'compact' | 'comfortable' | 'large';
type ColumnType = 'new' | 'prep' | 'ready' | 'done';
type OrderType = 'dine-in' | 'takeaway' | 'delivery' | 'online';
type SLAStatus = 'on-time' | 'at-risk' | 'late';
type StationType = 'ALL' | 'HOT' | 'COLD' | 'GRILL' | 'BAR' | 'DESSERT' | 'EXPO';
type StationDisplayMode = 'show-only-mine' | 'full-ticket-highlighted';
type ItemStatus = 'normal' | 'needs-approval' | 'approved-removed' | 'approved-substituted' | 'rejected';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  modifiers: string[];
  allergens?: string[];
  completed?: boolean;
  station?: string; // Station routing
  status?: ItemStatus;
  unavailableReason?: string;
  substitution?: string;
}

interface StationSummary {
  station: string;
  count: number;
  ready: number;
}

interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  channel?: string;
  table?: string;
  token?: string;
  status: ColumnType;
  items: OrderItem[];
  startedAt?: number;
  prepStartedAt?: number;
  readyAt?: number;
  doneAt?: number;
  slaMinutes: number;
  priority?: boolean;
  notes?: string;
  otherStations?: StationSummary[];
}

interface KitchViewProps {
  onBack?: () => void;
}

export default function KitchView({ onBack }: KitchViewProps) {
  const [density, setDensity] = useState<DensityMode>('comfortable');
  const [showDoneColumn, setShowDoneColumn] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [focusedOrderId, setFocusedOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [showBumpBar, setShowBumpBar] = useState(false);
  const [currentStation, setCurrentStation] = useState<StationType>('ALL');
  const [stationDisplayMode, setStationDisplayMode] = useState<StationDisplayMode>('show-only-mine');

  // Mock data - in production this would come from WebSocket/real-time updates
  useEffect(() => {
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNumber: '#3847',
        type: 'dine-in',
        table: 'T12',
        status: 'new',
        startedAt: Date.now() - 2 * 60000,
        slaMinutes: 15,
        items: [
          { id: '1-1', name: 'Grilled Chicken Breast', quantity: 2, modifiers: ['No salt', 'Extra sauce'], allergens: ['dairy'], station: 'GRILL' },
          { id: '1-2', name: 'Caesar Salad', quantity: 1, modifiers: ['No croutons'], allergens: ['egg', 'dairy'], station: 'COLD' },
          { id: '1-3', name: 'French Fries', quantity: 2, modifiers: ['Extra crispy'], station: 'HOT' }
        ]
      },
      {
        id: '2',
        orderNumber: '#3848',
        type: 'delivery',
        channel: 'Talabat',
        token: 'D024',
        status: 'new',
        startedAt: Date.now() - 1 * 60000,
        slaMinutes: 20,
        items: [
          { id: '2-1', name: 'Margherita Pizza', quantity: 1, modifiers: ['Extra cheese'], station: 'HOT' },
          { id: '2-2', name: 'Garlic Bread', quantity: 1, modifiers: [], station: 'HOT' }
        ]
      },
      {
        id: '3',
        orderNumber: '#3845',
        type: 'dine-in',
        table: 'T08',
        status: 'prep',
        startedAt: Date.now() - 8 * 60000,
        prepStartedAt: Date.now() - 5 * 60000,
        slaMinutes: 15,
        priority: true,
        items: [
          { id: '3-1', name: 'Beef Burger', quantity: 1, modifiers: ['Medium rare', 'No onions'], allergens: ['gluten'], completed: true, station: 'GRILL' },
          { id: '3-2', name: 'Truffle Fries', quantity: 1, modifiers: ['Extra truffle'], completed: false, station: 'HOT' },
          { id: '3-3', name: 'Coleslaw', quantity: 1, modifiers: [], completed: true, station: 'COLD' }
        ]
      },
      {
        id: '4',
        orderNumber: '#3843',
        type: 'takeaway',
        token: 'A142',
        status: 'prep',
        startedAt: Date.now() - 12 * 60000,
        prepStartedAt: Date.now() - 9 * 60000,
        slaMinutes: 15,
        items: [
          { id: '4-1', name: 'Chicken Tikka Masala', quantity: 2, modifiers: ['Mild'], allergens: ['dairy'], station: 'HOT' },
          { id: '4-2', name: 'Naan Bread', quantity: 3, modifiers: ['Garlic'], station: 'HOT' },
          { id: '4-3', name: 'Basmati Rice', quantity: 2, modifiers: [], station: 'HOT' }
        ]
      },
      {
        id: '5',
        orderNumber: '#3846',
        type: 'dine-in',
        table: 'T15',
        status: 'ready',
        startedAt: Date.now() - 14 * 60000,
        prepStartedAt: Date.now() - 11 * 60000,
        readyAt: Date.now() - 2 * 60000,
        slaMinutes: 15,
        items: [
          { id: '5-1', name: 'Seafood Pasta', quantity: 1, modifiers: ['Extra spicy'], allergens: ['shellfish', 'gluten'], completed: true, station: 'HOT' },
          { id: '5-2', name: 'Bruschetta', quantity: 1, modifiers: [], completed: true, station: 'COLD' }
        ]
      },
      {
        id: '6',
        orderNumber: '#3842',
        type: 'delivery',
        channel: 'Zomato',
        token: 'D019',
        status: 'ready',
        startedAt: Date.now() - 18 * 60000,
        prepStartedAt: Date.now() - 15 * 60000,
        readyAt: Date.now() - 5 * 60000,
        slaMinutes: 20,
        items: [
          { id: '6-1', name: 'BBQ Wings', quantity: 12, modifiers: ['Extra sauce'], completed: true, station: 'GRILL' },
          { id: '6-2', name: 'Onion Rings', quantity: 1, modifiers: [], completed: true, station: 'HOT' }
        ]
      },
      {
        id: '7',
        orderNumber: '#3840',
        type: 'dine-in',
        table: 'T03',
        status: 'done',
        startedAt: Date.now() - 25 * 60000,
        prepStartedAt: Date.now() - 22 * 60000,
        readyAt: Date.now() - 18 * 60000,
        doneAt: Date.now() - 15 * 60000,
        slaMinutes: 15,
        items: [
          { id: '7-1', name: 'Steak', quantity: 1, modifiers: ['Well done'], completed: true, station: 'GRILL' },
          { id: '7-2', name: 'Mashed Potatoes', quantity: 1, modifiers: [], completed: true, station: 'HOT' }
        ]
      },
      {
        id: '8',
        orderNumber: '#3849',
        type: 'online',
        channel: 'Website',
        token: 'W088',
        status: 'new',
        startedAt: Date.now() - 30000,
        slaMinutes: 25,
        items: [
          { id: '8-1', name: 'Sushi Platter', quantity: 1, modifiers: ['No wasabi'], allergens: ['fish', 'soy'], station: 'COLD' },
          { id: '8-2', name: 'Miso Soup', quantity: 2, modifiers: [], station: 'HOT' }
        ]
      }
    ];
    setOrders(mockOrders);
    
    // Auto-focus the first order in PREP that's been there longest
    const prepOrders = mockOrders.filter(o => o.status === 'prep');
    if (prepOrders.length > 0) {
      setFocusedOrderId(prepOrders[0].id);
    } else {
      // Otherwise focus first NEW order
      const newOrders = mockOrders.filter(o => o.status === 'new');
      if (newOrders.length > 0) {
        setFocusedOrderId(newOrders[0].id);
      }
    }
  }, []);

  // Timer update
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate other stations summary for an order
  const calculateOtherStations = (order: Order, forStation: string): StationSummary[] => {
    if (forStation === 'ALL' || forStation === 'EXPO') return [];
    
    const stationGroups: Record<string, { count: number; ready: number }> = {};
    
    order.items.forEach(item => {
      if (item.station && item.station !== forStation) {
        if (!stationGroups[item.station]) {
          stationGroups[item.station] = { count: 0, ready: 0 };
        }
        stationGroups[item.station].count += item.quantity;
        if (item.completed) {
          stationGroups[item.station].ready += item.quantity;
        }
      }
    });
    
    return Object.entries(stationGroups).map(([station, data]) => ({
      station,
      count: data.count,
      ready: data.ready
    }));
  };

  // Get orders with station filtering and summary
  const getProcessedOrders = (): Order[] => {
    return orders.map(order => {
      // Calculate other stations summary when in station-focused mode
      if (currentStation !== 'ALL' && currentStation !== 'EXPO' && stationDisplayMode === 'show-only-mine') {
        const otherStations = calculateOtherStations(order, currentStation);
        return { ...order, otherStations };
      }
      return order;
    });
  };

  const processedOrders = getProcessedOrders();

  // Calculate SLA status
  const getSLAStatus = (order: Order): SLAStatus => {
    const elapsed = (currentTime - order.startedAt!) / 60000; // minutes
    const slaThreshold = order.slaMinutes;
    
    if (elapsed >= slaThreshold) return 'late';
    if (elapsed >= slaThreshold * 0.75) return 'at-risk';
    return 'on-time';
  };

  // Get elapsed time in MM:SS
  const getElapsedTime = (order: Order): string => {
    const elapsed = Math.floor((currentTime - order.startedAt!) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Column management
  const getOrdersByColumn = (column: ColumnType) => {
    let filteredOrders = processedOrders.filter(o => o.status === column);
    
    // Filter by station if not ALL or EXPO
    if (currentStation !== 'ALL' && currentStation !== 'EXPO') {
      filteredOrders = filteredOrders.filter(order => 
        order.items.some(item => item.station === currentStation)
      );
    }
    
    return filteredOrders.sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
  };

  // Navigation
  const moveFocus = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (!focusedOrderId) {
      // Focus first order in NEW column
      const newOrders = getOrdersByColumn('new');
      if (newOrders.length > 0) {
        setFocusedOrderId(newOrders[0].id);
      }
      return;
    }

    const focusedOrder = processedOrders.find(o => o.id === focusedOrderId);
    if (!focusedOrder) return;

    const currentColumn = focusedOrder.status;
    const columnOrders = getOrdersByColumn(currentColumn);
    const currentIndex = columnOrders.findIndex(o => o.id === focusedOrderId);

    if (direction === 'up' && currentIndex > 0) {
      setFocusedOrderId(columnOrders[currentIndex - 1].id);
    } else if (direction === 'down' && currentIndex < columnOrders.length - 1) {
      setFocusedOrderId(columnOrders[currentIndex + 1].id);
    } else if (direction === 'left' || direction === 'right') {
      const columns: ColumnType[] = ['new', 'prep', 'ready', 'done'];
      const currentColIndex = columns.indexOf(currentColumn);
      const targetColIndex = direction === 'left' 
        ? Math.max(0, currentColIndex - 1)
        : Math.min(columns.length - 1, currentColIndex + 1);
      
      const targetColumn = columns[targetColIndex];
      const targetOrders = getOrdersByColumn(targetColumn);
      
      if (targetOrders.length > 0) {
        const targetIndex = Math.min(currentIndex, targetOrders.length - 1);
        setFocusedOrderId(targetOrders[targetIndex].id);
      }
    }
  };

  // Order actions
  const moveOrderToColumn = (orderId: string, toColumn: ColumnType) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updated = { ...order, status: toColumn };
        
        if (toColumn === 'prep' && !order.prepStartedAt) {
          updated.prepStartedAt = Date.now();
        } else if (toColumn === 'ready' && !order.readyAt) {
          updated.readyAt = Date.now();
        } else if (toColumn === 'done' && !order.doneAt) {
          updated.doneAt = Date.now();
        }
        
        return updated;
      }
      return order;
    }));
  };

  const handleStart = () => {
    if (!focusedOrderId) return;
    const order = processedOrders.find(o => o.id === focusedOrderId);
    if (order?.status === 'new') {
      moveOrderToColumn(focusedOrderId, 'prep');
    }
  };

  const handleReady = () => {
    if (!focusedOrderId) return;
    const order = processedOrders.find(o => o.id === focusedOrderId);
    if (order?.status === 'prep') {
      moveOrderToColumn(focusedOrderId, 'ready');
    }
  };

  const handleBump = () => {
    if (!focusedOrderId) return;
    const order = processedOrders.find(o => o.id === focusedOrderId);
    if (order?.status === 'ready') {
      moveOrderToColumn(focusedOrderId, 'done');
      // Auto-focus next ready order
      const readyOrders = getOrdersByColumn('ready');
      if (readyOrders.length > 1) {
        const nextOrder = readyOrders.find(o => o.id !== focusedOrderId);
        if (nextOrder) setFocusedOrderId(nextOrder.id);
      }
    }
  };

  const handleRecall = () => {
    if (!focusedOrderId) return;
    const order = processedOrders.find(o => o.id === focusedOrderId);
    if (order?.status === 'done') {
      moveOrderToColumn(focusedOrderId, 'ready');
    }
  };

  const focusLatestRisk = () => {
    const atRisk = processedOrders
      .filter(o => getSLAStatus(o) !== 'on-time')
      .sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0))[0];
    
    if (atRisk) {
      setFocusedOrderId(atRisk.id);
    }
  };

  const cycleDensity = () => {
    setDensity(prev => {
      if (prev === 'compact') return 'comfortable';
      if (prev === 'comfortable') return 'large';
      return 'compact';
    });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Navigation
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveFocus('up');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveFocus('down');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveFocus('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveFocus('right');
      }
      // Actions
      else if (e.key.toLowerCase() === 's') {
        handleStart();
      } else if (e.key.toLowerCase() === 'r') {
        handleReady();
      } else if (e.key.toLowerCase() === 'b') {
        handleBump();
      } else if (e.key.toLowerCase() === 'u') {
        handleRecall();
      } else if (e.key.toLowerCase() === 'f') {
        focusLatestRisk();
      } else if (e.key.toLowerCase() === 'd') {
        cycleDensity();
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedOrderId, orders]);

  // Responsive column visibility
  const [screenSize, setScreenSize] = useState<'KDS-S' | 'KDS-M' | 'KDS-L'>('KDS-L');

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      if (width <= 1366) setScreenSize('KDS-S');
      else if (width <= 1919) setScreenSize('KDS-M');
      else setScreenSize('KDS-L');
    };

    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    return () => window.removeEventListener('resize', updateScreenSize);
  }, []);

  // Auto-hide DONE on small screens
  useEffect(() => {
    if (screenSize === 'KDS-S') {
      setShowDoneColumn(false);
    } else {
      setShowDoneColumn(true);
    }
  }, [screenSize]);

  const visibleColumns: ColumnType[] = showDoneColumn 
    ? ['new', 'prep', 'ready', 'done'] 
    : ['new', 'prep', 'ready'];

  const getColumnWidth = (column: ColumnType): string => {
    if (screenSize === 'KDS-S') {
      if (showDoneColumn) {
        if (column === 'new') return '27%';
        if (column === 'prep') return '31%';
        if (column === 'ready') return '31%';
        return '11%';
      } else {
        if (column === 'new') return '33%';
        if (column === 'prep') return '34%';
        return '33%';
      }
    } else {
      // KDS-M/L
      if (column === 'new') return '26%';
      if (column === 'prep') return '32%';
      if (column === 'ready') return '32%';
      return '10%';
    }
  };

  const getColumnLabel = (column: ColumnType): string => {
    const count = getOrdersByColumn(column).length;
    const labels = {
      new: 'NEW',
      prep: 'PREP',
      ready: 'READY',
      done: 'DONE'
    };
    return `${labels[column]} (${count})`;
  };

  const getOrderTypeIcon = (type: OrderType) => {
    switch (type) {
      case 'dine-in': return <HomeIcon className="w-4 h-4" />;
      case 'takeaway': return <ShoppingBag className="w-4 h-4" />;
      case 'delivery': return <Truck className="w-4 h-4" />;
      case 'online': return <Smartphone className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-dvh flex flex-col bg-[#0B1220] text-white overflow-hidden">
      {/* Top Bar */}
      <header 
        className="bg-[#111C33] border-b border-[#1E293B] flex-shrink-0"
        style={{ minHeight: screenSize === 'KDS-S' ? '56px' : '64px' }}
      >
        <div className="min-h-14 px-3 py-2 md:px-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 flex-shrink-0">
          {/* Left */}
          <div className="flex items-center gap-2 md:gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 hover:bg-[#0B1220] rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div>
              <h1 className="text-base md:text-lg font-bold">
                DashDine <span className="text-[#F59E0B]">KitchView</span>
              </h1>
              <p className="text-xs text-gray-400 hidden md:block">Live Kitchen Display</p>
            </div>
          </div>

          {/* Center - Station Selector & Display Mode */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {/* Station Selector */}
            <div className="flex max-w-full items-center gap-1 overflow-x-auto bg-[#0B1220] rounded-lg p-1">
              {(['ALL', 'HOT', 'COLD', 'GRILL', 'BAR', 'DESSERT', 'EXPO'] as StationType[]).map(station => (
                <button
                  key={station}
                  onClick={() => setCurrentStation(station)}
                  className={`whitespace-nowrap px-2.5 py-1 text-xs font-semibold rounded transition-colors ${
                    currentStation === station 
                      ? 'bg-[#F59E0B] text-dd-navy' 
                      : 'text-gray-400 hover:text-white hover:bg-[#1E293B]'
                  }`}
                >
                  {station}
                </button>
              ))}
            </div>

            {/* Display Mode Toggle (only show when not ALL or EXPO) */}
            {currentStation !== 'ALL' && currentStation !== 'EXPO' && (
              <button
                onClick={() => setStationDisplayMode(prev => 
                  prev === 'show-only-mine' ? 'full-ticket-highlighted' : 'show-only-mine'
                )}
                className="px-3 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
                title="Toggle display mode"
              >
                {stationDisplayMode === 'show-only-mine' ? 'My Items' : 'Full Ticket'}
              </button>
            )}
          </div>

          {/* Right - Density & Presets */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {/* Density Mode */}
            <button
              onClick={cycleDensity}
              className="px-3 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg text-xs font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              {density === 'compact' && <><Grid3x3 className="w-3.5 h-3.5" /> Compact</>}
              {density === 'comfortable' && <><List className="w-3.5 h-3.5" /> Standard</>}
              {density === 'large' && <><LayoutGrid className="w-3.5 h-3.5" /> Large</>}
            </button>

            {/* Quick Presets (hidden on small) */}
            <div className="hidden lg:flex gap-1">
              <button
                onClick={() => { setDensity('compact'); setShowDoneColumn(false); }}
                className="px-2.5 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded text-xs transition-colors whitespace-nowrap"
              >
                High Vol
              </button>
              <button
                onClick={() => { setDensity('comfortable'); setShowDoneColumn(true); }}
                className="px-2.5 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded text-xs transition-colors whitespace-nowrap"
              >
                Standard
              </button>
              <button
                onClick={() => { setDensity('large'); setShowDoneColumn(false); }}
                className="px-2.5 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded text-xs transition-colors whitespace-nowrap"
              >
                Expo
              </button>
            </div>
          </div>

          {/* Right - Controls */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button
              onClick={focusLatestRisk}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg transition-colors"
              title="Focus at-risk (F)"
            >
              <Zap className="w-4 h-4 text-[#F59E0B]" />
            </button>
            
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg transition-colors"
              title="Mute (M)"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowBumpBar(!showBumpBar)}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg transition-colors hidden md:block"
              title="Toggle Bump Bar"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* DONE Column Toggle (only on small screens) */}
            {screenSize === 'KDS-S' && (
              <button
                onClick={() => setShowDoneColumn(!showDoneColumn)}
                className="px-2.5 py-1.5 bg-[#0B1220] hover:bg-[#1E293B] rounded-lg text-xs transition-colors whitespace-nowrap"
              >
                Done ({getOrdersByColumn('done').length})
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Board Canvas */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex gap-3 md:gap-4 p-3 md:p-4 overflow-x-auto snap-x snap-mandatory scroll-p-3 lg:snap-none">
          {visibleColumns.map(column => (
            <div
              key={column}
              className="flex flex-col overflow-hidden min-w-[85%] sm:min-w-[20rem] lg:min-w-[16rem] snap-start"
              style={{ width: getColumnWidth(column) }}
            >
              {/* Column Header */}
              <div className="bg-[#111C33] rounded-t-lg px-3 py-2.5 border-b border-[#1E293B] flex-shrink-0 h-11">
                <h2 className="text-sm font-bold text-gray-300 uppercase tracking-wide">
                  {getColumnLabel(column)}
                </h2>
              </div>

              {/* Column Content - Independent Scroll */}
              <div className="flex-1 overflow-y-auto bg-[#111C33]/50 rounded-b-lg space-y-3 p-3">
                {getOrdersByColumn(column).map(order => (
                  <KitchViewCard
                    key={order.id}
                    order={order}
                    density={density}
                    isFocused={focusedOrderId === order.id}
                    slaStatus={getSLAStatus(order)}
                    elapsedTime={getElapsedTime(order)}
                    currentStation={currentStation !== 'ALL' && currentStation !== 'EXPO' ? currentStation : undefined}
                    stationDisplayMode={stationDisplayMode}
                    onFocus={() => setFocusedOrderId(order.id)}
                    onStart={() => moveOrderToColumn(order.id, 'prep')}
                    onReady={() => moveOrderToColumn(order.id, 'ready')}
                    onBump={() => moveOrderToColumn(order.id, 'done')}
                    onRecall={() => moveOrderToColumn(order.id, 'ready')}
                    getOrderTypeIcon={getOrderTypeIcon}
                  />
                ))}
                
                {getOrdersByColumn(column).length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No orders
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bump Bar HUD (on-screen) */}
      {showBumpBar && (
        <div className="bg-[#111C33] border-t border-[#1E293B] px-4 py-2 flex items-center justify-between flex-shrink-0 min-h-11 max-2xl:flex-wrap gap-2">
          {/* Left - Navigation */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button
              onClick={() => moveFocus('up')}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded transition-colors"
              title="Previous (↑)"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => moveFocus('down')}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded transition-colors"
              title="Next (↓)"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
            <button
              onClick={() => moveFocus('left')}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded transition-colors"
              title="Column Left (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => moveFocus('right')}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded transition-colors"
              title="Column Right (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Center - Main Actions */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button
              onClick={handleStart}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              title="Start (S)"
            >
              START
            </button>
            <button
              onClick={handleReady}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              title="Ready (R)"
            >
              READY
            </button>
            <button
              onClick={handleBump}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              title="Bump (B)"
            >
              BUMP
            </button>
            <button
              onClick={handleRecall}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              title="Recall (U)"
            >
              RECALL
            </button>
          </div>

          {/* Right - Utilities */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button
              onClick={focusLatestRisk}
              className="p-2 bg-amber-600 hover:bg-amber-700 rounded transition-colors"
              title="Focus Risk (F)"
            >
              <AlertTriangle className="w-4 h-4" />
            </button>
            <button
              onClick={cycleDensity}
              className="p-2 bg-[#0B1220] hover:bg-[#1E293B] rounded transition-colors"
              title="Density (D)"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}