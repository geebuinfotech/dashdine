import { useState } from "react";
import { X, Banknote, CreditCard, Smartphone, DollarSign, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TakePaymentDrawer({
  total,
  onClose,
  onConfirm,
}: {
  total: number;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "online" | "mixed">(
    "cash"
  );
  const [cashTendered, setCashTendered] = useState(total);
  const [notes, setNotes] = useState("");
  const [selectedTerminal, setSelectedTerminal] = useState("Terminal 1");

  const changeDue = Math.max(0, cashTendered - total);

  const quickTenderAmounts = [50, 100, 200, 500];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-white rounded-t-2xl shadow-2xl w-full max-h-[85vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold">Take Payment</h2>
            <p className="text-sm text-gray-500 mt-1">
              Amount due: ${total.toFixed(2)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content - 2 Column */}
        <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
          {/* Left: Payment Method & Details */}
          <div className="flex-none xl:flex-1 p-4 sm:p-6 overflow-auto min-w-0">
            {/* Amount Due */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 sm:p-6 text-center mb-6">
              <div className="text-sm text-gray-600 mb-2">Amount Due</div>
              <div className="text-5xl font-bold text-emerald-600">
                ${total.toFixed(2)}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <Label className="mb-3 block font-semibold">Payment Method</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("cash")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "cash"
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Banknote
                    className={`size-8 mx-auto mb-2 ${
                      paymentMethod === "cash"
                        ? "text-emerald-600"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="font-medium text-sm">Cash</div>
                </button>

                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <CreditCard
                    className={`size-8 mx-auto mb-2 ${
                      paymentMethod === "card"
                        ? "text-emerald-600"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="font-medium text-sm">Card</div>
                </button>

                <button
                  onClick={() => setPaymentMethod("online")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "online"
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Smartphone
                    className={`size-8 mx-auto mb-2 ${
                      paymentMethod === "online"
                        ? "text-emerald-600"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="font-medium text-sm">Online Link</div>
                </button>

                <button
                  onClick={() => setPaymentMethod("mixed")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "mixed"
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <DollarSign
                    className={`size-8 mx-auto mb-2 ${
                      paymentMethod === "mixed"
                        ? "text-emerald-600"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="font-medium text-sm">Mixed</div>
                </button>
              </div>
            </div>

            {/* Cash Tender */}
            {paymentMethod === "cash" && (
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block">Cash Tendered</Label>
                  <Input
                    type="number"
                    value={cashTendered || ""}
                    onChange={(e) =>
                      setCashTendered(parseFloat(e.target.value) || 0)
                    }
                    className="h-12 text-lg"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quickTenderAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setCashTendered(amount)}
                      className="py-3 rounded-lg bg-gray-100 hover:bg-emerald-100 hover:text-emerald-700 font-semibold transition-colors"
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                {changeDue > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Change Due</div>
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                      ${changeDue.toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Card Terminal Selection */}
            {paymentMethod === "card" && (
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block">Select Terminal</Label>
                  <select
                    value={selectedTerminal}
                    onChange={(e) => setSelectedTerminal(e.target.value)}
                    className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option>Terminal 1</option>
                    <option>Terminal 2</option>
                    <option>Portable Terminal</option>
                  </select>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                  <div className="text-sm text-amber-800 mb-2">
                    Awaiting confirmation...
                  </div>
                  <div className="text-xs text-amber-600">
                    Customer is completing payment on {selectedTerminal}
                  </div>
                </div>
              </div>
            )}

            {/* Online Link */}
            {paymentMethod === "online" && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                  <Smartphone className="size-12 text-blue-600 mx-auto mb-3" />
                  <div className="text-sm text-blue-800 mb-3">
                    Payment link will be sent to customer
                  </div>
                  <div className="flex gap-2 max-2xl:flex-wrap">
                    <Input
                      type="text"
                      placeholder="Customer phone/email"
                      className="h-10"
                    />
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="mt-6">
              <Label className="mb-2 block">Notes (Optional)</Label>
              <Textarea
                placeholder="Add payment notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="h-20"
              />
            </div>
          </div>

          {/* Right: Numpad (for cash) */}
          {paymentMethod === "cash" && (
            <div className="w-full xl:w-80 bg-gray-50 border-t xl:border-t-0 xl:border-l p-4 sm:p-6 flex-shrink-0">
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0, "⌫"].map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      if (key === "⌫") {
                        setCashTendered(
                          Math.floor(cashTendered / 10)
                        );
                      } else if (key === ".") {
                        // Handle decimal
                      } else {
                        setCashTendered(
                          parseFloat(`${cashTendered}${key}`)
                        );
                      }
                    }}
                    className="h-16 rounded-xl bg-white border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 font-semibold text-xl transition-colors"
                  >
                    {key}
                  </button>
                ))}
              </div>

              <Button
                onClick={() => setCashTendered(total)}
                variant="outline"
                className="w-full mt-3 h-12"
              >
                Exact Amount
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50">
          <div className="flex items-center justify-between gap-4 mb-4 max-2xl:flex-wrap gap-y-2">
            <div className="text-sm text-gray-600">Receipt Options</div>
            <div className="flex gap-2 max-2xl:flex-wrap">
              <Button variant="outline" size="sm">
                Print
              </Button>
              <Button variant="outline" size="sm">
                SMS
              </Button>
              <Button variant="outline" size="sm">
                WhatsApp
              </Button>
              <Button variant="outline" size="sm">
                Email
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-3 max-sm:flex-wrap">
            <Button variant="outline" onClick={onClose} className="flex-1 h-12 whitespace-nowrap">
              Cancel
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
              disabled={paymentMethod === "cash" && cashTendered < total}
            >
              <Check className="size-5 mr-2" />
              Confirm Payment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
