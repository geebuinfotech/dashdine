import { useState } from "react";
import {
  Home,
  ShoppingBag,
  Wallet,
  User,
  Search,
  MapPin,
  Bell,
  ChevronRight,
  Star,
  Heart,
  Utensils,
  Package,
  Navigation,
  QrCode,
  Clock,
  Check,
  X,
  Plus,
  Minus,
  ShoppingCart,
  Tag,
  ArrowRight,
  Award,
  Zap,
  Gift,
  Receipt,
  CreditCard,
  Settings,
  Info,
  LogOut,
  History,
  Copy,
  CheckCircle2,
  ArrowLeft,
  Edit,
  Trash2,
  Save,
  Camera,
  Phone,
  Mail,
  Building,
  Calendar,
  Send,
  Filter,
  ChevronDown,
  RefreshCw,
  Bike,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import DirhamCurrencySymbolBlack from "@/components/shared/DirhamCurrencySymbolBlack1";
import {
  EditProfileModal,
  SavedAddressesModal,
  PaymentMethodsModal,
  FavoriteRestaurantsModal,
  RewardsOffersModal,
  NotificationsModal,
  OrderHistoryModal,
  SettingsModal,
  HelpSupportModal,
  AddToWalletModal,
} from "./modals/ProfileModals";
import {
  OrderTypeModal,
  TableReservationModal,
  ReservationConfirmationModal,
  SearchModal,
  CheckoutModal,
  OrderConfirmationModal,
} from "./modals/HomeFeatureModals";
import {
  OrderDetailsModal,
  OrderTrackingModal,
  RateOrderModal,
  CancelOrderModal,
  OrderHelpModal,
} from "./modals/OrderFeatureModals";
import {
  AddMoneyWalletModal,
  TransactionDetailsModal,
  LoyaltyRewardsModal,
  SendMoneyModal,
  AutoReloadModal,
  FilterTransactionsModal,
  ExclusiveOffersModal,
} from "./modals/WalletFeatureModals";

type TabType = "home" | "orders" | "wallet" | "profile";

// AED Currency Icon Component
function AEDIcon({ className = "size-4" }: { className?: string }) {
  return (
    <span className={`${className} flex-shrink-0 inline-flex items-center`} style={{ color: 'currentColor' }}>
      <DirhamCurrencySymbolBlack />
    </span>
  );
}

interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviews: number;
  distance: string;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  tags: string[];
  offers?: string;
}

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  isVeg: boolean;
  isBestseller?: boolean;
}

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

interface Order {
  id: string;
  restaurantName: string;
  restaurantPhone: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: "preparing" | "ready" | "out-for-delivery" | "delivered" | "cancelled";
  orderType: "dine-in" | "delivery" | "pickup";
  date: string;
  time: string;
  estimatedTime?: string;
  deliveryAddress?: string;
  paymentMethod: string;
  rating?: number;
  review?: string;
}

interface WalletTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  category: string;
  date: string;
  time: string;
  restaurantName?: string;
  orderId?: string;
  balanceAfter: number;
  paymentMethod?: string;
}

const CUSTOMER_ID = "CUST-ZC-2024-001";
const CUSTOMER_NAME = "Zoe Christos";
const CUSTOMER_EMAIL = "zoe.christos@dashdine.app";
const CUSTOMER_PHONE = "+971 50 789 1234";

const mockRestaurants: Restaurant[] = [
  {
    id: "1",
    name: "The Gourmet Kitchen",
    cuisine: ["Italian", "Continental"],
    rating: 4.5,
    reviews: 1250,
    distance: "2.3 km",
    deliveryTime: "25-30 min",
    deliveryFee: 0,
    image: "restaurant-1",
    tags: ["Free Delivery", "DineWallet Accepted"],
    offers: "30% OFF up to AED 35",
  },
  {
    id: "2",
    name: "Spice Garden",
    cuisine: ["Indian", "Chinese"],
    rating: 4.7,
    reviews: 890,
    distance: "1.8 km",
    deliveryTime: "20-25 min",
    deliveryFee: 7,
    image: "restaurant-2",
    tags: ["Fast Delivery", "Top Rated"],
    offers: "Buy 1 Get 1 Free",
  },
  {
    id: "3",
    name: "Burger Station",
    cuisine: ["American", "Fast Food"],
    rating: 4.3,
    reviews: 2100,
    distance: "3.5 km",
    deliveryTime: "30-35 min",
    deliveryFee: 10,
    image: "restaurant-3",
    tags: ["Popular", "DineWallet Accepted"],
  },
];

const mockOrders: Order[] = [
  {
    id: "ORD-12345",
    restaurantName: "The Gourmet Kitchen",
    restaurantPhone: "+971 4 123 4567",
    items: [
      { id: "1", name: "Margherita Pizza", quantity: 1, price: 47.75 },
      { id: "2", name: "Caesar Salad", quantity: 1, price: 33.05, specialInstructions: "No croutons" },
      { id: "3", name: "Tiramisu", quantity: 2, price: 28.50 },
    ],
    subtotal: 137.80,
    deliveryFee: 7.00,
    tax: 6.89,
    total: 151.69,
    status: "preparing",
    orderType: "delivery",
    date: "Feb 24, 2026",
    time: "2:30 PM",
    estimatedTime: "25-30 min",
    deliveryAddress: "Dubai Marina, Tower 3, Apt 1205",
    paymentMethod: "DineWallet",
  },
  {
    id: "ORD-12344",
    restaurantName: "Spice Garden",
    restaurantPhone: "+971 4 234 5678",
    items: [
      { id: "1", name: "Chicken Tikka Masala", quantity: 1, price: 58.75 },
      { id: "2", name: "Garlic Naan", quantity: 2, price: 12.00 },
    ],
    subtotal: 82.75,
    deliveryFee: 7.00,
    tax: 4.14,
    total: 93.89,
    status: "delivered",
    orderType: "delivery",
    date: "Feb 23, 2026",
    time: "7:15 PM",
    deliveryAddress: "Dubai Marina, Tower 3, Apt 1205",
    paymentMethod: "Visa ****4242",
    rating: 5,
    review: "Excellent food and fast delivery!",
  },
  {
    id: "ORD-12343",
    restaurantName: "Burger Station",
    restaurantPhone: "+971 4 345 6789",
    items: [
      { id: "1", name: "Classic Burger", quantity: 2, price: 35.50 },
      { id: "2", name: "French Fries", quantity: 2, price: 18.00 },
      { id: "3", name: "Milkshake", quantity: 2, price: 24.00 },
    ],
    subtotal: 113.00,
    deliveryFee: 10.00,
    tax: 5.65,
    total: 128.65,
    status: "delivered",
    orderType: "delivery",
    date: "Feb 20, 2026",
    time: "6:45 PM",
    deliveryAddress: "Dubai Marina, Tower 3, Apt 1205",
    paymentMethod: "DineWallet",
  },
];

