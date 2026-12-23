import { useState } from 'react';
import { X, Bike, User, MapPin, CheckCircle, Clock, Package } from 'lucide-react';
import SettlementModal from '../modals/SettlementModal';

interface DeliverySettlementScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DeliverySettlementScreen({ isOpen, onClose }: DeliverySettlementScreenProps) {
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [showSettlementModal, setShowSettlementModal] = useState(false);

  if (!isOpen) return null;

  // Mock data for delivery persons with their orders
  const deliveryPersons = [
    {
      id: 'DP003',
      name: 'Ali Khalid',
      phone: '+971 52 345 6789',
      vehicleNumber: 'DXB-34567',
      orders: [
        { 
          id: 'DD-10295', 
          customer: 'Ahmed Ali', 
          address: 'Dubai Marina, Tower 5, Apt 1203',
          total: 225.00, 
          deliveredAt: '8:45 PM',
          status: 'delivered',
          paymentStatus: 'pending'
        },
        { 
          id: 'DD-10301', 
          customer: 'Sarah Mohammed', 
          address: 'JBR, Building 3, Apt 805',
          total: 145.50, 
          deliveredAt: '9:02 PM',
          status: 'delivered',
          paymentStatus: 'pending'
        }
      ]
    },
    {
      id: 'DP004',
      name: 'Rashid Ahmed',
      phone: '+971 56 456 7890',
      vehicleNumber: 'DXB-45678',
      orders: [
        { 
          id: 'DD-10298', 
          customer: 'John Smith', 
          address: 'Downtown, Boulevard Plaza, Tower 2',
          total: 185.00, 
          deliveredAt: '8:30 PM',
          status: 'delivered',
          paymentStatus: 'pending'
        },
        { 
          id: 'DD-10302', 
          customer: 'Fatima Hassan', 
          address: 'Business Bay, Executive Tower',
          total: 165.00, 
          deliveredAt: '8:55 PM',
          status: 'delivered',
          paymentStatus: 'pending'
        },
        { 
          id: 'DD-10305', 
          customer: 'Omar Khalid', 
          address: 'DIFC, Gate Village 4',
          total: 210.00, 
          deliveredAt: '9:15 PM',
          status: 'delivered',
          paymentStatus: 'pending'
        }
      ]
    }
  ];

  const selectedPersonData = deliveryPersons.find(p => p.id === selectedPerson);
  const selectedOrdersData = selectedPersonData?.orders.filter(o => selectedOrders.includes(o.id)) || [];
  const totalAmount = selectedOrdersData.reduce((sum, order) => sum + order.total, 0);

