import { useState } from "react";
import {
  X,
  CreditCard,
  Banknote,
  Smartphone,
  Receipt,
  Calculator,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface PaymentScreenProps {
  table: any;
  orderLines: any[];
  subtotal: number;
  onClose: () => void;
  onPaymentComplete: () => void;
}

export function PaymentScreen({
  table,
  orderLines,
  subtotal,
  onClose,
  onPaymentComplete,
}: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<
    "cash" | "card" | "upi" | null
  >(null);
  const [amountReceived, setAmountReceived] = useState("");
  const [splitPayment, setSplitPayment] = useState(false);

  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;
  const change =
    amountReceived && selectedMethod === "cash"
      ? parseFloat(amountReceived) - total
      : 0;

  const paymentMethods = [
    {
      id: "cash",
      name: "Cash",
      icon: Banknote,
      color: "bg-emerald-100 border-emerald-400 text-emerald-700",
    },
    {
      id: "card",
      name: "Card",
      icon: CreditCard,
      color: "bg-blue-100 border-blue-400 text-blue-700",
    },
    {
      id: "upi",
      name: "UPI",
      icon: Smartphone,
      color: "bg-purple-100 border-purple-400 text-purple-700",
    },
  ];

  const quickAmounts = [
    total,
    Math.ceil(total / 10) * 10,
    Math.ceil(total / 50) * 50,
    Math.ceil(total / 100) * 100,
  ];

  const handlePayment = () => {
    if (!selectedMethod) {
      alert("Please select a payment method");
      return;
    }

    if (selectedMethod === "cash" && !amountReceived) {
      alert("Please enter amount received");
      return;
    }

    // Process payment
    alert(
      `Payment successful!\nMethod: ${selectedMethod.toUpperCase()}\nAmount: $${total.toFixed(
        2
      )}${change > 0 ? `\nChange: $${change.toFixed(2)}` : ""}`
    );
    onPaymentComplete();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 sm:p-6 z-10">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-gray-900">
                Settle Check
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {table.name} • {table.floor}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="size-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Bill Summary */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Bill Summary</h3>
                <Receipt className="size-5 text-gray-500" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex items-center justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-xl sm:text-2xl text-emerald-600">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Split Payment Option */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={splitPayment}
                  onChange={(e) => setSplitPayment(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-5 h-5"
                />
                <div>
                  <div className="font-medium text-blue-900">
                    Split Payment
                  </div>
                  <div className="text-xs text-blue-700">
                    Allow multiple payment methods
                  </div>
                </div>
              </label>
            </div>

            {/* Change Calculation (Cash Only) */}
            {selectedMethod === "cash" && amountReceived && (
              <div
                className={`rounded-xl p-5 border-2 ${
                  change >= 0
                    ? "bg-emerald-50 border-emerald-300"
                    : "bg-red-50 border-red-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-700">
                      Change to Return
                    </div>
                    <div
                      className={`text-2xl sm:text-3xl font-bold mt-1 ${
                        change >= 0 ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      ${Math.abs(change).toFixed(2)}
                    </div>
                  </div>
                  {change >= 0 ? (
                    <CheckCircle2 className="size-10 text-emerald-500" />
                  ) : (
                    <Calculator className="size-10 text-red-500" />
                  )}
                </div>
                {change < 0 && (
                  <div className="text-xs text-red-700 mt-2">
                    Insufficient amount received
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Payment Methods */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-3">Payment Method</h3>
              <div className="grid grid-cols-3 gap-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const isSelected = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() =>
                        setSelectedMethod(method.id as "cash" | "card" | "upi")
                      }
                      className={`p-4 rounded-xl border-2 transition-all ${
                        isSelected
                          ? method.color + " shadow-lg scale-105"
                          : "bg-white border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <Icon
                        className={`size-8 mx-auto mb-2 ${
                          isSelected ? "" : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`text-sm font-medium ${
                          isSelected ? "" : "text-gray-600"
                        }`}
                      >
                        {method.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cash Payment - Amount Input */}
            {selectedMethod === "cash" && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount Received
                  </label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    className="h-14 text-2xl text-center"
                  />
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <div className="text-xs text-gray-500 mb-2">
                    Quick Amounts
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {quickAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setAmountReceived(amount.toString())}
                        className="h-10 text-sm"
                      >
                        ${amount.toFixed(0)}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Card/UPI Payment Info */}
            {selectedMethod === "card" && (
              <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                <div className="text-center">
                  <CreditCard className="size-12 text-blue-600 mx-auto mb-3" />
                  <div className="font-medium text-blue-900">
                    Card Payment
                  </div>
                  <div className="text-sm text-blue-700 mt-1">
                    Process payment through card terminal
                  </div>
                  <div className="text-xs text-blue-600 mt-3 bg-blue-100 py-2 px-3 rounded-lg">
                    Amount: ${total.toFixed(2)}
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === "upi" && (
              <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
                <div className="text-center">
                  <Smartphone className="size-12 text-purple-600 mx-auto mb-3" />
                  <div className="font-medium text-purple-900">
                    UPI Payment
                  </div>
                  <div className="text-sm text-purple-700 mt-1">
                    Scan QR code or enter UPI ID
                  </div>
                  <div className="text-xs text-purple-600 mt-3 bg-purple-100 py-2 px-3 rounded-lg">
                    Amount: ${total.toFixed(2)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-gray-50 border-t p-4 sm:p-6">
          <div className="flex gap-3 max-sm:flex-wrap">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 h-14 text-base whitespace-nowrap"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={
                !selectedMethod ||
                (selectedMethod === "cash" && change < 0) ||
                (selectedMethod === "cash" && !amountReceived)
              }
              className="flex-1 h-14 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-base font-semibold whitespace-nowrap"
            >
              <CheckCircle2 className="size-5 mr-2" />
              Complete Payment - ${total.toFixed(2)}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}