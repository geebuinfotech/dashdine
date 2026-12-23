import { useState } from "react";
import {
  X,
  Edit,
  Trash2,
  Save,
  Plus,
  Camera,
  Phone,
  Mail,
  MapPin,
  Building,
  Calendar,
  CreditCard,
  Check,
  Heart,
  Gift,
  Bell,
  History,
  Settings,
  Info,
  ChevronRight,
  Star,
  Utensils,
  CheckCircle2,
  Tag,
  Award,
  Clock,
  Package,
  Copy,
  Wallet,
  QrCode,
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

const CUSTOMER_NAME = "Zoe Christos";
const CUSTOMER_EMAIL = "zoe.christos@dashdine.app";
const CUSTOMER_PHONE = "+971 50 789 1234";
const CUSTOMER_ID = "CUST-ZC-2024-001";

// Edit Profile Modal
export function EditProfileModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState(CUSTOMER_NAME);
  const [email, setEmail] = useState(CUSTOMER_EMAIL);
  const [phone, setPhone] = useState(CUSTOMER_PHONE);
  const [dateOfBirth, setDateOfBirth] = useState("1992-05-15");

  return (
    <ModalWrapper onClose={onClose} title="Edit Profile">
      <div className="space-y-4">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="size-24 rounded-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcwNzQxNDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Profile"
                className="size-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-[#F59E0B] p-2 rounded-full text-dd-navy shadow-lg hover:bg-[#D97706]">
              <Camera className="size-4" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <button className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2">
          <Save className="size-5" />
          Save Changes
        </button>
      </div>
    </ModalWrapper>
  );
}

// Saved Addresses Modal
export function SavedAddressesModal({ onClose }: { onClose: () => void }) {
  const addresses = [
    { id: "1", label: "Home", address: "Dubai Marina, Tower 3, Apt 1205", isDefault: true },
    { id: "2", label: "Office", address: "Business Bay, Bay Square, Office 402", isDefault: false },
    { id: "3", label: "Other", address: "Downtown Dubai, Burj Khalifa District", isDefault: false },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Saved Addresses">
      <div className="space-y-3">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-gray-50 p-4 rounded-xl">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <MapPin className="size-5 text-[#F59E0B]" />
                <span className="font-semibold text-gray-900">{addr.label}</span>
                {addr.isDefault && (
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                    Default
                  </span>
                )}
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 hover:bg-white rounded-lg transition-colors">
                  <Edit className="size-4 text-gray-600" />
                </button>
                <button className="p-1.5 hover:bg-white rounded-lg transition-colors">
                  <Trash2 className="size-4 text-red-500" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 ml-7">{addr.address}</p>
          </div>
        ))}

        <button className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2 mt-4">
          <Plus className="size-5" />
          Add New Address
        </button>
      </div>
    </ModalWrapper>
  );
}

