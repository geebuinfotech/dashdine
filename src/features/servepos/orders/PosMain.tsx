import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  ShoppingCart,
  Utensils,
  Package,
  Truck,
  User,
  Users,
  Plus,
  Minus,
  X,
  Printer,
  Clock,
  DollarSign,
  Pause,
  PercentSquare,
  Split,
  Trash2,
  Settings,
  Wifi,
  WifiOff,
  ChefHat,
  Tag,
  AlertCircle,
  CheckCircle2,
  Edit3,
  Leaf,
  Drumstick,
  Star,
  Repeat,
  Flame,
  Send,
  CreditCard,
  Banknote,
  Receipt,
  Gift,
  Bell,
  Lock,
  Check
} from 'lucide-react';
import ModifierDrawer from './ModifierDrawer';
import TableSelection from './TableSelection';
import { orderStorage, type Order, type KotRound, type CartItem as StorageCartItem } from '../lib/orderStorage';

interface PosMainProps {
  onBack: () => void;
  existingOrder?: any;
}

type OrderMode = 'dine-in' | 'takeaway' | 'delivery';
type PaymentMethod = 'cash' | 'card' | 'bank' | 'wallet' | 'credit';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  isVeg: boolean;
  prepTime?: number;
  soldOut?: boolean;
  image?: string;
}

interface KotRound {
  roundNumber: number;
  items: CartItem[];
  sentAt?: Date;
  kotNumber?: string;
  status: 'new' | 'sent' | 'preparing' | 'ready';
}

interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  variant?: string;
  modifiers: string[];
  notes?: string;
  discount?: number;
  isComplimentary?: boolean;
  roundNumber: number;
}

interface Customer {
  id?: string;
  name: string;
  phone: string;
  tags?: string[];
  balance?: number;
}

interface Table {
  id: string;
  number: string;
  seats: number;
  zone: string;
  floor: string;
}