  const handleToggleOrder = (orderId: string) => {
    if (selectedOrders.includes(orderId)) {
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
    } else {
      setSelectedOrders([...selectedOrders, orderId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedPersonData) {
      if (selectedOrders.length === selectedPersonData.orders.length) {
        setSelectedOrders([]);
      } else {
        setSelectedOrders(selectedPersonData.orders.map(o => o.id));
      }
    }
  };

  const handleProceedToSettlement = () => {
    if (selectedOrders.length === 0) {
      alert('Please select at least one order to settle');
      return;
    }
    setShowSettlementModal(true);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Modal Header */}
          <div className="bg-dd-navy p-4 sm:p-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                <Bike className="w-7 h-7" />
                Delivery Settlement
              </h2>
              <p className="text-white/70">Settle completed deliveries and collect payments</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors flex-shrink-0"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
            {/* Left Panel - Delivery Persons List */}
            <div className="w-full xl:w-80 bg-gray-50 border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto p-4 max-h-[50vh] xl:max-h-none flex-shrink-0">
              <h3 className="text-sm font-semibold text-dd-text mb-3">Delivery Persons</h3>
              <div className="space-y-2">
                {deliveryPersons.map((person) => {
                  const isSelected = selectedPerson === person.id;
                  const pendingOrders = person.orders.filter(o => o.paymentStatus === 'pending').length;

                  return (
                    <button
                      key={person.id}
                      onClick={() => {
                        setSelectedPerson(person.id);
                        setSelectedOrders([]);
                      }}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                        isSelected
                          ? 'border-dd-saffron bg-white shadow-md'
                          : 'border-transparent bg-white hover:border-dd-saffron/30'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-dd-success/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-dd-success" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-dd-text">{person.name}</div>
                          <div className="text-xs text-dd-muted">{person.id}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-dd-muted mb-2">
                        <Bike className="w-3 h-3" />
                        <span>{person.vehicleNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-dd-muted">{pendingOrders} pending order{pendingOrders !== 1 ? 's' : ''}</span>
                        <span className="text-sm font-bold text-dd-navy">
                          AED {person.orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Panel - Orders for Selected Person */}
            <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 sm:p-6 min-w-0">
              {selectedPersonData ? (
                <>
                  {/* Person Header */}
                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-dd-success/10 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-dd-success" />
                        </div>
                        <div>
                          <div className="text-lg font-bold text-dd-text">{selectedPersonData.name}</div>
                          <div className="text-sm text-dd-muted">{selectedPersonData.phone}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-dd-muted">Total to Collect</div>
                        <div className="text-xl sm:text-2xl font-bold text-dd-navy">
                          AED {selectedPersonData.orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
                        </div>
                        <div className="text-xs text-dd-muted">{selectedPersonData.orders.length} order{selectedPersonData.orders.length !== 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  </div>

                  {/* Select All / Deselect All */}
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-sm font-semibold text-dd-text">
                      Delivered Orders ({selectedPersonData.orders.length})
                    </h3>
                    <button
                      onClick={handleSelectAll}
                      className="text-xs text-dd-info hover:underline font-medium"
                    >
                      {selectedOrders.length === selectedPersonData.orders.length ? 'Deselect All' : 'Select All'}
                    </button>
                  </div>

                  {/* Orders Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {selectedPersonData.orders.map((order) => {
                      const isSelected = selectedOrders.includes(order.id);

                      return (
                        <div
                          key={order.id}
                          onClick={() => handleToggleOrder(order.id)}
                          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-dd-success bg-dd-success/5 shadow-md'
                              : 'border-dd-border bg-white hover:border-dd-saffron/50'
                          }`}
                        >
                          {/* Order Header */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleToggleOrder(order.id)}
                                className="w-4 h-4 text-dd-success focus:ring-2 focus:ring-dd-success rounded"
                              />
                              <span className="text-sm font-semibold text-dd-text">{order.id}</span>
                            </div>
                            <span className="px-2 py-1 bg-dd-success/10 text-dd-success rounded-lg text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                              <CheckCircle className="w-3 h-3" />
                              Delivered
                            </span>
                          </div>

                          {/* Customer Info */}
                          <div className="space-y-2 mb-3">
                            <div className="flex items-center gap-2 text-sm text-dd-text">
                              <User className="w-3.5 h-3.5 text-dd-muted" />
                              <span className="font-medium">{order.customer}</span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-dd-muted">
                              <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{order.address}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-dd-muted">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Delivered at {order.deliveredAt}</span>
                            </div>
                          </div>

                          {/* Order Total */}
                          <div className="pt-3 border-t border-dd-border flex items-center justify-between">
                            <span className="text-xs text-dd-muted">Order Total</span>
                            <span className="text-lg font-bold text-dd-navy">AED {order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Package className="w-16 h-16 text-dd-muted/30 mb-4" />
                  <h3 className="text-lg font-semibold text-dd-text mb-2">Select Delivery Person</h3>
                  <p className="text-sm text-dd-muted">Choose a delivery person to view their orders</p>
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          {selectedPersonData && (
            <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-between flex-shrink-0 max-2xl:flex-wrap gap-y-2">
              <div>
                <p className="text-xs text-dd-muted">Selected Orders: {selectedOrders.length}</p>
                <p className="text-xl sm:text-2xl font-bold text-dd-navy">AED {totalAmount.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors font-semibold whitespace-nowrap"
                  style={{ minHeight: '52px' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleProceedToSettlement}
                  disabled={selectedOrders.length === 0}
                  className="px-8 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                  style={{ minHeight: '52px' }}
                >
                  Proceed to Settlement ({selectedOrders.length})
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Settlement Modal */}
      {showSettlementModal && selectedPersonData && (
        <SettlementModal
          isOpen={showSettlementModal}
          onClose={() => {
            setShowSettlementModal(false);
            // On successful settlement, you can close the delivery settlement screen
            // onClose();
          }}
          orderDetails={{
            orderId: `Batch Settlement - ${selectedOrders.length} orders`,
            customerName: `${selectedPersonData.name} (Delivery Person)`,
            subtotal: totalAmount / 1.05,
            tax: totalAmount - (totalAmount / 1.05),
            total: totalAmount
          }}
        />
      )}
    </>
  );
}