const mockWalletTransactions: WalletTransaction[] = [
  {
    id: "TXN-789012",
    type: "credit",
    amount: 184,
    description: "Welcome bonus",
    category: "Loyalty",
    date: "Feb 24, 2026",
    time: "10:30 AM",
    balanceAfter: 644.85,
    paymentMethod: "System Credit",
  },
  {
    id: "TXN-789011",
    type: "debit",
    amount: 151.69,
    description: "Order payment",
    category: "Food Orders",
    date: "Feb 24, 2026",
    time: "2:30 PM",
    restaurantName: "The Gourmet Kitchen",
    orderId: "ORD-12345",
    balanceAfter: 460.85,
    paymentMethod: "DineWallet",
  },
  {
    id: "TXN-789010",
    type: "credit",
    amount: 100,
    description: "Wallet top-up",
    category: "Wallet Top-up",
    date: "Feb 23, 2026",
    time: "6:15 PM",
    balanceAfter: 612.54,
    paymentMethod: "Visa ****4242",
  },
  {
    id: "TXN-789009",
    type: "debit",
    amount: 93.89,
    description: "Order payment",
    category: "Food Orders",
    date: "Feb 23, 2026",
    time: "7:15 PM",
    restaurantName: "Spice Garden",
    orderId: "ORD-12344",
    balanceAfter: 512.54,
    paymentMethod: "DineWallet",
  },
  {
    id: "TXN-789008",
    type: "credit",
    amount: 37,
    description: "Loyalty reward redeemed",
    category: "Loyalty",
    date: "Feb 22, 2026",
    time: "11:45 AM",
    balanceAfter: 606.43,
    paymentMethod: "Loyalty Points",
  },
  {
    id: "TXN-789007",
    type: "credit",
    amount: 25,
    description: "Refund for cancelled order",
    category: "Refunds",
    date: "Feb 21, 2026",
    time: "3:20 PM",
    restaurantName: "Burger Station",
    orderId: "ORD-12340",
    balanceAfter: 569.43,
    paymentMethod: "System Credit",
  },
];

