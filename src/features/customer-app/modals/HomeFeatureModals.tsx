import { useState } from "react";
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Users,
  Check,
  ChevronRight,
  Search,
  Star,
  Utensils,
  Package,
  Navigation,
  ShoppingBag,
  CreditCard,
  Wallet,
  Home,
  CheckCircle2,
  Tag,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";
import DirhamCurrencySymbolBlack from "@/components/shared/DirhamCurrencySymbolBlack1";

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

// Order Type Selection Modal
export function OrderTypeModal({ 
  restaurant, 
  onClose, 
  onSelectType 
}: { 
  restaurant: Restaurant; 
  onClose: () => void;
  onSelectType: (type: "dine-in" | "delivery" | "pickup") => void;
}) {
  return (
    <ModalWrapper onClose={onClose} title="Select Order Type">
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-orange-400 to-pink-400 rounded-2xl p-4 text-white mb-6">
          <div className="flex items-center gap-3">
            <div className="size-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Utensils className="size-8 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg">{restaurant.name}</h3>
              <p className="text-sm text-white/90">{restaurant.cuisine.join(" • ")}</p>
              <div className="flex items-center gap-2 mt-1">
                <Star className="size-3 fill-white text-white" />
                <span className="text-sm">{restaurant.rating}</span>
                <span className="text-sm text-white/80">({restaurant.reviews})</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onSelectType("dine-in")}
          className="w-full bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#F59E0B] hover:bg-orange-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-emerald-100 p-4 rounded-xl group-hover:bg-emerald-500 transition-colors">
              <Utensils className="size-6 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <h3 className="font-bold text-gray-900 mb-1">Dine In</h3>
              <p className="text-sm text-gray-600">Order at the restaurant</p>
            </div>
            <ChevronRight className="size-5 text-gray-400 group-hover:text-[#F59E0B]" />
          </div>
        </button>

        <button 
          onClick={() => onSelectType("delivery")}
          className="w-full bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#F59E0B] hover:bg-orange-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-xl group-hover:bg-blue-500 transition-colors">
              <Package className="size-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <h3 className="font-bold text-gray-900 mb-1">Delivery</h3>
              <p className="text-sm text-gray-600">{restaurant.deliveryTime} • <AEDIcon className="size-3 inline" /> {restaurant.deliveryFee} fee</p>
            </div>
            <ChevronRight className="size-5 text-gray-400 group-hover:text-[#F59E0B]" />
          </div>
        </button>

        <button 
          onClick={() => onSelectType("pickup")}
          className="w-full bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#F59E0B] hover:bg-orange-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-4 rounded-xl group-hover:bg-purple-500 transition-colors">
              <Navigation className="size-6 text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <h3 className="font-bold text-gray-900 mb-1">Pickup</h3>
              <p className="text-sm text-gray-600">Ready in 15-20 minutes</p>
            </div>
            <ChevronRight className="size-5 text-gray-400 group-hover:text-[#F59E0B]" />
          </div>
        </button>
      </div>
    </ModalWrapper>
  );
}

