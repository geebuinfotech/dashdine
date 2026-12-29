import { useState } from 'react';
import { X, CreditCard, Banknote, LayoutGrid, UserCheck, Tag, Percent, Phone, Mail, Printer, CheckCircle, Gift, Utensils, Lock } from 'lucide-react';
import ManagerPINModal from './ManagerPINModal';
import type { SettleBody, SettlePayment } from '../lib/orderApi';

interface SettlementModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderDetails: {
    orderId: string;
    customerName?: string;
    subtotal: number;
    tax: number;
    total: number;
    /** Given for real (saved) bills: the discount then comes off the subtotal, before tax, as the server does it. */
    taxRate?: number;
    serviceRate?: number;
  };
  /** For real bills: saves the settlement. If it throws, the bill is not marked paid and the cashier sees why. */
  onConfirm?: (payload: SettleBody) => Promise<void>;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

type PaymentMode = 'cash' | 'card' | 'multi-pay' | 'credit' | 'complimentary' | 'staff-food';
type DiscountType = 'amount' | 'percentage';
type CardType = 'visa' | 'mastercard' | 'amex' | 'discover' | 'other';

export default function SettlementModal({ isOpen, onClose, orderDetails, onConfirm }: SettlementModalProps) {
  const [settling, setSettling] = useState(false);
  const [selectedPayMode, setSelectedPayMode] = useState<PaymentMode>('cash');
  const [selectedCardType, setSelectedCardType] = useState<CardType>('visa');
  const [discountType, setDiscountType] = useState<DiscountType>('amount');
  const [discountValue, setDiscountValue] = useState<number>(0);
  const [tenderedAmount, setTenderedAmount] = useState<string>('');
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    mobile: '',
    email: ''
  });
  const [multiPayAmounts, setMultiPayAmounts] = useState({
    cash: 0,
    card: 0
  });
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [showManagerPIN, setShowManagerPIN] = useState(false);
  const [managerApproved, setManagerApproved] = useState(false);
  const [staffFoodReason, setStaffFoodReason] = useState('');
  const [complimentaryReason, setComplimentaryReason] = useState('');
  const [printNutritionLabel, setPrintNutritionLabel] = useState(false);

  if (!isOpen) return null;

  // Calculate discount amount
  const serverRates = orderDetails.taxRate !== undefined;
  const discountBase = serverRates ? orderDetails.subtotal : orderDetails.total;
  const calculateDiscount = () => {
    if (discountType === 'amount') {
      return Math.min(discountValue, discountBase);
    } else {
      return round2((discountBase * Math.min(discountValue, 100)) / 100);
    }
  };

  const discountAmount = calculateDiscount();
  // Real bills: tax and service charge are worked out on what is left after the discount.
  const taxableBase = orderDetails.subtotal - discountAmount;
  const taxAmount = serverRates ? round2(taxableBase * (orderDetails.taxRate ?? 0)) : orderDetails.tax;
  const serviceAmount = serverRates ? round2(taxableBase * (orderDetails.serviceRate ?? 0)) : 0;
  const finalTotal = serverRates ? round2(taxableBase + taxAmount + serviceAmount) : orderDetails.total - discountAmount;

  // Calculate change for cash payment
  const tenderedNum = parseFloat(tenderedAmount) || 0;
  const changeAmount = tenderedNum - finalTotal;

  // Multi-pay validation
  const multiPayTotal = multiPayAmounts.cash + multiPayAmounts.card;
  const multiPayValid = Math.abs(multiPayTotal - finalTotal) < 0.01;

  const paymentModes = [
    { id: 'cash', label: 'Cash', icon: Banknote, color: 'bg-green-500' },
    { id: 'card', label: 'Card', icon: CreditCard, color: 'bg-blue-500' },
    { id: 'multi-pay', label: 'Multi Pay', icon: LayoutGrid, color: 'bg-purple-500' },
    { id: 'credit', label: 'Credit', icon: UserCheck, color: 'bg-orange-500' },
    { id: 'complimentary', label: 'Complimentary', icon: Gift, color: 'bg-pink-500' },
    { id: 'staff-food', label: 'Staff Food', icon: Utensils, color: 'bg-gray-500' }
  ];

  const handleSettlePayment = async () => {
    // Validation
    if (selectedPayMode === 'credit' && (!customerDetails.name || !customerDetails.mobile)) {
      alert('Customer details are mandatory for Credit payment');
      return;
    }

    if (selectedPayMode === 'cash' && tenderedNum < finalTotal) {
      alert('Tendered amount must be greater than or equal to total');
      return;
    }

    if (selectedPayMode === 'multi-pay' && !multiPayValid) {
      alert(`Multi-pay total must equal AED ${finalTotal.toFixed(2)}`);
      return;
    }

    if (selectedPayMode === 'complimentary' && !managerApproved) {
      setShowManagerPIN(true);
      return;
    }

    if (selectedPayMode === 'staff-food' && !managerApproved) {
      setShowManagerPIN(true);
      return;
    }

    if (onConfirm) {
      const payments: SettlePayment[] =
        selectedPayMode === 'cash'
          ? [{ method: 'cash', amount: finalTotal, tendered: tenderedNum }]
          : selectedPayMode === 'card'
            ? [{ method: 'card', amount: finalTotal, reference: selectedCardType }]
            : selectedPayMode === 'multi-pay'
              ? ([
                  { method: 'cash', amount: multiPayAmounts.cash },
                  { method: 'card', amount: multiPayAmounts.card, reference: selectedCardType },
                ] as SettlePayment[]).filter((p) => p.amount > 0)
              : selectedPayMode === 'credit'
                ? [{ method: 'credit', amount: finalTotal, customerPhone: customerDetails.mobile }]
                : selectedPayMode === 'complimentary'
                  ? [{ method: 'complimentary', amount: finalTotal, reference: complimentaryReason || undefined }]
                  : [{ method: 'staff-food', amount: finalTotal, reference: staffFoodReason || undefined }];
      setSettling(true);
      try {
        await onConfirm({
          discountType: discountValue > 0 ? discountType : undefined,
          discountValue: discountValue > 0 ? discountValue : undefined,
          payments,
        });
      } catch (e) {
        alert(e instanceof Error ? e.message : 'The payment could not be saved.');
        return; // the bill stays open
      } finally {
        setSettling(false);
      }
      setShowSuccessScreen(true);
      return;
    }

    console.log('Settlement:', {
      orderId: orderDetails.orderId,
      paymentMode: selectedPayMode,
      discountAmount,
      finalTotal,
      tenderedAmount: selectedPayMode === 'cash' ? tenderedNum : finalTotal,
      changeAmount: selectedPayMode === 'cash' ? changeAmount : 0,
      customerDetails: selectedPayMode === 'credit' ? customerDetails : null,
      multiPaySplit: selectedPayMode === 'multi-pay' ? multiPayAmounts : null,
      staffFoodReason: selectedPayMode === 'staff-food' ? staffFoodReason : null,
      complimentaryReason: selectedPayMode === 'complimentary' ? complimentaryReason : null
    });

    // Show success screen
    setShowSuccessScreen(true);
  };

  const handleShareReceipt = (method: 'whatsapp' | 'email') => {
    const receiptText = `
Order: ${orderDetails.orderId}
Customer: ${customerDetails.name || orderDetails.customerName || 'Walk-in'}
Subtotal: AED ${orderDetails.subtotal.toFixed(2)}
Tax: AED ${taxAmount.toFixed(2)}
Discount: -AED ${discountAmount.toFixed(2)}
Total: AED ${finalTotal.toFixed(2)}
Payment: ${selectedPayMode.toUpperCase()}
Thank you for dining with us!
    `.trim();

    if (method === 'whatsapp') {
      const phone = customerDetails.mobile || '';
      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(receiptText)}`;
      window.open(whatsappUrl, '_blank');
    } else if (method === 'email') {
      const email = customerDetails.email || '';
      const subject = `Receipt for Order ${orderDetails.orderId}`;
      const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(receiptText)}`;
      window.location.href = mailtoUrl;
    }
  };

  const handlePrintReceipt = () => {
    console.log('Printing receipt for:', orderDetails.orderId);
    alert('Printing receipt...');
  };

  // Success Screen
  if (showSuccessScreen) {
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto">
          {/* Success Header */}
          <div className="bg-dd-success p-4 sm:p-6 rounded-t-3xl text-center">
            <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center mb-4">
              <CheckCircle className="w-12 h-12 text-dd-success" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
            <p className="text-white/90">Order {orderDetails.orderId}</p>
          </div>

          {/* Payment Summary */}
          <div className="p-4 sm:p-6 space-y-4">
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-dd-muted">Payment Mode:</span>
                <span className="text-dd-text font-semibold uppercase">{selectedPayMode}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dd-muted">Amount Paid:</span>
                <span className="text-dd-text font-bold">AED {finalTotal.toFixed(2)}</span>
              </div>
              {selectedPayMode === 'cash' && changeAmount > 0 && (
                <div className="flex justify-between text-sm pt-2 border-t border-dd-border">
                  <span className="text-dd-muted">Change:</span>
                  <span className="text-dd-success font-bold">AED {changeAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Receipt Actions */}
            <div className="space-y-2">
              <p className="text-xs text-dd-muted text-center mb-2">Share Receipt</p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleShareReceipt('whatsapp')}
                  className="px-4 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors flex flex-col items-center gap-1 whitespace-nowrap"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-xs">WhatsApp</span>
                </button>
                <button
                  onClick={() => handleShareReceipt('email')}
                  className="px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors flex flex-col items-center gap-1 whitespace-nowrap"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-xs">Email</span>
                </button>
                <button
                  onClick={handlePrintReceipt}
                  className="px-4 py-3 bg-gray-700 text-white rounded-xl hover:bg-gray-800 transition-colors flex flex-col items-center gap-1 whitespace-nowrap"
                >
                  <Printer className="w-5 h-5" />
                  <span className="text-xs">Print</span>
                </button>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                setShowSuccessScreen(false);
                onClose();
              }}
              className="w-full px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron-hover transition-colors font-semibold shadow-md shadow-dd-saffron/20"
              style={{ minHeight: '52px' }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Settlement Screen
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-white border-b border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-dd-text mb-1">Settle Payment</h2>
            <p className="text-dd-muted">Order {orderDetails.orderId}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-dd-muted" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Left Column - Payment Details */}
            <div className="space-y-6">
              {/* Order Summary */}
              <div className="bg-gray-50 rounded-2xl p-4">
                <h3 className="text-sm font-semibold text-dd-text mb-3">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-dd-muted">Subtotal</span>
                    <span className="text-dd-text">AED {orderDetails.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dd-muted">Tax{serverRates ? ` (${Math.round((orderDetails.taxRate ?? 0) * 1000) / 10}%)` : ' (5%)'}</span>
                    <span className="text-dd-text">AED {taxAmount.toFixed(2)}</span>
                  </div>
                  {serviceAmount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dd-muted">Service charge</span>
                      <span className="text-dd-text">AED {serviceAmount.toFixed(2)}</span>
                    </div>
                  )}
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-dd-success">
                      <span>Discount</span>
                      <span>-AED {discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-dd-border flex justify-between">
                    <span className="text-dd-text font-bold">Total</span>
                    <span className="text-dd-navy font-bold text-xl">AED {finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Discount Section */}
              <div className="bg-white border-2 border-dd-border rounded-2xl p-4">
                <h3 className="text-sm font-semibold text-dd-text mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-dd-saffron" />
                  Apply Discount
                </h3>
                
                {/* Discount Type Toggle */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <button
                    onClick={() => setDiscountType('amount')}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      discountType === 'amount'
                        ? 'bg-dd-saffron text-dd-navy'
                        : 'bg-gray-100 text-dd-text hover:bg-gray-200'
                    }`}
                  >
                    <Tag className="w-4 h-4 inline mr-1" />
                    Amount
                  </button>
                  <button
                    onClick={() => setDiscountType('percentage')}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      discountType === 'percentage'
                        ? 'bg-dd-saffron text-dd-navy'
                        : 'bg-gray-100 text-dd-text hover:bg-gray-200'
                    }`}
                  >
                    <Percent className="w-4 h-4 inline mr-1" />
                    Percentage
                  </button>
                </div>

                {/* Discount Input */}
                <div className="relative">
                  <input
                    type="number"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                    placeholder={discountType === 'amount' ? '0.00' : '0'}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron text-right pr-12"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-dd-muted">
                    {discountType === 'amount' ? 'AED' : '%'}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <p className="text-xs text-dd-success mt-2">
                    Discount applied: AED {discountAmount.toFixed(2)}
                  </p>
                )}
              </div>

              {/* Print Nutrition Label Option */}
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={printNutritionLabel}
                    onChange={(e) => setPrintNutritionLabel(e.target.checked)}
                    className="w-5 h-5 text-dd-saffron bg-white border-2 border-green-300 rounded focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-dd-text">Print Nutrition Label</h3>
                    <p className="text-xs text-dd-muted">Include nutritional information with receipt</p>
                  </div>
                  <Printer className="w-5 h-5 text-green-600" />
                </label>
              </div>

              {/* Cash Tendered Amount */}
              {selectedPayMode === 'cash' && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-3">Tendered Amount</h3>
                  <div className="relative mb-3">
                    <input
                      type="number"
                      value={tenderedAmount}
                      onChange={(e) => setTenderedAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-white border-2 border-blue-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-blue-500 text-right pr-16 text-lg font-semibold"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-dd-muted font-semibold">
                      AED
                    </span>
                  </div>

                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                    {[50, 100, 200, 500].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setTenderedAmount(amount.toString())}
                        className="px-3 py-2 bg-white border border-blue-300 rounded-lg text-xs font-medium text-dd-text hover:bg-blue-100 transition-colors whitespace-nowrap"
                      >
                        {amount}
                      </button>
                    ))}
                  </div>

                  {tenderedNum >= finalTotal && (
                    <div className="bg-dd-success/10 border border-dd-success/20 rounded-xl p-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-dd-text">Change:</span>
                        <span className="text-lg font-bold text-dd-success">
                          AED {changeAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Multi-Pay Split */}
              {selectedPayMode === 'multi-pay' && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-3">Split Payment</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-dd-muted mb-1 block">Cash Amount</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={multiPayAmounts.cash}
                          onChange={(e) => setMultiPayAmounts({ ...multiPayAmounts, cash: parseFloat(e.target.value) || 0 })}
                          placeholder="0.00"
                          className="w-full px-4 py-2 bg-white border-2 border-purple-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-purple-500 text-right pr-12"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-dd-muted text-sm">
                          AED
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-dd-muted mb-1 block">Card Amount</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={multiPayAmounts.card}
                          onChange={(e) => setMultiPayAmounts({ ...multiPayAmounts, card: parseFloat(e.target.value) || 0 })}
                          placeholder="0.00"
                          className="w-full px-4 py-2 bg-white border-2 border-purple-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-purple-500 text-right pr-12"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-dd-muted text-sm">
                          AED
                        </span>
                      </div>
                    </div>

                    <div className={`rounded-xl p-3 ${multiPayValid ? 'bg-dd-success/10 border border-dd-success/20' : 'bg-orange-50 border border-orange-200'}`}>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-dd-text">Total Split:</span>
                        <span className={`font-bold ${multiPayValid ? 'text-dd-success' : 'text-orange-600'}`}>
                          AED {multiPayTotal.toFixed(2)}
                        </span>
                      </div>
                      {!multiPayValid && (
                        <p className="text-xs text-orange-600 mt-1">
                          Required: AED {finalTotal.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Payment Mode Selection */}
            <div className="space-y-6">
              {/* Payment Mode Selection */}
              <div>
                <h3 className="text-sm font-semibold text-dd-text mb-3">Select Payment Mode</h3>
                <div className="grid grid-cols-2 gap-3">
                  {paymentModes.map((mode) => {
                    const Icon = mode.icon;
                    const isSelected = selectedPayMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => {
                          setSelectedPayMode(mode.id as PaymentMode);
                          if (mode.id === 'credit') {
                            setShowCustomerForm(true);
                          } else {
                            setShowCustomerForm(false);
                          }
                        }}
                        className={`p-4 rounded-2xl border-2 transition-all ${
                          isSelected
                            ? 'border-dd-saffron bg-dd-saffron/5 shadow-lg'
                            : 'border-dd-border bg-white hover:border-dd-saffron/50'
                        }`}
                        style={{ minHeight: '56px' }}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className={`w-12 h-12 ${mode.color} rounded-xl flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <span className={`text-sm font-semibold ${isSelected ? 'text-dd-navy' : 'text-dd-text'}`}>
                            {mode.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details Form (Credit Mode) */}
              {(showCustomerForm || selectedPayMode === 'credit') && (
                <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-1 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-orange-600" />
                    Customer Details
                    <span className="text-xs text-orange-600">(Mandatory)</span>
                  </h3>
                  
                  <div className="space-y-3 mt-3">
                    <div>
                      <label className="text-xs text-dd-muted mb-1 block">Customer Name *</label>
                      <input
                        type="text"
                        value={customerDetails.name}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                        placeholder="Enter customer name"
                        className="w-full px-4 py-2 bg-white border-2 border-orange-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-dd-muted mb-1 block">Mobile Number *</label>
                      <input
                        type="tel"
                        value={customerDetails.mobile}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, mobile: e.target.value })}
                        placeholder="+971 50 123 4567"
                        className="w-full px-4 py-2 bg-white border-2 border-orange-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-dd-muted mb-1 block">Email (Optional)</label>
                      <input
                        type="email"
                        value={customerDetails.email}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                        placeholder="customer@email.com"
                        className="w-full px-4 py-2 bg-white border-2 border-orange-300 rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Customer Contact for Receipt (Optional for other modes) */}
              {selectedPayMode !== 'credit' && (
                <div className="bg-gray-50 border-2 border-dashed border-dd-border rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-1">
                    Receipt Sharing (Optional)
                  </h3>
                  <p className="text-xs text-dd-muted mb-3">Add customer contact to share receipt</p>
                  
                  <div className="space-y-2">
                    <input
                      type="tel"
                      value={customerDetails.mobile}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, mobile: e.target.value })}
                      placeholder="Mobile for WhatsApp"
                      className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                    <input
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                      placeholder="Email address"
                      className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              )}

              {/* Card Type Selection */}
              {selectedPayMode === 'card' && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-3 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    Select Card Type
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['visa', 'mastercard', 'amex', 'discover', 'other'].map((type) => {
                      const isSelected = selectedCardType === type;
                      return (
                        <button
                          key={type}
                          onClick={() => setSelectedCardType(type as CardType)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            isSelected
                              ? 'border-dd-saffron bg-dd-saffron/5 shadow-md'
                              : 'border-blue-200 bg-white hover:border-blue-400'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <CreditCard className={`w-5 h-5 ${isSelected ? 'text-dd-saffron' : 'text-blue-500'}`} />
                            <span className={`text-xs font-semibold ${isSelected ? 'text-dd-navy' : 'text-dd-text'}`}>
                              {type === 'amex' ? 'AMEX' : type.charAt(0).toUpperCase() + type.slice(1)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {selectedCardType && (
                    <p className="text-xs text-blue-600 mt-2">
                      Selected: {selectedCardType === 'amex' ? 'AMEX' : selectedCardType.charAt(0).toUpperCase() + selectedCardType.slice(1)}
                    </p>
                  )}
                </div>
              )}

              {/* Staff Food Reason */}
              {selectedPayMode === 'staff-food' && (
                <div className="bg-gray-50 border-2 border-dd-border rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-3">Reason for Staff Food</h3>
                  <textarea
                    value={staffFoodReason}
                    onChange={(e) => setStaffFoodReason(e.target.value)}
                    placeholder="Enter reason for staff food"
                    className="w-full px-4 py-2 bg-white border-2 border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              )}

              {/* Complimentary Reason */}
              {selectedPayMode === 'complimentary' && (
                <div className="bg-gray-50 border-2 border-dd-border rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-dd-text mb-3">Reason for Complimentary</h3>
                  <textarea
                    value={complimentaryReason}
                    onChange={(e) => setComplimentaryReason(e.target.value)}
                    placeholder="Enter reason for complimentary"
                    className="w-full px-4 py-2 bg-white border-2 border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 max-2xl:flex-wrap gap-y-2">
          <div>
            <p className="text-xs text-dd-muted">Amount to Settle</p>
            <p className="text-xl sm:text-2xl font-bold text-dd-navy">AED {finalTotal.toFixed(2)}</p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors font-semibold whitespace-nowrap"
              style={{ minHeight: '52px' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSettlePayment}
              disabled={settling}
              className="px-8 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-semibold shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ minHeight: '52px' }}
            >
              Settle Payment
            </button>
          </div>
        </div>
      </div>

      {/* Manager PIN Modal */}
      {showManagerPIN && (
        <ManagerPINModal
          isOpen={showManagerPIN}
          onClose={() => setShowManagerPIN(false)}
          onSuccess={() => {
            setManagerApproved(true);
            setShowManagerPIN(false);
            // After PIN approval, proceed with settlement
            setTimeout(() => {
              setShowSuccessScreen(true);
            }, 300);
          }}
          actionDescription={
            selectedPayMode === 'staff-food' 
              ? 'Staff Food Settlement' 
              : 'Complimentary Settlement'
          }
        />
      )}
    </div>
  );
}