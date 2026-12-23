import { X, Utensils, ShoppingBag, Truck, Globe } from 'lucide-react';

interface OrderTypeSelectionModalProps {
  onClose: () => void;
  onSelectType: (type: 'dine-in' | 'takeaway' | 'delivery' | 'online') => void;
}

export default function OrderTypeSelectionModal({ onClose, onSelectType }: OrderTypeSelectionModalProps) {
  const orderTypes = [
    {
      id: 'dine-in' as const,
      name: 'Dine In',
      description: 'Table service with KOT rounds',
      icon: Utensils,
      color: 'bg-dd-info',
      bgColor: 'bg-dd-info/10',
      borderColor: 'border-dd-info'
    },
    {
      id: 'takeaway' as const,
      name: 'Take Away',
      description: 'Counter pickup with token',
      icon: ShoppingBag,
      color: 'bg-dd-warning',
      bgColor: 'bg-dd-warning/10',
      borderColor: 'border-dd-warning'
    },
    {
      id: 'delivery' as const,
      name: 'Delivery',
      description: 'Home delivery orders',
      icon: Truck,
      color: 'bg-dd-success',
      bgColor: 'bg-dd-success/10',
      borderColor: 'border-dd-success'
    },
    {
      id: 'online' as const,
      name: 'Online',
      description: 'Aggregator platforms',
      icon: Globe,
      color: 'bg-dd-teal',
      bgColor: 'bg-dd-teal/10',
      borderColor: 'border-dd-teal'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Create New Order</h2>
              <p className="text-sm text-dd-muted">Select order type to begin</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-4">
            {orderTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => onSelectType(type.id)}
                  className={`group relative bg-white border-2 ${type.borderColor} rounded-2xl p-6 hover:shadow-xl transition-all text-left overflow-hidden`}
                  style={{ minHeight: '180px' }}
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 ${type.bgColor} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 ${type.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Text */}
                    <h3 className="text-lg text-dd-text font-semibold mb-2">{type.name}</h3>
                    <p className="text-sm text-dd-muted">{type.description}</p>

                    {/* Arrow indicator */}
                    <div className="mt-4 flex items-center gap-2 text-dd-saffron opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm font-medium">Continue</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>

                  {/* Touch target meets 56px minimum */}
                  <div className="absolute inset-0" style={{ minHeight: '56px' }} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border">
          <div className="flex items-center justify-between text-sm text-dd-muted">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-dd-success rounded-full animate-pulse" />
              <span>Ready to accept orders</span>
            </div>
            <button
              onClick={onClose}
              className="text-dd-muted hover:text-dd-text transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}