// Table Reservation Modal
export function TableReservationModal({ 
  restaurant, 
  onClose,
  onConfirm
}: { 
  restaurant: Restaurant; 
  onClose: () => void;
  onConfirm: (reservation: any) => void;
}) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [specialRequest, setSpecialRequest] = useState("");

  // Generate available time slots
  const timeSlots = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
  ];

  const handleConfirm = () => {
    if (date && time) {
      onConfirm({
        restaurant: restaurant.name,
        date,
        time,
        guests,
        specialRequest,
      });
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Reserve a Table">
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl p-4 text-white mb-4">
          <div className="flex items-center gap-3">
            <div className="size-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Utensils className="size-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold">{restaurant.name}</h3>
              <p className="text-sm text-white/90">{restaurant.cuisine.join(" • ")}</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
          <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                onClick={() => setTime(slot)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  time === slot
                    ? "bg-[#F59E0B] text-dd-navy"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
          <div className="flex items-center justify-between bg-gray-100 rounded-xl p-4">
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="p-2 bg-white rounded-lg hover:bg-gray-50"
            >
              <Minus className="size-4 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Users className="size-5 text-gray-600" />
              <span className="text-2xl font-bold text-gray-900">{guests}</span>
              <span className="text-sm text-gray-600">guests</span>
            </div>
            <button
              onClick={() => setGuests(Math.min(12, guests + 1))}
              className="p-2 bg-white rounded-lg hover:bg-gray-50"
            >
              <Plus className="size-4 text-gray-600" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
          <textarea
            value={specialRequest}
            onChange={(e) => setSpecialRequest(e.target.value)}
            placeholder="E.g., Window seat, birthday celebration, dietary requirements..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] min-h-20 resize-none"
          />
        </div>

        <button
          onClick={handleConfirm}
          disabled={!date || !time}
          className="w-full bg-[#F59E0B] text-dd-navy py-4 rounded-xl font-bold hover:bg-[#D97706] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Confirm Reservation
        </button>
      </div>
    </ModalWrapper>
  );
}

// Reservation Confirmation Modal
export function ReservationConfirmationModal({ 
  reservation, 
  onClose 
}: { 
  reservation: any; 
  onClose: () => void;
}) {
  return (
    <ModalWrapper onClose={onClose} title="Reservation Confirmed!">
      <div className="text-center space-y-6">
        <div className="bg-green-100 size-20 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="size-10 text-green-600" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Reservation Confirmed!</h3>
          <p className="text-gray-600">Your table is reserved at</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6">
          <h4 className="font-bold text-lg text-gray-900 mb-4">{reservation.restaurant}</h4>
          
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Calendar className="size-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="font-semibold text-gray-900">{new Date(reservation.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Clock className="size-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Time</p>
                <p className="font-semibold text-gray-900">{reservation.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Users className="size-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Guests</p>
                <p className="font-semibold text-gray-900">{reservation.guests} people</p>
              </div>
            </div>

            {reservation.specialRequest && (
              <div className="flex items-start gap-3 pt-2 border-t border-purple-200">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Tag className="size-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Special Request</p>
                  <p className="text-sm text-gray-700">{reservation.specialRequest}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            📧 Confirmation email sent to your registered email address
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors"
        >
          Done
        </button>
      </div>
    </ModalWrapper>
  );
}

// Search Modal
export function SearchModal({ 
  onClose,
  onSelectRestaurant 
}: { 
  onClose: () => void;
  onSelectRestaurant: (id: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"restaurants" | "dishes">("restaurants");

  const mockRestaurants = [
    { id: "1", name: "The Gourmet Kitchen", cuisine: "Italian, Continental", rating: 4.5, reviews: 1250 },
    { id: "2", name: "Spice Garden", cuisine: "Indian, Chinese", rating: 4.7, reviews: 890 },
    { id: "3", name: "Burger Station", cuisine: "American, Fast Food", rating: 4.3, reviews: 2100 },
    { id: "4", name: "Sushi Haven", cuisine: "Japanese, Asian", rating: 4.6, reviews: 680 },
  ];

  const mockDishes = [
    { id: "1", name: "Margherita Pizza", restaurant: "The Gourmet Kitchen", price: 47.75, rating: 4.5, isVeg: true },
    { id: "2", name: "Chicken Tikka Masala", restaurant: "Spice Garden", price: 58.75, rating: 4.7, isVeg: false },
    { id: "3", name: "Classic Burger", restaurant: "Burger Station", price: 35.50, rating: 4.4, isVeg: false },
    { id: "4", name: "California Roll", restaurant: "Sushi Haven", price: 42.00, rating: 4.6, isVeg: true },
  ];

  const filteredRestaurants = mockRestaurants.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDishes = mockDishes.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0">
        <div className="bg-white w-full h-full max-w-md mx-auto flex flex-col shadow-2xl">
          {/* Header */}
          <div className="bg-[#F59E0B] px-4 pt-6 pb-4 flex-shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <ArrowLeft className="size-5 text-white" />
              </button>
              <h2 className="text-xl font-bold text-white">Search</h2>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants or dishes..."
                autoFocus
                className="w-full pl-12 pr-4 py-3 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white border-b border-gray-200 px-4 flex gap-4 flex-shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab("restaurants")}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 border-b-2 font-medium transition-colors ${
                activeTab === "restaurants"
                  ? "border-[#F59E0B] text-[#F59E0B]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Restaurants ({filteredRestaurants.length})
            </button>
            <button
              onClick={() => setActiveTab("dishes")}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-3 border-b-2 font-medium transition-colors ${
                activeTab === "dishes"
                  ? "border-[#F59E0B] text-[#F59E0B]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Dishes ({filteredDishes.length})
            </button>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === "restaurants" && (
              <div className="space-y-3">
                {filteredRestaurants.map((restaurant) => (
                  <button
                    key={restaurant.id}
                    onClick={() => {
                      onSelectRestaurant(restaurant.id);
                      onClose();
                    }}
                    className="w-full bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow text-left"
                  >
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Utensils className="size-8 text-white/30" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 mb-1">{restaurant.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine}</p>
                        <div className="flex items-center gap-2">
                          <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
                          <span className="text-sm font-medium text-gray-900">{restaurant.rating}</span>
                          <span className="text-sm text-gray-500">({restaurant.reviews})</span>
                        </div>
                      </div>
                      <ChevronRight className="size-5 text-gray-400" />
                    </div>
                  </button>
                ))}

                {filteredRestaurants.length === 0 && searchQuery && (
                  <div className="text-center py-16">
                    <Search className="size-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No restaurants found</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "dishes" && (
              <div className="space-y-3">
                {filteredDishes.map((dish) => (
                  <button
                    key={dish.id}
                    className="w-full bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow text-left"
                  >
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-pink-300 rounded-xl flex items-center justify-center flex-shrink-0 relative">
                        <Utensils className="size-8 text-white/30" />
                        {dish.isVeg && (
                          <div className="absolute top-1 left-1 size-4 border-2 border-green-600 rounded flex items-center justify-center">
                            <div className="size-1.5 bg-green-600 rounded-full"></div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 mb-1">{dish.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">{dish.restaurant}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
                            <span className="text-sm font-medium text-gray-900">{dish.rating}</span>
                          </div>
                          <p className="font-bold text-[#F59E0B] flex items-center gap-1">
                            <AEDIcon className="size-3" /> {dish.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}

                {filteredDishes.length === 0 && searchQuery && (
                  <div className="text-center py-16">
                    <Search className="size-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No dishes found</p>
                  </div>
                )}
              </div>
            )}

            {!searchQuery && (
              <div className="text-center py-16">
                <Search className="size-16 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Start typing to search</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Checkout Modal
export function CheckoutModal({ 
  items,
  orderType,
  restaurant,
  onClose,
  onConfirm 
}: { 
  items: { item: MenuItem; quantity: number }[];
  orderType: "dine-in" | "delivery" | "pickup";
  restaurant: Restaurant;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "card">("wallet");
  const [deliveryAddress, setDeliveryAddress] = useState("Dubai Marina, Tower 3, Apt 1205");

  const subtotal = items.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const deliveryFee = orderType === "delivery" ? restaurant.deliveryFee : 0;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryFee + tax;

  return (
    <ModalWrapper onClose={onClose} title="Checkout">
      <div className="space-y-4">
        {/* Order Type Badge */}
        <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-white py-3 rounded-xl">
          {orderType === "dine-in" && <Utensils className="size-5" />}
          {orderType === "delivery" && <Package className="size-5" />}
          {orderType === "pickup" && <Navigation className="size-5" />}
          <span className="font-semibold capitalize">{orderType} Order</span>
        </div>

        {/* Delivery Address (only for delivery) */}
        {orderType === "delivery" && (
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <MapPin className="size-5 text-[#F59E0B] mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 mb-1">Delivery Address</p>
                <p className="text-sm text-gray-900">{deliveryAddress}</p>
              </div>
              <button className="text-[#F59E0B] text-sm font-semibold">Change</button>
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.item.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{item.quantity}x {item.item.name}</span>
                <span className="font-semibold flex items-center gap-1">
                  <AEDIcon className="size-3" /> {(item.item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Details */}
        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3" /> {subtotal.toFixed(2)}
            </span>
          </div>
          {deliveryFee > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="font-semibold flex items-center gap-1">
                <AEDIcon className="size-3" /> {deliveryFee.toFixed(2)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (5%)</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3" /> {tax.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-200">
            <span>Total</span>
            <span className="text-[#F59E0B] flex items-center gap-1">
              <AEDIcon className="size-4" /> {total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Payment Method</h3>
          <div className="space-y-2">
            <button
              onClick={() => setPaymentMethod("wallet")}
              className={`w-full border-2 rounded-xl p-4 transition-all ${
                paymentMethod === "wallet"
                  ? "border-[#F59E0B] bg-orange-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                  <Wallet className="size-5 text-white" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="font-semibold text-gray-900">DineWallet</p>
                  <p className="text-sm text-gray-600">Balance: <AEDIcon className="size-3 inline" /> 460.85</p>
                </div>
                {paymentMethod === "wallet" && (
                  <CheckCircle2 className="size-5 text-[#F59E0B]" />
                )}
              </div>
            </button>

            <button
              onClick={() => setPaymentMethod("card")}
              className={`w-full border-2 rounded-xl p-4 transition-all ${
                paymentMethod === "card"
                  ? "border-[#F59E0B] bg-orange-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gray-900 p-2 rounded-lg">
                  <CreditCard className="size-5 text-white" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                  <p className="text-sm text-gray-600">Visa •••• 4242</p>
                </div>
                {paymentMethod === "card" && (
                  <CheckCircle2 className="size-5 text-[#F59E0B]" />
                )}
              </div>
            </button>
          </div>
        </div>

        <button
          onClick={onConfirm}
          className="w-full bg-[#F59E0B] text-dd-navy py-4 rounded-xl font-bold hover:bg-[#D97706] transition-colors"
        >
          Place Order • <AEDIcon className="size-4 inline" /> {total.toFixed(2)}
        </button>
      </div>
    </ModalWrapper>
  );
}

// Order Confirmation Modal
export function OrderConfirmationModal({ 
  orderType,
  onClose 
}: { 
  orderType: "dine-in" | "delivery" | "pickup";
  onClose: () => void;
}) {
  const getOrderTypeText = () => {
    switch(orderType) {
      case "dine-in": return "Your dine-in order has been placed!";
      case "delivery": return "Your delivery order is confirmed!";
      case "pickup": return "Your pickup order is ready soon!";
    }
  };

  const getEstimatedTime = () => {
    switch(orderType) {
      case "dine-in": return "15-20 minutes";
      case "delivery": return "25-30 minutes";
      case "pickup": return "15-20 minutes";
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Order Confirmed!">
      <div className="text-center space-y-6">
        <div className="bg-green-100 size-20 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="size-10 text-green-600" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Order Placed!</h3>
          <p className="text-gray-600">{getOrderTypeText()}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-pink-50 border-2 border-orange-200 rounded-2xl p-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="size-6 text-[#F59E0B]" />
            <div>
              <p className="text-sm text-gray-600">Estimated Time</p>
              <p className="text-2xl font-bold text-gray-900">{getEstimatedTime()}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Order ID</p>
            <p className="font-mono text-lg font-bold text-gray-900">ORD-{Math.floor(Math.random() * 100000)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <button
            onClick={onClose}
            className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors"
          >
            Track Order
          </button>
          <button
            onClick={onClose}
            className="w-full border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Helper Components
function ModalWrapper({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-sm w-full max-h-[85vh] flex flex-col animate-slide-up shadow-2xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200 gap-x-4 gap-y-2">
            <h2 className="text-xl font-bold text-gray-900 min-w-0">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0">
              <X className="size-5 text-gray-600" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}