export default function PosMain({ onBack, existingOrder }: PosMainProps) {
  const [orderMode, setOrderMode] = useState<OrderMode>(existingOrder?.type || 'dine-in');
  const [kotRounds, setKotRounds] = useState<KotRound[]>([
    { roundNumber: 1, items: [], status: 'new' }
  ]);
  const [currentRound, setCurrentRound] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [guestCount, setGuestCount] = useState(2);
  const [waiter, setWaiter] = useState<string>('');
  const [orderNotes, setOrderNotes] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showModifierDrawer, setShowModifierDrawer] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  // Show table selection for NEW dine-in orders (no table assigned yet)
  const [showTableSelection, setShowTableSelection] = useState(
    orderMode === 'dine-in' && !existingOrder?.table && existingOrder?.id === 'new'
  );
  const [isOffline, setIsOffline] = useState(false);

  // Mock menu items
  const menuItems: MenuItem[] = [
    { id: '1', name: 'Chicken Shawarma', price: 25.00, category: 'shawarma', isVeg: false, prepTime: 8 },
    { id: '2', name: 'Beef Burger', price: 32.00, category: 'burgers', isVeg: false, prepTime: 12 },
    { id: '3', name: 'Veg Burger', price: 28.00, category: 'burgers', isVeg: true, prepTime: 10 },
    { id: '4', name: 'Margherita Pizza', price: 45.00, category: 'pizza', isVeg: true, prepTime: 15 },
    { id: '5', name: 'Pepperoni Pizza', price: 52.00, category: 'pizza', isVeg: false, prepTime: 15 },
    { id: '6', name: 'Coca Cola', price: 8.00, category: 'drinks', isVeg: true },
    { id: '7', name: 'Fresh Orange Juice', price: 12.00, category: 'drinks', isVeg: true },
    { id: '8', name: 'French Fries', price: 15.00, category: 'sides', isVeg: true, prepTime: 6 },
    { id: '9', name: 'Chicken Wings', price: 28.00, category: 'sides', isVeg: false, prepTime: 12 },
    { id: '10', name: 'Chocolate Cake', price: 18.00, category: 'desserts', isVeg: true, prepTime: 3 },
    { id: '11', name: 'Cheesecake', price: 22.00, category: 'desserts', isVeg: true, prepTime: 3 },
    { id: '12', name: 'Falafel Wrap', price: 22.00, category: 'shawarma', isVeg: true, prepTime: 7 }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: Star },
    { id: 'burgers', name: 'Burgers', icon: Drumstick },
    { id: 'shawarma', name: 'Shawarma', icon: Utensils },
    { id: 'pizza', name: 'Pizza', icon: ChefHat },
    { id: 'drinks', name: 'Drinks', icon: Receipt },
    { id: 'sides', name: 'Sides', icon: Package },
    { id: 'desserts', name: 'Desserts', icon: Gift }
  ];

  const addToCart = (item: MenuItem) => {
    // Find if item already exists in current round
    const currentRoundData = kotRounds.find(round => round.roundNumber === currentRound);
    
    if (!currentRoundData) {
      // Create first round with this item
      setKotRounds([{
        roundNumber: currentRound,
        items: [{
          id: Math.random().toString(),
          menuItem: item,
          quantity: 1,
          modifiers: [],
          roundNumber: currentRound
        }],
        status: 'new'
      }]);
      return;
    }

    // Check if item exists in current round
    const existingItemIndex = currentRoundData.items.findIndex(
      ci => ci.menuItem.id === item.id && !ci.modifiers.length
    );

    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      const updated = kotRounds.map(round => {
        if (round.roundNumber === currentRound) {
          const updatedItems = [...round.items];
          updatedItems[existingItemIndex].quantity += 1;
          return { ...round, items: updatedItems };
        }
        return round;
      });
      setKotRounds(updated);
    } else {
      // Add new item to current round
      const updated = kotRounds.map(round => {
        if (round.roundNumber === currentRound) {
          return {
            ...round,
            items: [...round.items, {
              id: Math.random().toString(),
              menuItem: item,
              quantity: 1,
              modifiers: [],
              roundNumber: currentRound
            }]
          };
        }
        return round;
      });
      setKotRounds(updated);
    }
  };

  const updateQuantity = (roundNumber: number, index: number, newQty: number) => {
    if (newQty <= 0) {
      removeItem(roundNumber, index);
      return;
    }
    const updated = kotRounds.map(round => {
      if (round.roundNumber === roundNumber) {
        const updatedItems = [...round.items];
        updatedItems[index].quantity = newQty;
        return { ...round, items: updatedItems };
      }
      return round;
    });
    setKotRounds(updated);
  };

  const removeItem = (roundNumber: number, index: number) => {
    const updated = kotRounds.map(round => {
      if (round.roundNumber === roundNumber) {
        const updatedItems = [...round.items];
        updatedItems.splice(index, 1);
        return { ...round, items: updatedItems };
      }
      return round;
    });
    setKotRounds(updated);
  };

  const calculateSubtotal = () => {
    return kotRounds.reduce((sum, round) => {
      return sum + round.items.reduce((roundSum, item) => {
        const itemTotal = item.menuItem.price * item.quantity;
        const discount = item.discount || 0;
        return roundSum + (itemTotal - discount);
      }, 0);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const taxRate = 0.05; // 5% tax
  const tax = subtotal * taxRate;
  const serviceCharge = orderMode === 'dine-in' ? subtotal * 0.10 : 0; // 10% service for dine-in
  const grandTotal = subtotal + tax + serviceCharge;

  const sendToKitchen = () => {
    const currentRoundData = kotRounds.find(round => round.roundNumber === currentRound);
    
    if (!currentRoundData || currentRoundData.items.length === 0) {
      return;
    }

    // Generate KOT number
    const tableNum = selectedTable?.number || 'TK';
    const kotNumber = orderStorage.generateKotNumber(tableNum, currentRound);

    // Mark current round as sent
    const updated = kotRounds.map(round => {
      if (round.roundNumber === currentRound) {
        return {
          ...round,
          status: 'sent' as const,
          sentAt: new Date(),
          kotNumber
        };
      }
      return round;
    });

    setKotRounds(updated);

    // Save/update order in storage
    const orderId = existingOrder?.id !== 'new' ? existingOrder?.id : `ORD-${Date.now()}`;
    
    // Flatten items from all rounds for display
    const flattenedItems = updated.flatMap(round => 
      round.items.map(item => ({
        name: item.menuItem.name,
        qty: item.quantity,
        price: item.menuItem.price
      }))
    );

    const orderToSave: Order = {
      id: orderId,
      type: orderMode,
      status: 'new', // Status starts as 'new' after first KOT
      token: existingOrder?.token || `${tableNum}-${Date.now()}`,
      table: selectedTable?.number,
      tableId: selectedTable?.id,
      customerName: customer?.name,
      customerPhone: customer?.phone,
      kotRounds: updated.map(round => ({
        roundNumber: round.roundNumber,
        items: round.items.map(item => ({
          id: item.id,
          menuItem: {
            id: item.menuItem.id,
            name: item.menuItem.name,
            price: item.menuItem.price,
            category: item.menuItem.category,
            isVeg: item.menuItem.isVeg
          },
          quantity: item.quantity,
          variant: item.variant,
          modifiers: item.modifiers,
          notes: item.notes,
          discount: item.discount,
          isComplimentary: item.isComplimentary,
          roundNumber: item.roundNumber
        })),
        sentAt: round.sentAt,
        kotNumber: round.kotNumber,
        status: round.status
      })),
      items: flattenedItems,
      totalAmount: grandTotal,
      createdAt: existingOrder?.createdAt || new Date(),
      updatedAt: new Date(),
      guestCount,
      waiter,
      orderNotes
    };

    orderStorage.save(orderToSave);

    // Show success notification
    alert(`KOT ${currentRound} sent to kitchen!\nKOT Number: ${kotNumber}`);

    // Create next round for future items
    const nextRoundNumber = currentRound + 1;
    setKotRounds([...updated, { roundNumber: nextRoundNumber, items: [], status: 'new' }]);
    setCurrentRound(nextRoundNumber);
  };

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* Top Bar */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-3 shadow-sm">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Left: Back + Mode Switch */}
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>

            {/* Mode Switch */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-xl max-2xl:flex-wrap">
              <button
                onClick={() => setOrderMode('dine-in')}
                className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  orderMode === 'dine-in'
                    ? 'bg-white shadow-sm text-dd-saffron'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span className="text-sm">Dine-In</span>
              </button>
              <button
                onClick={() => setOrderMode('takeaway')}
                className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  orderMode === 'takeaway'
                    ? 'bg-white shadow-sm text-dd-saffron'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                <Package className="w-4 h-4" />
                <span className="text-sm">Takeaway</span>
              </button>
              <button
                onClick={() => setOrderMode('delivery')}
                className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  orderMode === 'delivery'
                    ? 'bg-white shadow-sm text-dd-saffron'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span className="text-sm">Delivery</span>
              </button>
            </div>
          </div>

          {/* Center: Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search items (F2)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
              />
            </div>
          </div>

          {/* Right: Quick Icons */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {orderMode === 'dine-in' && selectedTable && (
              <div className="px-3 py-2 bg-dd-saffron/10 rounded-lg border border-dd-saffron/20">
                <p className="text-xs text-dd-muted">Table</p>
                <p className="text-sm text-dd-text">{selectedTable.number} • {guestCount} guests</p>
              </div>
            )}
            
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors" title="Reprint">
              <Printer className="w-5 h-5 text-dd-muted" />
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors" title="Hold List">
              <Pause className="w-5 h-5 text-dd-muted" />
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors" title="Pending Online">
              <Bell className="w-5 h-5 text-dd-muted" />
            </button>
            
            {isOffline && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dd-warning/10 border border-dd-warning/20">
                <WifiOff className="w-4 h-4 text-dd-warning" />
                <span className="text-xs text-dd-warning">Offline</span>
              </div>
            )}
            
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors" title="Settings">
              <Settings className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Order Cart (30-35%) */}
        <div className="w-full xl:w-[35%] bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border flex flex-col max-h-[50vh] xl:max-h-none flex-shrink-0">
          {/* Cart Header */}
          <div className="p-4 border-b border-dd-border space-y-3">
            {/* Customer */}
            <button className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <User className="w-5 h-5 text-dd-muted" />
              <div className="flex-1 text-left">
                <p className="text-sm text-dd-muted">Customer</p>
                <p className="text-dd-text">{customer?.name || 'Walk-in Customer'}</p>
              </div>
              <Plus className="w-4 h-4 text-dd-saffron" />
            </button>

            {/* Dine-In Specific */}
            {orderMode === 'dine-in' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-dd-muted block mb-1">Table</label>
                  <input
                    type="text"
                    placeholder="T01"
                    value={selectedTable?.number || ''}
                    onChange={(e) => {
                      const table = existingOrder?.table || { id: '', number: e.target.value, seats: 0, zone: '', floor: '' };
                      setSelectedTable(table);
                    }}
                    className="w-full px-3 py-2 border border-dd-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                  />
                </div>
                <div>
                  <label className="text-xs text-dd-muted block mb-1">Guests</label>
                  <input
                    type="number"
                    min="1"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-dd-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                  />
                </div>
                <div>
                  <label className="text-xs text-dd-muted block mb-1">Waiter</label>
                  <select
                    value={waiter}
                    onChange={(e) => setWaiter(e.target.value)}
                    className="w-full px-3 py-2 border border-dd-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                  >
                    <option value="">Select</option>
                    <option value="john">John</option>
                    <option value="sarah">Sarah</option>
                    <option value="mike">Mike</option>
                  </select>
                </div>
              </div>
            )}

            {/* Takeaway Specific */}
            {orderMode === 'takeaway' && (
              <div className="flex items-center gap-2 p-3 bg-dd-warning/10 rounded-xl">
                <Tag className="w-5 h-5 text-dd-warning" />
                <div>
                  <p className="text-xs text-dd-muted">Token Number</p>
                  <p className="text-dd-text">TK-{Math.floor(Math.random() * 1000)}</p>
                </div>
              </div>
            )}

            {/* Delivery Specific */}
            {orderMode === 'delivery' && (
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Customer mobile"
                  className="w-full px-3 py-2 border border-dd-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                />
                <input
                  type="text"
                  placeholder="Delivery address"
                  className="w-full px-3 py-2 border border-dd-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                />
              </div>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {kotRounds.find(round => round.roundNumber === currentRound)?.items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-12 h-12 text-dd-muted mx-auto mb-3" />
                <p className="text-dd-muted">Cart is empty</p>
                <p className="text-sm text-dd-muted">Add items from menu</p>
              </div>
            ) : (
              kotRounds.find(round => round.roundNumber === currentRound)?.items.map((item, index) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-xl border transition-all ${
                    item.kotSent
                      ? 'bg-dd-success/5 border-dd-success/20'
                      : 'bg-gray-50 border-dd-border'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm text-dd-text">{item.menuItem.name}</h4>
                        {item.menuItem.isVeg ? (
                          <Leaf className="w-3 h-3 text-dd-success" />
                        ) : (
                          <Drumstick className="w-3 h-3 text-dd-danger" />
                        )}
                        {item.kotSent && (
                          <CheckCircle2 className="w-3 h-3 text-dd-success" />
                        )}
                      </div>
                      <p className="text-xs text-dd-muted">
                        AED {item.menuItem.price.toFixed(2)} each
                      </p>
                      {item.notes && (
                        <p className="text-xs text-dd-warning mt-1">Note: {item.notes}</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(currentRound, index)}
                      className="p-1 hover:bg-dd-danger/10 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-dd-danger" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                    <div className="flex items-center gap-2 max-2xl:flex-wrap">
                      <button
                        onClick={() => updateQuantity(currentRound, index, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Minus className="w-4 h-4 text-dd-muted" />
                      </button>
                      <span className="w-8 text-center text-dd-text">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(currentRound, index, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="w-4 h-4 text-dd-muted" />
                      </button>
                    </div>
                    <p className="text-dd-text">
                      AED {(item.menuItem.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer - Totals */}
          <div className="border-t border-dd-border p-4 bg-gray-50 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-dd-muted">Subtotal</span>
              <span className="text-dd-text">AED {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dd-muted">Tax (5%)</span>
              <span className="text-dd-text">AED {tax.toFixed(2)}</span>
            </div>
            {orderMode === 'dine-in' && (
              <div className="flex justify-between text-sm">
                <span className="text-dd-muted">Service Charge (10%)</span>
                <span className="text-dd-text">AED {serviceCharge.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-dd-border">
              <span className="text-dd-text">Grand Total</span>
              <span className="text-xl text-dd-saffron">AED {grandTotal.toFixed(2)}</span>
            </div>

            {kotRounds.find(round => round.roundNumber === currentRound)?.items.some(item => !item.kotSent) && (
              <div className="flex items-center gap-2 p-2 bg-dd-warning/10 rounded-lg">
                <AlertCircle className="w-4 h-4 text-dd-warning" />
                <span className="text-xs text-dd-warning">Items not sent to kitchen</span>
              </div>
            )}
          </div>
        </div>

        {/* Center - Menu Grid (45-55%) */}
        <div className="flex-none xl:flex-1 flex flex-col bg-dd-bg min-w-0">
          {/* Category Row */}
          <div className="p-4 bg-dd-card border-b border-dd-border">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-dd-saffron text-dd-navy shadow-md'
                        : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Items Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => !item.soldOut && addToCart(item)}
                  disabled={item.soldOut}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    item.soldOut
                      ? 'bg-gray-100 border-dd-border opacity-50 cursor-not-allowed'
                      : 'bg-dd-card border-dd-border hover:shadow-lg hover:border-dd-saffron'
                  }`}
                  style={{ minHeight: '140px' }}
                >
                  <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-dd-text mb-1">{item.name}</h3>
                      <p className="text-lg text-dd-saffron">AED {item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      {item.isVeg ? (
                        <div className="w-6 h-6 border-2 border-dd-success rounded flex items-center justify-center">
                          <Leaf className="w-3 h-3 text-dd-success" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 border-2 border-dd-danger rounded flex items-center justify-center">
                          <Drumstick className="w-3 h-3 text-dd-danger" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {item.prepTime && (
                    <div className="flex items-center gap-1 text-xs text-dd-muted mt-2">
                      <Clock className="w-3 h-3" />
                      <span>{item.prepTime} min</span>
                    </div>
                  )}
                  
                  {item.soldOut && (
                    <div className="mt-2 text-xs text-dd-danger">Sold Out</div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Action Rail (15-20%) */}
        <div className="w-full xl:w-[20%] bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border p-4 space-y-3 flex-shrink-0">
          <h3 className="text-sm text-dd-muted mb-4">Quick Actions</h3>

          {/* Primary Actions */}
          <button
            onClick={sendToKitchen}
            disabled={kotRounds.find(round => round.roundNumber === currentRound)?.items.length === 0 || kotRounds.find(round => round.roundNumber === currentRound)?.items.every(item => item.kotSent)}
            className="w-full h-14 bg-dd-success text-white rounded-xl hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            <span>Send to Kitchen</span>
          </button>

          <button
            onClick={() => setShowPaymentModal(true)}
            disabled={kotRounds.find(round => round.roundNumber === currentRound)?.items.length === 0}
            className="w-full h-14 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <CreditCard className="w-5 h-5" />
            <span>Pay Now</span>
          </button>

          <button
            disabled={kotRounds.find(round => round.roundNumber === currentRound)?.items.length === 0}
            className="w-full h-14 bg-dd-info text-white rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Printer className="w-5 h-5" />
            <span>Print Bill</span>
          </button>

          <div className="border-t border-dd-border pt-3 mt-3"></div>

          {/* Secondary Actions */}
          <button className="w-full h-12 border border-dd-border text-dd-text rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Pause className="w-4 h-4" />
            <span className="text-sm">Hold</span>
          </button>

          <button
            onClick={() => setShowDiscountModal(true)}
            className="w-full h-12 border border-dd-border text-dd-text rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <PercentSquare className="w-4 h-4" />
            <span className="text-sm">Discount</span>
          </button>

          <button className="w-full h-12 border border-dd-border text-dd-text rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Split className="w-4 h-4" />
            <span className="text-sm">Split Bill</span>
          </button>

          <button className="w-full h-12 border border-dd-danger text-dd-danger rounded-xl hover:bg-dd-danger/10 transition-colors flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" />
            <span className="text-sm">Void/Refund</span>
          </button>

          <div className="border-t border-dd-border pt-3 mt-3"></div>

          {/* Smart Shortcuts */}
          <div className="space-y-2">
            <p className="text-xs text-dd-muted">Smart Shortcuts</p>
            <button className="w-full h-10 bg-gray-50 text-dd-text rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-sm">
              <Repeat className="w-4 h-4" />
              <span>Repeat Last</span>
            </button>
            <button className="w-full h-10 bg-gray-50 text-dd-text rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-sm">
              <Flame className="w-4 h-4" />
              <span>Rush Order</span>
            </button>
          </div>

          {/* Quick Add-ons */}
          <div className="space-y-2">
            <p className="text-xs text-dd-muted">Quick Notes</p>
            <div className="flex flex-wrap gap-1">
              <button className="px-2 py-1 text-xs bg-dd-warning/10 text-dd-warning rounded-lg hover:bg-dd-warning/20 transition-colors whitespace-nowrap">
                No Sugar
              </button>
              <button className="px-2 py-1 text-xs bg-dd-danger/10 text-dd-danger rounded-lg hover:bg-dd-danger/20 transition-colors whitespace-nowrap">
                Extra Spicy
              </button>
              <button className="px-2 py-1 text-xs bg-dd-info/10 text-dd-info rounded-lg hover:bg-dd-info/20 transition-colors whitespace-nowrap">
                Parcel
              </button>
              <button className="px-2 py-1 text-xs bg-dd-success/10 text-dd-success rounded-lg hover:bg-dd-success/20 transition-colors whitespace-nowrap">
                Less Salt
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-dd-card rounded-2xl p-4 sm:p-6 w-[500px] shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto max-w-[calc(100vw-2rem)]">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-xl text-dd-text min-w-0">Process Payment</h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-2 hover:bg-gray-50 rounded-xl transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-dd-muted" />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-sm text-dd-muted mb-2">Amount to Pay</p>
              <p className="text-2xl sm:text-3xl text-dd-saffron">AED {grandTotal.toFixed(2)}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="h-20 border-2 border-dd-saffron bg-dd-saffron/10 rounded-xl hover:bg-dd-saffron/20 transition-colors flex flex-col items-center justify-center gap-2">
                <Banknote className="w-6 h-6 text-dd-saffron" />
                <span className="text-sm text-dd-text">Cash</span>
              </button>
              <button className="h-20 border-2 border-dd-border rounded-xl hover:bg-gray-50 transition-colors flex flex-col items-center justify-center gap-2">
                <CreditCard className="w-6 h-6 text-dd-muted" />
                <span className="text-sm text-dd-text">Card</span>
              </button>
              <button className="h-20 border-2 border-dd-border rounded-xl hover:bg-gray-50 transition-colors flex flex-col items-center justify-center gap-2">
                <DollarSign className="w-6 h-6 text-dd-muted" />
                <span className="text-sm text-dd-text">Bank Transfer</span>
              </button>
              <button className="h-20 border-2 border-dd-border rounded-xl hover:bg-gray-50 transition-colors flex flex-col items-center justify-center gap-2">
                <Receipt className="w-6 h-6 text-dd-muted" />
                <span className="text-sm text-dd-text">Credit</span>
              </button>
            </div>

            <button
              onClick={() => {
                alert('Payment processed successfully!');
                setKotRounds([]);
                setShowPaymentModal(false);
              }}
              className="w-full h-14 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron-hover transition-colors"
            >
              Complete Payment
            </button>
          </div>
        </div>
      )}

      {/* Modifier Drawer */}
      {showModifierDrawer && (
        <ModifierDrawer
          item={selectedMenuItem}
          onClose={() => setShowModifierDrawer(false)}
          onAddToCart={(item) => addToCart(item)}
        />
      )}

      {/* Table Selection */}
      {showTableSelection && (
        <TableSelection
          onClose={() => setShowTableSelection(false)}
          onSelectTable={(table) => {
            setSelectedTable(table);
            setShowTableSelection(false);
          }}
        />
      )}
    </div>
  );
}