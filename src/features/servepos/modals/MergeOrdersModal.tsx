import { useState } from 'react';
import { X, Merge, Check, Search } from 'lucide-react';

interface MergeOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (sourceOrderId: string, targetOrderId: string) => void;
  currentOrder: any;
  availableOrders: any[];
}

export default function MergeOrdersModal({ isOpen, onClose, onConfirm, currentOrder, availableOrders }: MergeOrdersModalProps) {
  const [selectedTargetOrder, setSelectedTargetOrder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen || !currentOrder) return null;

  // Filter orders by same type and exclude current order
  const compatibleOrders = availableOrders.filter(order => 
    order.id !== currentOrder.id && 
    (order.type === 'Dine In' || order.type === 'Take Away') &&
    order.type === currentOrder.type
  );

  // Filter by search query
  const filteredOrders = compatibleOrders.filter(order =>
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.table?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedOrder = compatibleOrders.find(o => o.id === selectedTargetOrder);

  const handleMerge = () => {
    if (selectedTargetOrder) {
      onConfirm(currentOrder.id, selectedTargetOrder);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-dd-teal/10 rounded-xl flex items-center justify-center">
              <Merge className="w-5 h-5 text-dd-teal" />
            </div>
            <div>
              <h2 className="text-xl text-dd-text">Merge Orders</h2>
              <p className="text-sm text-dd-muted">Combine items from {currentOrder.id} into another order</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Left: Source Order */}
            <div>
              <h3 className="text-lg mb-4 text-dd-text">Source Order (Will be closed)</h3>
              
              <div className="bg-gradient-to-br from-dd-danger/10 to-dd-danger/5 p-4 rounded-xl border border-dd-danger/20">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm text-dd-muted mb-1">Order ID</p>
                    <p className="text-lg text-dd-text font-semibold">{currentOrder.id}</p>
                  </div>
                  <span className="px-3 py-1 bg-dd-info/10 text-dd-info rounded-lg text-sm font-medium">
                    {currentOrder.type}
                  </span>
                </div>

                {currentOrder.table && (
                  <div className="mb-3">
                    <p className="text-xs text-dd-muted mb-1">Table</p>
                    <p className="text-sm text-dd-text">{currentOrder.table} • {currentOrder.floor}</p>
                  </div>
                )}

                {currentOrder.customer && (
                  <div className="mb-3">
                    <p className="text-xs text-dd-muted mb-1">Customer</p>
                    <p className="text-sm text-dd-text">{currentOrder.customer}</p>
                  </div>
                )}

                <div className="bg-white p-3 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-dd-muted">Net Amount</span>
                    <span className="text-lg text-dd-danger font-semibold">AED {currentOrder.netAmount?.toFixed(2) || '0.00'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                <p className="text-xs text-yellow-800">
                  <strong>Note:</strong> All items from this order will be moved to the target order. This order will be closed.
                </p>
              </div>
            </div>

            {/* Right: Target Order Selection */}
            <div>
              <h3 className="text-lg mb-4 text-dd-text">
                Target Order (Will receive items)
              </h3>

              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search orders..."
                  className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              {/* Orders List */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-sm text-dd-muted">No compatible orders found</p>
                    <p className="text-xs text-dd-muted mt-1">
                      Only {currentOrder.type} orders can be merged
                    </p>
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <button
                      key={order.id}
                      onClick={() => setSelectedTargetOrder(order.id)}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                        selectedTargetOrder === order.id
                          ? 'border-dd-teal bg-dd-teal/5'
                          : 'border-dd-border hover:border-dd-teal/50 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-dd-text font-semibold">{order.id}</span>
                          {selectedTargetOrder === order.id && (
                            <Check className="w-4 h-4 text-dd-teal" />
                          )}
                        </div>
                        <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                          {order.type}
                        </span>
                      </div>

                      {order.table && (
                        <p className="text-xs text-dd-muted mb-1">
                          {order.table} • {order.floor}
                        </p>
                      )}

                      {order.customer && (
                        <p className="text-xs text-dd-muted mb-2">{order.customer}</p>
                      )}

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-dd-muted">Current: AED {order.netAmount?.toFixed(2) || '0.00'}</span>
                        {selectedTargetOrder === order.id && (
                          <span className="text-xs text-dd-teal font-medium">
                            New: AED {((order.netAmount || 0) + (currentOrder.netAmount || 0)).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Selected Order Preview */}
              {selectedOrder && (
                <div className="mt-4 bg-gradient-to-br from-dd-teal/10 to-dd-teal/5 p-4 rounded-xl border border-dd-teal/20">
                  <p className="text-xs text-dd-muted mb-2">Merged Order Total</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-dd-muted">Order {selectedOrder.id}</p>
                      {selectedOrder.table && (
                        <p className="text-xs text-dd-muted">{selectedOrder.table} • {selectedOrder.floor}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xl sm:text-2xl text-dd-teal font-semibold">
                        AED {((selectedOrder.netAmount || 0) + (currentOrder.netAmount || 0)).toFixed(2)}
                      </p>
                      <p className="text-xs text-dd-muted">
                        {selectedOrder.netAmount?.toFixed(2)} + {currentOrder.netAmount?.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="text-sm text-dd-muted">
            {selectedTargetOrder ? (
              <span>Merging {currentOrder.id} → {selectedTargetOrder}</span>
            ) : (
              <span>Select a target order to merge</span>
            )}
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-dd-border rounded-xl hover:bg-white transition-colors text-dd-text whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleMerge}
              disabled={!selectedTargetOrder}
              className="px-6 py-2 bg-dd-teal text-white rounded-xl hover:bg-teal-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Merge className="w-4 h-4" />
              Confirm Merge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
