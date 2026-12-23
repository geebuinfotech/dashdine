import { useState } from 'react';
import { X, RotateCcw, Check, AlertTriangle, Minus, Plus } from 'lucide-react';

interface SaleReturnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (returnData: any) => void;
  order: any;
}

export default function SaleReturnModal({ isOpen, onClose, onConfirm, order }: SaleReturnModalProps) {
  const [returnItems, setReturnItems] = useState<any[]>([]);
  const [returnReason, setReturnReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [refundMethod, setRefundMethod] = useState('original');

  if (!isOpen || !order) return null;

  const mockItems = [
    { id: '1', name: 'Margherita Pizza', qty: 2, price: 45.00, total: 90.00, returned: 0 },
    { id: '2', name: 'Caesar Salad', qty: 1, price: 25.00, total: 25.00, returned: 0 },
    { id: '3', name: 'Pasta Carbonara', qty: 1, price: 38.00, total: 38.00, returned: 0 },
    { id: '4', name: 'Tiramisu', qty: 2, price: 18.00, total: 36.00, returned: 0 }
  ];

  const reasons = [
    'Quality Issue',
    'Wrong Item Delivered',
    'Customer Changed Mind',
    'Item Not As Described',
    'Late Delivery',
    'Damaged/Spilled',
    'Allergic Reaction',
    'Other'
  ];

  const toggleItemReturn = (itemId: string, returnQty: number) => {
    const item = mockItems.find(i => i.id === itemId);
    if (!item) return;

    const existing = returnItems.find(i => i.id === itemId);
    if (existing) {
      if (returnQty === 0) {
        setReturnItems(returnItems.filter(i => i.id !== itemId));
      } else {
        setReturnItems(returnItems.map(i => 
          i.id === itemId ? { ...i, returnQty, returnAmount: item.price * returnQty } : i
        ));
      }
    } else if (returnQty > 0) {
      setReturnItems([...returnItems, {
        ...item,
        returnQty,
        returnAmount: item.price * returnQty
      }]);
    }
  };

  const getTotalReturnAmount = () => {
    return returnItems.reduce((sum, item) => sum + item.returnAmount, 0);
  };

  const handleConfirmReturn = () => {
    const returnData = {
      orderId: order.id,
      items: returnItems,
      reason: returnReason === 'Other' ? customReason : returnReason,
      refundMethod,
      totalAmount: getTotalReturnAmount(),
      timestamp: new Date().toISOString()
    };
    onConfirm(returnData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-dd-warning/10 rounded-xl flex items-center justify-center">
              <RotateCcw className="w-5 h-5 text-dd-warning" />
            </div>
            <div>
              <h2 className="text-xl text-dd-text">Sale Return</h2>
              <p className="text-sm text-dd-muted">Process return for Order {order.id}</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Left: Items to Return */}
            <div className="sm:col-span-2">
              <h3 className="text-lg mb-4 text-dd-text">Select Items to Return</h3>
              
              <div className="space-y-2">
                {mockItems.map((item) => {
                  const returnItem = returnItems.find(i => i.id === item.id);
                  const returnQty = returnItem?.returnQty || 0;

                  return (
                    <div
                      key={item.id}
                      className={`bg-white p-4 rounded-xl border-2 transition-all ${
                        returnQty > 0
                          ? 'border-dd-warning bg-dd-warning/5'
                          : 'border-dd-border'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-dd-text font-medium">{item.name}</p>
                          <p className="text-xs text-dd-muted">
                            Original Qty: {item.qty} × AED {item.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-dd-text font-medium">AED {item.total.toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Return Quantity Selector */}
                      <div className="flex items-center justify-between bg-gray-50 p-2 rounded-lg max-2xl:flex-wrap gap-y-2">
                        <span className="text-xs text-dd-muted">Return Qty:</span>
                        <div className="flex items-center gap-2 max-2xl:flex-wrap">
                          <button
                            onClick={() => toggleItemReturn(item.id, Math.max(0, returnQty - 1))}
                            disabled={returnQty === 0}
                            className="p-1 bg-white border border-dd-border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3 h-3 text-dd-muted" />
                          </button>
                          <span className="w-8 text-center text-sm text-dd-text font-medium">{returnQty}</span>
                          <button
                            onClick={() => toggleItemReturn(item.id, Math.min(item.qty, returnQty + 1))}
                            disabled={returnQty >= item.qty}
                            className="p-1 bg-white border border-dd-border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3 h-3 text-dd-muted" />
                          </button>
                          <button
                            onClick={() => toggleItemReturn(item.id, item.qty)}
                            className="ml-2 px-2 py-1 text-xs bg-dd-warning text-white rounded hover:bg-yellow-600 transition-colors whitespace-nowrap"
                          >
                            All
                          </button>
                        </div>
                      </div>

                      {returnQty > 0 && (
                        <div className="mt-2 bg-dd-warning/10 p-2 rounded-lg flex items-center justify-between">
                          <span className="text-xs text-dd-warning">Return Amount:</span>
                          <span className="text-sm text-dd-warning font-semibold">
                            AED {(item.price * returnQty).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Return Details */}
            <div>
              <h3 className="text-lg mb-4 text-dd-text">Return Details</h3>
              
              <div className="space-y-4">
                {/* Return Reason */}
                <div>
                  <label className="text-sm text-dd-muted block mb-2">Return Reason *</label>
                  <select
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="w-full px-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-warning"
                  >
                    <option value="">Select reason</option>
                    {reasons.map((reason) => (
                      <option key={reason} value={reason}>{reason}</option>
                    ))}
                  </select>
                </div>

                {/* Custom Reason */}
                {returnReason === 'Other' && (
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">Specify Reason</label>
                    <textarea
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      placeholder="Enter reason for return..."
                      rows={3}
                      className="w-full px-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-warning resize-none"
                    />
                  </div>
                )}

                {/* Refund Method */}
                <div>
                  <label className="text-sm text-dd-muted block mb-2">Refund Method *</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setRefundMethod('original')}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                        refundMethod === 'original'
                          ? 'border-dd-warning bg-dd-warning/5'
                          : 'border-dd-border hover:border-dd-warning/50'
                      }`}
                    >
                      <p className={`text-sm font-medium ${refundMethod === 'original' ? 'text-dd-warning' : 'text-dd-text'}`}>
                        Original Payment Method
                      </p>
                      <p className="text-xs text-dd-muted mt-1">Refund to original payment</p>
                    </button>
                    <button
                      onClick={() => setRefundMethod('cash')}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                        refundMethod === 'cash'
                          ? 'border-dd-warning bg-dd-warning/5'
                          : 'border-dd-border hover:border-dd-warning/50'
                      }`}
                    >
                      <p className={`text-sm font-medium ${refundMethod === 'cash' ? 'text-dd-warning' : 'text-dd-text'}`}>
                        Cash Refund
                      </p>
                      <p className="text-xs text-dd-muted mt-1">Issue cash refund</p>
                    </button>
                    <button
                      onClick={() => setRefundMethod('credit')}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                        refundMethod === 'credit'
                          ? 'border-dd-warning bg-dd-warning/5'
                          : 'border-dd-border hover:border-dd-warning/50'
                      }`}
                    >
                      <p className={`text-sm font-medium ${refundMethod === 'credit' ? 'text-dd-warning' : 'text-dd-text'}`}>
                        Store Credit
                      </p>
                      <p className="text-xs text-dd-muted mt-1">Add to customer balance</p>
                    </button>
                  </div>
                </div>

                {/* Return Summary */}
                <div className="bg-gradient-to-br from-dd-warning/10 to-dd-warning/5 p-4 rounded-xl border border-dd-warning/20">
                  <p className="text-xs text-dd-muted mb-3">Return Summary</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dd-muted">Items to Return:</span>
                      <span className="text-dd-text font-medium">{returnItems.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dd-muted">Total Qty:</span>
                      <span className="text-dd-text font-medium">
                        {returnItems.reduce((sum, item) => sum + item.returnQty, 0)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-dd-warning/20 flex items-center justify-between">
                      <span className="text-sm text-dd-muted">Refund Amount:</span>
                      <span className="text-xl text-dd-warning font-semibold">
                        AED {getTotalReturnAmount().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Warning */}
                <div className="bg-red-50 border border-red-200 p-3 rounded-lg flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-red-800">
                    This action will create a return record and process the refund. Manager approval required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="text-sm text-dd-muted">
            {returnItems.length > 0 ? (
              <span>Returning {returnItems.length} item(s) • AED {getTotalReturnAmount().toFixed(2)}</span>
            ) : (
              <span>Select items to return</span>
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
              onClick={handleConfirmReturn}
              disabled={returnItems.length === 0 || !returnReason || (returnReason === 'Other' && !customReason)}
              className="px-6 py-2 bg-dd-warning text-white rounded-xl hover:bg-yellow-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Process Return
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
