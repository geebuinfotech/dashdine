import { useEffect, useState } from 'react';
import LiveOrdersList from './LiveOrdersList';
import OpenOrderDetails from './OpenOrderDetails';
import KOTDraftComposer from './KOTDraftComposer';
import OrderTakingV2 from './OrderTakingV2';
import OrderTypeSelectionModal from '../modals/OrderTypeSelectionModal';
import TableSelectionModal from '../modals/TableSelectionModal';
import ZoneSelectionModal from '../delivery/ZoneSelectionModal';
import { hasServerLogin } from '../lib/posApi';
import { orderApi, toLiveOrder, type OrderTypeCode } from '../lib/orderApi';

interface LiveOrdersManagerProps {
  onBack: () => void;
}

type ViewMode = 'list' | 'details' | 'composer' | 'taking-v2';

export default function LiveOrdersManager({ onBack }: LiveOrdersManagerProps) {
  const [currentView, setCurrentView] = useState<ViewMode>('list');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showOrderTypeModal, setShowOrderTypeModal] = useState(false);
  const [showTableSelectionModal, setShowTableSelectionModal] = useState(false);
  const [showZoneSelectionModal, setShowZoneSelectionModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [newOrderType, setNewOrderType] = useState<'dine-in' | 'takeaway' | 'delivery' | 'online' | null>(null);
  const [newOrderTable, setNewOrderTable] = useState<any>(null);
  const [isCreatingNewOrder, setIsCreatingNewOrder] = useState(false);
  const [useV2Interface, setUseV2Interface] = useState(true); // Toggle for v2 interface

  // State to track all live orders
  // Real accounts load the open bills from the backend; demo accounts keep these samples.
  const useServer = hasServerLogin();
  const [liveOrders, setLiveOrders] = useState<any[]>(useServer ? [] : [
    {
      id: 'DD-10293',
      type: 'Dine In',
      status: 'running',
      orderState: 'running',
      table: 'T12',
      floor: 'Floor 1',
      customer: 'Ahmed Khan',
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
      status: 'check-printed',
      orderState: 'check-printed',
      customer: 'Sarah Hassan',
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
      status: 'check-printed',
      orderState: 'check-printed',
      table: 'T08',
      floor: 'Floor 1',
      customer: 'John Smith',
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
      customer: 'Maria Garcia',
      timeAgo: '9m',
      kotRounds: 2,
      lockedItems: 4,
      netAmount: 198.50,
      checkPrinted: false,
      items: [
        { name: 'Tacos', qty: 3 }
      ]
    }
  ]);

  const refreshOrders = () => {
    if (!useServer) return;
    orderApi.list().then((list) => setLiveOrders(list.map(toLiveOrder))).catch(() => {});
  };

  // Keep the list fresh while it is on screen (other terminals and the kitchen change bills too).
  useEffect(() => {
    if (!useServer || currentView !== 'list') return;
    refreshOrders();
    const timer = setInterval(refreshOrders, 15000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentView]);

  const handleOpenOrder = (orderId: string) => {
    const order = liveOrders.find(o => o.id === orderId);
    if (order) {
      const typeMap: { [key: string]: 'dine-in' | 'takeaway' | 'delivery' | 'online' } = {
        'Dine In': 'dine-in',
        'Take Away': 'takeaway',
        'Delivery': 'delivery',
        'Online': 'online'
      };
      setNewOrderType(typeMap[order.type] || null);
      setNewOrderTable(order.table && order.floor ? { number: order.table, floor: order.floor } : null);
    }
    setIsCreatingNewOrder(false);
    setSelectedOrderId(orderId);
    setCurrentView('taking-v2');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedOrderId(null);
    setIsCreatingNewOrder(false);
    setNewOrderType(null);
    setNewOrderTable(null);
  };

  const handleAddItems = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentView('composer');
  };

  const handleBackToDetails = () => {
    setCurrentView('details');
  };

  const handleSendToKitchen = () => {
    // After sending to kitchen, return to live orders list
    console.log('Items sent to kitchen successfully');
    
    // Reset new order state
    setIsCreatingNewOrder(false);
    setNewOrderType(null);
    setNewOrderTable(null);
    
    // Return to list view
    setCurrentView('list');
    setSelectedOrderId(null);
  };

  const handleCreateNew = () => {
    // Show order type selection modal
    setShowOrderTypeModal(true);
  };

  const handleSelectOrderType = (type: 'dine-in' | 'takeaway' | 'delivery' | 'online') => {
    setNewOrderType(type);
    setShowOrderTypeModal(false);
    
    if (type === 'dine-in') {
      // Show zone selection modal first
      setShowZoneSelectionModal(true);
    } else {
      // For other types, create order directly and open composer
      createNewOrder(type, null);
    }
  };

  const handleSelectZone = (zoneId: string) => {
    setSelectedZone(zoneId);
    setShowZoneSelectionModal(false);
    // After zone selection, show table selection filtered by zone
    setShowTableSelectionModal(true);
  };

  const handleSelectTable = (table: any) => {
    setShowTableSelectionModal(false);
    // Reset zone selection
    setSelectedZone(null);
    createNewOrder('dine-in', table);
  };

  const createNewOrder = async (type: string, table: any) => {
    if (useServer) {
      try {
        const code = type as OrderTypeCode;
        let tableId: number | undefined = table?.id;
        if (code === 'dine-in' && tableId === undefined) {
          tableId = (await orderApi.tables()).find((t) => t.number === table?.number)?.id;
        }
        const created = await orderApi.create({ type: code, tableId });
        const live = toLiveOrder(created.order);
        setLiveOrders((list) => [live, ...list.filter((o) => o.id !== live.id)]);
        setNewOrderType(code);
        setNewOrderTable(table);
        setIsCreatingNewOrder(true);
        setSelectedOrderId(live.id);
        setCurrentView(useV2Interface ? 'taking-v2' : 'composer');
      } catch (e) {
        alert(e instanceof Error ? e.message : 'Could not start the order.');
      }
      return;
    }

    // Generate new order ID
    const newOrderId = `DD-${Math.floor(10000 + Math.random() * 90000)}`;
    
    // Map type to display format
    const typeDisplayMap: { [key: string]: string } = {
      'dine-in': 'Dine In',
      'takeaway': 'Take Away',
      'delivery': 'Delivery',
      'online': 'Online'
    };
    
    const orderTypeDisplay = typeDisplayMap[type] || type;
    
    console.log('Creating new order:', {
      id: newOrderId,
      type: orderTypeDisplay,
      table: table ? `${table.number} - ${table.floor}` : null
    });

    // Create the new order object
    const newOrder = {
      id: newOrderId,
      type: orderTypeDisplay,
      status: 'running',
      orderState: 'running',
      table: table?.number,
      floor: table?.floor,
      customer: 'Walk-in',
      timeAgo: 'Just now',
      kotRounds: 0, // No KOT sent yet
      lockedItems: 0,
      netAmount: 0, // Empty order
      checkPrinted: false,
      items: [] // Empty items array
    };

    // Add the new order to the live orders list
    setLiveOrders([newOrder, ...liveOrders]);

    // Store order metadata
    setNewOrderType(type as any);
    setNewOrderTable(table);
    setIsCreatingNewOrder(true);

    // Set the new order ID and open the appropriate view
    setSelectedOrderId(newOrderId);
    setCurrentView(useV2Interface ? 'taking-v2' : 'composer');
  };

  return (
    <>
      {currentView === 'list' && (
        <LiveOrdersList
          onOpenOrder={handleOpenOrder}
          onCreateNew={handleCreateNew}
          onCreateDineIn={(tableInfo) => {
            createNewOrder('dine-in', tableInfo);
          }}
          liveOrders={liveOrders}
          onChanged={refreshOrders}
        />
      )}

      {currentView === 'details' && selectedOrderId && (
        <OpenOrderDetails
          orderId={selectedOrderId}
          onBack={handleBackToList}
          onAddItems={() => handleAddItems(selectedOrderId)}
        />
      )}

      {currentView === 'composer' && selectedOrderId && (
        <KOTDraftComposer
          orderId={selectedOrderId}
          onBack={isCreatingNewOrder ? handleBackToList : handleBackToDetails}
          onSendToKitchen={handleSendToKitchen}
          isNewOrder={isCreatingNewOrder}
          orderType={newOrderType ? newOrderType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : undefined}
          tableInfo={newOrderTable}
        />
      )}

      {currentView === 'taking-v2' && selectedOrderId && (() => {
        const currentIdx = liveOrders.findIndex(o => o.id === selectedOrderId);
        const prevOrder = currentIdx > 0 ? liveOrders[currentIdx - 1] : null;
        const nextOrder = currentIdx < liveOrders.length - 1 ? liveOrders[currentIdx + 1] : null;

        const navigateToOrder = (order: any) => {
          const typeMap: { [key: string]: 'dine-in' | 'takeaway' | 'delivery' | 'online' } = {
            'Dine In': 'dine-in', 'Take Away': 'takeaway', 'Delivery': 'delivery', 'Online': 'online'
          };
          setNewOrderType(typeMap[order.type] || null);
          setNewOrderTable(order.table && order.floor ? { number: order.table, floor: order.floor } : null);
          setIsCreatingNewOrder(false);
          setSelectedOrderId(order.id);
        };

        return (
          <OrderTakingV2
            orderId={selectedOrderId}
            onBack={handleBackToList}
            onSendToKitchen={handleSendToKitchen}
            isNewOrder={isCreatingNewOrder}
            orderType={newOrderType ? newOrderType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : undefined}
            tableInfo={newOrderTable}
            hasPrev={!!prevOrder}
            hasNext={!!nextOrder}
            onPrevOrder={prevOrder ? () => navigateToOrder(prevOrder) : undefined}
            onNextOrder={nextOrder ? () => navigateToOrder(nextOrder) : undefined}
            orderIndex={currentIdx >= 0 ? currentIdx : undefined}
            orderTotal={liveOrders.length}
          />
        );
      })()}

      {/* Modals */}
      {showOrderTypeModal && (
        <OrderTypeSelectionModal
          onClose={() => setShowOrderTypeModal(false)}
          onSelectType={handleSelectOrderType}
        />
      )}

      {showTableSelectionModal && (
        <TableSelectionModal
          isOpen={showTableSelectionModal}
          onClose={() => setShowTableSelectionModal(false)}
          onSelectTable={handleSelectTable}
          onOpenExistingOrder={(orderId) => {
            setShowTableSelectionModal(false);
            handleOpenOrder(orderId);
          }}
          selectedZone={selectedZone}
        />
      )}

      {showZoneSelectionModal && (
        <ZoneSelectionModal
          isOpen={showZoneSelectionModal}
          onClose={() => setShowZoneSelectionModal(false)}
          onSelectZone={handleSelectZone}
        />
      )}
    </>
  );
}