export function DashDineCustomerApp({ onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [qrCopied, setQrCopied] = useState(false);
  const [cartItems, setCartItems] = useState<{ item: MenuItem; quantity: number }[]>([]);

  const handleCopyQR = () => {
    navigator.clipboard.writeText(CUSTOMER_ID);
    setQrCopied(true);
    setTimeout(() => setQrCopied(false), 2000);
  };

  return (
    <div className="h-dvh w-full bg-gray-50 flex flex-col">
      {/* Back to Console Button - Fixed at top */}
      {onBack && (
        <div className="bg-dd-navy px-4 py-2 flex items-center justify-between shadow-md z-50">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-dd-saffron transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span className="text-sm font-medium">Back to Console</span>
          </button>
          <div className="text-white text-xs">
            <span className="text-dd-saffron">Dash</span>
            <span>Dine</span> Customer App Preview
          </div>
        </div>
      )}

      {/* Mobile App Container */}
      <div className="flex-1 flex items-center justify-center bg-gray-900 sm:p-4 min-h-0">
        <div className="h-full w-full sm:max-w-md bg-gray-50 flex flex-col sm:rounded-3xl overflow-hidden shadow-2xl sm:border-8 border-gray-800">
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === "home" && !selectedRestaurant && (
              <HomeScreen onSelectRestaurant={setSelectedRestaurant} onShowQR={() => setShowQRModal(true)} />
            )}
            {activeTab === "home" && selectedRestaurant && (
              <RestaurantMenuScreen
                restaurantId={selectedRestaurant}
                onBack={() => setSelectedRestaurant(null)}
                onAddToCart={(item) => {
                  const existing = cartItems.find((c) => c.item.id === item.id);
                  if (existing) {
                    setCartItems(
                      cartItems.map((c) =>
                        c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
                      )
                    );
                  } else {
                    setCartItems([...cartItems, { item, quantity: 1 }]);
                  }
                }}
                onOpenCart={() => setShowCart(true)}
                cartCount={cartItems.reduce((sum, c) => sum + c.quantity, 0)}
              />
            )}
            {activeTab === "orders" && <OrdersScreen />}
            {activeTab === "wallet" && <WalletScreen onAddMoney={() => setShowAddMoneyModal(true)} onShowQR={() => setShowQRModal(true)} />}
            {activeTab === "profile" && <ProfileScreen onShowQR={() => setShowQRModal(true)} />}
          </div>

          {/* Bottom Navigation */}
          <nav className="bg-white border-t border-gray-200 px-2 py-2 safe-area-bottom">
            <div className="flex items-center justify-around">
              <TabButton
                icon={Home}
                label="Home"
                active={activeTab === "home"}
                onClick={() => {
                  setActiveTab("home");
                  setSelectedRestaurant(null);
                }}
              />
              <TabButton
                icon={ShoppingBag}
                label="Orders"
                active={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
              />
              <TabButton
                icon={Wallet}
                label="Wallet"
                active={activeTab === "wallet"}
                onClick={() => setActiveTab("wallet")}
                badge={true}
              />
              <TabButton
                icon={User}
                label="Profile"
                active={activeTab === "profile"}
                onClick={() => setActiveTab("profile")}
              />
            </div>
          </nav>

          {/* Cart Drawer */}
          {showCart && (
            <CartDrawer
              items={cartItems}
              onClose={() => setShowCart(false)}
              onUpdateQuantity={(itemId, quantity) => {
                if (quantity === 0) {
                  setCartItems(cartItems.filter((c) => c.item.id !== itemId));
                } else {
                  setCartItems(
                    cartItems.map((c) =>
                      c.item.id === itemId ? { ...c, quantity } : c
                    )
                  );
                }
              }}
              onCheckout={() => {
                setShowCart(false);
                setCartItems([]);
                setActiveTab("orders");
              }}
            />
          )}

          {/* QR Code Modal */}
          {showQRModal && (
            <QRModal
              onClose={() => setShowQRModal(false)}
              customerId={CUSTOMER_ID}
              customerName={CUSTOMER_NAME}
              onCopy={handleCopyQR}
              copied={qrCopied}
            />
          )}

          {/* Add Money Modal */}
          {showAddMoneyModal && (
            <AddMoneyModal onClose={() => setShowAddMoneyModal(false)} />
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({
  icon: Icon,
  label,
  active,
  onClick,
  badge,
}: {
  icon: any;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors relative ${
        active ? "text-[#F59E0B]" : "text-gray-500"
      }`}
    >
      <Icon className="size-6" />
      <span className="text-xs font-medium">{label}</span>
      {badge && (
        <span className="absolute top-1 right-2 size-2 bg-[#F59E0B] rounded-full"></span>
      )}
      {active && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#F59E0B] rounded-full"></div>
      )}
    </button>
  );
}

function HomeScreen({ onSelectRestaurant, onShowQR }: { onSelectRestaurant: (id: string) => void; onShowQR: () => void }) {
  const [showSearch, setShowSearch] = useState(false);
  const [selectedRestaurantForOrder, setSelectedRestaurantForOrder] = useState<Restaurant | null>(null);
  const [selectedRestaurantForReservation, setSelectedRestaurantForReservation] = useState<Restaurant | null>(null);
  const [showReservationConfirmation, setShowReservationConfirmation] = useState(false);
  const [reservationData, setReservationData] = useState<any>(null);
  const [diningMode, setDiningMode] = useState<"dine-in" | "delivery" | "pickup">("delivery");

  const handleRestaurantAction = (restaurant: Restaurant, action: "order" | "reserve") => {
    if (action === "order") {
      setSelectedRestaurantForOrder(restaurant);
    } else {
      setSelectedRestaurantForReservation(restaurant);
    }
  };

  const handleReservationConfirm = (data: any) => {
    setReservationData(data);
    setSelectedRestaurantForReservation(null);
    setShowReservationConfirmation(true);
  };

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="bg-[#F59E0B] px-4 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-white mb-1">
              <span>Dash</span>
              <span className="text-[#FEF3C7]">Dine</span>
            </h1>
            <p className="text-white/90 text-sm">Order from your favorite restaurants</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full backdrop-blur-sm flex-shrink-0">
            <Bell className="size-5 text-white" />
          </button>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-4 text-white/90">
          <MapPin className="size-4" />
          <span className="text-sm font-medium">Downtown Dubai, UAE</span>
          <ChevronRight className="size-4" />
        </div>

        {/* Search Bar */}
        <button
          onClick={() => setShowSearch(true)}
          className="w-full bg-white px-4 py-3 rounded-2xl flex items-center gap-3 hover:shadow-md transition-shadow text-left"
        >
          <Search className="size-5 text-gray-400" />
          <span className="text-gray-500">Search restaurants or dishes...</span>
        </button>
      </div>

      <div className="px-4 space-y-6 mt-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3">
          <QuickAction 
            icon={Utensils} 
            label="Dine In" 
            color="bg-emerald-500"
            active={diningMode === "dine-in"}
            onClick={() => setDiningMode("dine-in")}
          />
          <QuickAction 
            icon={Package} 
            label="Delivery" 
            color="bg-blue-500"
            active={diningMode === "delivery"}
            onClick={() => setDiningMode("delivery")}
          />
          <QuickAction 
            icon={Navigation} 
            label="Pickup" 
            color="bg-purple-500"
            active={diningMode === "pickup"}
            onClick={() => setDiningMode("pickup")}
          />
          <button 
            onClick={onShowQR}
            className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-pink-500 p-3 rounded-xl">
              <QrCode className="size-5 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">Scan QR</span>
          </button>
        </div>

        {/* Dining Mode Info */}
        <div className={`p-3 rounded-xl flex items-center gap-3 ${
          diningMode === "dine-in" ? "bg-emerald-50 border border-emerald-200" :
          diningMode === "delivery" ? "bg-blue-50 border border-blue-200" :
          "bg-purple-50 border border-purple-200"
        }`}>
          {diningMode === "dine-in" && (
            <>
              <Utensils className="size-5 text-emerald-600 flex-shrink-0" />
              <p className="text-sm text-emerald-900">
                <strong>Dine In:</strong> Reserve a table and enjoy dining at the restaurant
              </p>
            </>
          )}
          {diningMode === "delivery" && (
            <>
              <Bike className="size-5 text-blue-600 flex-shrink-0" />
              <p className="text-sm text-blue-900">
                <strong>Delivery:</strong> Get your food delivered to your doorstep
              </p>
            </>
          )}
          {diningMode === "pickup" && (
            <>
              <Navigation className="size-5 text-purple-600 flex-shrink-0" />
              <p className="text-sm text-purple-900">
                <strong>Pickup:</strong> Order ahead and pick up from the restaurant
              </p>
            </>
          )}
        </div>

        {/* Promotional Banner */}
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium mb-1">🎉 Welcome Bonus!</p>
              <p className="text-lg font-bold flex items-center gap-1">
                Get <AEDIcon className="size-5 inline opacity-70" /> 184 in DineWallet
              </p>
              <p className="text-xs text-white/90 mt-1">Sign up & verify your account</p>
            </div>
            <button className="bg-white text-[#F59E0B] px-4 py-2 rounded-xl font-semibold text-sm hover:bg-white/50 transition-colors">
              Claim Now
            </button>
          </div>
        </div>

        {/* Featured Restaurants */}
        <div>
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h2 className="text-lg font-bold text-gray-900">Featured Restaurants</h2>
            <button className="text-[#F59E0B] text-sm font-medium flex items-center gap-1">
              See All <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="space-y-4">
            {mockRestaurants.map((restaurant) => (
              <RestaurantCardWithActions
                key={restaurant.id}
                restaurant={restaurant}
                onViewMenu={() => onSelectRestaurant(restaurant.id)}
                onOrder={() => handleRestaurantAction(restaurant, "order")}
                onReserve={() => handleRestaurantAction(restaurant, "reserve")}
              />
            ))}
          </div>
        </div>

        {/* DineWallet Promo */}
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="size-5" />
                <h3 className="font-bold text-lg">DineWallet</h3>
              </div>
              <p className="text-sm text-white/90 mb-3">
                Your digital wallet for dining
              </p>
              <ul className="space-y-1 text-xs text-white/90">
                <li className="flex items-center gap-2">
                  <Check className="size-3" />
                  Pay at any DashDine outlet
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3" />
                  Earn loyalty points
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3" />
                  Exclusive discounts & cashback
                </li>
              </ul>
            </div>
            <button className="bg-white text-purple-600 px-4 py-2 rounded-xl font-semibold text-sm hover:bg-white/90 transition-colors">
              Activate
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showSearch && (
        <SearchModal 
          onClose={() => setShowSearch(false)}
          onSelectRestaurant={(id) => {
            setShowSearch(false);
            onSelectRestaurant(id);
          }}
        />
      )}
      {selectedRestaurantForOrder && (
        <OrderTypeModal
          restaurant={selectedRestaurantForOrder}
          onClose={() => setSelectedRestaurantForOrder(null)}
          onSelectType={(type) => {
            setSelectedRestaurantForOrder(null);
            // Navigate to restaurant menu with selected order type
            onSelectRestaurant(selectedRestaurantForOrder.id);
          }}
        />
      )}
      {selectedRestaurantForReservation && (
        <TableReservationModal
          restaurant={selectedRestaurantForReservation}
          onClose={() => setSelectedRestaurantForReservation(null)}
          onConfirm={handleReservationConfirm}
        />
      )}
      {showReservationConfirmation && reservationData && (
        <ReservationConfirmationModal
          reservation={reservationData}
          onClose={() => setShowReservationConfirmation(false)}
        />
      )}
    </div>
  );
}

function QuickAction({
  icon: Icon,
  label,
  color,
  active = false,
  onClick,
}: {
  icon: any;
  label: string;
  color: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all relative ${
        active ? "ring-2 ring-[#F59E0B] ring-offset-2" : ""
      }`}
    >
      <div className={`${color} p-3 rounded-xl`}>
        <Icon className="size-5 text-white" />
      </div>
      <span className={`text-xs font-medium ${active ? "text-[#F59E0B]" : "text-gray-700"}`}>{label}</span>
      {active && (
        <div className="absolute -top-1 -right-1 size-3 bg-[#F59E0B] rounded-full border-2 border-white"></div>
      )}
    </button>
  );
}

function RestaurantCard({
  restaurant,
  onClick,
}: {
  restaurant: Restaurant;
  onClick: () => void;
}) {
  return (
    <div className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center">
        <Utensils className="size-16 text-white/30" />
        {restaurant.offers && (
          <div className="absolute top-3 left-3 bg-[#F59E0B] text-dd-navy px-3 py-1 rounded-full text-xs font-semibold">
            {restaurant.offers}
          </div>
        )}
        <button 
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart className="size-4 text-gray-400" />
        </button>
      </div>

      {/* Details */}
      <button onClick={onClick} className="w-full p-4 text-left hover:bg-gray-50 transition-colors">
        <h3 className="font-bold text-gray-900 mb-1">{restaurant.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine.join(" • ")}</p>

        <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-medium">{restaurant.rating}</span>
            <span>({restaurant.reviews})</span>
          </div>
          <span>•</span>
          <span>{restaurant.deliveryTime}</span>
          <span>•</span>
          <span>{restaurant.distance}</span>
        </div>

        <div className="flex items-center gap-2">
          {restaurant.tags.map((tag, idx) => (
            <Badge
              key={idx}
              variant="secondary"
              className="text-[10px] bg-gray-100 text-gray-600"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </button>
    </div>
  );
}

function RestaurantCardWithActions({
  restaurant,
  onViewMenu,
  onOrder,
  onReserve,
}: {
  restaurant: Restaurant;
  onViewMenu: () => void;
  onOrder: () => void;
  onReserve: () => void;
}) {
  return (
    <div className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center">
        <Utensils className="size-16 text-white/30" />
        {restaurant.offers && (
          <div className="absolute top-3 left-3 bg-[#F59E0B] text-dd-navy px-3 py-1 rounded-full text-xs font-semibold">
            {restaurant.offers}
          </div>
        )}
        <button 
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart className="size-4 text-gray-400" />
        </button>
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-1">{restaurant.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine.join(" • ")}</p>

        <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-medium">{restaurant.rating}</span>
            <span>({restaurant.reviews})</span>
          </div>
          <span>•</span>
          <span>{restaurant.deliveryTime}</span>
          <span>•</span>
          <span>{restaurant.distance}</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          {restaurant.tags.map((tag, idx) => (
            <Badge
              key={idx}
              variant="secondary"
              className="text-[10px] bg-gray-100 text-gray-600"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 max-sm:flex-wrap">
          <button
            onClick={onOrder}
            className="flex-1 bg-[#F59E0B] text-dd-navy py-2.5 px-4 rounded-xl text-sm font-semibold hover:bg-[#D97706] transition-colors whitespace-nowrap"
          >
            Order Now
          </button>
          <button
            onClick={onReserve}
            className="px-4 py-2.5 border-2 border-[#F59E0B] text-[#F59E0B] rounded-xl text-sm font-semibold hover:bg-orange-50 transition-colors flex items-center gap-1"
          >
            <Calendar className="size-4" />
            Reserve
          </button>
          <button
            onClick={onViewMenu}
            className="p-2.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="size-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

function RestaurantMenuScreen({
  restaurantId,
  onBack,
  onAddToCart,
  onOpenCart,
  cartCount,
}: {
  restaurantId: string;
  onBack: () => void;
  onAddToCart: (item: MenuItem) => void;
  onOpenCart: () => void;
  cartCount: number;
}) {
  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  const menuItems: MenuItem[] = [
    {
      id: "1",
      name: "Margherita Pizza",
      description: "Fresh tomatoes, mozzarella, basil",
      price: 47.75,
      category: "Pizza",
      image: "pizza-1",
      rating: 4.5,
      isVeg: true,
      isBestseller: true,
    },
    {
      id: "2",
      name: "Chicken Tikka Masala",
      description: "Tender chicken in creamy tomato sauce",
      price: 58.75,
      category: "Main Course",
      image: "curry-1",
      rating: 4.7,
      isVeg: false,
      isBestseller: true,
    },
    {
      id: "3",
      name: "Caesar Salad",
      description: "Crisp romaine, parmesan, croutons",
      price: 33.05,
      category: "Salads",
      image: "salad-1",
      rating: 4.3,
      isVeg: true,
    },
  ];

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ChevronRight className="size-5 rotate-180" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-gray-900">{restaurant?.name}</h1>
            <p className="text-xs text-gray-500">{restaurant?.cuisine.join(" • ")}</p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Search className="size-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Restaurant Info Banner */}
      <div className="bg-gradient-to-br from-orange-400 to-pink-400 px-4 py-6 text-white">
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-white text-white" />
            <span className="font-semibold">{restaurant?.rating}</span>
          </div>
          <span>•</span>
          <span className="text-sm">{restaurant?.deliveryTime}</span>
          <span>•</span>
          <span className="text-sm">{restaurant?.distance}</span>
        </div>
        {restaurant?.offers && (
          <div className="bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg inline-flex items-center gap-2">
            <Tag className="size-4" />
            <span className="text-sm font-medium">{restaurant.offers}</span>
          </div>
        )}
      </div>

      {/* Category Tabs */}
      <div className="sticky top-16 z-10 bg-white border-b border-gray-200 px-4 py-2 overflow-x-auto">
        <div className="flex gap-2 max-2xl:flex-wrap">
          {["All", "Pizza", "Main Course", "Salads", "Desserts"].map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-[#FEF3C7] hover:text-[#F59E0B] transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-4 space-y-3">
        {menuItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="fixed bottom-20 right-4 bg-[#F59E0B] text-dd-navy px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-[#D97706] transition-colors z-20"
        >
          <ShoppingCart className="size-5" />
          <span className="font-semibold">View Cart ({cartCount})</span>
        </button>
      )}
    </div>
  );
}

function MenuItemCard({
  item,
  onAddToCart,
}: {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex gap-3 p-3">
      {/* Image */}
      <div className="relative w-24 h-24 flex-shrink-0 bg-gradient-to-br from-orange-300 to-pink-300 rounded-xl flex items-center justify-center">
        <Utensils className="size-10 text-white/30" />
        {item.isVeg && (
          <div className="absolute top-1 left-1 size-4 border-2 border-green-600 rounded flex items-center justify-center">
            <div className="size-1.5 bg-green-600 rounded-full"></div>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
          {item.isBestseller && (
            <Badge className="bg-[#F59E0B] text-dd-navy text-[9px] px-1.5 py-0 h-4">
              ⭐ Best
            </Badge>
          )}
        </div>
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-gray-900 flex items-center gap-1">
              <AEDIcon className="size-3.5 opacity-60" /> {item.price.toFixed(2)}
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
              <span>{item.rating}</span>
            </div>
          </div>
          <button
            onClick={() => onAddToCart(item)}
            className="bg-[#F59E0B] text-dd-navy px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#D97706] transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({
  items,
  onClose,
  onUpdateQuantity,
  onCheckout,
}: {
  items: { item: MenuItem; quantity: number }[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onCheckout: () => void;
}) {
  const subtotal = items.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const deliveryFee = 7;
  const total = subtotal + deliveryFee;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>
      <div className="fixed inset-x-0 bottom-0 bg-white rounded-t-3xl z-50 max-h-[80vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 gap-x-4 gap-y-2">
          <h2 className="text-lg font-bold text-gray-900 min-w-0">Your Cart ({items.length})</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full flex-shrink-0">
            <X className="size-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.map((cartItem) => (
            <div
              key={cartItem.item.id}
              className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-pink-300 rounded-xl flex items-center justify-center flex-shrink-0">
                <Utensils className="size-6 text-white/30" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-gray-900 truncate">
                  {cartItem.item.name}
                </h3>
                <p className="text-sm font-bold text-[#F59E0B] flex items-center gap-1">
                  <AEDIcon className="size-3" /> {cartItem.item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)
                  }
                  className="p-1 bg-white rounded-lg border border-gray-300 hover:border-[#F59E0B]"
                >
                  <Minus className="size-3 text-gray-600" />
                </button>
                <span className="font-semibold text-sm w-6 text-center">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={() =>
                    onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)
                  }
                  className="p-1 bg-[#F59E0B] rounded-lg text-dd-navy hover:bg-[#D97706]"
                >
                  <Plus className="size-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bill Summary */}
        <div className="border-t border-gray-200 p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3.5" /> {subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3.5" /> {deliveryFee.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-200">
            <span>Total</span>
            <span className="text-[#F59E0B] flex items-center gap-1">
              <AEDIcon className="size-4" /> {total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <div className="p-4 pt-0">
          <button
            onClick={onCheckout}
            className="w-full bg-[#F59E0B] text-dd-navy py-4 rounded-2xl font-bold hover:bg-[#D97706] transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

function OrdersScreen() {
  const [activeOrderTab, setActiveOrderTab] = useState<"active" | "history">("active");
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showTracking, setShowTracking] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [showCancel, setShowCancel] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleTrack = () => {
    setShowOrderDetails(false);
    setShowTracking(true);
  };

  const handleRate = () => {
    setShowOrderDetails(false);
    setShowRating(true);
  };

  const handleCancelOrder = () => {
    setShowOrderDetails(false);
    setShowCancel(true);
  };

  const handleHelp = () => {
    setShowOrderDetails(false);
    setShowHelp(true);
  };

  const handleReorder = () => {
    setShowOrderDetails(false);
    // In a real app, this would add items to cart
    alert("Items added to cart! Navigate to restaurant menu to checkout.");
  };

  const handleSubmitRating = (rating: number, review: string) => {
    if (selectedOrder) {
      setOrders(orders.map(o => 
        o.id === selectedOrder.id 
          ? { ...o, rating, review }
          : o
      ));
      setSelectedOrder({ ...selectedOrder, rating, review });
    }
    setShowRating(false);
    setShowOrderDetails(true);
  };

  const handleConfirmCancel = (reason: string) => {
    if (selectedOrder) {
      setOrders(orders.map(o => 
        o.id === selectedOrder.id 
          ? { ...o, status: "cancelled" as const }
          : o
      ));
      setSelectedOrder({ ...selectedOrder, status: "cancelled" });
    }
    setShowCancel(false);
    setShowOrderDetails(false);
  };

  const activeOrders = orders.filter(o => 
    o.status === "preparing" || o.status === "ready" || o.status === "out-for-delivery"
  );
  const historyOrders = orders.filter(o => 
    o.status === "delivered" || o.status === "cancelled"
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Orders</h1>
        <p className="text-sm text-gray-500">Track and manage your orders</p>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-4 flex gap-4 overflow-x-auto">
        <button
          onClick={() => setActiveOrderTab("active")}
          className={`flex-shrink-0 whitespace-nowrap px-4 py-3 border-b-2 font-medium transition-colors ${
            activeOrderTab === "active"
              ? "border-[#F59E0B] text-[#F59E0B]"
              : "border-transparent text-gray-500"
          }`}
        >
          Active Orders ({activeOrders.length})
        </button>
        <button
          onClick={() => setActiveOrderTab("history")}
          className={`flex-shrink-0 whitespace-nowrap px-4 py-3 border-b-2 font-medium transition-colors ${
            activeOrderTab === "history"
              ? "border-[#F59E0B] text-[#F59E0B]"
              : "border-transparent text-gray-500"
          }`}
        >
          Order History ({historyOrders.length})
        </button>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {(activeOrderTab === "active" ? activeOrders : historyOrders).map((order) => (
          <OrderCard 
            key={order.id} 
            order={order}
            onClick={() => handleViewDetails(order)}
          />
        ))}

        {activeOrderTab === "active" && activeOrders.length === 0 && (
          <div className="text-center py-16">
            <Package className="size-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-2">No active orders</p>
            <p className="text-sm text-gray-400">Your ongoing orders will appear here</p>
          </div>
        )}

        {activeOrderTab === "history" && historyOrders.length === 0 && (
          <div className="text-center py-16">
            <Clock className="size-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-2">No order history</p>
            <p className="text-sm text-gray-400">Your past orders will appear here</p>
          </div>
        )}
      </div>

      {/* Modals */}
      {showOrderDetails && selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setShowOrderDetails(false)}
          onReorder={handleReorder}
          onCancel={handleCancelOrder}
          onTrack={handleTrack}
          onHelp={handleHelp}
          onRate={handleRate}
        />
      )}
      {showTracking && selectedOrder && (
        <OrderTrackingModal
          order={selectedOrder}
          onClose={() => {
            setShowTracking(false);
            setShowOrderDetails(true);
          }}
        />
      )}
      {showRating && selectedOrder && (
        <RateOrderModal
          order={selectedOrder}
          onClose={() => {
            setShowRating(false);
            setShowOrderDetails(true);
          }}
          onSubmit={handleSubmitRating}
        />
      )}
      {showCancel && selectedOrder && (
        <CancelOrderModal
          order={selectedOrder}
          onClose={() => {
            setShowCancel(false);
            setShowOrderDetails(true);
          }}
          onConfirm={handleConfirmCancel}
        />
      )}
      {showHelp && selectedOrder && (
        <OrderHelpModal
          order={selectedOrder}
          onClose={() => {
            setShowHelp(false);
            setShowOrderDetails(true);
          }}
        />
      )}
    </div>
  );
}

function OrderCard({ order, onClick }: { order: Order; onClick: () => void }) {
  const statusConfig = {
    preparing: { label: "Preparing", color: "bg-blue-500", icon: Clock },
    ready: { label: "Ready", color: "bg-green-500", icon: Check },
    "out-for-delivery": { label: "Out for Delivery", color: "bg-purple-500", icon: Package },
    delivered: { label: "Delivered", color: "bg-gray-500", icon: Check },
    cancelled: { label: "Cancelled", color: "bg-red-500", icon: X },
  };

  const config = statusConfig[order.status];
  const StatusIcon = config.icon;
  const isActive = order.status === "preparing" || order.status === "ready" || order.status === "out-for-delivery";

  return (
    <button 
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow text-left"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-gray-500">{order.id}</p>
          <h3 className="font-bold text-gray-900">{order.restaurantName}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
            {order.orderType === "dine-in" && <><Utensils className="size-3" /> Dine In</>}
            {order.orderType === "delivery" && <><Package className="size-3" /> Delivery</>}
            {order.orderType === "pickup" && <><Navigation className="size-3" /> Pickup</>}
          </div>
        </div>
        <div
          className={`${config.color} text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}
        >
          <StatusIcon className="size-3" />
          {config.label}
        </div>
      </div>

      {/* Details */}
      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
        <span>{order.items.length} items</span>
        <span>•</span>
        <span className="font-semibold text-gray-900 flex items-center gap-1">
          <AEDIcon className="size-3" /> {order.total.toFixed(2)}
        </span>
        <span>•</span>
        <span>{order.date}</span>
      </div>

      {/* Estimated Time for Active Orders */}
      {isActive && order.estimatedTime && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 mb-3 flex items-center gap-2">
          <Clock className="size-4 text-[#F59E0B]" />
          <span className="text-sm font-medium text-gray-900">
            Estimated: {order.estimatedTime}
          </span>
        </div>
      )}

      {/* Actions */}
      {isActive && (
        <div className="flex gap-2 max-sm:flex-wrap">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="flex-1 bg-[#F59E0B] text-dd-navy py-2 rounded-xl text-sm font-semibold hover:bg-[#D97706] whitespace-nowrap"
          >
            Track Order
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-50"
          >
            Help
          </button>
        </div>
      )}

      {order.status === "delivered" && !order.rating && (
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white py-2 rounded-xl text-sm font-semibold hover:from-yellow-500 hover:to-orange-500 flex items-center justify-center gap-2"
        >
          <Star className="size-4" />
          Rate this Order
        </button>
      )}

      {order.status === "delivered" && order.rating && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`size-3 ${
                    i < order.rating!
                      ? "fill-[#F59E0B] text-[#F59E0B]"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">You rated {order.rating}/5</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="text-[#F59E0B] text-sm font-semibold"
          >
            Reorder
          </button>
        </div>
      )}

      {order.status === "cancelled" && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-700">
          This order was cancelled
        </div>
      )}
    </button>
  );
}

function WalletScreen({ onAddMoney, onShowQR }: { onAddMoney: () => void; onShowQR: () => void }) {
  const [walletBalance, setWalletBalance] = useState(460.85);
  const [loyaltyPoints, setLoyaltyPoints] = useState(450);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(mockWalletTransactions);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [showTransactionDetails, setShowTransactionDetails] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<WalletTransaction | null>(null);
  const [showRewards, setShowRewards] = useState(false);
  const [showSendMoney, setShowSendMoney] = useState(false);
  const [showAutoReload, setShowAutoReload] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showOffers, setShowOffers] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddMoney = (amount: number, method: string) => {
    const newBalance = walletBalance + amount;
    setWalletBalance(newBalance);
    
    const newTransaction: WalletTransaction = {
      id: `TXN-${Math.floor(Math.random() * 1000000)}`,
      type: "credit",
      amount,
      description: "Wallet top-up",
      category: "Wallet Top-up",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      balanceAfter: newBalance,
      paymentMethod: method,
    };
    
    setTransactions([newTransaction, ...transactions]);
    setShowAddMoneyModal(false);
  };

  const handleRedeemReward = (reward: any) => {
    if (loyaltyPoints >= reward.pointsRequired) {
      setLoyaltyPoints(loyaltyPoints - reward.pointsRequired);
      const newBalance = walletBalance + reward.value;
      setWalletBalance(newBalance);
      
      const newTransaction: WalletTransaction = {
        id: `TXN-${Math.floor(Math.random() * 1000000)}`,
        type: "credit",
        amount: reward.value,
        description: `Loyalty reward: ${reward.title}`,
        category: "Loyalty",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        balanceAfter: newBalance,
        paymentMethod: "Loyalty Points",
      };
      
      setTransactions([newTransaction, ...transactions]);
      setShowRewards(false);
    }
  };

  const handleSendMoney = (phone: string, amount: number, note: string) => {
    if (amount <= walletBalance) {
      const newBalance = walletBalance - amount;
      setWalletBalance(newBalance);
      
      const newTransaction: WalletTransaction = {
        id: `TXN-${Math.floor(Math.random() * 1000000)}`,
        type: "debit",
        amount,
        description: `Money sent to ${phone}${note ? ` - ${note}` : ''}`,
        category: "Transfers",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        balanceAfter: newBalance,
        paymentMethod: "DineWallet",
      };
      
      setTransactions([newTransaction, ...transactions]);
      setShowSendMoney(false);
    }
  };

  const handleViewTransaction = (transaction: WalletTransaction) => {
    setSelectedTransaction(transaction);
    setShowTransactionDetails(true);
  };

  const filteredTransactions = transactions.filter(t => 
    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.restaurantName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 px-4 pt-12 pb-8 rounded-b-3xl">
        <h1 className="text-2xl font-bold text-white mb-1">DineWallet</h1>
        <p className="text-white/90 text-sm mb-6">Your digital dining wallet</p>

        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-white">
          <p className="text-sm text-white/80 mb-1">Available Balance</p>
          <p className="text-4xl font-bold mb-4 flex items-center gap-2">
            <AEDIcon className="size-8 opacity-60" /> {walletBalance.toFixed(2)}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button 
              onClick={() => setShowAddMoneyModal(true)}
              className="bg-white text-purple-600 py-3 rounded-xl font-semibold text-sm hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="size-4" />
              Add
            </button>
            <button 
              onClick={() => setShowSendMoney(true)}
              className="bg-white/20 backdrop-blur-sm text-inherit py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="size-4" />
              Send
            </button>
            <button 
              onClick={onShowQR}
              className="bg-white/20 backdrop-blur-sm text-inherit py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
            >
              <QrCode className="size-4" />
              QR
            </button>
          </div>
        </div>
      </div>

      {/* Loyalty Points Card */}
      <div className="px-4 -mt-6 mb-4">
        <button 
          onClick={() => setShowRewards(true)}
          className="w-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="size-5" />
              <span className="font-semibold">Loyalty Points</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{loyaltyPoints}</span>
              <ChevronRight className="size-5" />
            </div>
          </div>
          <div className="bg-white/20 rounded-full h-2 mb-2">
            <div
              className="bg-white rounded-full h-2"
              style={{ width: `${(loyaltyPoints % 500) / 5}%` }}
            ></div>
          </div>
          <p className="text-xs text-white/80 text-left">
            {500 - (loyaltyPoints % 500)} points to next reward • Tap to redeem
          </p>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-4 gap-3">
          <button 
            onClick={() => setShowAutoReload(true)}
            className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2"
          >
            <div className="bg-blue-100 p-2.5 rounded-xl">
              <RefreshCw className="size-4 text-blue-600" />
            </div>
            <span className="text-[10px] font-medium text-gray-700 text-center">Auto Reload</span>
          </button>
          <button 
            onClick={() => setShowRewards(true)}
            className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2"
          >
            <div className="bg-green-100 p-2.5 rounded-xl">
              <Gift className="size-4 text-green-600" />
            </div>
            <span className="text-[10px] font-medium text-gray-700 text-center">Rewards</span>
          </button>
          <button 
            onClick={() => setShowOffers(true)}
            className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2"
          >
            <div className="bg-purple-100 p-2.5 rounded-xl">
              <Receipt className="size-4 text-purple-600" />
            </div>
            <span className="text-[10px] font-medium text-gray-700 text-center">Offers</span>
          </button>
          <button 
            onClick={() => setShowFilter(true)}
            className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2"
          >
            <div className="bg-orange-100 p-2.5 rounded-xl">
              <Filter className="size-4 text-orange-600" />
            </div>
            <span className="text-[10px] font-medium text-gray-700 text-center">Filter</span>
          </button>
        </div>
      </div>

      {/* Transactions */}
      <div className="flex-1 bg-white px-4 py-4 rounded-t-3xl overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Transactions</h2>
          <span className="text-sm text-gray-500">{filteredTransactions.length} total</span>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 focus:border-[#F59E0B] text-sm"
          />
        </div>

        <div className="space-y-3">
          {filteredTransactions.map((transaction) => (
            <button
              key={transaction.id}
              onClick={() => handleViewTransaction(transaction)}
              className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div
                className={`p-2 rounded-xl ${
                  transaction.type === "credit" ? "bg-green-100" : "bg-red-100"
                }`}
              >
                {transaction.type === "credit" ? (
                  <ArrowRight className="size-5 text-green-600 rotate-[-135deg]" />
                ) : (
                  <ArrowRight className="size-5 text-red-600 rotate-45" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <h3 className="font-semibold text-sm text-gray-900 truncate">
                  {transaction.description}
                </h3>
                {transaction.restaurantName && (
                  <p className="text-xs text-gray-500">{transaction.restaurantName}</p>
                )}
                <p className="text-xs text-gray-400">{transaction.date} • {transaction.time}</p>
              </div>
              <p
                className={`font-bold flex items-center gap-0.5 ${
                  transaction.type === "credit" ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.type === "credit" ? "+" : "-"}
                <AEDIcon className="size-3.5" />
                {transaction.amount.toFixed(2)}
              </p>
            </button>
          ))}
          
          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <Receipt className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No transactions found</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddMoneyModal && (
        <AddMoneyWalletModal
          currentBalance={walletBalance}
          onClose={() => setShowAddMoneyModal(false)}
          onSuccess={handleAddMoney}
        />
      )}
      {showTransactionDetails && selectedTransaction && (
        <TransactionDetailsModal
          transaction={selectedTransaction}
          onClose={() => setShowTransactionDetails(false)}
        />
      )}
      {showRewards && (
        <LoyaltyRewardsModal
          currentPoints={loyaltyPoints}
          onClose={() => setShowRewards(false)}
          onRedeem={handleRedeemReward}
        />
      )}
      {showSendMoney && (
        <SendMoneyModal
          currentBalance={walletBalance}
          onClose={() => setShowSendMoney(false)}
          onSend={handleSendMoney}
        />
      )}
      {showAutoReload && (
        <AutoReloadModal
          onClose={() => setShowAutoReload(false)}
          onSave={(settings) => {
            console.log("Auto-reload settings:", settings);
            setShowAutoReload(false);
          }}
        />
      )}
      {showFilter && (
        <FilterTransactionsModal
          onClose={() => setShowFilter(false)}
          onApply={(filters) => {
            console.log("Applied filters:", filters);
            setShowFilter(false);
          }}
        />
      )}
      {showOffers && (
        <ExclusiveOffersModal
          onClose={() => setShowOffers(false)}
          onClaimOffer={(offer) => {
            console.log("Claimed offer:", offer);
            setShowOffers(false);
          }}
        />
      )}
    </div>
  );
}

function ProfileScreen({ onShowQR }: { onShowQR: () => void }) {
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddresses, setShowAddresses] = useState(false);
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAddToWallet, setShowAddToWallet] = useState(false);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="size-20 rounded-full overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcwNzQxNDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt={CUSTOMER_NAME}
              className="size-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-gray-900">{CUSTOMER_NAME}</h1>
            <p className="text-sm text-gray-500">{CUSTOMER_EMAIL}</p>
            <p className="text-xs text-gray-400">{CUSTOMER_PHONE}</p>
          </div>
          <button
            onClick={onShowQR}
            className="p-2 bg-[#F59E0B] text-dd-navy rounded-xl hover:bg-[#D97706] transition-colors"
          >
            <QrCode className="size-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-gray-900">24</p>
            <p className="text-xs text-gray-500">Orders</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-gray-900">450</p>
            <p className="text-xs text-gray-500">Points</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-gray-900">Gold</p>
            <p className="text-xs text-gray-500">Tier</p>
          </div>
        </div>
      </div>

      {/* Add to Wallet Button */}
      <div className="px-4 py-3">
        <button 
          onClick={() => setShowAddToWallet(true)}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 font-semibold"
        >
          <Wallet className="size-5" />
          <span>Add DineWallet to Apple/Samsung Pay</span>
          <ChevronRight className="size-5" />
        </button>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <button onClick={() => setShowEditProfile(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <User className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Edit Profile</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowAddresses(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <MapPin className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Saved Addresses</span>
          <span className="bg-[#F59E0B] text-dd-navy text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">3</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowPaymentMethods(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <CreditCard className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Payment Methods</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowFavorites(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <Heart className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Favorite Restaurants</span>
          <span className="bg-[#F59E0B] text-dd-navy text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">8</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowRewards(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <Gift className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Rewards & Offers</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowNotifications(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <Bell className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Notifications</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowOrderHistory(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <History className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Order History</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowSettings(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <Settings className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Settings</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
        <button onClick={() => setShowHelp(true)} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <Info className="size-5 text-gray-600" />
          <span className="flex-1 text-left font-medium text-gray-900">Help & Support</span>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <div className="pt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow text-red-600">
            <LogOut className="size-5" />
            <span className="font-semibold">Logout</span>
          </button>
        </div>

        <div className="text-center py-6 text-xs text-gray-400">
          <p>DashDine Customer App</p>
          <p>Version 1.0.0</p>
        </div>
      </div>

      {/* Modals */}
      {showEditProfile && <EditProfileModal onClose={() => setShowEditProfile(false)} />}
      {showAddresses && <SavedAddressesModal onClose={() => setShowAddresses(false)} />}
      {showPaymentMethods && <PaymentMethodsModal onClose={() => setShowPaymentMethods(false)} />}
      {showFavorites && <FavoriteRestaurantsModal onClose={() => setShowFavorites(false)} />}
      {showRewards && <RewardsOffersModal onClose={() => setShowRewards(false)} />}
      {showNotifications && <NotificationsModal onClose={() => setShowNotifications(false)} />}
      {showOrderHistory && <OrderHistoryModal onClose={() => setShowOrderHistory(false)} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showHelp && <HelpSupportModal onClose={() => setShowHelp(false)} />}
      {showAddToWallet && <AddToWalletModal onClose={() => setShowAddToWallet(false)} />}
    </div>
  );
}

function QRModal({ 
  onClose, 
  customerId, 
  customerName,
  onCopy,
  copied 
}: { 
  onClose: () => void; 
  customerId: string; 
  customerName: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-sm w-full max-h-full overflow-y-auto p-6 animate-slide-up shadow-2xl">
          <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
            <h2 className="text-xl font-bold text-gray-900 min-w-0">Customer QR Code</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0">
              <X className="size-5 text-gray-600" />
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#F59E0B] to-[#F97316] rounded-2xl p-6 text-white mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-12 rounded-full overflow-hidden border-2 border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcwNzQxNDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt={customerName}
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-lg">{customerName}</p>
                <p className="text-sm text-white/90">{CUSTOMER_EMAIL}</p>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="bg-white rounded-xl p-6 mb-4">
              <div className="bg-gray-900 aspect-square rounded-lg flex items-center justify-center">
                <div className="grid grid-cols-8 gap-1">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`size-2 rounded-sm ${Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
              <p className="text-xs text-white/80 mb-1">Customer ID</p>
              <p className="font-mono text-lg font-bold tracking-wider">{customerId}</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 text-center mb-4">
            Show this QR code at the counter to link your order in ServePOS
          </p>

          <button
            onClick={onCopy}
            className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <CheckCircle2 className="size-5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="size-5" />
                <span>Copy Customer ID</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}

function AddMoneyModal({ onClose }: { onClose: () => void }) {
  const [amount, setAmount] = useState("100");
  const quickAmounts = [50, 100, 200, 500];

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-sm w-full max-h-full overflow-y-auto p-6 animate-slide-up shadow-2xl">
          <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
            <h2 className="text-xl font-bold text-gray-900 min-w-0">Add Money</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0">
              <X className="size-5 text-gray-600" />
            </button>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
            <div className="relative">
              <AEDIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] text-lg font-semibold"
                placeholder="Enter amount"
              />
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Quick Add</p>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt.toString())}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-colors ${
                    amount === amt.toString()
                      ? "bg-[#F59E0B] text-dd-navy"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <AEDIcon className="size-3 inline mr-0.5" /> {amt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2">
              <CreditCard className="size-5" />
              <span>Add via Card</span>
            </button>
            <button className="w-full border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Other Payment Methods
            </button>
          </div>
        </div>
      </div>
    </>
  );
}