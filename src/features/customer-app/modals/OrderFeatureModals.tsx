import { useState } from "react";
import {
  X,
  Clock,
  Check,
  MapPin,
  Phone,
  Star,
  ChevronRight,
  Package,
  Navigation,
  Utensils,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  Send,
  XCircle,
  Info,
  User,
  Bike,
  Home,
  Receipt,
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

// Order Details Modal
export function OrderDetailsModal({ 
  order, 
  onClose,
  onReorder,
  onCancel,
  onTrack,
  onHelp,
  onRate
}: { 
  order: Order; 
  onClose: () => void;
  onReorder: () => void;
  onCancel: () => void;
  onTrack: () => void;
  onHelp: () => void;
  onRate: () => void;
}) {
  const getStatusConfig = (status: Order["status"]) => {
    switch (status) {
      case "preparing":
        return { 
          label: "Preparing", 
          color: "bg-blue-500", 
          icon: Clock,
          description: "Your order is being prepared"
        };
      case "ready":
        return { 
          label: "Ready", 
          color: "bg-green-500", 
          icon: Check,
          description: "Your order is ready for pickup"
        };
      case "out-for-delivery":
        return { 
          label: "Out for Delivery", 
          color: "bg-purple-500", 
          icon: Bike,
          description: "Your order is on the way"
        };
      case "delivered":
        return { 
          label: "Delivered", 
          color: "bg-gray-500", 
          icon: CheckCircle2,
          description: "Order completed"
        };
      case "cancelled":
        return { 
          label: "Cancelled", 
          color: "bg-red-500", 
          icon: XCircle,
          description: "Order was cancelled"
        };
    }
  };

  const config = getStatusConfig(order.status);
  const StatusIcon = config.icon;
  const canCancel = order.status === "preparing";
  const canTrack = order.status === "preparing" || order.status === "out-for-delivery";
  const canRate = order.status === "delivered" && !order.rating;

  return (
    <ModalWrapper onClose={onClose} title={`Order ${order.id}`}>
      <div className="space-y-4">
        {/* Status Banner */}
        <div className={`${config.color} text-white rounded-2xl p-4`}>
          <div className="flex items-center gap-3 mb-2">
            <StatusIcon className="size-6" />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg">{config.label}</h3>
              <p className="text-sm text-white/90">{config.description}</p>
            </div>
          </div>
          {order.estimatedTime && (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 text-center">
              <p className="text-xs text-white/80">Estimated Time</p>
              <p className="font-bold">{order.estimatedTime}</p>
            </div>
          )}
        </div>

        {/* Restaurant Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1">{order.restaurantName}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                {order.orderType === "dine-in" && <><Utensils className="size-4" /> Dine In</>}
                {order.orderType === "delivery" && <><Package className="size-4" /> Delivery</>}
                {order.orderType === "pickup" && <><Navigation className="size-4" /> Pickup</>}
              </div>
            </div>
            <a href={`tel:${order.restaurantPhone}`} className="p-2 bg-[#F59E0B] rounded-lg">
              <Phone className="size-4 text-white" />
            </a>
          </div>
          
          {order.deliveryAddress && (
            <div className="flex items-start gap-2 pt-3 border-t border-gray-200">
              <MapPin className="size-4 text-gray-500 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Delivery Address</p>
                <p className="text-sm text-gray-900">{order.deliveryAddress}</p>
              </div>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            {order.items.map((item) => (
              <div key={item.id}>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">
                      {item.quantity}x {item.name}
                    </p>
                    {item.specialInstructions && (
                      <p className="text-xs text-gray-500 mt-1">
                        Note: {item.specialInstructions}
                      </p>
                    )}
                  </div>
                  <p className="font-semibold text-gray-900 flex items-center gap-1">
                    <AEDIcon className="size-3" /> {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3" /> {order.subtotal.toFixed(2)}
            </span>
          </div>
          {order.deliveryFee > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="font-semibold flex items-center gap-1">
                <AEDIcon className="size-3" /> {order.deliveryFee.toFixed(2)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (5%)</span>
            <span className="font-semibold flex items-center gap-1">
              <AEDIcon className="size-3" /> {order.tax.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-200">
            <span>Total Paid</span>
            <span className="text-[#F59E0B] flex items-center gap-1">
              <AEDIcon className="size-4" /> {order.total.toFixed(2)}
            </span>
          </div>
          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs text-gray-600">Paid via {order.paymentMethod}</p>
            <p className="text-xs text-gray-400">{order.date} at {order.time}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {canTrack && (
            <button
              onClick={onTrack}
              className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="size-5" />
              Track Order
            </button>
          )}

          {canRate && (
            <button
              onClick={onRate}
              className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2"
            >
              <Star className="size-5" />
              Rate Order
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onReorder}
              className="py-3 border-2 border-[#F59E0B] text-[#F59E0B] rounded-xl font-semibold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="size-4" />
              Reorder
            </button>
            <button
              onClick={onHelp}
              className="py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="size-4" />
              Help
            </button>
          </div>

          {canCancel && (
            <button
              onClick={onCancel}
              className="w-full py-3 border-2 border-red-300 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
            >
              <XCircle className="size-4" />
              Cancel Order
            </button>
          )}
        </div>

        {/* Rating Display (if already rated) */}
        {order.rating && (
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="size-5 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="font-bold text-gray-900">Your Rating: {order.rating}/5</span>
            </div>
            {order.review && (
              <p className="text-sm text-gray-700">{order.review}</p>
            )}
          </div>
        )}
      </div>
    </ModalWrapper>
  );
}

// Order Tracking Modal
export function OrderTrackingModal({ 
  order, 
  onClose 
}: { 
  order: Order; 
  onClose: () => void;
}) {
  const getTrackingSteps = () => {
    const steps = [
      { id: 1, label: "Order Placed", status: "completed", time: order.time },
      { id: 2, label: "Preparing", status: "completed", time: "" },
    ];

    if (order.orderType === "delivery") {
      steps.push(
        { id: 3, label: "Out for Delivery", status: order.status === "out-for-delivery" ? "active" : order.status === "delivered" ? "completed" : "pending", time: "" },
        { id: 4, label: "Delivered", status: order.status === "delivered" ? "completed" : "pending", time: "" }
      );
    } else if (order.orderType === "pickup") {
      steps.push(
        { id: 3, label: "Ready for Pickup", status: order.status === "ready" ? "active" : order.status === "delivered" ? "completed" : "pending", time: "" },
        { id: 4, label: "Picked Up", status: order.status === "delivered" ? "completed" : "pending", time: "" }
      );
    } else {
      steps.push(
        { id: 3, label: "Ready to Serve", status: order.status === "ready" ? "active" : order.status === "delivered" ? "completed" : "pending", time: "" },
        { id: 4, label: "Served", status: order.status === "delivered" ? "completed" : "pending", time: "" }
      );
    }

    return steps;
  };

  const steps = getTrackingSteps();

  return (
    <ModalWrapper onClose={onClose} title="Track Order">
      <div className="space-y-6">
        {/* Order ID */}
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-1">Order ID</p>
          <p className="text-2xl font-bold text-gray-900">{order.id}</p>
        </div>

        {/* Estimated Time */}
        {order.estimatedTime && (
          <div className="bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-2xl p-5 text-white text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="size-6" />
              <div>
                <p className="text-sm text-white/90">Estimated Arrival</p>
                <p className="text-2xl font-bold">{order.estimatedTime}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tracking Steps */}
        <div className="relative">
          {steps.map((step, index) => (
            <div key={step.id} className="relative pb-8 last:pb-0">
              {index < steps.length - 1 && (
                <div 
                  className={`absolute left-5 top-11 w-0.5 h-full ${
                    step.status === "completed" ? "bg-green-500" : "bg-gray-300"
                  }`}
                />
              )}
              
              <div className="flex items-start gap-4">
                <div 
                  className={`size-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    step.status === "completed" ? "bg-green-500" :
                    step.status === "active" ? "bg-[#F59E0B] animate-pulse" :
                    "bg-gray-300"
                  }`}
                >
                  {step.status === "completed" ? (
                    <Check className="size-5 text-white" />
                  ) : step.status === "active" ? (
                    <Clock className="size-5 text-white" />
                  ) : (
                    <div className="size-3 bg-white rounded-full" />
                  )}
                </div>
                
                <div className="flex-1 pt-1 min-w-0">
                  <h3 
                    className={`font-semibold ${
                      step.status === "completed" ? "text-green-600" :
                      step.status === "active" ? "text-[#F59E0B]" :
                      "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </h3>
                  {step.time && (
                    <p className="text-sm text-gray-500">{step.time}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Restaurant & Delivery Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Restaurant</span>
              <span className="font-medium text-gray-900">{order.restaurantName}</span>
            </div>
            {order.deliveryAddress && (
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery To</span>
                <span className="font-medium text-gray-900 text-right">{order.deliveryAddress}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Order Type</span>
              <span className="font-medium text-gray-900 capitalize">{order.orderType.replace("-", " ")}</span>
            </div>
          </div>
        </div>

        {/* Contact Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={`tel:${order.restaurantPhone}`}
            className="py-3 bg-[#F59E0B] text-dd-navy rounded-xl font-semibold hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2"
          >
            <Phone className="size-4" />
            Call Restaurant
          </a>
          {order.orderType === "delivery" && (
            <button className="py-3 border-2 border-[#F59E0B] text-[#F59E0B] rounded-xl font-semibold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2">
              <Bike className="size-4" />
              Call Driver
            </button>
          )}
        </div>
      </div>
    </ModalWrapper>
  );
}

// Rate Order Modal
export function RateOrderModal({ 
  order, 
  onClose,
  onSubmit 
}: { 
  order: Order; 
  onClose: () => void;
  onSubmit: (rating: number, review: string) => void;
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [foodQuality, setFoodQuality] = useState<"good" | "bad" | null>(null);

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, review);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Rate Your Order">
      <div className="space-y-6">
        {/* Restaurant Info */}
        <div className="text-center">
          <h3 className="font-bold text-lg text-gray-900 mb-1">{order.restaurantName}</h3>
          <p className="text-sm text-gray-500">Order {order.id}</p>
        </div>

        {/* Star Rating */}
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700 mb-3">Rate your experience</p>
          <div className="flex items-center justify-center gap-2 overflow-x-auto">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="transition-transform hover:scale-110 flex-shrink-0 whitespace-nowrap"
              >
                <Star
                  className={`size-10 ${
                    star <= (hoverRating || rating)
                      ? "fill-[#F59E0B] text-[#F59E0B]"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm text-gray-600 mt-2">
              {rating === 1 && "Poor"}
              {rating === 2 && "Fair"}
              {rating === 3 && "Good"}
              {rating === 4 && "Very Good"}
              {rating === 5 && "Excellent"}
            </p>
          )}
        </div>

        {/* Food Quality */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">How was the food quality?</p>
          <div className="flex gap-3 max-sm:flex-wrap">
            <button
              onClick={() => setFoodQuality("good")}
              className={`whitespace-nowrap flex-1 py-3 rounded-xl border-2 transition-colors ${
                foodQuality === "good"
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 hover:border-green-300"
              }`}
            >
              <ThumbsUp className={`size-6 mx-auto mb-1 ${
                foodQuality === "good" ? "text-green-600" : "text-gray-400"
              }`} />
              <span className={`text-sm font-medium ${
                foodQuality === "good" ? "text-green-600" : "text-gray-600"
              }`}>
                Good
              </span>
            </button>
            <button
              onClick={() => setFoodQuality("bad")}
              className={`whitespace-nowrap flex-1 py-3 rounded-xl border-2 transition-colors ${
                foodQuality === "bad"
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 hover:border-red-300"
              }`}
            >
              <ThumbsDown className={`size-6 mx-auto mb-1 ${
                foodQuality === "bad" ? "text-red-600" : "text-gray-400"
              }`} />
              <span className={`text-sm font-medium ${
                foodQuality === "bad" ? "text-red-600" : "text-gray-600"
              }`}>
                Not Good
              </span>
            </button>
          </div>
        </div>

        {/* Review */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Write a review (Optional)
          </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your experience..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] min-h-24 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Send className="size-5" />
          Submit Rating
        </button>
      </div>
    </ModalWrapper>
  );
}

// Cancel Order Modal
export function CancelOrderModal({ 
  order, 
  onClose,
  onConfirm 
}: { 
  order: Order; 
  onClose: () => void;
  onConfirm: (reason: string) => void;
}) {
  const [selectedReason, setSelectedReason] = useState("");
  const [customReason, setCustomReason] = useState("");

  const reasons = [
    "Changed my mind",
    "Ordered by mistake",
    "Taking too long",
    "Want to modify order",
    "Found better option",
    "Other"
  ];

  const handleConfirm = () => {
    const reason = selectedReason === "Other" ? customReason : selectedReason;
    if (reason) {
      onConfirm(reason);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Cancel Order">
      <div className="space-y-4">
        {/* Warning */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 flex gap-3">
          <AlertCircle className="size-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-yellow-900 mb-1">Are you sure?</p>
            <p className="text-sm text-yellow-800">
              Once cancelled, this order cannot be restored. Any payment will be refunded to your DineWallet.
            </p>
          </div>
        </div>

        {/* Order Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Order ID</p>
          <p className="font-bold text-gray-900 mb-2">{order.id}</p>
          <p className="text-sm text-gray-600 mb-1">Restaurant</p>
          <p className="font-semibold text-gray-900">{order.restaurantName}</p>
        </div>

        {/* Cancellation Reason */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Why are you cancelling?
          </label>
          <div className="space-y-2">
            {reasons.map((reason) => (
              <button
                key={reason}
                onClick={() => setSelectedReason(reason)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-colors ${
                  selectedReason === reason
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="font-medium text-gray-900">{reason}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Reason */}
        {selectedReason === "Other" && (
          <textarea
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
            placeholder="Please specify the reason..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] min-h-20 resize-none"
          />
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleConfirm}
            disabled={!selectedReason || (selectedReason === "Other" && !customReason.trim())}
            className="w-full bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Confirm Cancellation
          </button>
          <button
            onClick={onClose}
            className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Keep Order
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}

// Order Help Modal
export function OrderHelpModal({ 
  order, 
  onClose 
}: { 
  order: Order; 
  onClose: () => void;
}) {
  const [selectedIssue, setSelectedIssue] = useState("");
  const [message, setMessage] = useState("");

  const issues = [
    "Order taking too long",
    "Wrong items delivered",
    "Missing items",
    "Food quality issue",
    "Delivery address issue",
    "Payment issue",
    "Other"
  ];

  return (
    <ModalWrapper onClose={onClose} title="Order Help">
      <div className="space-y-4">
        {/* Order Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Order ID</p>
          <p className="font-bold text-gray-900 mb-2">{order.id}</p>
          <p className="text-sm text-gray-600 mb-1">Restaurant</p>
          <p className="font-semibold text-gray-900">{order.restaurantName}</p>
        </div>

        {/* Issue Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            What's the issue?
          </label>
          <div className="space-y-2">
            {issues.map((issue) => (
              <button
                key={issue}
                onClick={() => setSelectedIssue(issue)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-colors ${
                  selectedIssue === issue
                    ? "border-[#F59E0B] bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="font-medium text-gray-900">{issue}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Describe your issue
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Please provide details..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F59E0B] min-h-24 resize-none"
          />
        </div>

        {/* Contact Options */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-900 mb-2">Need immediate help?</p>
          <div className="flex gap-2">
            <a
              href={`tel:${order.restaurantPhone}`}
              className="flex-1 py-2 bg-[#F59E0B] text-dd-navy rounded-lg text-sm font-semibold hover:bg-[#D97706] transition-colors text-center min-w-0"
            >
              Call Restaurant
            </a>
            <a
              href="tel:+97141234567"
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors text-center min-w-0"
            >
              Call Support
            </a>
          </div>
        </div>

        {/* Submit Button */}
        <button
          disabled={!selectedIssue || !message.trim()}
          className="w-full bg-[#F59E0B] text-dd-navy py-3 rounded-xl font-semibold hover:bg-[#D97706] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Send className="size-5" />
          Submit Request
        </button>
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
