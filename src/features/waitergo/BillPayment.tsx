import { useState } from "react";
import { ArrowLeft, Split, Percent, DollarSign, CreditCard, Smartphone, Banknote, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { SplitBillDrawer } from "./SplitBillDrawer";
import { TakePaymentDrawer } from "./TakePaymentDrawer";

interface BillLine {
  id: string;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

const mockBillLines: BillLine[] = [
  { id: "1", name: "Caesar Salad", quantity: 2, price: 12.5, subtotal: 25.0 },
  { id: "2", name: "Grilled Salmon", quantity: 1, price: 28.5, subtotal: 28.5 },
  { id: "3", name: "Beef Burger", quantity: 2, price: 18.0, subtotal: 36.0 },
  { id: "4", name: "Coca Cola", quantity: 3, price: 3.5, subtotal: 10.5 },
  { id: "5", name: "Tiramisu", quantity: 2, price: 8.5, subtotal: 17.0 },
];

export function BillPayment({ table, onClose }: { table: any; onClose: () => void }) {
  const [lines] = useState(mockBillLines);
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState<"percent" | "amount">("percent");
  const [tip, setTip] = useState(0);
  const [showSplitDrawer, setShowSplitDrawer] = useState(false);
  const [showPaymentDrawer, setShowPaymentDrawer] = useState(false);

  const itemsSubtotal = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const discountAmount =
    discountType === "percent"
      ? (itemsSubtotal * discount) / 100
      : discount;
  const serviceCharge = itemsSubtotal * 0.1; // 10%
  const vat = (itemsSubtotal - discountAmount + serviceCharge) * 0.05; // 5%
  const grandTotal = itemsSubtotal - discountAmount + serviceCharge + vat + tip;

  const applyQuickTip = (percent: number) => {
    setTip((itemsSubtotal * percent) / 100);
  };

  return (
    <div className="h-dvh flex flex-col bg-white">
      {/* Header */}
      <div className="border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-gray-100"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <div className="font-semibold text-base">Bill Summary</div>
            <div className="text-xs text-gray-500">
              {table?.name || "Table 1"} • Order #ORD-001
            </div>
          </div>
        </div>
      </div>

      {/* Content - 2 Column Layout */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left: Bill Details */}
        <div className="flex-none xl:flex-1 overflow-auto p-4 sm:p-6 min-w-0">
          {/* Items List */}
          <div className="bg-white border rounded-xl p-4 mb-6">
            <div className="font-semibold mb-4">Items</div>
            <div className="space-y-3">
              {lines.map((line) => (
                <div key={line.id} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{line.name}</div>
                    <div className="text-xs text-gray-500">
                      {line.quantity} × ${line.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-sm font-semibold">
                    ${line.subtotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discount Section */}
          <div className="bg-white border rounded-xl p-4 mb-6">
            <div className="font-semibold mb-4 flex items-center gap-2">
              <Percent className="size-4" />
              Apply Discount
            </div>
            <div className="flex gap-3">
              <div className="flex-1 min-w-0">
                <Input
                  type="number"
                  placeholder="Amount"
                  value={discount || ""}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                  className="h-10"
                />
              </div>
              <div className="flex gap-2 max-2xl:flex-wrap">
                <Button
                  variant={discountType === "percent" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDiscountType("percent")}
                  className={
                    discountType === "percent"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : ""
                  }
                >
                  %
                </Button>
                <Button
                  variant={discountType === "amount" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDiscountType("amount")}
                  className={
                    discountType === "amount"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : ""
                  }
                >
                  $
                </Button>
              </div>
            </div>
            {discount > 0 && (
              <div className="mt-3 text-sm text-emerald-600 font-medium">
                Discount applied: -${discountAmount.toFixed(2)}
              </div>
            )}
          </div>

          {/* Tip Section */}
          <div className="bg-white border rounded-xl p-4 mb-6">
            <div className="font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="size-4" />
              Add Tip
            </div>
            <div className="flex gap-2 mb-3">
              {[10, 15, 20, 25].map((percent) => (
                <button
                  key={percent}
                  onClick={() => applyQuickTip(percent)}
                  className="flex-1 py-2 px-3 rounded-lg border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors text-sm font-medium min-w-0"
                >
                  {percent}%
                </button>
              ))}
            </div>
            <Input
              type="number"
              placeholder="Custom tip amount"
              value={tip || ""}
              onChange={(e) => setTip(parseFloat(e.target.value) || 0)}
              className="h-10"
            />
            {tip > 0 && (
              <div className="mt-3 text-sm text-emerald-600 font-medium">
                Tip added: +${tip.toFixed(2)}
              </div>
            )}
          </div>

          {/* Bill Summary */}
          <div className="bg-gray-50 border rounded-xl p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Items Subtotal</span>
                <span className="font-medium">${itemsSubtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm text-emerald-600">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Service Charge (10%)</span>
                <span className="font-medium">${serviceCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">VAT (5%)</span>
                <span className="font-medium">${vat.toFixed(2)}</span>
              </div>
              {tip > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tip</span>
                  <span className="font-medium">${tip.toFixed(2)}</span>
                </div>
              )}
              <Separator className="my-2" />
              <div className="flex justify-between">
                <span className="font-semibold text-base">Grand Total</span>
                <span className="font-bold text-xl sm:text-2xl text-emerald-600">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l bg-gray-50 p-4 sm:p-6 space-y-3 flex-shrink-0">
          <div className="font-semibold mb-4">Actions</div>

          <Button
            variant="outline"
            className="w-full h-12 justify-start"
            onClick={() => setShowSplitDrawer(true)}
          >
            <Split className="size-4 mr-3" />
            Split Bill
          </Button>

          <Button variant="outline" className="w-full h-12 justify-start">
            <DollarSign className="size-4 mr-3" />
            Merge Bills
          </Button>

          <Separator className="my-4" />

          <Button
            className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white text-base"
            onClick={() => setShowPaymentDrawer(true)}
          >
            <CreditCard className="size-5 mr-3" />
            Take Payment
          </Button>

          {/* Quick Payment Options */}
          <div className="pt-4">
            <div className="text-xs font-semibold text-gray-500 uppercase mb-3">
              Quick Payment
            </div>
            <div className="space-y-2">
              <button
                onClick={() => setShowPaymentDrawer(true)}
                className="w-full p-3 rounded-lg bg-white border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors flex items-center gap-3"
              >
                <Banknote className="size-5 text-gray-600" />
                <div className="text-left flex-1">
                  <div className="text-sm font-medium">Cash</div>
                  <div className="text-xs text-gray-500">
                    ${grandTotal.toFixed(2)}
                  </div>
                </div>
              </button>

              <button
                onClick={() => setShowPaymentDrawer(true)}
                className="w-full p-3 rounded-lg bg-white border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors flex items-center gap-3"
              >
                <CreditCard className="size-5 text-gray-600" />
                <div className="text-left flex-1">
                  <div className="text-sm font-medium">Card</div>
                  <div className="text-xs text-gray-500">Terminal payment</div>
                </div>
              </button>

              <button
                onClick={() => setShowPaymentDrawer(true)}
                className="w-full p-3 rounded-lg bg-white border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors flex items-center gap-3"
              >
                <Smartphone className="size-5 text-gray-600" />
                <div className="text-left flex-1">
                  <div className="text-sm font-medium">Online Link</div>
                  <div className="text-xs text-gray-500">
                    Send payment link
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Split Bill Drawer */}
      {showSplitDrawer && (
        <SplitBillDrawer
          lines={lines}
          total={grandTotal}
          onClose={() => setShowSplitDrawer(false)}
        />
      )}

      {/* Take Payment Drawer */}
      {showPaymentDrawer && (
        <TakePaymentDrawer
          total={grandTotal}
          onClose={() => setShowPaymentDrawer(false)}
          onConfirm={() => {
            setShowPaymentDrawer(false);
            // Show success message
            alert("Payment completed successfully!");
            onClose();
          }}
        />
      )}
    </div>
  );
}
