import { useState } from "react";
import {
  X,
  CreditCard,
  Plus,
  ArrowRight,
  ArrowLeft,
  Download,
  Share2,
  Check,
  Building2,
  Smartphone,
  Wallet,
  Gift,
  TrendingUp,
  Clock,
  Filter,
  Search,
  ChevronDown,
  ExternalLink,
  Copy,
  CheckCircle2,
  AlertCircle,
  Zap,
  Star,
  Award,
  Send,
  User,
  QrCode,
  Settings,
  RefreshCw,
  Info,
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

interface PaymentMethod {
  id: string;
  type: "card" | "bank" | "wallet";
  name: string;
  last4?: string;
  brand?: string;
  isDefault: boolean;
}

interface LoyaltyReward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  value: number;
  category: string;
  expiryDate?: string;
}

// Add Money Modal
export function AddMoneyWalletModal({ 
  currentBalance,
  onClose,
  onSuccess 
}: { 
  currentBalance: number;
  onClose: () => void;
  onSuccess: (amount: number, method: string) => void;
}) {
  const [amount, setAmount] = useState("100");
  const [selectedMethod, setSelectedMethod] = useState<string>("card");
  const quickAmounts = [50, 100, 200, 500, 1000];

  const paymentMethods: PaymentMethod[] = [
    { id: "1", type: "card", name: "Visa", last4: "4242", brand: "visa", isDefault: true },
    { id: "2", type: "card", name: "Mastercard", last4: "8888", brand: "mastercard", isDefault: false },
    { id: "3", type: "bank", name: "Emirates NBD", isDefault: false },
    { id: "4", type: "wallet", name: "Apple Pay", isDefault: false },
  ];

  const handleAddMoney = () => {
    if (parseFloat(amount) > 0) {
      onSuccess(parseFloat(amount), selectedMethod);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Add Money to DineWallet">
      <div className="space-y-4">
        {/* Current Balance */}
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-4 text-white text-center">
          <p className="text-sm text-white/80 mb-1">Current Balance</p>
          <p className="text-3xl font-bold flex items-center justify-center gap-2">
            <AEDIcon className="size-6 opacity-70" /> {currentBalance.toFixed(2)}
          </p>
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Enter Amount</label>
          <div className="relative">
            <AEDIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] text-2xl font-bold text-center"
              placeholder="0.00"
              min="1"
              max="10000"
            />
          </div>
        </div>

        {/* Quick Add */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Quick Add</p>
          <div className="grid grid-cols-5 gap-2">
            {quickAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(amt.toString())}
                className={`py-3 rounded-xl font-semibold text-sm transition-colors ${
                  amount === amt.toString()
                    ? "bg-[#F59E0B] text-dd-navy"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Select Payment Method</p>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                  selectedMethod === method.id
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  method.type === "card" ? "bg-blue-100" :
                  method.type === "bank" ? "bg-green-100" :
                  "bg-purple-100"
                }`}>
                  {method.type === "card" && <CreditCard className="size-5 text-blue-600" />}
                  {method.type === "bank" && <Building2 className="size-5 text-green-600" />}
                  {method.type === "wallet" && <Smartphone className="size-5 text-purple-600" />}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900">{method.name}</p>
                  {method.last4 && (
                    <p className="text-sm text-gray-500">•••• {method.last4}</p>
                  )}
                </div>
                {method.isDefault && (
                  <span className="text-xs bg-[#F59E0B] text-dd-navy px-2 py-1 rounded-full whitespace-nowrap">Default</span>
                )}
                {selectedMethod === method.id && (
                  <CheckCircle2 className="size-5 text-[#F59E0B]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddMoney}
          disabled={!amount || parseFloat(amount) <= 0}
          className="w-full bg-[#F59E0B] text-dd-navy py-4 rounded-xl font-bold hover:bg-[#D97706] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Plus className="size-5" />
          Add <AEDIcon className="size-4 inline" /> {parseFloat(amount || "0").toFixed(2)}
        </button>

        {/* Security Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex gap-2 text-sm">
          <AlertCircle className="size-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-blue-900">
            All transactions are encrypted and secure. Money will be added instantly to your DineWallet.
          </p>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Transaction Details Modal
export function TransactionDetailsModal({ 
  transaction,
  onClose 
}: { 
  transaction: WalletTransaction;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ModalWrapper onClose={onClose} title="Transaction Details">
      <div className="space-y-4">
        {/* Amount Display */}
        <div className={`text-center py-6 rounded-2xl ${
          transaction.type === "credit" 
            ? "bg-gradient-to-br from-green-400 to-emerald-500" 
            : "bg-gradient-to-br from-red-400 to-pink-500"
        }`}>
          <p className="text-white/80 text-sm mb-2">
            {transaction.type === "credit" ? "Money Received" : "Money Spent"}
          </p>
          <p className="text-white text-4xl font-bold flex items-center justify-center gap-2">
            {transaction.type === "credit" ? "+" : "-"}
            <AEDIcon className="size-8 opacity-70" /> {transaction.amount.toFixed(2)}
          </p>
        </div>

        {/* Transaction Info */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <div>
            <p className="text-xs text-gray-500 mb-1">Description</p>
            <p className="font-semibold text-gray-900">{transaction.description}</p>
          </div>

          {transaction.restaurantName && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Restaurant</p>
              <p className="font-semibold text-gray-900">{transaction.restaurantName}</p>
            </div>
          )}

          {transaction.orderId && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Order ID</p>
                <p className="font-semibold text-gray-900">{transaction.orderId}</p>
              </div>
              <button
                onClick={() => handleCopy(transaction.orderId!)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {copied ? (
                  <CheckCircle2 className="size-4 text-green-600" />
                ) : (
                  <Copy className="size-4 text-gray-600" />
                )}
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
            <div>
              <p className="text-xs text-gray-500 mb-1">Transaction ID</p>
              <p className="font-mono text-sm text-gray-900">{transaction.id}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Category</p>
              <p className="text-sm text-gray-900">{transaction.category}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Date & Time</p>
              <p className="text-sm text-gray-900">{transaction.date}</p>
              <p className="text-xs text-gray-500">{transaction.time}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Balance After</p>
              <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                <AEDIcon className="size-3" /> {transaction.balanceAfter.toFixed(2)}
              </p>
            </div>
          </div>

          {transaction.paymentMethod && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Payment Method</p>
              <p className="text-sm text-gray-900">{transaction.paymentMethod}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button className="py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Download className="size-4" />
            Download
          </button>
          <button className="py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Share2 className="size-4" />
            Share
          </button>
        </div>

        {/* Support */}
        <button className="w-full py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold hover:bg-blue-100 transition-colors">
          Report an Issue
        </button>
      </div>
    </ModalWrapper>
  );
}

// Loyalty Rewards Modal
export function LoyaltyRewardsModal({ 
  currentPoints,
  onClose,
  onRedeem 
}: { 
  currentPoints: number;
  onClose: () => void;
  onRedeem: (reward: LoyaltyReward) => void;
}) {
  const rewards: LoyaltyReward[] = [
    { 
      id: "1", 
      title: "AED 10 Cashback", 
      description: "Get AED 10 added to your wallet",
      pointsRequired: 100,
      value: 10,
      category: "Cashback"
    },
    { 
      id: "2", 
      title: "AED 25 Cashback", 
      description: "Get AED 25 added to your wallet",
      pointsRequired: 250,
      value: 25,
      category: "Cashback"
    },
    { 
      id: "3", 
      title: "Free Dessert", 
      description: "Get a free dessert at any restaurant",
      pointsRequired: 150,
      value: 15,
      category: "Food Voucher"
    },
    { 
      id: "4", 
      title: "AED 50 Cashback", 
      description: "Get AED 50 added to your wallet",
      pointsRequired: 500,
      value: 50,
      category: "Cashback"
    },
    { 
      id: "5", 
      title: "Free Delivery (10x)", 
      description: "Get 10 free deliveries on any order",
      pointsRequired: 300,
      value: 30,
      category: "Delivery"
    },
    { 
      id: "6", 
      title: "20% Off Voucher", 
      description: "Get 20% off on your next order (up to AED 40)",
      pointsRequired: 200,
      value: 20,
      category: "Discount"
    },
  ];

  return (
    <ModalWrapper onClose={onClose} title="Loyalty Rewards">
      <div className="space-y-4">
        {/* Points Balance */}
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-2xl p-5 text-white text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Award className="size-6" />
            <p className="text-sm text-white/90">Your Points</p>
          </div>
          <p className="text-4xl font-bold mb-2">{currentPoints}</p>
          <div className="bg-white/20 rounded-full h-2 mb-2">
            <div
              className="bg-white rounded-full h-2"
              style={{ width: `${(currentPoints % 500) / 5}%` }}
            ></div>
          </div>
          <p className="text-xs text-white/80">
            {500 - (currentPoints % 500)} points to next tier reward
          </p>
        </div>

        {/* How to Earn */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <TrendingUp className="size-4" />
            How to Earn Points
          </h3>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Every AED 10 spent = 10 points</li>
            <li>• Rate orders = 25 points</li>
            <li>• Refer friends = 100 points</li>
            <li>• Complete profile = 50 points</li>
          </ul>
        </div>

        {/* Rewards */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Available Rewards</h3>
          <div className="space-y-3">
            {rewards.map((reward) => (
              <div
                key={reward.id}
                className={`border-2 rounded-xl p-4 ${
                  currentPoints >= reward.pointsRequired
                    ? "border-green-300 bg-green-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 mb-1">{reward.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium whitespace-nowrap">
                        {reward.pointsRequired} points
                      </span>
                      <span className="text-xs text-gray-500">
                        Worth <AEDIcon className="size-2.5 inline" /> {reward.value}
                      </span>
                    </div>
                  </div>
                  {currentPoints >= reward.pointsRequired ? (
                    <button
                      onClick={() => onRedeem(reward)}
                      className="px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg text-sm font-semibold hover:bg-[#D97706] transition-colors"
                    >
                      Redeem
                    </button>
                  ) : (
                    <div className="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg text-sm font-semibold">
                      {reward.pointsRequired - currentPoints} more
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Send Money Modal
export function SendMoneyModal({ 
  currentBalance,
  onClose,
  onSend 
}: { 
  currentBalance: number;
  onClose: () => void;
  onSend: (phone: string, amount: number, note: string) => void;
}) {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const recentContacts = [
    { name: "Ahmed K.", phone: "+971501234567", avatar: "👨" },
    { name: "Sara M.", phone: "+971509876543", avatar: "👩" },
    { name: "Omar R.", phone: "+971505555555", avatar: "👨‍💼" },
  ];

  const handleSend = () => {
    if (phone && parseFloat(amount) > 0 && parseFloat(amount) <= currentBalance) {
      onSend(phone, parseFloat(amount), note);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Send Money">
      <div className="space-y-4">
        {/* Balance Display */}
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-4 text-white text-center">
          <p className="text-sm text-white/80 mb-1">Available Balance</p>
          <p className="text-2xl font-bold flex items-center justify-center gap-2">
            <AEDIcon className="size-5 opacity-70" /> {currentBalance.toFixed(2)}
          </p>
        </div>

        {/* Phone Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 123 4567"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        {/* Recent Contacts */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Recent Contacts</p>
          <div className="flex gap-3 overflow-x-auto">
            {recentContacts.map((contact) => (
              <button
                key={contact.phone}
                onClick={() => setPhone(contact.phone)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-colors min-w-20 ${
                  phone === contact.phone
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-3xl">{contact.avatar}</div>
                <span className="text-xs font-medium text-gray-900 text-center">
                  {contact.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
          <div className="relative">
            <AEDIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              max={currentBalance}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] text-xl font-semibold"
            />
          </div>
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add a note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's this for?"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!phone || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > currentBalance}
          className="w-full bg-[#F59E0B] text-dd-navy py-4 rounded-xl font-bold hover:bg-[#D97706] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Send className="size-5" />
          Send <AEDIcon className="size-4 inline" /> {parseFloat(amount || "0").toFixed(2)}
        </button>

        {/* Security Note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex gap-2 text-sm">
          <AlertCircle className="size-4 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-yellow-900">
            Make sure you know the recipient. Once sent, money cannot be reversed.
          </p>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Auto Reload Settings Modal
export function AutoReloadModal({ 
  onClose,
  onSave 
}: { 
  onClose: () => void;
  onSave: (settings: any) => void;
}) {
  const [enabled, setEnabled] = useState(false);
  const [threshold, setThreshold] = useState("50");
  const [reloadAmount, setReloadAmount] = useState("100");

  return (
    <ModalWrapper onClose={onClose} title="Auto-Reload Settings">
      <div className="space-y-4">
        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-900 mb-1 flex items-center gap-2">
            <Zap className="size-4" />
            What is Auto-Reload?
          </h3>
          <p className="text-sm text-blue-800">
            Automatically add money to your wallet when balance falls below a certain amount. Never worry about low balance again!
          </p>
        </div>

        {/* Enable Toggle */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div>
            <p className="font-semibold text-gray-900">Enable Auto-Reload</p>
            <p className="text-sm text-gray-600">Automatically reload when low</p>
          </div>
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative w-14 h-8 rounded-full transition-colors ${
              enabled ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                enabled ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {enabled && (
          <>
            {/* Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reload When Balance Falls Below
              </label>
              <div className="relative">
                <AEDIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
                <input
                  type="number"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] text-lg font-semibold"
                />
              </div>
            </div>

            {/* Reload Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reload Amount
              </label>
              <div className="relative">
                <AEDIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
                <input
                  type="number"
                  value={reloadAmount}
                  onChange={(e) => setReloadAmount(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] text-lg font-semibold"
                />
              </div>
            </div>

            {/* Example */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4">
              <p className="text-sm text-gray-900 mb-2">
                <strong>Example:</strong>
              </p>
              <p className="text-sm text-gray-700">
                When your balance falls below <span className="font-bold text-[#F59E0B]"><AEDIcon className="size-3 inline" /> {threshold}</span>, 
                we'll automatically add <span className="font-bold text-[#F59E0B]"><AEDIcon className="size-3 inline" /> {reloadAmount}</span> to your wallet.
              </p>
            </div>
          </>
        )}

        {/* Save Button */}
        <button
          onClick={() => onSave({ enabled, threshold: parseFloat(threshold), reloadAmount: parseFloat(reloadAmount) })}
          className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors"
        >
          Save Settings
        </button>
      </div>
    </ModalWrapper>
  );
}

// Filter Transactions Modal
export function FilterTransactionsModal({ 
  onClose,
  onApply 
}: { 
  onClose: () => void;
  onApply: (filters: any) => void;
}) {
  const [type, setType] = useState<"all" | "credit" | "debit">("all");
  const [category, setCategory] = useState("all");
  const [dateRange, setDateRange] = useState("all");

  const categories = ["All", "Food Orders", "Wallet Top-up", "Refunds", "Loyalty", "Transfers"];
  const dateRanges = ["All Time", "Today", "This Week", "This Month", "Last 3 Months"];

  return (
    <ModalWrapper onClose={onClose} title="Filter Transactions">
      <div className="space-y-4">
        {/* Transaction Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Transaction Type</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setType("all")}
              className={`py-3 rounded-xl font-semibold text-sm transition-colors ${
                type === "all"
                  ? "bg-[#F59E0B] text-dd-navy"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setType("credit")}
              className={`py-3 rounded-xl font-semibold text-sm transition-colors ${
                type === "credit"
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Credit
            </button>
            <button
              onClick={() => setType("debit")}
              className={`py-3 rounded-xl font-semibold text-sm transition-colors ${
                type === "debit"
                  ? "bg-red-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Debit
            </button>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-colors ${
                  category === cat
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="font-medium text-gray-900">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Date Range</label>
          <div className="space-y-2">
            {dateRanges.map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-colors ${
                  dateRange === range
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="font-medium text-gray-900">{range}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setType("all");
              setCategory("all");
              setDateRange("all");
            }}
            className="py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => onApply({ type, category, dateRange })}
            className="py-3 bg-[#F59E0B] text-dd-navy rounded-xl font-semibold hover:bg-[#D97706] transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Exclusive Offers Modal
export function ExclusiveOffersModal({ 
  onClose,
  onClaimOffer 
}: { 
  onClose: () => void;
  onClaimOffer: (offer: any) => void;
}) {
  interface Offer {
    id: string;
    title: string;
    description: string;
    discount: string;
    code: string;
    expiryDate: string;
    minOrder?: number;
    category: string;
    termsAndConditions: string[];
  }

  const offers: Offer[] = [
    {
      id: "1",
      title: "Welcome Offer",
      description: "Get 20% off on your first order",
      discount: "20% OFF",
      code: "WELCOME20",
      expiryDate: "Mar 31, 2026",
      minOrder: 50,
      category: "New User",
      termsAndConditions: [
        "Valid for new users only",
        "Minimum order of AED 50",
        "Cannot be combined with other offers",
        "Valid at all restaurants"
      ]
    },
    {
      id: "2",
      title: "Weekend Special",
      description: "Flat AED 25 off on orders above AED 100",
      discount: "AED 25 OFF",
      code: "WEEKEND25",
      expiryDate: "Feb 28, 2026",
      minOrder: 100,
      category: "Weekend",
      termsAndConditions: [
        "Valid on Fridays and Saturdays only",
        "Minimum order of AED 100",
        "Valid for delivery and pickup"
      ]
    },
    {
      id: "3",
      title: "DineWallet Cashback",
      description: "Get 15% cashback when you pay with DineWallet",
      discount: "15% CASHBACK",
      code: "WALLET15",
      expiryDate: "Apr 15, 2026",
      category: "Wallet",
      termsAndConditions: [
        "Valid only for DineWallet payments",
        "Cashback credited within 24 hours",
        "Maximum cashback AED 50"
      ]
    },
    {
      id: "4",
      title: "Free Delivery",
      description: "Get free delivery on all orders",
      discount: "FREE DELIVERY",
      code: "FREEDEL",
      expiryDate: "Mar 10, 2026",
      category: "Delivery",
      termsAndConditions: [
        "No minimum order required",
        "Valid for all restaurants",
        "Limited time offer"
      ]
    },
    {
      id: "5",
      title: "Lunch Special",
      description: "Buy 1 Get 1 free on selected restaurants",
      discount: "BUY 1 GET 1",
      code: "LUNCH11",
      expiryDate: "Feb 29, 2026",
      category: "Food",
      termsAndConditions: [
        "Valid from 12 PM to 3 PM",
        "Applicable on selected restaurants only",
        "Lower priced item will be free"
      ]
    },
    {
      id: "6",
      title: "Birthday Treat",
      description: "Special 30% off on your birthday month",
      discount: "30% OFF",
      code: "BDAY30",
      expiryDate: "Dec 31, 2026",
      category: "Special",
      termsAndConditions: [
        "Valid during your birthday month",
        "Profile must have valid date of birth",
        "Can be used once per month"
      ]
    }
  ];

  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <ModalWrapper onClose={onClose} title="Exclusive Offers">
      <div className="space-y-4">
        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-xl p-4 text-white">
          <div className="flex items-center gap-3">
            <Gift className="size-6 flex-shrink-0" />
            <div>
              <h3 className="font-bold mb-1">Save More with Offers!</h3>
              <p className="text-xs text-white/90">
                {offers.length} exclusive offers available for you
              </p>
            </div>
          </div>
        </div>

        {/* Offers List */}
        <div className="space-y-3">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="border border-gray-200 rounded-xl p-4 hover:border-[#F59E0B] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-semibold whitespace-nowrap">
                      {offer.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      Expires: {offer.expiryDate}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{offer.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{offer.description}</p>
                  {offer.minOrder && (
                    <p className="text-xs text-gray-500">
                      Min. order: <AEDIcon className="size-2.5 inline" /> {offer.minOrder}
                    </p>
                  )}
                </div>
                <div className="bg-gradient-to-br from-green-400 to-emerald-500 text-white px-3 py-2 rounded-xl text-center min-w-[80px]">
                  <p className="text-xs font-medium mb-0.5">SAVE</p>
                  <p className="text-sm font-bold leading-tight">{offer.discount}</p>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Coupon Code</p>
                  <p className="font-mono font-bold text-gray-900">{offer.code}</p>
                </div>
                <button
                  onClick={() => handleCopyCode(offer.code)}
                  className="px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg text-sm font-semibold hover:bg-[#D97706] transition-colors flex items-center gap-2"
                >
                  {copiedCode === offer.code ? (
                    <>
                      <CheckCircle2 className="size-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Terms Button */}
              <button
                onClick={() => setSelectedOffer(selectedOffer?.id === offer.id ? null : offer)}
                className="w-full mt-3 text-sm text-[#F59E0B] font-medium flex items-center justify-center gap-1"
              >
                {selectedOffer?.id === offer.id ? "Hide" : "View"} Terms & Conditions
                <ChevronDown className={`size-4 transition-transform ${selectedOffer?.id === offer.id ? "rotate-180" : ""}`} />
              </button>

              {/* Terms & Conditions */}
              {selectedOffer?.id === offer.id && (
                <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs font-semibold text-blue-900 mb-2">Terms & Conditions:</p>
                  <ul className="space-y-1">
                    {offer.termsAndConditions.map((term, idx) => (
                      <li key={idx} className="text-xs text-blue-800 flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">•</span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* How to Use */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
            <Info className="size-4" />
            How to Use Offers
          </h3>
          <ol className="space-y-1 text-sm text-yellow-800 list-decimal list-inside">
            <li>Copy the coupon code</li>
            <li>Add items to your cart</li>
            <li>Apply code at checkout</li>
            <li>Enjoy your discount!</li>
          </ol>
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