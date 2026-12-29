import { useState } from 'react';
import { Search, RefreshCw, MoreVertical, Clock, Printer, CreditCard, User, Bike, Scan, Split, Merge, XCircle, Calendar, Palette, RotateCcw, ChevronDown } from 'lucide-react';
import SettlementModal from '../modals/SettlementModal';
import DeliveryAssignmentModal from '../delivery/DeliveryAssignmentModal';
import DeliveryAssignmentScanScreen from '../delivery/DeliveryAssignmentScanScreen';
import DeliverySettlementScreen from '../delivery/DeliverySettlementScreen';
import TableSelectionModal from '../modals/TableSelectionModal';
import ZoneSelectionModal from '../delivery/ZoneSelectionModal';
import ManagerPINModal from '../modals/ManagerPINModal';
import SplitOrderModal from '../modals/SplitOrderModal';
import MergeOrdersModal from '../modals/MergeOrdersModal';
import TableReservationModal from '../modals/TableReservationModal';
import OrderTypeColorModal from '../modals/OrderTypeColorModal';
import SaleReturnModal from '../modals/SaleReturnModal';
import { hasServerLogin } from '../lib/posApi';
import { orderApi } from '../lib/orderApi';

interface LiveOrdersListProps {
  onOpenOrder: (orderId: string) => void;
  onCreateNew: () => void;
  onCreateDineIn?: (tableInfo: { number: string; floor: string }) => void;
  liveOrders?: any[]; // Pass live orders from parent
  onChanged?: () => void; // Called after a bill is printed or settled, so the parent reloads the list
}