// Payment Methods Modal
export function PaymentMethodsModal({ onClose }: { onClose: () => void }) {
  const cards = [
    { id: "1", type: "Visa", last4: "4242", expiry: "12/26", isDefault: true },
    { id: "2", type: "Mastercard", last4: "8888", expiry: "09/27", isDefault: false },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Payment Methods">
      <div className="space-y-3">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-xl text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Wallet className="size-5" />
              <span className="font-semibold">DineWallet</span>
            </div>
            <span className="text-2xl font-bold flex items-center gap-1">
              <AEDIcon className="size-6 opacity-70" /> 460.85
            </span>
          </div>
          <p className="text-xs text-white/80">Your primary payment method</p>
        </div>

        {cards.map((card) => (
          <div key={card.id} className="bg-gray-50 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="bg-gray-900 p-2 rounded-lg">
                  <CreditCard className="size-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{card.type}</span>
                    {card.isDefault && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">•••• {card.last4}</p>
                  <p className="text-xs text-gray-400">Expires {card.expiry}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 hover:bg-white rounded-lg transition-colors">
                  <Trash2 className="size-4 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}

        <button className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2 mt-4">
          <Plus className="size-5" />
          Add New Card
        </button>
      </div>
    </ModalWrapper>
  );
}

// Favorite Restaurants Modal
export function FavoriteRestaurantsModal({ onClose }: { onClose: () => void }) {
  const favorites = [
    { id: "1", name: "The Gourmet Kitchen", cuisine: "Italian, Continental", rating: 4.5, orders: 12 },
    { id: "2", name: "Spice Garden", cuisine: "Indian, Chinese", rating: 4.7, orders: 8 },
    { id: "3", name: "Burger Station", cuisine: "American, Fast Food", rating: 4.3, orders: 15 },
    { id: "4", name: "Sushi Haven", cuisine: "Japanese, Asian", rating: 4.6, orders: 6 },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Favorite Restaurants">
      <div className="space-y-3">
        {favorites.map((restaurant) => (
          <div key={restaurant.id} className="bg-white border border-gray-200 rounded-xl p-3 hover:shadow-md transition-shadow">
            <div className="flex gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <Utensils className="size-8 text-white/30" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
                  <h3 className="font-bold text-gray-900 min-w-0">{restaurant.name}</h3>
                  <button className="p-1 flex-shrink-0">
                    <Heart className="size-5 fill-red-500 text-red-500" />
                  </button>
                </div>
                <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine}</p>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" />
                    <span>{restaurant.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{restaurant.orders} orders</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ModalWrapper>
  );
}

// Rewards & Offers Modal
export function RewardsOffersModal({ onClose }: { onClose: () => void }) {
  const rewards = [
    { id: "1", title: "30% OFF on Your Next Order", code: "WELCOME30", expiry: "Valid till Mar 31", type: "discount" },
    { id: "2", title: "Free Delivery on Orders Above AED 50", code: "FREEDEL", expiry: "Valid till Feb 28", type: "delivery" },
    { id: "3", title: "Buy 1 Get 1 Free - Desserts", code: "BOGO1", expiry: "Valid till Mar 15", type: "offer" },
    { id: "4", title: "AED 25 Cashback on First Order", code: "FIRST25", expiry: "Valid for 7 days", type: "cashback" },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Rewards & Offers">
      <div className="space-y-3">
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-xl p-5 text-white mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="size-6" />
              <span className="font-bold text-lg">Loyalty Points</span>
            </div>
            <span className="text-3xl font-bold">450</span>
          </div>
          <div className="bg-white/20 rounded-full h-2 mb-2">
            <div className="bg-white rounded-full h-2 w-[90%]"></div>
          </div>
          <p className="text-sm text-white/90">50 points to next reward</p>
        </div>

        {rewards.map((reward) => (
          <div key={reward.id} className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1">{reward.title}</h3>
                <p className="text-xs text-gray-600 mb-2">{reward.expiry}</p>
              </div>
              <div className={`p-2 rounded-lg ${
                reward.type === 'discount' ? 'bg-purple-100' :
                reward.type === 'delivery' ? 'bg-blue-100' :
                reward.type === 'offer' ? 'bg-pink-100' :
                'bg-green-100'
              }`}>
                <Gift className={`size-5 ${
                  reward.type === 'discount' ? 'text-purple-600' :
                  reward.type === 'delivery' ? 'text-blue-600' :
                  reward.type === 'offer' ? 'text-pink-600' :
                  'text-green-600'
                }`} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white border-2 border-dashed border-purple-300 rounded-lg px-3 py-2 min-w-0">
                <code className="text-sm font-bold text-purple-600">{reward.code}</code>
              </div>
              <button className="bg-[#F59E0B] text-dd-navy px-4 py-2 rounded-lg font-semibold hover:bg-[#D97706] transition-colors">
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>
    </ModalWrapper>
  );
}

// Notifications Modal
export function NotificationsModal({ onClose }: { onClose: () => void }) {
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [offers, setOffers] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);

  return (
    <ModalWrapper onClose={onClose} title="Notification Settings">
      <div className="space-y-4">
        <ToggleSetting
          label="Order Updates"
          description="Get notified about your order status"
          enabled={orderUpdates}
          onChange={setOrderUpdates}
        />
        <ToggleSetting
          label="Offers & Promotions"
          description="Receive exclusive deals and offers"
          enabled={offers}
          onChange={setOffers}
        />
        <ToggleSetting
          label="Newsletter"
          description="Weekly updates and food recommendations"
          enabled={newsletter}
          onChange={setNewsletter}
        />
        <ToggleSetting
          label="Push Notifications"
          description="Enable push notifications on your device"
          enabled={pushNotif}
          onChange={setPushNotif}
        />

        <button className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors mt-6">
          Save Preferences
        </button>
      </div>
    </ModalWrapper>
  );
}

// Order History Modal
export function OrderHistoryModal({ onClose }: { onClose: () => void }) {
  const orders = [
    { id: "ORD-12345", restaurant: "The Gourmet Kitchen", items: 3, total: 167.35, status: "delivered", date: "Today, 2:30 PM" },
    { id: "ORD-12344", restaurant: "Spice Garden", items: 2, total: 117.6, status: "delivered", date: "Yesterday, 7:15 PM" },
    { id: "ORD-12343", restaurant: "Burger Station", items: 4, total: 235.8, status: "delivered", date: "Feb 20, 6:45 PM" },
    { id: "ORD-12342", restaurant: "Sushi Haven", items: 2, total: 198.5, status: "delivered", date: "Feb 18, 8:20 PM" },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Order History">
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">{order.id}</p>
                <h3 className="font-bold text-gray-900">{order.restaurant}</h3>
              </div>
              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <Check className="size-3" />
                Delivered
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <span>{order.items} items</span>
              <span>•</span>
              <span className="font-semibold text-gray-900 flex items-center gap-1">
                <AEDIcon className="size-3" /> {order.total.toFixed(2)}
              </span>
              <span>•</span>
              <span className="text-xs">{order.date}</span>
            </div>
            <div className="flex gap-2 max-sm:flex-wrap">
              <button className="flex-1 border border-[#F59E0B] text-[#F59E0B] py-2 rounded-lg text-sm font-semibold hover:bg-[#FEF3C7] transition-colors whitespace-nowrap">
                Reorder
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </ModalWrapper>
  );
}

// Settings Modal
export function SettingsModal({ onClose }: { onClose: () => void }) {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("AED");

  return (
    <ModalWrapper onClose={onClose} title="Settings">
      <div className="space-y-4">
        <ToggleSetting
          label="Dark Mode"
          description="Switch to dark theme"
          enabled={darkMode}
          onChange={setDarkMode}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          >
            <option>English</option>
            <option>Arabic</option>
            <option>Hindi</option>
            <option>Urdu</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          >
            <option>AED (UAE Dirham)</option>
            <option>USD (US Dollar)</option>
            <option>EUR (Euro)</option>
          </select>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-between">
            <span className="text-gray-700">Privacy Policy</span>
            <ChevronRight className="size-5 text-gray-400" />
          </button>
          <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-between">
            <span className="text-gray-700">Terms of Service</span>
            <ChevronRight className="size-5 text-gray-400" />
          </button>
          <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-between">
            <span className="text-gray-700">About DashDine</span>
            <ChevronRight className="size-5 text-gray-400" />
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Help & Support Modal
export function HelpSupportModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalWrapper onClose={onClose} title="Help & Support">
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-xl p-5 text-white">
          <h3 className="font-bold text-lg mb-2">Need Help?</h3>
          <p className="text-sm text-white/90 mb-4">Our support team is available 24/7</p>
          <div className="flex gap-3 max-sm:flex-wrap">
            <button className="flex-1 bg-white text-[#F59E0B] py-2 rounded-lg font-semibold hover:bg-white/90 transition-colors whitespace-nowrap">
              Chat Now
            </button>
            <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
              <Phone className="size-5" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900 mb-3">Frequently Asked Questions</h3>
          
          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
            <button className="w-full text-left flex items-center justify-between">
              <span className="font-medium text-gray-900">How do I track my order?</span>
              <ChevronRight className="size-5 text-gray-400" />
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
            <button className="w-full text-left flex items-center justify-between">
              <span className="font-medium text-gray-900">How do I add money to DineWallet?</span>
              <ChevronRight className="size-5 text-gray-400" />
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
            <button className="w-full text-left flex items-center justify-between">
              <span className="font-medium text-gray-900">What are loyalty points?</span>
              <ChevronRight className="size-5 text-gray-400" />
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
            <button className="w-full text-left flex items-center justify-between">
              <span className="font-medium text-gray-900">How do I cancel an order?</span>
              <ChevronRight className="size-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="text-center text-sm text-gray-600">
            <p>Email: support@dashdine.app</p>
            <p>Phone: +971 4 123 4567</p>
            <p className="mt-2 text-xs text-gray-400">Available 24/7</p>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Add to Wallet Modal (Apple/Samsung Pay)
export function AddToWalletModal({ onClose }: { onClose: () => void }) {
  const [walletType, setWalletType] = useState<"apple" | "samsung" | null>(null);
  const [addedSuccessfully, setAddedSuccessfully] = useState(false);

  const handleAddToWallet = (type: "apple" | "samsung") => {
    setWalletType(type);
    // Simulate adding to wallet
    setTimeout(() => {
      setAddedSuccessfully(true);
    }, 1500);
  };

  if (addedSuccessfully) {
    return (
      <ModalWrapper onClose={onClose} title="Success!">
        <div className="text-center py-8">
          <div className="bg-green-100 size-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="size-10 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Added to {walletType === "apple" ? "Apple" : "Samsung"} Wallet!</h3>
          <p className="text-gray-600 mb-6">Your DineWallet and QR code are now accessible from your device wallet</p>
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

  return (
    <ModalWrapper onClose={onClose} title="Add to Wallet">
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Wallet className="size-8" />
            <div>
              <h3 className="font-bold text-lg">DineWallet</h3>
              <p className="text-sm text-white/90">Digital Dining Card</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-3">
            <p className="text-xs text-white/80 mb-1">Balance</p>
            <p className="text-3xl font-bold flex items-center gap-2">
              <AEDIcon className="size-7 opacity-70" /> 460.85
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <p className="text-xs text-white/80 mb-1">Customer ID</p>
            <p className="font-mono text-sm">{CUSTOMER_ID}</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-gray-600 text-center">
            Add your DineWallet and QR code to your device wallet for quick access
          </p>

          <button
            onClick={() => handleAddToWallet("apple")}
            className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-3"
          >
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            Add to Apple Wallet
          </button>

          <button
            onClick={() => handleAddToWallet("samsung")}
            className="w-full bg-[#1428A0] text-white py-4 rounded-xl font-semibold hover:bg-[#0F1C70] transition-colors flex items-center justify-center gap-3"
          >
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Add to Samsung Wallet
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex gap-3">
            <Info className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-900 font-medium mb-1">Quick Access</p>
              <p className="text-xs text-blue-700">
                Once added, you can access your DineWallet and show your QR code directly from your device wallet without opening the app.
              </p>
            </div>
          </div>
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

function ToggleSetting({ label, description, enabled, onChange }: { label: string; description: string; enabled: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900">{label}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? "bg-[#F59E0B]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 size-5 bg-white rounded-full transition-transform ${
            enabled ? "translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
}
