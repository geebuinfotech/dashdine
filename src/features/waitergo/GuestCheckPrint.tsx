import { forwardRef } from "react";

interface GuestCheckPrintProps {
  table: any;
  orderLines: any[];
  subtotal: number;
}

export const GuestCheckPrint = forwardRef<HTMLDivElement, GuestCheckPrintProps>(
  ({ table, orderLines, subtotal }, ref) => {
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;
    const currentTimestamp = new Date().toLocaleString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <div ref={ref} className="hidden">
        <div className="p-8 bg-white max-w-md mx-auto font-mono text-sm">
          {/* Restaurant Header */}
          <div className="text-center border-b-2 border-black pb-4 mb-4">
            <div className="text-2xl font-bold">DashDine Restaurant</div>
            <div className="text-xs mt-2">123 Restaurant Street</div>
            <div className="text-xs">Tel: (555) 123-4567</div>
            <div className="text-xs">GST: 12ABCDE3456F7ZH</div>
          </div>

          {/* Guest Check Title */}
          <div className="text-center border-b border-dashed border-gray-400 pb-3 mb-3">
            <div className="text-xl font-bold">GUEST CHECK</div>
            <div className="text-xs mt-1">(Not a Tax Invoice)</div>
          </div>

          {/* Table & Order Info */}
          <div className="border-b border-dashed border-gray-400 pb-3 mb-3 space-y-1">
            <div className="flex justify-between">
              <span>Table:</span>
              <span className="font-bold">{table.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Floor:</span>
              <span>{table.floor}</span>
            </div>
            {table.covers && (
              <div className="flex justify-between">
                <span>Covers:</span>
                <span>{table.covers}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Server:</span>
              <span>John</span>
            </div>
            <div className="flex justify-between">
              <span>Date/Time:</span>
              <span className="text-xs">{currentTimestamp}</span>
            </div>
          </div>

          {/* Items */}
          <div className="border-b border-dashed border-gray-400 pb-3 mb-3">
            <div className="flex justify-between font-bold mb-2 text-xs">
              <span>Item</span>
              <span>Amount</span>
            </div>

            {orderLines.map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between">
                  <span className="flex-1">
                    {item.quantity} x {item.menuItem.name}
                  </span>
                  <span className="ml-2 font-semibold">
                    ${(item.menuItem.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                {item.modifiers && item.modifiers.length > 0 && (
                  <div className="text-xs text-gray-600 ml-4 mt-1">
                    {item.modifiers.join(", ")}
                  </div>
                )}
                {item.notes && (
                  <div className="text-xs text-gray-600 ml-4 mt-1 italic">
                    Note: {item.notes}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (10%):</span>
              <span className="font-semibold">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t-2 border-black pt-2 flex justify-between text-lg font-bold">
              <span>TOTAL:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-dashed border-gray-400 pt-3 mt-4 text-center text-xs">
            <div className="mb-2">Thank you for dining with us!</div>
            <div className="text-gray-600">
              This is not a tax invoice. Please request final bill for GST invoice.
            </div>
          </div>

          {/* Barcode/QR placeholder */}
          <div className="mt-4 text-center">
            <div className="inline-block border-2 border-black px-8 py-2">
              <div className="text-xs">Check #: {table.id.toUpperCase()}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

GuestCheckPrint.displayName = "GuestCheckPrint";