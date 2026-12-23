import { useState } from "react";
import { X, Users, DollarSign, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BillLine {
  id: string;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export function SplitBillDrawer({
  lines,
  total,
  onClose,
}: {
  lines: BillLine[];
  total: number;
  onClose: () => void;
}) {
  const [splitMethod, setSplitMethod] = useState<"equal" | "items" | "amount">("equal");
  const [guestCount, setGuestCount] = useState(2);
  const [customAmounts, setCustomAmounts] = useState<{ [key: string]: number }>({
    guest1: 0,
    guest2: 0,
  });

  const perGuestAmount = total / guestCount;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-white rounded-t-2xl shadow-2xl w-full max-h-[85vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold">Split Bill</h2>
            <p className="text-sm text-gray-500 mt-1">
              Total: ${total.toFixed(2)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <Tabs value={splitMethod} onValueChange={(v: any) => setSplitMethod(v)}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="equal">Split Equally</TabsTrigger>
              <TabsTrigger value="items">By Items</TabsTrigger>
              <TabsTrigger value="amount">By Amount</TabsTrigger>
            </TabsList>

            {/* Split Equally */}
            <TabsContent value="equal" className="space-y-6">
              <div>
                <Label className="mb-3 block">Number of Guests</Label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setGuestCount(Math.max(2, guestCount - 1))}
                    className="h-12 w-12"
                  >
                    -
                  </Button>
                  <div className="flex-1 text-center min-w-0">
                    <div className="text-2xl sm:text-3xl font-bold">{guestCount}</div>
                    <div className="text-xs text-gray-500">guests</div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setGuestCount(guestCount + 1)}
                    className="h-12 w-12"
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 sm:p-6 text-center">
                <div className="text-sm text-gray-600 mb-2">
                  Amount per guest
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-emerald-600">
                  ${perGuestAmount.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2">
                {Array.from({ length: guestCount }).map((_, idx) => (
                  <div
                    key={idx}
                    className="bg-white border rounded-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <Users className="size-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium">Guest {idx + 1}</div>
                        <div className="text-xs text-gray-500">
                          Equal split
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-semibold">
                      ${perGuestAmount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Split by Items */}
            <TabsContent value="items" className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                Drag items to assign them to different guests
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-medium mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-semibold">
                      1
                    </div>
                    Guest 1
                  </div>
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[100px]">
                    <div className="text-sm text-gray-500 text-center">
                      Drag items here
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-medium mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                    Guest 2
                  </div>
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[100px]">
                    <div className="text-sm text-gray-500 text-center">
                      Drag items here
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-medium mb-2">Available Items</div>
                  <div className="space-y-2">
                    {lines.map((line) => (
                      <div
                        key={line.id}
                        className="bg-white border rounded-lg p-3 cursor-move hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">
                            {line.name}
                          </span>
                          <span className="text-sm font-semibold">
                            ${line.subtotal.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Split by Amount */}
            <TabsContent value="amount" className="space-y-4">
              <div>
                <Label className="mb-3 block">Number of Splits</Label>
                <Input
                  type="number"
                  value={guestCount}
                  onChange={(e) =>
                    setGuestCount(Math.max(2, parseInt(e.target.value) || 2))
                  }
                  className="h-10"
                />
              </div>

              <div className="space-y-3">
                {Array.from({ length: guestCount }).map((_, idx) => (
                  <div key={idx} className="bg-white border rounded-lg p-4">
                    <Label className="text-sm mb-2 block">
                      Guest {idx + 1} Amount
                    </Label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={customAmounts[`guest${idx + 1}`] || ""}
                          onChange={(e) =>
                            setCustomAmounts({
                              ...customAmounts,
                              [`guest${idx + 1}`]: parseFloat(e.target.value) || 0,
                            })
                          }
                          className="h-10"
                        />
                      </div>
                      <DollarSign className="size-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Total Assigned</span>
                  <span className="font-semibold">
                    $
                    {Object.values(customAmounts)
                      .reduce((sum, amt) => sum + amt, 0)
                      .toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Remaining</span>
                  <span className="font-semibold text-amber-600">
                    $
                    {(
                      total -
                      Object.values(customAmounts).reduce((sum, amt) => sum + amt, 0)
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6"
          >
            Apply Split
          </Button>
        </div>
      </div>
    </div>
  );
}
