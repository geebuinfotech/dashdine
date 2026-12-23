import { useState } from 'react';
import { X, Bike, User, Phone, MapPin, Clock } from 'lucide-react';

interface DeliveryAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderDetails: {
    orderId: string;
    customerName: string;
    address?: string;
    subtotal: number;
    tax: number;
    total: number;
  };
  onAssign: (deliveryPerson: any) => void;
}

export default function DeliveryAssignmentModal({ isOpen, onClose, orderDetails, onAssign }: DeliveryAssignmentModalProps) {
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);

  if (!isOpen) return null;

  const deliveryPersons = [
    { 
      id: 'DP001', 
      name: 'Ahmed Ali', 
      phone: '+971 50 123 4567', 
      status: 'available',
      activeOrders: 0,
      vehicleNumber: 'DXB-12345'
    },
    { 
      id: 'DP002', 
      name: 'Mohammed Hassan', 
      phone: '+971 55 234 5678', 
      status: 'available',
      activeOrders: 0,
      vehicleNumber: 'DXB-23456'
    },
    { 
      id: 'DP003', 
      name: 'Ali Khalid', 
      phone: '+971 52 345 6789', 
      status: 'on-delivery',
      activeOrders: 2,
      vehicleNumber: 'DXB-34567'
    },
    { 
      id: 'DP004', 
      name: 'Rashid Ahmed', 
      phone: '+971 56 456 7890', 
      status: 'on-delivery',
      activeOrders: 1,
      vehicleNumber: 'DXB-45678'
    }
  ];

  const handleAssign = () => {
    const person = deliveryPersons.find(p => p.id === selectedPerson);
    if (person) {
      onAssign(person);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-white border-b border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-dd-text mb-1 flex items-center gap-2">
              <Bike className="w-7 h-7" />
              Assign Delivery Person
            </h2>
            <p className="text-dd-muted">Order {orderDetails.orderId}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-dd-muted" />
          </button>
        </div>

        {/* Order Details Bar */}
        <div className="bg-blue-50 border-b border-blue-200 p-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <div>
              <div className="text-xs text-dd-muted">Customer</div>
              <div className="text-sm text-dd-text font-semibold">{orderDetails.customerName}</div>
            </div>
            {orderDetails.address && (
              <div className="flex items-center gap-1 text-xs text-dd-muted">
                <MapPin className="w-3 h-3" />
                <span>{orderDetails.address}</span>
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="text-xs text-dd-muted">Order Total</div>
            <div className="text-lg text-dd-navy font-bold">AED {orderDetails.total.toFixed(2)}</div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-4">
            {deliveryPersons.map((person) => {
              const isSelected = selectedPerson === person.id;
              const isAvailable = person.status === 'available';

              return (
                <button
                  key={person.id}
                  onClick={() => setSelectedPerson(person.id)}
                  className={`p-4 rounded-2xl border-2 transition-all text-left ${
                    isSelected
                      ? 'border-dd-saffron bg-dd-saffron/5 shadow-lg'
                      : 'border-dd-border bg-white hover:border-dd-saffron/50 hover:shadow'
                  }`}
                  style={{ minHeight: '56px' }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isAvailable ? 'bg-dd-success/10' : 'bg-dd-warning/10'
                      }`}>
                        <User className={`w-5 h-5 ${isAvailable ? 'text-dd-success' : 'text-dd-warning'}`} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-dd-text">{person.name}</div>
                        <div className="text-xs text-dd-muted">{person.id}</div>
                      </div>
                    </div>
                    <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium ${
                      isAvailable 
                        ? 'bg-dd-success/10 text-dd-success' 
                        : 'bg-dd-warning/10 text-dd-warning'
                    }`}>
                      {isAvailable ? 'Available' : 'On Delivery'}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-dd-muted">
                      <Phone className="w-3 h-3" />
                      <span>{person.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-dd-muted">
                      <Bike className="w-3 h-3" />
                      <span>{person.vehicleNumber}</span>
                    </div>
                    {person.activeOrders > 0 && (
                      <div className="flex items-center gap-2 text-xs text-dd-warning">
                        <Clock className="w-3 h-3" />
                        <span>{person.activeOrders} active order{person.activeOrders > 1 ? 's' : ''}</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-end gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors font-semibold whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Cancel
          </button>
          <button
            onClick={handleAssign}
            disabled={!selectedPerson}
            className="px-8 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Assign Delivery Person
          </button>
        </div>
      </div>
    </div>
  );
}