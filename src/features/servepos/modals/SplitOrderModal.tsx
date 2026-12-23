import { useState } from 'react';
import { X, Split, Check, MinusCircle, PlusCircle } from 'lucide-react';

interface SplitOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (splits: any[]) => void;
  order: any;
}

export default function SplitOrderModal({ isOpen, onClose, onConfirm, order }: SplitOrderModalProps) {
  const [splitCount, setSplitCount] = useState(2);
  const [splitMethod, setSplitMethod] = useState<'equal' | 'custom'>('equal');
  const [customSplits, setCustomSplits] = useState<any[]>([]);

  if (!isOpen || !order) return null;

  const mockItems = [
    { id: '1', name: 'Margherita Pizza', qty: 2, price: 45.00, total: 90.00 },
    { id: '2', name: 'Caesar Salad', qty: 1, price: 25.00, total: 25.00 },
    { id: '3', name: 'Pasta Carbonara', qty: 1, price: 38.00, total: 38.00 },
    { id: '4', name: 'Tiramisu', qty: 2, price: 18.00, total: 36.00 }
  ];

  const totalAmount = mockItems.reduce((sum, item) => sum + item.total, 0);

  const handleSplitEqual = () => {
    const splits = Array.from({ length: splitCount }, (_, i) => ({
      id: `split-${i + 1}`,
      name: `${order.type} - Split ${i + 1}`,
      amount: totalAmount / splitCount,
      items: mockItems.map(item => ({
        ...item,
        qty: item.qty / splitCount,
        total: item.total / splitCount
      }))
    }));
    onConfirm(splits);
    onClose();
  };

  const handleSplitCustom = () => {
    // Custom split logic
    onConfirm(customSplits);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-dd-info/10 rounded-xl flex items-center justify-center">
              <Split className="w-5 h-5 text-dd-info" />
            </div>
            <div>
              <h2 className="text-xl text-dd-text">Split Order</h2>
              <p className="text-sm text-dd-muted">Order {order.id} • {order.type}</p>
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
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Split Method */}
            <div>
              <h3 className="text-lg mb-4 text-dd-text">Split Method</h3>
              
              {/* Method Selector */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => setSplitMethod('equal')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    splitMethod === 'equal'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <p className={`text-sm font-medium mb-1 ${splitMethod === 'equal' ? 'text-dd-saffron' : 'text-dd-text'}`}>
                    Equal Split
                  </p>
                  <p className="text-xs text-dd-muted">Divide equally by count</p>
                </button>
                <button
                  onClick={() => setSplitMethod('custom')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    splitMethod === 'custom'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <p className={`text-sm font-medium mb-1 ${splitMethod === 'custom' ? 'text-dd-saffron' : 'text-dd-text'}`}>
                    Custom Split
                  </p>
                  <p className="text-xs text-dd-muted">Choose items per split</p>
                </button>
              </div>

              {/* Equal Split Configuration */}
              {splitMethod === 'equal' && (
                <div className="bg-gray-50 p-4 rounded-xl">
                  <label className="text-sm text-dd-muted block mb-3">Number of Splits</label>
                  <div className="flex items-center gap-3 mb-4">
                    <button
                      onClick={() => setSplitCount(Math.max(2, splitCount - 1))}
                      disabled={splitCount <= 2}
                      className="p-2 bg-white border border-dd-border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <MinusCircle className="w-5 h-5 text-dd-muted" />
                    </button>
                    <div className="flex-1 text-center min-w-0">
                      <span className="text-2xl sm:text-3xl text-dd-text font-semibold">{splitCount}</span>
                    </div>
                    <button
                      onClick={() => setSplitCount(Math.min(10, splitCount + 1))}
                      disabled={splitCount >= 10}
                      className="p-2 bg-white border border-dd-border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <PlusCircle className="w-5 h-5 text-dd-muted" />
                    </button>
                  </div>
                  
                  <div className="bg-white p-3 rounded-lg border border-dd-border">
                    <p className="text-xs text-dd-muted mb-1">Amount per split</p>
                    <p className="text-xl text-dd-saffron font-semibold">
                      AED {(totalAmount / splitCount).toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {/* Custom Split Configuration */}
              {splitMethod === 'custom' && (
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-4">Drag items to assign to each split order</p>
                  <div className="bg-white p-4 rounded-lg border-2 border-dashed border-dd-border text-center">
                    <p className="text-sm text-dd-muted">Custom split interface</p>
                    <p className="text-xs text-dd-muted mt-1">Coming soon</p>
                  </div>
                </div>
              )}

              {/* Split Preview */}
              <div className="mt-6">
                <h4 className="text-sm text-dd-muted mb-3">Split Preview</h4>
                <div className="space-y-2">
                  {Array.from({ length: splitMethod === 'equal' ? splitCount : 0 }, (_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-dd-saffron rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-medium">{i + 1}</span>
                        </div>
                        <span className="text-sm text-dd-text">Split {i + 1}</span>
                      </div>
                      <span className="text-sm text-dd-saffron font-medium">
                        AED {(totalAmount / splitCount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order Items */}
            <div>
              <h3 className="text-lg mb-4 text-dd-text">Original Order Items</h3>
              
              <div className="bg-gray-50 p-4 rounded-xl mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-dd-muted">Total Amount</span>
                  <span className="text-xl text-dd-text font-semibold">AED {totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-dd-muted">
                  <span>{mockItems.length} items</span>
                  <span>Total Qty: {mockItems.reduce((sum, item) => sum + item.qty, 0)}</span>
                </div>
              </div>

              <div className="space-y-2">
                {mockItems.map((item) => (
                  <div key={item.id} className="bg-white p-3 rounded-lg border border-dd-border">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dd-text font-medium">{item.name}</p>
                        <p className="text-xs text-dd-muted">Qty: {item.qty} × AED {item.price.toFixed(2)}</p>
                      </div>
                      <p className="text-sm text-dd-text font-medium">AED {item.total.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="text-sm text-dd-muted">
            {splitMethod === 'equal' && (
              <span>Creating {splitCount} new orders from {order.id}</span>
            )}
            {splitMethod === 'custom' && (
              <span>Custom split configuration</span>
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
              onClick={splitMethod === 'equal' ? handleSplitEqual : handleSplitCustom}
              disabled={splitMethod === 'custom'}
              className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              Confirm Split
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
