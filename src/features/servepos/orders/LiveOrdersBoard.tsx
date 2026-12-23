import { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Clock,
  User,
  Phone,
  DollarSign,
  Utensils,
  Package,
  Truck,
  Globe,
  Receipt,
  CreditCard,
  Printer,
  Pause,
  AlertCircle,
  CheckCircle2,
  ChefHat,
  Tag,
  Star,
  Edit3,
  MoreVertical,
  ArrowDownUp,
  Wifi,
  WifiOff
} from 'lucide-react';
import PosMain from './PosMain';
import { orderStorage, type Order } from '../lib/orderStorage';

interface LiveOrdersBoardProps {
  onBack: () => void;
}

type OrderType = 'all' | 'dine-in' | 'takeaway' | 'delivery' | 'online';
type OrderStatus = 'new' | 'preparing' | 'ready' | 'served' | 'pending-payment';
type SortOption = 'newest' | 'oldest' | 'waiting' | 'priority';

export default function LiveOrdersBoard({ onBack }: LiveOrdersBoardProps) {
  const [orderTypeFilter, setOrderTypeFilter] = useState<OrderType>('all');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showCompleted, setShowCompleted] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from storage on mount and set up polling
  useEffect(() => {
    const loadOrders = () => {
      const activeOrders = orderStorage.getActive();
      setOrders(activeOrders);
    };

    // Load initially
    loadOrders();

    // Poll every 2 seconds for updates
    const interval = setInterval(loadOrders, 2000);

    return () => clearInterval(interval);
  }, []);

  const getOrderCounts = () => {
    return {
      all: orders.length,
      'dine-in': orders.filter(o => o.type === 'dine-in').length,
      takeaway: orders.filter(o => o.type === 'takeaway').length,
      delivery: orders.filter(o => o.type === 'delivery').length,
      online: orders.filter(o => o.type === 'online').length
    };
  };

  const getTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1m';
    return `${minutes}m`;
  };

  const getTimeColor = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes >= 20) return 'text-dd-danger';
    if (minutes >= 10) return 'text-dd-warning';
    return 'text-dd-muted';
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'new': return 'bg-gray-100 text-gray-700';
      case 'preparing': return 'bg-dd-info/20 text-dd-info';
      case 'ready': return 'bg-dd-success/20 text-dd-success';
      case 'served': return 'bg-dd-teal/20 text-dd-teal';
      case 'pending-payment': return 'bg-dd-warning/20 text-dd-warning';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'dine-in': return Utensils;
      case 'takeaway': return Package;
      case 'delivery': return Truck;
      case 'online': return Globe;
      default: return Receipt;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesType = orderTypeFilter === 'all' || order.type === orderTypeFilter;
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = !searchQuery || 
      order.token.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.table?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone?.includes(searchQuery) ||
      order.customerName?.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesType && matchesStatus && matchesSearch;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.createdAt.getTime() - a.createdAt.getTime();
      case 'oldest':
        return a.createdAt.getTime() - b.createdAt.getTime();
      case 'waiting':
        return b.createdAt.getTime() - a.createdAt.getTime();
      case 'priority':
        return (b.isPriority ? 1 : 0) - (a.isPriority ? 1 : 0);
      default:
        return 0;
    }
  });

  const counts = getOrderCounts();

  // If an order is selected, show the POS workspace
  if (selectedOrder) {
    return <PosMain onBack={() => setSelectedOrder(null)} existingOrder={selectedOrder} />;
  }

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* Header */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl text-dd-text">Live Orders</h1>
            <p className="text-sm text-dd-muted">Session Home • Real-time Order Tracking</p>
          </div>

          <div className="flex items-center gap-3">
            {isOffline && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dd-warning/10 border border-dd-warning/20">
                <WifiOff className="w-4 h-4 text-dd-warning" />
                <span className="text-sm text-dd-warning">Offline • 3 queued</span>
              </div>
            )}
            <button
              onClick={onBack}
              className="px-4 py-2 border border-dd-border rounded-xl hover:bg-gray-50 transition-colors text-dd-text text-sm whitespace-nowrap"
            >
              Session Control
            </button>
          </div>
        </div>

        {/* Filter Row */}
        <div className="flex items-center justify-between gap-4 max-2xl:flex-wrap">
          {/* Order Type Filters */}
          <div className="flex gap-2 max-2xl:flex-wrap">
            <button
              onClick={() => setOrderTypeFilter('all')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                orderTypeFilter === 'all'
                  ? 'bg-dd-saffron text-dd-navy shadow-md'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <span>All</span>
              <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded-full ${
                orderTypeFilter === 'all' ? 'bg-white/20' : 'bg-white'
              }`}>
                {counts.all}
              </span>
            </button>
            <button
              onClick={() => setOrderTypeFilter('dine-in')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                orderTypeFilter === 'dine-in'
                  ? 'bg-dd-saffron text-dd-navy shadow-md'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Dine In</span>
              <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded-full ${
                orderTypeFilter === 'dine-in' ? 'bg-white/20' : 'bg-white'
              }`}>
                {counts['dine-in']}
              </span>
            </button>
            <button
              onClick={() => setOrderTypeFilter('takeaway')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                orderTypeFilter === 'takeaway'
                  ? 'bg-dd-saffron text-dd-navy shadow-md'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Take Away</span>
              <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded-full ${
                orderTypeFilter === 'takeaway' ? 'bg-white/20' : 'bg-white'
              }`}>
                {counts.takeaway}
              </span>
            </button>
            <button
              onClick={() => setOrderTypeFilter('delivery')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                orderTypeFilter === 'delivery'
                  ? 'bg-dd-saffron text-dd-navy shadow-md'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Delivery</span>
              <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded-full ${
                orderTypeFilter === 'delivery' ? 'bg-white/20' : 'bg-white'
              }`}>
                {counts.delivery}
              </span>
            </button>
            <button
              onClick={() => setOrderTypeFilter('online')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                orderTypeFilter === 'online'
                  ? 'bg-dd-saffron text-dd-navy shadow-md'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Online</span>
              <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded-full ${
                orderTypeFilter === 'online' ? 'bg-white/20' : 'bg-white'
              }`}>
                {counts.online}
              </span>
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {/* Search */}
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search token, table, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text w-full sm:w-64"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2 border border-dd-border rounded-xl focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="waiting">Longest Waiting</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Content - Order Cards Grid */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* New Order Button */}
        <button
          onClick={() => setShowNewOrderModal(true)}
          className="w-full mb-6 h-32 border-2 border-dashed border-dd-saffron rounded-2xl hover:bg-dd-saffron/5 transition-all flex flex-col items-center justify-center gap-2 group"
        >
          <div className="w-12 h-12 bg-dd-saffron rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <span className="text-lg text-dd-saffron">Create New Order</span>
        </button>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedOrders.map((order) => {
            const TypeIcon = getTypeIcon(order.type);
            const timeAgo = getTimeAgo(order.createdAt);
            const timeColor = getTimeColor(order.createdAt);

            return (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="bg-dd-card rounded-2xl border border-dd-border p-4 hover:shadow-xl hover:border-dd-saffron transition-all cursor-pointer group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3 max-sm:flex-wrap gap-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl text-dd-text">
                      {order.table || order.token}
                    </h3>
                    {order.isPriority && (
                      <Star className="w-4 h-4 text-dd-warning fill-dd-warning" />
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className={`flex items-center gap-1 ${timeColor}`}>
                      <Clock className="w-3 h-3" />
                      <span className="text-sm">{timeAgo}</span>
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs ${
                      order.type === 'dine-in' ? 'bg-dd-teal/20 text-dd-teal' :
                      order.type === 'takeaway' ? 'bg-dd-warning/20 text-dd-warning' :
                      order.type === 'delivery' ? 'bg-dd-info/20 text-dd-info' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      <TypeIcon className="w-3 h-3" />
                      <span className="capitalize">{order.type.replace('-', ' ')}</span>
                    </div>
                  </div>
                </div>

                {/* Customer Info */}
                {order.customerName && (
                  <div className="mb-3 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-dd-text">
                      <User className="w-3 h-3 text-dd-muted" />
                      <span>{order.customerName}</span>
                    </div>
                    {order.customerPhone && (
                      <div className="flex items-center gap-2 text-xs text-dd-muted">
                        <Phone className="w-3 h-3" />
                        <span>{order.customerPhone}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Platform for Online Orders */}
                {order.platform && (
                  <div className="mb-3 flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-purple-700">{order.platform}</span>
                    {order.isPrepaid && (
                      <span className="text-xs px-2 py-0.5 bg-dd-success/20 text-dd-success rounded whitespace-nowrap">
                        Prepaid
                      </span>
                    )}
                  </div>
                )}

                {/* Items Preview */}
                <div className="mb-3 p-3 bg-gray-50 rounded-xl">
                  <div className="space-y-1">
                    {order.items && order.items.length > 0 ? (
                      <>
                        {order.items.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-dd-text">
                            <ChefHat className="w-3 h-3 text-dd-muted" />
                            <span>{item.qty}× {item.name}</span>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-xs text-dd-muted">
                            +{order.items.length - 2} more items
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-dd-muted">No items yet</p>
                    )}
                  </div>
                </div>

                {/* Flags */}
                {order.flags && order.flags.length > 0 && (
                  <div className="flex gap-1 mb-3">
                    {order.flags.map((flag) => (
                      <span
                        key={flag}
                        className={`whitespace-nowrap text-xs px-2 py-1 rounded-lg ${
                          flag === 'vip' ? 'bg-dd-warning/20 text-dd-warning' :
                          flag === 'allergy' ? 'bg-dd-danger/20 text-dd-danger' :
                          flag === 'birthday' ? 'bg-pink-100 text-pink-700' :
                          'bg-dd-success/20 text-dd-success'
                        }`}
                      >
                        {flag === 'vip' ? '⭐ VIP' :
                         flag === 'allergy' ? '⚠️ Allergy' :
                         flag === 'birthday' ? '🎂 Birthday' :
                         '💳 Paid Online'}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-dd-border">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-dd-saffron" />
                    <span className="text-lg text-dd-saffron">
                      AED {order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                  <span className={`whitespace-nowrap text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                    {order.status === 'new' ? 'New' :
                     order.status === 'preparing' ? 'Preparing' :
                     order.status === 'ready' ? 'Ready' :
                     order.status === 'served' ? 'Served' :
                     'Pending Payment'}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 border-t border-dd-border">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOrder(order);
                    }}
                    className="p-2 bg-dd-saffron/10 text-dd-saffron rounded-lg hover:bg-dd-saffron/20 transition-colors"
                    title="Open"
                  >
                    <Edit3 className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-dd-info/10 text-dd-info rounded-lg hover:bg-dd-info/20 transition-colors"
                    title="Print Bill"
                  >
                    <Printer className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-dd-success/10 text-dd-success rounded-lg hover:bg-dd-success/20 transition-colors"
                    title="Pay"
                  >
                    <CreditCard className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-gray-100 text-dd-muted rounded-lg hover:bg-gray-200 transition-colors"
                    title="More"
                  >
                    <MoreVertical className="w-4 h-4 mx-auto" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {sortedOrders.length === 0 && (
          <div className="text-center py-16">
            <Receipt className="w-16 h-16 text-dd-muted mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-dd-text">No Active Orders</h3>
            <p className="text-dd-muted">Orders will appear here when customers place them</p>
          </div>
        )}
      </main>

      {/* New Order Modal */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-dd-card rounded-2xl p-4 sm:p-6 w-[400px] shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto max-w-[calc(100vw-2rem)]">
            <h3 className="text-xl mb-4 text-dd-text">Create New Order</h3>
            <p className="text-sm text-dd-muted mb-6">Select order type to continue</p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setShowNewOrderModal(false);
                  setSelectedOrder({
                    id: 'new',
                    type: 'dine-in',
                    status: 'new',
                    token: `T${Math.floor(Math.random() * 100)}`,
                    items: [],
                    totalAmount: 0,
                    createdAt: new Date()
                  });
                }}
                className="h-24 border-2 border-dd-border rounded-xl hover:border-dd-saffron hover:bg-dd-saffron/5 transition-all flex flex-col items-center justify-center gap-2"
              >
                <Utensils className="w-6 h-6 text-dd-teal" />
                <span className="text-sm text-dd-text">Dine In</span>
              </button>
              <button
                onClick={() => {
                  setShowNewOrderModal(false);
                  setSelectedOrder({
                    id: 'new',
                    type: 'takeaway',
                    status: 'new',
                    token: `TK-${Math.floor(Math.random() * 1000)}`,
                    items: [],
                    totalAmount: 0,
                    createdAt: new Date()
                  });
                }}
                className="h-24 border-2 border-dd-border rounded-xl hover:border-dd-saffron hover:bg-dd-saffron/5 transition-all flex flex-col items-center justify-center gap-2"
              >
                <Package className="w-6 h-6 text-dd-warning" />
                <span className="text-sm text-dd-text">Take Away</span>
              </button>
              <button
                onClick={() => {
                  setShowNewOrderModal(false);
                  setSelectedOrder({
                    id: 'new',
                    type: 'delivery',
                    status: 'new',
                    token: `DL-${Math.floor(Math.random() * 1000)}`,
                    items: [],
                    totalAmount: 0,
                    createdAt: new Date()
                  });
                }}
                className="h-24 border-2 border-dd-border rounded-xl hover:border-dd-saffron hover:bg-dd-saffron/5 transition-all flex flex-col items-center justify-center gap-2"
              >
                <Truck className="w-6 h-6 text-dd-info" />
                <span className="text-sm text-dd-text">Delivery</span>
              </button>
              <button
                onClick={() => setShowNewOrderModal(false)}
                className="h-24 border-2 border-dd-border rounded-xl hover:border-dd-danger hover:bg-dd-danger/5 transition-all flex flex-col items-center justify-center gap-2"
              >
                <span className="text-sm text-dd-muted">Cancel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}