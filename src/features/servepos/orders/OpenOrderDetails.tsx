import { useState } from 'react';
import { ArrowLeft, Clock, Printer, Plus } from 'lucide-react';
import KOTRoundOval from './KOTRoundOval';
import RequestVoidModal from '../modals/RequestVoidModal';
import KDSTimelineDrawer from './KDSTimelineDrawer';

interface OpenOrderDetailsProps {
  orderId: string;
  onBack: () => void;
  onAddItems?: () => void;
}

export default function OpenOrderDetails({ orderId, onBack, onAddItems }: OpenOrderDetailsProps) {
  const [showVoidModal, setShowVoidModal] = useState(false);
  const [showTimelineDrawer, setShowTimelineDrawer] = useState(false);
  const [selectedVoidItem, setSelectedVoidItem] = useState<string | null>(null);

  // Mock order data
  const orderData = {
    id: orderId,
    type: 'Dine In',
    status: 'In Kitchen',
    table: 'T12',
    floor: 'Floor 1',
    rounds: [
      {
        number: 1,
        status: 'completed' as const,
        takenAt: '7:42 PM',
        waiter: 'Arun',
        sentAt: '7:43 PM',
        completedAt: '7:58 PM',
        items: [
          {
            id: 'item-1',
            qty: 2,
            name: 'Margherita Pizza',
            modifiers: ['Extra Cheese', 'Thin Crust'],
            status: 'served' as const,
            isLocked: true
          },
          {
            id: 'item-2',
            qty: 1,
            name: 'Caesar Salad',
            status: 'served' as const,
            isLocked: true
          }
        ]
      },
      {
        number: 2,
        status: 'in-prep' as const,
        takenAt: '7:52 PM',
        waiter: 'Arun',
        sentAt: '7:53 PM',
        items: [
          {
            id: 'item-3',
            qty: 1,
            name: 'Grilled Chicken',
            modifiers: ['Well Done', 'No Garlic'],
            note: 'Customer prefers spicy',
            status: 'cooking' as const,
            isLocked: true
          },
          {
            id: 'item-4',
            qty: 2,
            name: 'French Fries',
            status: 'cooking' as const,
            isLocked: true
          }
        ]
      },
      {
        number: 3,
        status: 'draft' as const,
        takenAt: '8:05 PM',
        waiter: 'Arun',
        items: [
          {
            id: 'item-5',
            qty: 1,
            name: 'Chocolate Cake',
            status: 'draft' as const,
            isLocked: false
          }
        ]
      }
    ],
    subtotal: 120.00,
    tax: 6.00,
    serviceCharge: 12.00,
    discount: 0.00,
    netTotal: 138.00
  };

  const handleRequestVoid = (itemId: string) => {
    setSelectedVoidItem(itemId);
    setShowVoidModal(true);
  };

  const hasDraftRound = orderData.rounds.some((r) => r.status === 'draft');
  const draftRound = orderData.rounds.find((r) => r.status === 'draft');

  return (
    <div className="size-full flex flex-col bg-dd-bg">
      {/* TopBar/OrderHeader */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 flex-shrink-0" style={{ minHeight: '72px' }}>
        <div className="flex items-center justify-between min-h-[40px] max-2xl:flex-wrap gap-y-2">
          {/* Left side */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-dd-info/10 text-dd-info rounded-lg text-sm font-medium">
                {orderData.type}
              </span>
              <span className="text-lg text-dd-text font-semibold">{orderData.id}</span>
            </div>

            {/* Group/Context */}
            <div className="flex items-center gap-2 text-sm text-dd-muted">
              <span className="font-medium text-dd-text">{orderData.table}</span>
              <span>•</span>
              <span>{orderData.floor}</span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
              orderData.status === 'Open'
                ? 'bg-gray-100 text-dd-muted'
                : orderData.status === 'In Kitchen'
                ? 'bg-dd-warning/10 text-dd-warning'
                : orderData.status === 'Ready'
                ? 'bg-dd-success/10 text-dd-success'
                : 'bg-dd-info/10 text-dd-info'
            }`}>
              {orderData.status}
            </span>

            <button
              onClick={() => setShowTimelineDrawer(true)}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
              title="KDS Timeline"
            >
              <Clock className="w-5 h-5 text-dd-muted" />
            </button>

            <button
              onClick={onAddItems}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Items
            </button>

            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Printer className="w-4 h-4" />
              Print Bill
            </button>

            <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap">
              Settle
            </button>
          </div>
        </div>
      </header>

      {/* Content/Body */}
      <main className="flex-1 flex flex-col xl:flex-row gap-4 overflow-y-auto xl:overflow-hidden p-4 sm:p-6">
        {/* Left/OrderItemsRounds */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="space-y-4">
            {orderData.rounds.map((round) => (
              <KOTRoundOval
                key={round.number}
                roundNumber={round.number}
                status={round.status}
                takenAt={round.takenAt}
                waiter={round.waiter}
                sentAt={round.sentAt}
                completedAt={round.completedAt}
                items={round.items}
                onQtyChange={
                  round.status === 'draft'
                    ? (itemId, newQty) => console.log('Update qty', itemId, newQty)
                    : undefined
                }
                onEditItem={
                  round.status === 'draft'
                    ? (itemId) => console.log('Edit item', itemId)
                    : undefined
                }
                onDeleteItem={
                  round.status === 'draft'
                    ? (itemId) => console.log('Delete item', itemId)
                    : undefined
                }
                onRequestVoid={handleRequestVoid}
                onReprint={() => console.log('Reprint KOT', round.number)}
              />
            ))}
          </div>
        </div>

        {/* Right/SummaryActions */}
        <aside className="w-full xl:w-96 flex-shrink-0 overflow-y-auto space-y-4">
          {/* Card/OrderSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Subtotal</span>
                <span className="text-dd-text font-medium">AED {orderData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Tax (5%)</span>
                <span className="text-dd-text font-medium">AED {orderData.tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Service Charge</span>
                <span className="text-dd-text font-medium">AED {orderData.serviceCharge.toFixed(2)}</span>
              </div>
              {orderData.discount > 0 && (
                <div className="flex items-center justify-between text-dd-success">
                  <span>Discount</span>
                  <span className="font-medium">- AED {orderData.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                <span className="text-dd-text font-semibold">Net Total</span>
                <span className="text-lg text-dd-text font-bold">AED {orderData.netTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Card/QuickActions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                disabled={!hasDraftRound || !draftRound?.items.length}
                className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  hasDraftRound && draftRound?.items.length
                    ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                    : 'bg-gray-100 text-dd-muted cursor-not-allowed'
                }`}
              >
                Send to Kitchen
              </button>
              <button className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                Reprint Last KOT
              </button>
              <button className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                Apply Discount
              </button>
            </div>
          </div>

          {/* Card/Notes */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-3">Order Notes</h3>
            <textarea
              placeholder="Add special instructions or notes..."
              className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
              rows={3}
            />
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showVoidModal && selectedVoidItem && (
        <RequestVoidModal
          itemId={selectedVoidItem}
          onClose={() => {
            setShowVoidModal(false);
            setSelectedVoidItem(null);
          }}
        />
      )}

      {showTimelineDrawer && (
        <KDSTimelineDrawer
          orderId={orderData.id}
          onClose={() => setShowTimelineDrawer(false)}
        />
      )}
    </div>
  );
}