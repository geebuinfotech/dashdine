import { useState } from "react";
import { X, Send, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface OrderLine {
  id: string;
  menuItem: {
    name: string;
    category: string;
  };
  quantity: number;
  modifiers: string[];
}

export function SendToKitchenModal({
  items,
  onClose,
  onConfirm,
}: {
  items: OrderLine[];
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [fireNow, setFireNow] = useState(true);
  const [priority, setPriority] = useState(false);

  // Group items by station
  const kitchenItems = items.filter(
    (item) =>
      item.menuItem.category === "Starters" ||
      item.menuItem.category === "Mains" ||
      item.menuItem.category === "Desserts"
  );
  const barItems = items.filter(
    (item) => item.menuItem.category === "Beverages"
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-[600px] max-h-[80vh] flex flex-col max-w-[calc(100vw-2rem)]">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold">Send to Kitchen</h2>
            <p className="text-sm text-gray-500 mt-1">
              {items.length} items will be sent to stations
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
        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6">
          {/* Station: Kitchen */}
          {kitchenItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-emerald-600 text-white">Kitchen</Badge>
                <span className="text-sm text-gray-600">
                  {kitchenItems.length} items
                </span>
              </div>
              <div className="space-y-2">
                {kitchenItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">
                          {item.quantity}x {item.menuItem.name}
                        </div>
                        {item.modifiers.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {item.modifiers.join(", ")}
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.menuItem.category}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Station: Bar */}
          {barItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-blue-600 text-white">Bar</Badge>
                <span className="text-sm text-gray-600">
                  {barItems.length} items
                </span>
              </div>
              <div className="space-y-2">
                {barItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">
                          {item.quantity}x {item.menuItem.name}
                        </div>
                        {item.modifiers.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {item.modifiers.join(", ")}
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.menuItem.category}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Options */}
          <div className="pt-4 border-t space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Fire Now</Label>
                <p className="text-xs text-gray-500">
                  Start preparing immediately
                </p>
              </div>
              <Switch checked={fireNow} onCheckedChange={setFireNow} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Flame className="size-4 text-red-500" />
                  Priority / Rush
                </Label>
                <p className="text-xs text-gray-500">Mark as urgent order</p>
              </div>
              <Switch checked={priority} onCheckedChange={setPriority} />
            </div>

            {!fireNow && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-3">
                <Clock className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  Items will be held and can be fired later from the orders
                  screen
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6"
          >
            <Send className="size-4 mr-2" />
            Confirm Send
          </Button>
        </div>
      </div>
    </div>
  );
}