export default function LiveOrdersList({ onOpenOrder, onCreateNew, onCreateDineIn, liveOrders, onChanged }: LiveOrdersListProps) {
  const useServer = hasServerLogin();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showWalkInConfirm, setShowWalkInConfirm] = useState(false);
  const [settlementModalOpen, setSettlementModalOpen] = useState(false);
  const [selectedOrderForSettlement, setSelectedOrderForSettlement] = useState<any>(null);
  const [showDeliveryAssignment, setShowDeliveryAssignment] = useState(false);
  const [selectedOrderForDelivery, setSelectedOrderForDelivery] = useState<any>(null);
  const [showDeliverySettlement, setShowDeliverySettlement] = useState(false);
  const [showDeliveryScanScreen, setShowDeliveryScanScreen] = useState(false);
  const [showTableSelection, setShowTableSelection] = useState(false);
  const [showZoneSelection, setShowZoneSelection] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [managerPINModalOpen, setManagerPINModalOpen] = useState(false);
  const [splitOrderModalOpen, setSplitOrderModalOpen] = useState(false);
  const [mergeOrdersModalOpen, setMergeOrdersModalOpen] = useState(false);
  const [tableReservationModalOpen, setTableReservationModalOpen] = useState(false);
  const [orderTypeColorModalOpen, setOrderTypeColorModalOpen] = useState(false);
  const [saleReturnModalOpen, setSaleReturnModalOpen] = useState(false);
  const [selectedOrderForAction, setSelectedOrderForAction] = useState<any>(null);
  const [showOrderActionsMenu, setShowOrderActionsMenu] = useState<string | null>(null);
  const [cancelOrderPending, setCancelOrderPending] = useState<any>(null);
  const [onlineOrderSettling, setOnlineOrderSettling] = useState<any>(null);

  // Order Type Colors - Persistent state
  const [orderTypeColors, setOrderTypeColors] = useState({
    'Dine In': '#3B82F6',      // Blue
    'Take Away': '#F59E0B',    // Saffron
    'Delivery': '#8B5CF6',     // Purple
    'Online': '#14B8A6'        // Teal
  });

  // Mock empty tables
  const emptyTables = [
    { number: 'T01', floor: 'Floor 1', capacity: 4, status: 'available' },
    { number: 'T03', floor: 'Floor 1', capacity: 2, status: 'available' },
    { number: 'T05', floor: 'Floor 1', capacity: 6, status: 'available' },
    { number: 'T07', floor: 'Floor 1', capacity: 4, status: 'available' },
    { number: 'T09', floor: 'Floor 2', capacity: 2, status: 'available' },
    { number: 'T11', floor: 'Floor 2', capacity: 8, status: 'available' },
    { number: 'T13', floor: 'Floor 2', capacity: 4, status: 'available' },
    { number: 'T16', floor: 'Floor 2', capacity: 6, status: 'available' },
  ];

  // Mock orders - in production, this would come from props
  const mockOrders = [
    {
      id: 'DD-10293',
      type: 'Dine In',
      status: 'running', // MOD 4: Running state
      orderState: 'running',
      table: 'T12',
      floor: 'Floor 1',
      customer: 'Ahmed Khan', // MOD 6: Customer name
      timeAgo: '7m',
      kotRounds: 2,
      lockedItems: 3,
      netAmount: 142.50,
      checkPrinted: false,
      items: [
        { name: 'Pizza', qty: 2 },
        { name: 'Salad', qty: 1 }
      ]
    },
    {
      id: 'DD-10294',
      type: 'Take Away',
      status: 'check-printed', // MOD 4: Check printed state
      orderState: 'check-printed',
      customer: 'Sarah Hassan', // MOD 6
      timeAgo: '12m',
      kotRounds: 1,
      lockedItems: 0,
      netAmount: 85.00,
      checkPrinted: true,
      checkPrintedAt: '8:12 PM',
      items: [
        { name: 'Burger', qty: 1 }
      ]
    },
    {
      id: 'DD-10295',
      type: 'Delivery',
      status: 'running',
      orderState: 'running',
      customer: 'Ahmed Ali',
      aggregator: 'Careem',
      timeAgo: '3m',
      kotRounds: 1,
      lockedItems: 0,
      netAmount: 225.00,
      checkPrinted: false,
      items: [
        { name: 'Biryani', qty: 2 }
      ]
    },
    {
      id: 'DD-10296',
      type: 'Dine In',
      status: 'check-printed', // MOD 4 & MOD 7: Printed but still editable
      orderState: 'check-printed',
      table: 'T08',
      floor: 'Floor 1',
      customer: 'John Smith', // MOD 6
      timeAgo: '15m',
      kotRounds: 3,
      lockedItems: 5,
      netAmount: 380.75,
      checkPrinted: true,
      checkPrintedAt: '7:55 PM',
      items: [
        { name: 'Steak', qty: 2 }
      ]
    },
    {
      id: 'DD-10297',
      type: 'Online',
      status: 'running',
      orderState: 'running',
      customer: 'Fatima Al Zaabi',
      aggregator: 'Talabat',
      timeAgo: '5m',
      kotRounds: 1,
      lockedItems: 2,
      netAmount: 165.00,
      checkPrinted: false,
      items: [
        { name: 'Pasta', qty: 1 }
      ]
    },
    {
      id: 'DD-10298',
      type: 'Dine In',
      status: 'running',
      orderState: 'running',
      table: 'T15',
      floor: 'Floor 2',
      customer: 'Maria Garcia', // MOD 6
      timeAgo: '9m',
      kotRounds: 2,
      lockedItems: 4,
      netAmount: 198.50,
      checkPrinted: false,
      items: [
        { name: 'Tacos', qty: 3 }
      ]
    }
  ];

  // Use passed orders or mock orders
  const allOrders = liveOrders || mockOrders;

  // Filter orders by type
  const getFilteredOrders = () => {
    if (selectedFilter === 'all') {
      return allOrders;
    }
    
    // Map filter ID to order type
    const typeMap: { [key: string]: string } = {
      'dine-in': 'Dine In',
      'takeaway': 'Take Away',
      'delivery': 'Delivery',
      'online': 'Online'
    };
    
    const targetType = typeMap[selectedFilter];
    return allOrders.filter(order => order.type === targetType);
  };

  const filteredOrders = getFilteredOrders();

  // Calculate counts for each filter
  const getCounts = () => {
    return {
      all: allOrders.length,
      'dine-in': allOrders.filter(o => o.type === 'Dine In').length,
      'takeaway': allOrders.filter(o => o.type === 'Take Away').length,
      'delivery': allOrders.filter(o => o.type === 'Delivery').length,
      'online': allOrders.filter(o => o.type === 'Online').length
    };
  };

  const counts = getCounts();

  const filters = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'dine-in', label: 'Dine In', count: counts['dine-in'] },
    { id: 'takeaway', label: 'Take Away', count: counts.takeaway },
    { id: 'delivery', label: 'Delivery', count: counts.delivery },
    { id: 'online', label: 'Online', count: counts.online }
  ];

  const handlePrintCheck = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation(); // Prevent card click
    if (useServer) {
      orderApi
        .printCheck(orderId)
        .then(() => {
          alert(`Printing customer check for ${orderId}`);
          onChanged?.();
        })
        .catch((err) => alert(err instanceof Error ? err.message : 'Could not print the check.'));
      return;
    }
    console.log('Printing check for order:', orderId);
    // TODO: Integrate with printer service
    alert(`Printing customer check for ${orderId}`);
  };

  const handleSettle = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation(); // Prevent card click
    const order = allOrders.find(order => order.id === orderId);

    if (useServer) {
      // Use the server's figures (tax rate, discounts) rather than working them back from the total.
      orderApi
        .get(orderId)
        .then((d) => {
          setSelectedOrderForSettlement({ ...order, subtotal: d.totals.subtotal, tax: d.totals.tax, taxRate: d.taxRate, serviceRate: d.serviceRate, total: d.totals.total });
          setSettlementModalOpen(true);
        })
        .catch((err) => alert(err instanceof Error ? err.message : 'Could not open the bill.'));
      return;
    }

    // Check if it's an Online order
    if (order && order.type === 'Online') {
      // Auto-settle with Credit payment mode
      console.log('Auto-settling Online order with Credit payment:', orderId);
      
      // Simulate auto-settlement with credit
      setTimeout(() => {
        alert(`Order ${orderId} settled with Credit payment.\nPrinting counter receipt...`);
        console.log('Receipt printed for order:', orderId);
      }, 100);
    } else {
      // Regular settlement flow
      console.log('Opening settlement for order:', orderId);
      setSettlementModalOpen(true);
      setSelectedOrderForSettlement(order);
    }
  };

  const handleAssignDelivery = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation(); // Prevent card click
    console.log('Assigning delivery for order:', orderId);
    // TODO: Open delivery assignment modal
    setShowDeliveryAssignment(true);
    setSelectedOrderForDelivery(allOrders.find(order => order.id === orderId));
  };

  const handleDeliverySettlement = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation(); // Prevent card click
    console.log('Opening delivery settlement for order:', orderId);
    // TODO: Open delivery settlement screen
    setShowDeliverySettlement(true);
    setSelectedOrderForSettlement(allOrders.find(order => order.id === orderId));
  };

  const handleDeliveryScan = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation(); // Prevent card click
    console.log('Opening delivery scan screen for order:', orderId);
    // TODO: Open delivery scan screen
    setShowDeliveryScanScreen(true);
    setSelectedOrderForDelivery(allOrders.find(order => order.id === orderId));
  };

  const handleTableSelection = () => {
    setShowTableSelection(true);
  };

  const handleTableSelect = (tableInfo: { number: string; floor: string }) => {
    if (onCreateDineIn) {
      onCreateDineIn(tableInfo);
    }
    setShowTableSelection(false);
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* TopBar/Header */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 flex-shrink-0" style={{ minHeight: '64px' }}>
        <div className="flex items-center justify-between min-h-[32px] max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h1 className="text-xl text-dd-text font-semibold">Live Orders</h1>
          
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* C/IconButton Refresh */}
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <RefreshCw className="w-5 h-5 text-dd-muted" />
            </button>

            {/* C/Button Primary DeliverySettlement */}
            <button
              onClick={() => setShowDeliverySettlement(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Bike className="w-4 h-4" />
              Delivery Settlement
            </button>

            {/* C/Button Secondary DeliveryScan */}
            <button
              onClick={() => setShowDeliveryScanScreen(true)}
              className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Scan className="w-4 h-4" />
              Assign Delivery
            </button>

            {/* Table Reservation Button */}
            <button
              onClick={() => setTableReservationModalOpen(true)}
              className="px-4 py-2 bg-dd-info text-white rounded-xl hover:bg-blue-600 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Reserve Table
            </button>

            {/* Order Type Colors Button */}
            <button
              onClick={() => setOrderTypeColorModalOpen(true)}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors border border-dd-border"
              title="Customize Order Type Colors"
            >
              <Palette className="w-5 h-5 text-dd-muted" />
            </button>

            {/* C/Button Primary CreateNewOrder */}
            <button
              onClick={onCreateNew}
              className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              + Create New Order
            </button>
          </div>
        </div>
      </header>

      {/* Filters/OrderTypeChips with Search */}
      <div className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-3 flex-shrink-0">
        <div className="flex items-center justify-between gap-4 max-2xl:flex-wrap">
          {/* Order Type Filters */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedFilter === filter.id
                    ? 'bg-dd-saffron text-dd-navy'
                    : 'bg-white text-dd-text border border-dd-border hover:bg-gray-50'
                }`}
              >
                {filter.label}
                {filter.count > 0 && (
                  <span className={`whitespace-nowrap ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                    selectedFilter === filter.id
                      ? 'bg-white/20 text-inherit'
                      : 'bg-gray-100 text-dd-muted'
                  }`}>
                    {filter.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* F/Search */}
          <div className="relative w-96 max-w-[calc(100vw-2rem)]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
            <input
              type="text"
              placeholder="Search by order no, table, or customer..."
              className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
        </div>
      </div>

      {/* Content/LiveOrdersGrid */}
      <main
        className="flex-1 overflow-y-auto p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onCreateNew(); }}
      >
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          onClick={(e) => { if (e.target === e.currentTarget) onCreateNew(); }}
        >
          {/* Show empty tables first when Dine In filter is selected */}
          {selectedFilter === 'dine-in' && emptyTables.map((table) => (
            <div
              key={table.number}
              onClick={() => handleTableSelect({ number: table.number, floor: table.floor })}
              className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg border-2 border-dashed border-emerald-300 p-2.5 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer"
            >
              {/* Table Number */}
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-emerald-700 font-bold">{table.number}</span>
                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-semibold whitespace-nowrap">
                  EMPTY
                </span>
              </div>

              {/* Floor */}
              <div className="text-[11px] text-emerald-600 mb-2">{table.floor}</div>

              {/* Capacity */}
              <div className="flex items-center gap-1 text-[11px] text-emerald-600 mb-2">
                <User className="w-3 h-3" />
                <span>Capacity: {table.capacity}</span>
              </div>

              {/* Click to create order */}
              <div className="text-center pt-1.5 border-t border-emerald-200">
                <span className="text-[10px] text-emerald-600 font-medium">Click to start order</span>
              </div>
            </div>
          ))}

          {/* Existing Orders */}
          {filteredOrders.map((order) => {
            // MOD 4: Get order state colors (Running = green, Check Printed = red)
            const getOrderStateColor = () => {
              if (order.orderState === 'running') {
                return 'border-l-4 border-l-dd-success bg-dd-success/5';
              } else if (order.orderState === 'check-printed') {
                return 'border-l-4 border-l-dd-danger bg-dd-danger/5';
              }
              return '';
            };

            // Get custom order type color
            const orderTypeColor = orderTypeColors[order.type as keyof typeof orderTypeColors] || '#3B82F6';

            return (
              <div
                key={order.id}
                onClick={() => onOpenOrder(order.id)}
                className={`bg-white rounded-lg border border-dd-border p-2.5 hover:border-dd-saffron hover:shadow-md transition-all cursor-pointer ${getOrderStateColor()}`}
                style={{
                  borderLeftWidth: '4px',
                  borderLeftColor: orderTypeColor,
                  backgroundColor: `${orderTypeColor}08`
                }}
              >
                {/* Row/Top */}
                <div className="flex items-center justify-between mb-1.5 max-sm:flex-wrap gap-y-2">
                  <span className="text-[11px] text-dd-text font-semibold">{order.id}</span>
                  <div className="flex items-center gap-1 max-sm:flex-wrap">
                    {/* MOD 4: Status chip with running/printed state */}
                    {order.orderState === 'running' ? (
                      <span className="px-1.5 py-0.5 bg-dd-success/10 text-dd-success rounded text-[10px] font-semibold whitespace-nowrap">
                        RUN
                      </span>
                    ) : order.orderState === 'check-printed' ? (
                      <span className="px-1.5 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-[10px] font-semibold flex items-center gap-0.5 whitespace-nowrap">
                        <Printer className="w-2 h-2" />
                        PRT
                      </span>
                    ) : null}
                    
                    {/* More Actions Menu */}
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowOrderActionsMenu(showOrderActionsMenu === order.id ? null : order.id);
                        }}
                        className="p-0.5 hover:bg-gray-100 rounded transition-colors"
                      >
                        <MoreVertical className="w-3 h-3 text-dd-muted" />
                      </button>
                      
                      {/* Dropdown Menu */}
                      {showOrderActionsMenu === order.id && (
                        <div 
                          className="absolute right-0 top-5 bg-white border border-dd-border rounded-xl shadow-lg z-10 w-44 py-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* Split Order - Only for Dine In and Take Away */}
                          {(order.type === 'Dine In' || order.type === 'Take Away') && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOrderForAction(order);
                                setSplitOrderModalOpen(true);
                                setShowOrderActionsMenu(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-xs text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                              <Split className="w-3.5 h-3.5 text-dd-info" />
                              <span>Split Order</span>
                            </button>
                          )}
                          
                          {/* Merge Order - Only for Dine In and Take Away */}
                          {(order.type === 'Dine In' || order.type === 'Take Away') && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOrderForAction(order);
                                setMergeOrdersModalOpen(true);
                                setShowOrderActionsMenu(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-xs text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                              <Merge className="w-3.5 h-3.5 text-dd-teal" />
                              <span>Merge Order</span>
                            </button>
                          )}
                          
                          {/* Sale Return */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOrderForAction(order);
                              setSaleReturnModalOpen(true);
                              setShowOrderActionsMenu(null);
                            }}
                            className="w-full px-3 py-1.5 text-left text-xs text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-dd-warning" />
                            <span>Sale Return</span>
                          </button>
                          
                          {/* Divider */}
                          <div className="border-t border-dd-border my-0.5"></div>
                          
                          {/* Cancel Order - Requires Manager Auth */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCancelOrderPending(order);
                              setManagerPINModalOpen(true);
                              setShowOrderActionsMenu(null);
                            }}
                            className="w-full px-3 py-1.5 text-left text-xs text-dd-danger hover:bg-red-50 transition-colors flex items-center gap-2"
                          >
                            <XCircle className="w-3.5 h-3.5 text-dd-danger" />
                            <span>Cancel Order</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Order Type */}
                <div className="mb-1.5">
                  <span className="px-1.5 py-0.5 bg-dd-info/10 text-dd-info rounded text-[10px] font-medium whitespace-nowrap">
                    {order.type}
                  </span>
                </div>

                {/* Row/Meta - MOD 6: Show customer name */}
                <div className="space-y-0.5 mb-1.5">
                  {/* Customer name */}
                  {order.customer && (
                    <div className="flex items-center gap-1 text-[11px]">
                      <User className="w-2.5 h-2.5 text-dd-muted flex-shrink-0" />
                      <span className="text-dd-text font-medium truncate">{order.customer}</span>
                    </div>
                  )}
                  
                  {/* Table info for dine-in */}
                  {order.table && (
                    <div className="text-[10px] text-dd-muted">
                      {order.table} • {order.floor}
                    </div>
                  )}

                  {/* Aggregator for online/delivery */}
                  {order.aggregator && (
                    <div className="text-[10px] text-dd-muted truncate">
                      via {order.aggregator}
                    </div>
                  )}
                </div>

                {/* Row/KOTInfo */}
                <div className="flex items-center gap-1 mb-1.5 max-sm:flex-wrap">
                  <span className="px-1.5 py-0.5 bg-dd-navy/5 text-dd-navy rounded text-[10px] font-medium whitespace-nowrap">
                    KOT {order.kotRounds}
                  </span>
                  {order.lockedItems > 0 && (
                    <span className="px-1.5 py-0.5 bg-dd-warning/10 text-dd-warning rounded text-[10px] whitespace-nowrap">
                      {order.lockedItems} 🔒
                    </span>
                  )}
                  <div className="flex items-center gap-0.5 text-[10px] text-dd-muted ml-auto">
                    <Clock className="w-2.5 h-2.5" />
                    {order.timeAgo}
                  </div>
                </div>

                {/* Row/Amount */}
                <div className="mb-1.5 pb-1.5 border-t border-dd-border pt-1.5">
                  <div className="text-xs text-dd-text font-bold">
                    AED {order.netAmount.toFixed(2)}
                  </div>
                  {order.checkPrinted && order.checkPrintedAt && (
                    <div className="text-[10px] text-dd-danger mt-0.5">
                      Printed {order.checkPrintedAt}
                    </div>
                  )}
                </div>

                {/* Row/Actions - Conditional based on order type */}
                {order.type === 'Delivery' ? (
                  <button
                    onClick={(e) => handleAssignDelivery(e, order.id)}
                    className="w-full px-2 py-1.5 bg-purple-600 text-white rounded-lg text-[10px] hover:bg-purple-700 transition-colors font-medium flex items-center justify-center gap-1"
                  >
                    <Bike className="w-3 h-3" />
                    <span>Assign Delivery</span>
                  </button>
                ) : order.type === 'Online' ? (
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={(e) => handlePrintCheck(e, order.id)}
                      disabled={order.netAmount === 0}
                      className="px-1.5 py-1.5 bg-white border-2 border-dd-border rounded-lg text-[10px] text-dd-info hover:bg-dd-info/5 hover:border-dd-info transition-colors font-medium flex items-center justify-center gap-0.5 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Print</span>
                    </button>
                    <button
                      onClick={(e) => handleSettle(e, order.id)}
                      disabled={order.netAmount === 0}
                      className="px-1.5 py-1.5 bg-dd-saffron text-dd-navy rounded-lg text-[9px] hover:bg-[#e6940a] transition-colors font-medium flex items-center justify-center gap-0.5 disabled:opacity-40 disabled:cursor-not-allowed leading-tight whitespace-nowrap"
                    >
                      <CreditCard className="w-3 h-3" />
                      <span>Picked Up<br/>& Settle</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={(e) => handlePrintCheck(e, order.id)}
                      disabled={order.netAmount === 0}
                      className="px-1.5 py-1.5 bg-white border-2 border-dd-border rounded-lg text-[10px] text-dd-info hover:bg-dd-info/5 hover:border-dd-info transition-colors font-medium flex items-center justify-center gap-0.5 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Print</span>
                    </button>
                    <button
                      onClick={(e) => handleSettle(e, order.id)}
                      disabled={order.netAmount === 0}
                      className="px-1.5 py-1.5 bg-dd-saffron text-dd-navy rounded-lg text-[10px] hover:bg-[#e6940a] transition-colors font-medium flex items-center justify-center gap-0.5 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <CreditCard className="w-3 h-3" />
                      <span>Settle</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* Settlement Modal */}
      {settlementModalOpen && selectedOrderForSettlement && (
        <SettlementModal
          isOpen={settlementModalOpen}
          onClose={() => {
            setSettlementModalOpen(false);
            onChanged?.();
          }}
          orderDetails={
            useServer
              ? {
                  orderId: selectedOrderForSettlement.id,
                  customerName: selectedOrderForSettlement.customer,
                  subtotal: selectedOrderForSettlement.subtotal,
                  tax: selectedOrderForSettlement.tax,
                  total: selectedOrderForSettlement.total,
                  taxRate: selectedOrderForSettlement.taxRate,
                  serviceRate: selectedOrderForSettlement.serviceRate,
                }
              : {
                  orderId: selectedOrderForSettlement.id,
                  customerName: selectedOrderForSettlement.customer,
                  subtotal: selectedOrderForSettlement.netAmount / 1.05,
                  tax: selectedOrderForSettlement.netAmount - (selectedOrderForSettlement.netAmount / 1.05),
                  total: selectedOrderForSettlement.netAmount
                }
          }
          onConfirm={useServer ? (payload) => orderApi.settle(selectedOrderForSettlement.id, payload).then(() => undefined) : undefined}
        />
      )}

      {/* Delivery Assignment Modal */}
      {showDeliveryAssignment && selectedOrderForDelivery && (
        <DeliveryAssignmentModal
          isOpen={showDeliveryAssignment}
          onClose={() => setShowDeliveryAssignment(false)}
          orderDetails={{
            orderId: selectedOrderForDelivery.id,
            customerName: selectedOrderForDelivery.customer,
            subtotal: selectedOrderForDelivery.netAmount / 1.05,
            tax: selectedOrderForDelivery.netAmount - (selectedOrderForDelivery.netAmount / 1.05),
            total: selectedOrderForDelivery.netAmount
          }}
          onAssign={(deliveryPerson) => {
            console.log('Assigned to:', deliveryPerson);
            // Auto-print receipt after delivery assignment
            setTimeout(() => {
              alert(`Order ${selectedOrderForDelivery.id} assigned to ${deliveryPerson.name}\n\nPrinting delivery receipt...`);
              console.log('Delivery receipt printed for order:', selectedOrderForDelivery.id);
            }, 100);
            setShowDeliveryAssignment(false);
          }}
        />
      )}

      {/* Delivery Assignment Scan Screen */}
      <DeliveryAssignmentScanScreen
        isOpen={showDeliveryScanScreen}
        onClose={() => setShowDeliveryScanScreen(false)}
      />

      {/* Delivery Settlement Screen */}
      <DeliverySettlementScreen
        isOpen={showDeliverySettlement}
        onClose={() => setShowDeliverySettlement(false)}
      />

      {/* Table Selection Modal */}
      <TableSelectionModal
        isOpen={showTableSelection}
        onClose={() => setShowTableSelection(false)}
        onSelectTable={handleTableSelect}
        onOpenExistingOrder={(orderId) => {
          setShowTableSelection(false);
          onOpenOrder(orderId);
        }}
      />

      {/* Manager PIN Modal */}
      <ManagerPINModal
        isOpen={managerPINModalOpen}
        onClose={() => setManagerPINModalOpen(false)}
        onConfirm={() => {
          // Cancel the pending order
          if (cancelOrderPending) {
            console.log('Cancelling order:', cancelOrderPending.id);
            alert(`Order ${cancelOrderPending.id} has been cancelled`);
            setCancelOrderPending(null);
          }
          setManagerPINModalOpen(false);
        }}
        title="Manager Authorization Required"
        description="Cancel order requires manager approval"
        actionType="cancel"
      />

      {/* Split Order Modal */}
      <SplitOrderModal
        isOpen={splitOrderModalOpen}
        onClose={() => setSplitOrderModalOpen(false)}
        onConfirm={(splits) => {
          console.log('Split order into:', splits);
          alert(`Order split into ${splits.length} new orders`);
        }}
        order={selectedOrderForAction}
      />

      {/* Merge Orders Modal */}
      <MergeOrdersModal
        isOpen={mergeOrdersModalOpen}
        onClose={() => setMergeOrdersModalOpen(false)}
        onConfirm={(sourceId, targetId) => {
          console.log(`Merging ${sourceId} into ${targetId}`);
          alert(`Order ${sourceId} merged into ${targetId}`);
        }}
        currentOrder={selectedOrderForAction}
        availableOrders={allOrders}
      />

      {/* Table Reservation Modal */}
      <TableReservationModal
        isOpen={tableReservationModalOpen}
        onClose={() => setTableReservationModalOpen(false)}
        onConfirm={(reservation) => {
          console.log('Table reservation:', reservation);
          alert(`Table reserved for ${reservation.customerName} on ${reservation.date} at ${reservation.time}`);
        }}
      />

      {/* Order Type Color Modal */}
      <OrderTypeColorModal
        isOpen={orderTypeColorModalOpen}
        onClose={() => setOrderTypeColorModalOpen(false)}
        onSave={(colors) => {
          console.log('Saving order type colors:', colors);
          setOrderTypeColors(colors);
          alert('Order type colors saved successfully');
          setOrderTypeColorModalOpen(false);
        }}
      />

      {/* Sale Return Modal */}
      <SaleReturnModal
        isOpen={saleReturnModalOpen}
        onClose={() => setSaleReturnModalOpen(false)}
        onConfirm={(returnData) => {
          console.log('Processing sale return:', returnData);
          alert(`Return processed for order ${returnData.orderId}: AED ${returnData.totalAmount.toFixed(2)}`);
        }}
        order={selectedOrderForAction}
      />
    </div>
  );
}