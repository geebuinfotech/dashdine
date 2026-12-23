import { useState } from 'react';
import { ArrowLeft, Clock, Printer, Plus, Trash2, AlertTriangle } from 'lucide-react';
import KOTRoundOval from './KOTRoundOval';
import MenuPicker from './MenuPicker';
import ModifiersSheet from './ModifiersSheet';
import RequestVoidModal from '../modals/RequestVoidModal';
import KDSTimelineDrawer from './KDSTimelineDrawer';

interface KOTDraftComposerProps {
  orderId: string;
  onBack: () => void;
  onSendToKitchen: () => void;
  isNewOrder?: boolean;
  orderType?: string;
  tableInfo?: { number: string; floor: string };
}

interface DraftItem {
  id: string;
  qty: number;
  name: string;
  price: number;
  finalPrice?: number;
  modifiers?: string[];
  note?: string;
  hasRequiredModifiers: boolean;
  missingModifiers?: boolean;
}

export default function KOTDraftComposer({ orderId, onBack, onSendToKitchen, isNewOrder, orderType, tableInfo }: KOTDraftComposerProps) {
  const [showVoidModal, setShowVoidModal] = useState(false);
  const [showTimelineDrawer, setShowTimelineDrawer] = useState(false);
  const [showModifiersSheet, setShowModifiersSheet] = useState(false);
  const [selectedVoidItem, setSelectedVoidItem] = useState<string | null>(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState<any>(null);
  const [draftItems, setDraftItems] = useState<DraftItem[]>([]);
  const [draftNote, setDraftNote] = useState('');

  // Determine if this is a new order or adding to existing
  const currentRoundNumber = isNewOrder ? 1 : 3;
  const displayOrderType = orderType || 'Dine In';
  const displayTable = tableInfo?.number || 'T12';
  const displayFloor = tableInfo?.floor || 'Floor 1';

  // Mock existing order data (only used if not a new order)
  const existingRounds = isNewOrder ? [] : [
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
    }
  ];

  const existingSubtotal = isNewOrder ? 0 : 120.00;

  const handleMenuItemSelect = (item: any) => {
    if (item.hasModifiers) {
      setSelectedMenuItem(item);
      setShowModifiersSheet(true);
    } else {
      // Add directly without modifiers
      addItemToDraft({
        ...item,
        modifiers: [],
        finalPrice: item.price,
        hasRequiredModifiers: false
      });
    }
  };

  const addItemToDraft = (item: any) => {
    const newItem: DraftItem = {
      id: `draft-${Date.now()}-${Math.random()}`,
      qty: 1,
      name: item.name,
      price: item.price,
      finalPrice: item.finalPrice || item.price,
      modifiers: item.modifiers,
      note: item.note,
      hasRequiredModifiers: item.hasModifiers || false,
      missingModifiers: item.hasModifiers && (!item.modifiers || item.modifiers.length === 0)
    };
    setDraftItems([...draftItems, newItem]);
  };

  const handleQtyChange = (itemId: string, newQty: number) => {
    if (newQty === 0) {
      setDraftItems(draftItems.filter((item) => item.id !== itemId));
    } else {
      setDraftItems(draftItems.map((item) =>
        item.id === itemId ? { ...item, qty: newQty } : item
      ));
    }
  };

  const handleDeleteItem = (itemId: string) => {
    setDraftItems(draftItems.filter((item) => item.id !== itemId));
  };

  const handleEditItem = (itemId: string) => {
    // Open modifiers sheet for editing
    const item = draftItems.find((i) => i.id === itemId);
    if (item) {
      console.log('Edit item:', item);
      // Would open modifiers sheet in edit mode
    }
  };

  const handleClearDraft = () => {
    if (window.confirm('Clear all draft items?')) {
      setDraftItems([]);
      setDraftNote('');
    }
  };

  const handleDiscardDraft = () => {
    if (window.confirm('Discard this draft round? All unsaved items will be lost.')) {
      onBack();
    }
  };

  const handleSendToKitchen = () => {
    if (hasMissingModifiers) {
      alert('Please complete required modifiers for all items before sending to kitchen.');
      return;
    }
    
    if (draftItems.length === 0) {
      alert('Add at least one item before sending to kitchen.');
      return;
    }

    // Send to kitchen
    console.log(`Sending KOT ${currentRoundNumber} to kitchen:`, { items: draftItems, note: draftNote });
    
    // Show success message
    const itemCount = draftItems.length;
    const message = `KOT ${currentRoundNumber} sent to kitchen successfully! (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;
    
    // You could use a toast notification here
    console.log('✅ ' + message);
    
    onSendToKitchen();
  };

  const handleRequestVoid = (itemId: string) => {
    setSelectedVoidItem(itemId);
    setShowVoidModal(true);
  };

  const draftTotal = draftItems.reduce((sum, item) => sum + (item.finalPrice || item.price) * item.qty, 0);
  const hasMissingModifiers = draftItems.some((item) => item.missingModifiers);
  const canSendToKitchen = draftItems.length > 0 && !hasMissingModifiers;

  // Convert draft items to KOT format
  const draftRoundItems = draftItems.map((item) => ({
    id: item.id,
    qty: item.qty,
    name: item.name,
    modifiers: item.modifiers,
    note: item.note,
    status: 'draft' as const,
    isLocked: false
  }));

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
                {displayOrderType}
              </span>
              <span className="text-lg text-dd-text font-semibold">{orderId}</span>
            </div>

            {/* Group/Context */}
            <div className="flex items-center gap-2 text-sm text-dd-muted">
              <span className="font-medium text-dd-text">{displayTable}</span>
              <span>•</span>
              <span>{displayFloor}</span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <span className="px-3 py-1 bg-dd-warning/10 text-dd-warning rounded-lg text-sm font-medium flex items-center gap-2">
              <span>Adding Items...</span>
            </span>

            <button
              onClick={() => setShowTimelineDrawer(true)}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
              title="KDS Timeline"
            >
              <Clock className="w-5 h-5 text-dd-muted" />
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
        {/* Left/OrderRoundsAndComposer */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto space-y-4 min-w-0">
          {/* Draft Round Container - KOT 3 */}
          <div className="bg-white rounded-3xl border-2 border-dd-saffron p-4 shadow-lg">
            {/* Round/Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-dd-navy text-white rounded-full text-sm font-semibold">
                  KOT {currentRoundNumber}
                </span>
                <div className="flex items-center gap-2 text-sm text-dd-muted">
                  <span>Taken {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
                  <span className="w-1 h-1 bg-dd-muted rounded-full" />
                  <span>Waiter: Arun</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-gray-100 text-dd-muted rounded-full text-xs font-medium whitespace-nowrap">
                  Draft
                </span>
                <button
                  onClick={handleClearDraft}
                  className="p-2 hover:bg-dd-danger/10 rounded-lg transition-colors"
                  title="Clear draft items"
                >
                  <Trash2 className="w-4 h-4 text-dd-danger" />
                </button>
              </div>
            </div>

            {/* Round/Items */}
            {draftItems.length === 0 ? (
              // State/EmptyDraft
              <div className="py-12 text-center">
                <Plus className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
                <h3 className="text-dd-text font-medium mb-1">Add items for this round</h3>
                <p className="text-sm text-dd-muted">Search menu or tap categories below</p>
              </div>
            ) : (
              <div className="space-y-2 mb-4">
                {draftRoundItems.map((item) => {
                  const draftItem = draftItems.find((di) => di.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                        draftItem?.missingModifiers
                          ? 'border-dd-danger bg-dd-danger/5'
                          : 'border-dd-border bg-white'
                      }`}
                      style={{ minHeight: '56px' }}
                    >
                      {/* Qty Stepper */}
                      <div className="flex items-center gap-1 bg-white border border-dd-border rounded-lg overflow-hidden flex-shrink-0 max-2xl:flex-wrap">
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty - 1)}
                          className="w-8 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-dd-muted"
                        >
                          −
                        </button>
                        <div className="w-8 h-10 flex items-center justify-center font-semibold text-dd-text border-x border-dd-border">
                          {item.qty}
                        </div>
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty + 1)}
                          className="w-8 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-dd-muted"
                        >
                          +
                        </button>
                      </div>

                      {/* Item Info */}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-dd-text font-medium mb-1">{item.name}</div>
                        {item.modifiers && item.modifiers.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {item.modifiers.map((modifier, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs whitespace-nowrap"
                              >
                                {modifier}
                              </span>
                            ))}
                          </div>
                        ) : draftItem?.hasRequiredModifiers ? (
                          <div className="flex items-center gap-1">
                            <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                              Choose required options
                            </span>
                          </div>
                        ) : null}
                        {item.note && (
                          <div className="text-xs text-dd-muted italic mt-1">Note: {item.note}</div>
                        )}
                      </div>

                      {/* Price */}
                      <div className="text-sm text-dd-text font-semibold flex-shrink-0">
                        AED {((draftItem?.finalPrice || draftItem?.price || 0) * item.qty).toFixed(2)}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 flex-shrink-0 max-2xl:flex-wrap">
                        <button
                          onClick={() => handleEditItem(item.id)}
                          className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5 text-dd-muted" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-dd-danger" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Round/DraftControls */}
            <div className="space-y-3 pt-3 border-t border-dd-border">
              {/* Row/Notes */}
              <div>
                <label className="block text-xs text-dd-muted mb-2">Round Notes (Optional)</label>
                <textarea
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="e.g., Serve starters first, Extra hot, etc."
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                  rows={2}
                />
              </div>

              {/* Validation Warning */}
              {hasMissingModifiers && (
                <div className="flex items-start gap-2 p-3 bg-dd-danger/10 border border-dd-danger/20 rounded-xl">
                  <AlertTriangle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dd-danger font-medium">Required modifiers missing</div>
                    <div className="text-xs text-dd-danger mt-0.5">
                      Some items require you to choose options before sending to kitchen
                    </div>
                  </div>
                </div>
              )}

              {/* Row/Actions */}
              <div className="flex gap-2 max-sm:flex-wrap">
                <button
                  onClick={handleDiscardDraft}
                  className="px-4 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendToKitchen}
                  disabled={!canSendToKitchen}
                  className={`whitespace-nowrap flex-1 px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                    canSendToKitchen
                      ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                      : 'bg-gray-200 text-dd-muted cursor-not-allowed'
                  }`}
                  style={{ minHeight: '56px' }}
                >
                  Send to Kitchen ({draftItems.length} {draftItems.length === 1 ? 'item' : 'items'})
                </button>
              </div>
            </div>
          </div>

          {/* Composer/MenuPicker */}
          <MenuPicker onSelectItem={handleMenuItemSelect} />

          {/* Stack/PreviousRounds */}
          <div className="space-y-4">
            <h3 className="text-sm text-dd-muted font-medium">Previous Rounds</h3>
            {existingRounds.map((round) => (
              <KOTRoundOval
                key={round.number}
                roundNumber={round.number}
                status={round.status}
                takenAt={round.takenAt}
                waiter={round.waiter}
                sentAt={round.sentAt}
                completedAt={round.completedAt}
                items={round.items}
                onRequestVoid={handleRequestVoid}
                onReprint={() => console.log('Reprint KOT', round.number)}
              />
            ))}
          </div>
        </div>

        {/* Right/SummaryActions */}
        <aside className="w-full xl:w-96 flex-shrink-0 overflow-y-auto space-y-4">
          {/* Card/DraftRoundSummary */}
          {draftItems.length > 0 && (
            <div className="bg-dd-saffron/10 border-2 border-dd-saffron rounded-2xl p-4">
              <h3 className="text-dd-text font-semibold mb-3">KOT 3 Draft</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Items Count</span>
                  <span className="text-dd-text font-medium">{draftItems.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Draft Amount</span>
                  <span className="text-dd-text font-medium">AED {draftTotal.toFixed(2)}</span>
                </div>
                {hasMissingModifiers && (
                  <div className="flex items-center gap-2 pt-2 border-t border-dd-saffron/20">
                    <AlertTriangle className="w-3.5 h-3.5 text-dd-danger flex-shrink-0" />
                    <span className="text-xs text-dd-danger">
                      {draftItems.filter((i) => i.missingModifiers).length} items require modifiers
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Card/OrderSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Subtotal</span>
                <span className="text-dd-text font-medium">AED {(existingSubtotal + draftTotal).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Tax (5%)</span>
                <span className="text-dd-text font-medium">AED {((existingSubtotal + draftTotal) * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Service Charge</span>
                <span className="text-dd-text font-medium">AED {12.00.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                <span className="text-dd-text font-semibold">Net Total</span>
                <span className="text-lg text-dd-text font-bold">
                  AED {(existingSubtotal + draftTotal + (existingSubtotal + draftTotal) * 0.05 + 12.00).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Card/QuickActions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={handleSendToKitchen}
                disabled={!canSendToKitchen}
                className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  canSendToKitchen
                    ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                    : 'bg-gray-100 text-dd-muted cursor-not-allowed'
                }`}
              >
                Send to Kitchen
              </button>
              <button
                onClick={handleDiscardDraft}
                className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Discard Draft
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showModifiersSheet && selectedMenuItem && (
        <ModifiersSheet
          item={selectedMenuItem}
          onClose={() => {
            setShowModifiersSheet(false);
            setSelectedMenuItem(null);
          }}
          onAdd={addItemToDraft}
          roundNumber={currentRoundNumber}
        />
      )}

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
          orderId={orderId}
          onClose={() => setShowTimelineDrawer(false)}
        />
      )}
    </div>
  );
}