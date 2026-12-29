import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Printer, MoreVertical, Plus, Search, Keyboard, Scan, ShoppingCart, CreditCard, Users, ChevronDown, ChevronUp, Lock, X, Check } from 'lucide-react';
import CustomerModal from '../modals/CustomerModal';
import DiscountModal from '../modals/DiscountModal';
import PriceOverrideModal from '../modals/PriceOverrideModal';
import ManagerPINModal from '../modals/ManagerPINModal';
import WeighBarcodeSheet from './WeighBarcodeSheet';
import ModifiersSheet from './ModifiersSheet';
import SettlementModal from '../modals/SettlementModal';
import AggregatorSelectionModal, { AggregatorDetails } from '../delivery/AggregatorSelectionModal';
import { hasServerLogin } from '../lib/posApi';
import { orderApi, type MenuDto, type OrderDetailDto } from '../lib/orderApi';

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const errText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.');

interface OrderTakingV2Props {
  orderId: string;
  orderType: string;
  tableInfo?: { number: string; floor: string };
  onBack: () => void;
  onSendToKitchen?: () => void;
  isNewOrder?: boolean;
  onPrevOrder?: () => void;
  onNextOrder?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  orderIndex?: number;
  orderTotal?: number;
}

export default function OrderTakingV2({ orderId, orderType, tableInfo, onBack, onSendToKitchen, isNewOrder, onPrevOrder, onNextOrder, hasPrev, hasNext, orderIndex, orderTotal }: OrderTakingV2Props) {
  const [scanFocusMode, setScanFocusMode] = useState(false);
  const [scanInput, setScanInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedRound, setExpandedRound] = useState<number | null>(null);
  
  // Modals
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showPriceOverrideModal, setShowPriceOverrideModal] = useState(false);
  const [showManagerPINModal, setShowManagerPINModal] = useState(false);
  const [showWeighSheet, setShowWeighSheet] = useState(false);
  const [showModifiersSheet, setShowModifiersSheet] = useState(false);
  const [showSettlementModal, setShowSettlementModal] = useState(false);
  const [showAggregatorModal, setShowAggregatorModal] = useState(false);
  
  // State
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [customer, setCustomer] = useState<{ name: string; phone: string | null }>({ name: 'Walk-in', phone: null });
  const [draftItems, setDraftItems] = useState<any[]>([]);
  const [orderNote, setOrderNote] = useState('');
  const [selectedSeat, setSelectedSeat] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('none');
  const [toast, setToast] = useState<any>(null);
  const [aggregatorDetails, setAggregatorDetails] = useState<AggregatorDetails | null>(null);
  const [voidPending, setVoidPending] = useState<{
    type: 'draft-item' | 'draft-round' | 'round-item' | 'whole-round';
    itemId?: string;
    itemName?: string;
    roundNumber?: number;
  } | null>(null);
  const [showVoidPINModal, setShowVoidPINModal] = useState(false);

  // Real accounts: the bill, its KOT rounds and the menu come from the backend. Demo accounts keep the samples.
  const useServer = hasServerLogin();
  const [serverMenu, setServerMenu] = useState<MenuDto | null>(null);
  const [order, setOrder] = useState<OrderDetailDto | null>(null);
  const [busy, setBusy] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!useServer) return;
    orderApi.menu().then(setServerMenu).catch((e) => alert(errText(e)));
  }, [useServer]);

  useEffect(() => {
    if (!useServer) return;
    setOrder(null);
    setDraftItems([]);
    setSettled(false);
    orderApi
      .get(orderId)
      .then((d) => {
        setOrder(d);
        setCustomer({ name: d.order.customer, phone: d.order.customerPhone });
      })
      .catch((e) => alert(errText(e)));
  }, [orderId, useServer]);

  // Show aggregator modal for new online orders
  if (isNewOrder && orderType === 'Online' && !aggregatorDetails && !showAggregatorModal) {
    setShowAggregatorModal(true);
  }

  const mockCategories = [
    { id: 'all', name: 'All' },
    { id: 'popular', name: 'Popular' },
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Mains' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'desserts', name: 'Desserts' }
  ];

  const mockMenuItems = [
    { id: '1', name: 'Margherita Pizza', price: 45, category: 'mains', station: 'Kitchen', image: 'pizza', hasModifiers: true },
    { id: '2', name: 'Caesar Salad', price: 28, category: 'starters', station: 'Kitchen', image: 'salad', hasModifiers: false },
    { id: '3', name: 'Grilled Chicken', price: 65, category: 'mains', station: 'Kitchen', image: 'chicken', hasModifiers: true },
    { id: '4', name: 'French Fries', price: 15, category: 'starters', station: 'Kitchen', image: 'fries', hasModifiers: false },
    { id: '5', name: 'Chocolate Cake', price: 32, category: 'desserts', station: 'Dessert', image: 'cake', hasModifiers: false },
    { id: '6', name: 'Orange Juice', price: 18, category: 'beverages', station: 'Bar', image: 'juice', hasModifiers: true }
  ];

  // Popular items are items from any category marked as popular
  const categories = useServer
    ? [{ id: 'all', name: 'All' }, { id: 'popular', name: 'Popular' }, ...(serverMenu?.categories ?? [])]
    : mockCategories;
  const menuItems: { id: string; name: string; price: number; category: string; station: string; hasModifiers: boolean }[] =
    useServer ? (serverMenu?.items ?? []) : mockMenuItems;
  const popularItemIds = useServer ? (serverMenu?.items ?? []).filter((i) => i.popular).map((i) => i.id) : ['1', '3', '5']; // Pizza, Chicken, Cake

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : selectedCategory === 'popular'
    ? menuItems.filter(item => popularItemIds.includes(item.id))
    : menuItems.filter(item => item.category === selectedCategory);

  const [previousRounds, setPreviousRounds] = useState([
    {
      number: 2,
      status: 'in-prep',
      takenAt: '7:52 PM',
      waiter: 'Arun',
      items: [
        { id: 'r2-1', name: 'Grilled Chicken', qty: 1, status: 'cooking', isLocked: true },
        { id: 'r2-2', name: 'French Fries', qty: 2, status: 'cooking', isLocked: true }
      ]
    },
    {
      number: 1,
      status: 'completed',
      takenAt: '7:42 PM',
      waiter: 'Arun',
      items: [
        { id: 'r1-1', name: 'Margherita Pizza', qty: 2, status: 'served', isLocked: true },
        { id: 'r1-2', name: 'Caesar Salad', qty: 1, status: 'served', isLocked: true }
      ]
    }
  ]);

  // The KOTs already sent, newest first, in the shape the rounds list draws.
  const serverRounds = (order?.rounds ?? [])
    .map((r) => ({
      number: r.roundNo,
      status: r.status === 'served' ? 'completed' : r.status === 'ready' ? 'ready' : 'in-prep',
      takenAt: new Date(r.sentAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      waiter: r.sentBy,
      items: r.items
        .filter((i) => i.status === 'active')
        .map((i) => ({
          id: String(i.id),
          name: i.modifiers ? `${i.name} (${i.modifiers})` : i.name,
          qty: i.quantity,
          status: r.status === 'served' ? 'served' : 'cooking',
          isLocked: true,
        })),
    }))
    .filter((r) => r.items.length > 0)
    .reverse();
  const rounds = useServer ? serverRounds : previousRounds;
  const nextRound = useServer ? (order?.rounds.length ?? 0) + 1 : 3;

  const handleItemClick = (item: any) => {
    if (item.hasModifiers) {
      setSelectedItem(item);
      setShowModifiersSheet(true);
    } else {
      addItemToDraft(item);
    }
  };

  const addItemToDraft = (item: any) => {
    // Apply aggregator price multiplier if online order
    const basePrice = item.price;
    const multiplier = aggregatorDetails?.priceMultiplier ?? (useServer ? order?.priceMultiplier : undefined) ?? 1;
    // Add-ons chosen in the modifiers sheet raise the price of that line; they are not multiplied.
    const extras = Math.max(0, (item.finalPrice ?? basePrice) - basePrice);
    const finalPrice = basePrice * multiplier + extras;

    const newItem = {
      ...item,
      menuItemId: item.id, // the menu item; `id` below is just a key for this draft line
      id: `draft-${Date.now()}-${Math.random()}`, // Unique ID must come AFTER spread to avoid being overwritten
      qty: item.qty ?? 1,
      basePrice: basePrice,
      finalPrice: finalPrice,
      priceMultiplier: multiplier
    };
    setDraftItems([...draftItems, newItem]);
    
    // Show toast
    showToast(`Added: ${item.name}${aggregatorDetails ? ` (${aggregatorDetails.name} price)` : ''}`);
  };

  const showToast = (message: string) => {
    setToast({ message, timestamp: Date.now() });
    setTimeout(() => setToast(null), 5000);
  };

  const handleSendKOT = async () => {
    if (draftItems.length === 0) {
      alert('Add items before sending to kitchen');
      return;
    }
    if (useServer) {
      setBusy(true);
      try {
        const saved = await orderApi.sendRound(
          orderId,
          draftItems.map((item) => ({
            menuItemId: Number(item.menuItemId),
            quantity: item.qty,
            modifiers: Array.isArray(item.modifiers) && item.modifiers.length > 0 ? item.modifiers.join(', ') : undefined,
            // The server prices the dish from the menu; only the add-on extras are sent.
            extraPrice: Math.max(0, round2(item.finalPrice - item.basePrice * (item.priceMultiplier || 1))),
            notes: item.note,
          })),
        );
        setOrder(saved);
        setDraftItems([]);
        showToast(`KOT ${saved.rounds.length} sent to kitchen successfully!`);
      } catch (e) {
        alert(errText(e)); // the draft stays, so nothing is lost
        return;
      } finally {
        setBusy(false);
      }
      if (onSendToKitchen) onSendToKitchen();
      return;
    }
    console.log('Sending KOT 3 to kitchen');
    showToast('KOT 3 sent to kitchen successfully!');
    setDraftItems([]);
    if (onSendToKitchen) {
      onSendToKitchen();
    }
  };

  const requestVoid = (pending: typeof voidPending) => {
    setVoidPending(pending);
    setShowVoidPINModal(true);
  };

  const handleVoidConfirm = async () => {
    if (!voidPending) return;
    if (useServer && (voidPending.type === 'round-item' || voidPending.type === 'whole-round')) {
      setBusy(true);
      try {
        const saved =
          voidPending.type === 'round-item'
            ? await orderApi.voidItem(orderId, voidPending.itemId!, 'Voided at POS')
            : await orderApi.voidRound(orderId, voidPending.roundNumber!, 'Voided at POS');
        setOrder(saved);
        showToast(voidPending.type === 'round-item' ? `Voided: ${voidPending.itemName}` : `KOT ${voidPending.roundNumber} voided`);
      } catch (e) {
        alert(errText(e));
      } finally {
        setBusy(false);
        setVoidPending(null);
        setShowVoidPINModal(false);
      }
      return;
    }
    if (voidPending.type === 'draft-item') {
      setDraftItems(prev => prev.filter(i => i.id !== voidPending.itemId));
      showToast(`Voided: ${voidPending.itemName}`);
    } else if (voidPending.type === 'draft-round') {
      setDraftItems([]);
      showToast('Draft round voided');
    } else if (voidPending.type === 'round-item') {
      setPreviousRounds(prev => prev.map(r =>
        r.number === voidPending.roundNumber
          ? { ...r, items: r.items.filter(i => i.id !== voidPending.itemId) }
          : r
      ).filter(r => r.items.length > 0));
      showToast(`Voided: ${voidPending.itemName}`);
    } else if (voidPending.type === 'whole-round') {
      setPreviousRounds(prev => prev.filter(r => r.number !== voidPending.roundNumber));
      showToast(`KOT ${voidPending.roundNumber} voided`);
    }
    setVoidPending(null);
    setShowVoidPINModal(false);
  };

  const draftTotal = draftItems.reduce((sum, item) => sum + (item.finalPrice * item.qty), 0);
  const subtotal = (useServer ? (order?.totals.subtotal ?? 0) : 120) + draftTotal;
  const taxRate = useServer ? (order?.taxRate ?? 0.05) : 0.05;
  const tax = useServer ? round2(subtotal * taxRate) : subtotal * 0.05;
  const service = useServer ? round2(subtotal * (order?.serviceRate ?? 0)) : 12;
  const netTotal = subtotal + tax + service;

  const handleBack = async () => {
    // An order opened by mistake (nothing on it) is cancelled so its table is free again.
    if (useServer && order && order.order.itemCount === 0) await orderApi.cancel(orderId).catch(() => {});
    onBack();
  };

  const handleSettleClick = () => {
    if (useServer && draftItems.length > 0) {
      showToast('Send the draft round to the kitchen before settling.');
      return;
    }
    if (useServer && !(order && order.totals.subtotal > 0)) {
      showToast('There is nothing on this bill to settle yet.');
      return;
    }
    setShowSettlementModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-dd-success/10 text-dd-success';
      case 'in-prep': return 'bg-dd-info/10 text-dd-info';
      case 'ready': return 'bg-dd-warning/10 text-dd-warning';
      default: return 'bg-gray-100 text-dd-muted';
    }
  };

  const getStationColor = (station: string) => {
    switch (station) {
      case 'Kitchen': return 'bg-dd-info/10 text-dd-info';
      case 'Bar': return 'bg-dd-warning/10 text-dd-warning';
      case 'Dessert': return 'bg-dd-teal/10 text-dd-teal';
      default: return 'bg-gray-100 text-dd-muted';
    }
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* TopBar/OrderHeader */}
      <header className="bg-dd-card border-b border-dd-border px-4 py-3 flex-shrink-0" style={{ minHeight: '68px' }}>
        <div className="flex items-center justify-between min-h-[36px] max-2xl:flex-wrap gap-y-2">
          {/* Left/Nav */}
          <div className="flex items-center gap-3">
            <button onClick={handleBack} className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>

            <span className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
              orderType === 'Dine In' ? 'bg-dd-info/10 text-dd-info' : 'bg-dd-warning/10 text-dd-warning'
            }`}>
              {orderType}
            </span>

            <span className="text-lg text-dd-text font-semibold">{orderId}</span>

            {tableInfo && (
              <div className="flex items-center gap-2 text-sm text-dd-muted">
                <span className="font-medium text-dd-text">{tableInfo.number}</span>
                <span>•</span>
                <span>{tableInfo.floor}</span>
              </div>
            )}
          </div>

          {/* Center/Status */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-dd-warning/10 text-dd-warning rounded-lg text-xs font-medium whitespace-nowrap">
              Open
            </span>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <Clock className="w-5 h-5 text-dd-muted" />
            </button>
          </div>

          {/* Right/Controls */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <label className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={scanFocusMode}
                onChange={(e) => setScanFocusMode(e.target.checked)}
                className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
              />
              <span className="text-xs text-dd-text font-medium">Scan Focus</span>
            </label>

            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <Printer className="w-5 h-5 text-dd-muted" />
            </button>

            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row gap-3 overflow-y-auto xl:overflow-hidden p-3">
        {/* LeftPanel/KOTRounds */}
        <aside className="w-full xl:w-80 flex-shrink-0 overflow-y-auto space-y-3">
          {/* Card/DraftRoundMini */}
          <div className="bg-white rounded-2xl border-2 border-dd-saffron p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-dd-navy text-white rounded-full text-sm font-semibold">
                  KOT {nextRound}
                </span>
                <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  Draft
                </span>
              </div>
              <span className="text-xs text-dd-muted">Arun</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-dd-muted mb-3">
              <span>{new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
              <span>•</span>
              <span>{draftItems.length} items</span>
              <span>•</span>
              <span>AED {draftItems.reduce((sum, item) => sum + (item.finalPrice * item.qty), 0).toFixed(2)}</span>
            </div>

            {/* List/DraftItemsPeek - Show added items with void per item */}
            {draftItems.length > 0 && (
              <div className="mb-3 space-y-1 bg-gray-50 rounded-lg p-2">
                {draftItems.map((item, idx) => (
                  <div key={`draft-preview-${idx}-${item.id}`} className="flex items-center justify-between text-xs group">
                    <span className="text-dd-text flex-1 truncate min-w-0">
                      {item.name} ×{item.qty}
                    </span>
                    <span className="text-dd-muted mr-2">AED {(item.finalPrice * item.qty).toFixed(2)}</span>
                    <button
                      onClick={() => requestVoid({ type: 'draft-item', itemId: item.id, itemName: item.name })}
                      className="w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-red-100 text-dd-muted hover:text-dd-danger transition-colors opacity-0 group-hover:opacity-100"
                      title="Void item (supervisor required)"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Row/SeatCourse */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
              <select
                value={selectedSeat}
                onChange={(e) => setSelectedSeat(e.target.value)}
                className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="all">All Seats</option>
                <option value="seat-1">Seat 1</option>
                <option value="seat-2">Seat 2</option>
                <option value="seat-3">Seat 3</option>
              </select>

              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="none">No Course</option>
                <option value="starter">Starter</option>
                <option value="main">Main</option>
                <option value="dessert">Dessert</option>
              </select>
            </div>

            {/* Row/Actions */}
            <div className="space-y-2">
              <button
                onClick={handleSendKOT}
                disabled={busy}
                className="w-full px-4 py-3 bg-dd-saffron text-dd-navy rounded-xl font-medium hover:bg-[#e6940a] transition-colors"
                style={{ minHeight: '52px' }}
              >
                Send to Kitchen
              </button>
              <button
                onClick={() => draftItems.length > 0 && requestVoid({ type: 'draft-round' })}
                disabled={draftItems.length === 0}
                className="w-full px-4 py-2 bg-white border border-dd-danger/40 rounded-xl text-sm text-dd-danger hover:bg-red-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <X className="w-4 h-4" />
                Void Draft Round
              </button>
            </div>
          </div>

          {/* Card/RoundsList - MOD 2: Show item peek in collapsed rounds */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-sm text-dd-text font-medium mb-3">Rounds</h3>
            <div className="space-y-2">
              {rounds.map((round) => (
                <div key={round.number}>
                  <button
                    onClick={() => setExpandedRound(expandedRound === round.number ? null : round.number)}
                    className="w-full p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 max-sm:flex-wrap">
                        <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(round.status)}`}>
                          KOT {round.number}
                        </span>
                        <span className="text-xs text-dd-muted">{round.takenAt}</span>
                        <span className="text-xs text-dd-muted">• {round.waiter}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {round.items.some(item => item.isLocked) && (
                          <div className="flex items-center gap-1">
                            <Lock className="w-3 h-3 text-dd-muted" />
                            <span className="text-xs text-dd-muted">Processed</span>
                          </div>
                        )}
                        {expandedRound === round.number ? (
                          <ChevronUp className="w-4 h-4 text-dd-muted" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-dd-muted" />
                        )}
                      </div>
                    </div>

                    {/* Peek/ItemsPreview - Show preview without expanding */}
                    {expandedRound !== round.number && (
                      <div className="space-y-1 mt-2">
                        {round.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="text-xs text-dd-muted flex items-center gap-1">
                            <span>•</span>
                            <span>{item.name} ×{item.qty}</span>
                          </div>
                        ))}
                        {round.items.length > 3 && (
                          <div className="text-xs text-dd-info">
                            +{round.items.length - 3} more...
                          </div>
                        )}
                      </div>
                    )}
                  </button>

                  {expandedRound === round.number && (
                    <div className="mt-2 space-y-1 pl-2">
                      {round.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-2 bg-white border border-dd-border rounded-lg text-xs group gap-y-2">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <span className="text-dd-text">{item.qty}×</span>
                            <span className="text-dd-text">{item.name}</span>
                            {item.isLocked && <Lock className="w-3 h-3 text-dd-muted" />}
                          </div>
                          {round.status === 'in-prep' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                requestVoid({ type: 'round-item', itemId: item.id, itemName: item.name, roundNumber: round.number });
                              }}
                              className="w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-red-100 text-dd-muted hover:text-dd-danger transition-colors opacity-0 group-hover:opacity-100"
                              title="Void item (supervisor required)"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                      {round.status === 'in-prep' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            requestVoid({ type: 'whole-round', roundNumber: round.number });
                          }}
                          className="w-full mt-1 px-3 py-1.5 bg-white border border-dd-danger/40 rounded-lg text-xs text-dd-danger hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <X className="w-3 h-3" />
                          Void Entire KOT {round.number}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center/Ordering */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto space-y-3 relative min-w-0">
          {/* Center/ScanBar */}
          <div className="bg-white rounded-2xl border border-dd-border p-3">
            <div className="flex items-center gap-2 mb-2 max-2xl:flex-wrap">
              <div className="flex-1 relative max-sm:basis-full min-w-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  placeholder="Scan barcode / weigh barcode / search..."
                  className={`w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 ${
                    scanFocusMode 
                      ? 'border-dd-saffron bg-dd-saffron/5 focus:ring-dd-saffron' 
                      : 'border-dd-border bg-gray-50 focus:ring-dd-info'
                  }`}
                  autoFocus={scanFocusMode}
                />
              </div>
              <button className="p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <Keyboard className="w-5 h-5 text-dd-muted" />
              </button>
              <button className="p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <Scan className="w-5 h-5 text-dd-muted" />
              </button>
            </div>

            {scanFocusMode && (
              <div className="flex items-center gap-2 text-xs text-dd-info">
                <div className="w-2 h-2 bg-dd-info rounded-full animate-pulse" />
                <span>Scan Focus Active - Waiting for scanner...</span>
              </div>
            )}
          </div>

          {/* Center/CategoriesGrid */}
          <div className="bg-white rounded-2xl border border-dd-border p-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-50 text-dd-text border border-dd-border hover:bg-gray-100'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Center/ItemsGrid */}
          <div className="grid grid-cols-3 gap-3">
            {filteredItems.map((item, index) => (
              <button
                key={`menu-item-${item.id}-${index}`}
                onClick={() => handleItemClick(item)}
                className="bg-white border-2 border-dd-border rounded-2xl overflow-hidden hover:border-dd-saffron hover:shadow-lg transition-all group"
              >
                {/* Media/Image */}
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  <div className="absolute top-2 left-2 flex gap-1">
                    <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${getStationColor(item.station)}`}>
                      {item.station}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingCart className="w-12 h-12 text-gray-300" />
                  </div>
                </div>

                {/* Body/Info */}
                <div className="p-3">
                  <h3 className="text-sm text-dd-text font-medium mb-2 line-clamp-2 min-h-[2.5rem]">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-dd-text font-semibold">AED {item.price}</span>
                    <div className="w-8 h-8 bg-dd-saffron rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Floating/DraftSummaryPill - MOD 1: Quick visual reference */}
          {draftItems.length > 0 && (
            <div className="sticky bottom-4 left-0 right-0 flex justify-center pointer-events-none">
              <div className="px-4 py-2 bg-dd-navy text-white rounded-full shadow-lg flex items-center gap-2 text-sm font-medium pointer-events-auto">
                <span>KOT {nextRound}</span>
                <span>•</span>
                <span>{draftItems.length} items</span>
                <span>•</span>
                <span>AED {draftItems.reduce((sum, item) => sum + (item.finalPrice * item.qty), 0).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        {/* RightPanel/CustomerBillingActions */}
        <aside className="w-full xl:w-96 flex-shrink-0 overflow-y-auto space-y-3">
          {/* Card/Aggregator Info - Show for online orders */}
          {aggregatorDetails && (
            <div className="bg-gradient-to-r from-orange-50 to-orange-100 border-2 border-orange-300 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-dd-text">{aggregatorDetails.name}</h3>
                    <p className="text-xs text-orange-600">Online Order</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-xs font-semibold whitespace-nowrap">
                  +{((aggregatorDetails.priceMultiplier - 1) * 100).toFixed(0)}%
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Order ID:</span>
                  <span className="font-semibold text-dd-text">{aggregatorDetails.orderId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Pickup Time:</span>
                  <span className="font-semibold text-dd-text">{aggregatorDetails.pickupTime}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-orange-300">
                  <span className="text-dd-muted">Pricing:</span>
                  <span className="font-semibold text-orange-700">{aggregatorDetails.name} Rates</span>
                </div>
              </div>
            </div>
          )}

          {/* Card/Customer */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-sm text-dd-text font-medium">Customer</h3>
              <button
                onClick={() => setShowCustomerModal(true)}
                className="px-3 py-1.5 bg-dd-saffron text-dd-navy rounded-lg text-xs font-medium hover:bg-[#e6940a] transition-colors whitespace-nowrap"
              >
                Add Customer
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dd-text">{customer.name}</span>
              <button
                onClick={() => setShowCustomerModal(true)}
                className="text-xs text-dd-info hover:underline"
              >
                Change
              </button>
            </div>
          </div>

          {/* Card/OrderControls */}
          <div className="bg-white rounded-2xl border border-dd-border p-4 space-y-3">
            <textarea
              value={orderNote}
              onChange={(e) => setOrderNote(e.target.value)}
              placeholder="Order notes..."
              className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
              rows={2}
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowDiscountModal(true)}
                className="px-3 py-2 bg-white border border-dd-border rounded-xl text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Apply Discount
              </button>
              <button
                onClick={() => setShowPriceOverrideModal(true)}
                className="px-3 py-2 bg-white border border-dd-border rounded-xl text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Price Override
              </button>
            </div>

            {/* Row/SeatCourse */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={selectedSeat}
                onChange={(e) => setSelectedSeat(e.target.value)}
                className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="all">All Seats</option>
                <option value="seat-1">Seat 1</option>
                <option value="seat-2">Seat 2</option>
              </select>

              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="none">No Course</option>
                <option value="starter">Starter</option>
                <option value="main">Main</option>
              </select>
            </div>
          </div>

          {/* Card/BillSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-sm text-dd-text font-medium mb-3">Bill Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Subtotal</span>
                <span className="text-dd-text">AED {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Tax ({Math.round(taxRate * 1000) / 10}%)</span>
                <span className="text-dd-text">AED {tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Service</span>
                <span className="text-dd-text">AED {service.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                <span className="text-dd-text font-semibold">Net Total</span>
                <span className="text-xl text-dd-text font-bold">AED {netTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* BottomRight/BigActions */}
          <div className="space-y-2">
            <button className="w-full bg-white border-2 border-dd-border rounded-2xl p-4 hover:border-dd-info hover:bg-dd-info/5 transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-dd-info/10 rounded-xl flex items-center justify-center group-hover:bg-dd-info/20 transition-colors">
                  <Printer className="w-6 h-6 text-dd-info" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-dd-text font-semibold">Print Check</div>
                  <div className="text-xs text-dd-muted">Customer copy</div>
                </div>
              </div>
            </button>

            <button className="w-full bg-dd-saffron rounded-2xl p-4 hover:bg-[#e6940a] transition-all group"
              onClick={handleSettleClick}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-white font-semibold">Settle</div>
                  <div className="text-xs text-white/80">Card / Cash / Wallet</div>
                </div>
              </div>
            </button>
          </div>
        </aside>
      </main>

      {/* FloatingNav/OrderArrows — vertically centered, left & right edges */}
      {(onPrevOrder || onNextOrder) && (
        <>
          {/* Prev arrow */}
          <button
            onClick={onPrevOrder}
            disabled={!hasPrev}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center gap-2 disabled:pointer-events-none"
            title="Previous order"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-200 ${
              hasPrev
                ? 'bg-dd-navy text-white hover:bg-dd-saffron hover:scale-110 hover:shadow-2xl'
                : 'bg-gray-200 text-gray-400 opacity-40'
            }`}
            style={hasPrev ? { boxShadow: '0 8px 24px rgba(15,23,42,0.35)' } : undefined}>
              <ChevronLeft className="w-7 h-7" strokeWidth={2.5} />
            </div>
            {hasPrev && (
              <span className="text-[10px] font-semibold text-dd-navy bg-white border border-dd-border rounded-full px-2 py-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Prev
              </span>
            )}
          </button>

          {/* Order counter pill — bottom center */}
          {orderIndex !== undefined && orderTotal !== undefined && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 bg-dd-navy text-white rounded-2xl px-5 py-2.5 shadow-2xl"
              style={{ boxShadow: '0 8px 32px rgba(15,23,42,0.4)' }}>
              <ChevronLeft
                className={`w-4 h-4 cursor-pointer transition-colors ${hasPrev ? 'opacity-100 hover:text-dd-saffron' : 'opacity-30'}`}
                strokeWidth={2.5}
                onClick={hasPrev ? onPrevOrder : undefined}
              />
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="text-dd-saffron tabular-nums">{orderIndex + 1}</span>
                <span className="opacity-40">/</span>
                <span className="opacity-70 tabular-nums">{orderTotal}</span>
                <span className="opacity-40 text-xs font-normal">orders</span>
              </div>
              <ChevronRight
                className={`w-4 h-4 cursor-pointer transition-colors ${hasNext ? 'opacity-100 hover:text-dd-saffron' : 'opacity-30'}`}
                strokeWidth={2.5}
                onClick={hasNext ? onNextOrder : undefined}
              />
            </div>
          )}

          {/* Next arrow */}
          <button
            onClick={onNextOrder}
            disabled={!hasNext}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center gap-2 disabled:pointer-events-none"
            title="Next order"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-200 ${
              hasNext
                ? 'bg-dd-navy text-white hover:bg-dd-saffron hover:scale-110 hover:shadow-2xl'
                : 'bg-gray-200 text-gray-400 opacity-40'
            }`}
            style={hasNext ? { boxShadow: '0 8px 24px rgba(15,23,42,0.35)' } : undefined}>
              <ChevronRight className="w-7 h-7" strokeWidth={2.5} />
            </div>
            {hasNext && (
              <span className="text-[10px] font-semibold text-dd-navy bg-white border border-dd-border rounded-full px-2 py-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Next
              </span>
            )}
          </button>
        </>
      )}

      {/* Toasts/Feedback */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 animate-slide-down">
          <div className="bg-dd-success border border-dd-success/20 rounded-xl p-4 shadow-lg flex items-center gap-3 min-w-[320px]">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-dd-success" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-white font-medium">{toast.message}</div>
            </div>
            <button className="text-xs text-white/80 hover:text-white underline">
              Undo (5s)
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      {showCustomerModal && (
        <CustomerModal
          onClose={() => setShowCustomerModal(false)}
          onSelect={(cust) => {
            setCustomer(cust);
            setShowCustomerModal(false);
            if (useServer) {
              orderApi
                .update(orderId, { customerName: cust.name, customerPhone: cust.phone ?? '' })
                .then(setOrder)
                .catch((e) => alert(errText(e)));
            }
          }}
        />
      )}

      {showDiscountModal && (
        <DiscountModal
          onClose={() => setShowDiscountModal(false)}
          onApply={(discount) => {
            console.log('Apply discount:', discount);
            setShowDiscountModal(false);
          }}
          onRequestPIN={() => {
            setShowDiscountModal(false);
            setShowManagerPINModal(true);
          }}
        />
      )}

      {showPriceOverrideModal && (
        <PriceOverrideModal
          onClose={() => setShowPriceOverrideModal(false)}
          onApply={(override) => {
            console.log('Apply price override:', override);
            setShowPriceOverrideModal(false);
          }}
          onRequestPIN={() => {
            setShowPriceOverrideModal(false);
            setShowManagerPINModal(true);
          }}
        />
      )}

      {showManagerPINModal && (
        <ManagerPINModal
          isOpen={showManagerPINModal}
          onClose={() => setShowManagerPINModal(false)}
          onConfirm={() => setShowManagerPINModal(false)}
          title="Supervisor Authorization"
          description="This action requires supervisor approval"
          actionType="override"
        />
      )}

      {showVoidPINModal && voidPending && (
        <ManagerPINModal
          isOpen={showVoidPINModal}
          onClose={() => {
            setShowVoidPINModal(false);
            setVoidPending(null);
          }}
          onConfirm={handleVoidConfirm}
          title="Supervisor Void Approval"
          description={
            voidPending.type === 'draft-round'
              ? 'Void all items in the current draft round?'
              : voidPending.type === 'whole-round'
              ? `Void entire KOT ${voidPending.roundNumber} from kitchen?`
              : `Void "${voidPending.itemName}" from the order?`
          }
          actionType="void"
        />
      )}

      {showModifiersSheet && selectedItem && (
        <ModifiersSheet
          item={selectedItem}
          onClose={() => {
            setShowModifiersSheet(false);
            setSelectedItem(null);
          }}
          onAdd={(item) => {
            addItemToDraft(item);
            setShowModifiersSheet(false);
            setSelectedItem(null);
          }}
          roundNumber={nextRound}
        />
      )}

      {showSettlementModal && (
        <SettlementModal
          isOpen={showSettlementModal}
          onClose={() => {
            setShowSettlementModal(false);
            if (settled) onBack(); // the bill is paid, so go back to the live orders
          }}
          orderDetails={{
            orderId: orderId,
            customerName: customer.name,
            subtotal: subtotal,
            tax: tax,
            total: netTotal,
            ...(useServer ? { taxRate: order?.taxRate ?? 0.05, serviceRate: order?.serviceRate ?? 0 } : {}),
          }}
          onConfirm={
            useServer
              ? async (payload) => {
                  const saved = await orderApi.settle(orderId, payload);
                  setOrder(saved);
                  setSettled(true);
                }
              : undefined
          }
        />
      )}

      {showAggregatorModal && (
        <AggregatorSelectionModal
          isOpen={showAggregatorModal}
          onClose={() => setShowAggregatorModal(false)}
          onSelect={(details) => {
            setAggregatorDetails(details);
            setShowAggregatorModal(false);
            if (useServer) {
              orderApi
                .update(orderId, { aggregator: details.name, aggregatorRef: details.orderId, priceMultiplier: details.priceMultiplier })
                .then(setOrder)
                .catch((e) => alert(errText(e)));
            }
          }}
        />
      )}
    </div>
  );
}