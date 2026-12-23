import { useState, useRef, useEffect } from 'react';
import { X, Scan, Package, User, CheckCircle, AlertCircle } from 'lucide-react';

interface DeliveryAssignmentScanScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

type ScanStep = 'order' | 'delivery-person' | 'success';

export default function DeliveryAssignmentScanScreen({ isOpen, onClose }: DeliveryAssignmentScanScreenProps) {
  const [currentStep, setCurrentStep] = useState<ScanStep>('order');
  const [scannedOrderId, setScannedOrderId] = useState('');
  const [scannedDeliveryPersonId, setScannedDeliveryPersonId] = useState('');
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [deliveryPersonDetails, setDeliveryPersonDetails] = useState<any>(null);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, currentStep]);

  if (!isOpen) return null;

  // Mock data
  const mockOrders = {
    'DD-10295': { 
      id: 'DD-10295', 
      customer: 'Ahmed Ali', 
      address: 'Dubai Marina, Tower 5, Apt 1203',
      total: 225.00,
      status: 'ready',
      type: 'Delivery'
    },
    'DD-10301': { 
      id: 'DD-10301', 
      customer: 'Sarah Mohammed', 
      address: 'JBR, Building 3, Apt 805',
      total: 145.50,
      status: 'ready',
      type: 'Delivery'
    }
  };

  const mockDeliveryPersons = {
    'DP001': { 
      id: 'DP001', 
      name: 'Ahmed Ali', 
      phone: '+971 50 123 4567',
      vehicleNumber: 'DXB-12345',
      status: 'available'
    },
    'DP002': { 
      id: 'DP002', 
      name: 'Mohammed Hassan', 
      phone: '+971 55 234 5678',
      vehicleNumber: 'DXB-23456',
      status: 'available'
    },
    'DP003': { 
      id: 'DP003', 
      name: 'Ali Khalid', 
      phone: '+971 52 345 6789',
      vehicleNumber: 'DXB-34567',
      status: 'on-delivery'
    }
  };

  const handleScanInput = (value: string) => {
    const trimmedValue = value.trim().toUpperCase();
    
    if (currentStep === 'order') {
      // Look for order
      const order = mockOrders[trimmedValue];
      if (order) {
        if (order.type !== 'Delivery') {
          setError('This is not a delivery order');
          setTimeout(() => setError(''), 3000);
          return;
        }
        if (order.status !== 'ready') {
          setError('Order is not ready for delivery');
          setTimeout(() => setError(''), 3000);
          return;
        }
        setScannedOrderId(trimmedValue);
        setOrderDetails(order);
        setCurrentStep('delivery-person');
        setError('');
      } else {
        setError('Order not found');
        setTimeout(() => setError(''), 3000);
      }
    } else if (currentStep === 'delivery-person') {
      // Look for delivery person
      const person = mockDeliveryPersons[trimmedValue];
      if (person) {
        setScannedDeliveryPersonId(trimmedValue);
        setDeliveryPersonDetails(person);
        setCurrentStep('success');
        setError('');
        
        // Auto close after 3 seconds
        setTimeout(() => {
          handleReset();
          onClose();
        }, 3000);
      } else {
        setError('Delivery person not found');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value;
      handleScanInput(value);
      e.currentTarget.value = '';
    }
  };

  const handleReset = () => {
    setCurrentStep('order');
    setScannedOrderId('');
    setScannedDeliveryPersonId('');
    setOrderDetails(null);
    setDeliveryPersonDetails(null);
    setError('');
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal Header */}
        <div className="bg-dd-navy p-4 sm:p-6 flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
              <Scan className="w-7 h-7" />
              Assign Delivery - Barcode Scanner
            </h2>
            <p className="text-white/70">Scan order and delivery person ID to assign</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              {/* Step 1 */}
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  currentStep === 'order' 
                    ? 'border-dd-saffron bg-dd-saffron text-dd-navy' 
                    : currentStep === 'delivery-person' || currentStep === 'success'
                    ? 'border-dd-success bg-dd-success text-white'
                    : 'border-dd-border bg-white text-dd-muted'
                }`}>
                  {currentStep === 'delivery-person' || currentStep === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Package className="w-5 h-5" />
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  currentStep === 'order' ? 'text-dd-text' : 'text-dd-muted'
                }`}>
                  Scan Order
                </span>
              </div>

              {/* Divider */}
              <div className={`w-12 h-0.5 ${
                currentStep === 'delivery-person' || currentStep === 'success' 
                  ? 'bg-dd-success' 
                  : 'bg-dd-border'
              }`} />

              {/* Step 2 */}
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  currentStep === 'delivery-person'
                    ? 'border-dd-saffron bg-dd-saffron text-dd-navy'
                    : currentStep === 'success'
                    ? 'border-dd-success bg-dd-success text-white'
                    : 'border-dd-border bg-white text-dd-muted'
                }`}>
                  {currentStep === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  currentStep === 'delivery-person' ? 'text-dd-text' : 'text-dd-muted'
                }`}>
                  Scan Delivery Person
                </span>
              </div>
            </div>
          </div>

          {/* Scanning Area */}
          {currentStep !== 'success' && (
            <div className="space-y-6">
              {/* Scan Instruction */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-dd-saffron/10 rounded-3xl mb-4">
                  <Scan className="w-12 h-12 text-dd-saffron animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-dd-text mb-2">
                  {currentStep === 'order' ? 'Scan Order Barcode' : 'Scan Delivery Person ID'}
                </h3>
                <p className="text-sm text-dd-muted">
                  {currentStep === 'order' 
                    ? 'Point scanner at the order receipt barcode or type order ID'
                    : 'Point scanner at the delivery person ID card barcode or type ID'
                  }
                </p>
              </div>

              {/* Hidden Input for Barcode Scanner */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                <label className="block text-sm font-semibold text-dd-text mb-2">
                  {currentStep === 'order' ? 'Order ID' : 'Delivery Person ID'}
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  onKeyPress={handleKeyPress}
                  placeholder={currentStep === 'order' ? 'DD-XXXXX' : 'DPXXX'}
                  className="w-full px-4 py-3 bg-white border-2 border-blue-300 rounded-xl text-lg font-mono text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron focus:border-transparent"
                  autoFocus
                />
                <p className="text-xs text-blue-600 mt-2">
                  Auto-scans on barcode read or press Enter to submit
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <p className="text-sm font-medium text-red-600">{error}</p>
                </div>
              )}

              {/* Order Details (if scanned) */}
              {orderDetails && currentStep === 'delivery-person' && (
                <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h4 className="text-sm font-semibold text-dd-text">Order Scanned</h4>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-dd-muted">Order ID:</span>
                      <span className="font-semibold text-dd-text">{orderDetails.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dd-muted">Customer:</span>
                      <span className="font-medium text-dd-text">{orderDetails.customer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dd-muted">Amount:</span>
                      <span className="font-bold text-dd-navy">AED {orderDetails.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Success Screen */}
          {currentStep === 'success' && orderDetails && deliveryPersonDetails && (
            <div className="text-center space-y-6">
              {/* Success Icon */}
              <div className="inline-flex items-center justify-center w-24 h-24 bg-dd-success/10 rounded-3xl">
                <CheckCircle className="w-12 h-12 text-dd-success" />
              </div>

              {/* Success Message */}
              <div>
                <h3 className="text-2xl font-bold text-dd-text mb-2">Assignment Successful!</h3>
                <p className="text-sm text-dd-muted">Delivery has been assigned successfully</p>
              </div>

              {/* Assignment Details */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-dd-border">
                  <div className="text-left">
                    <div className="text-xs text-dd-muted mb-1">Order</div>
                    <div className="font-bold text-dd-text">{orderDetails.id}</div>
                    <div className="text-sm text-dd-muted">{orderDetails.customer}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-dd-muted mb-1">Amount</div>
                    <div className="text-lg font-bold text-dd-navy">AED {orderDetails.total.toFixed(2)}</div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="w-8 h-0.5 bg-dd-success" />
                  <div className="mx-2 w-6 h-6 bg-dd-success rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-8 h-0.5 bg-dd-success" />
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-dd-border">
                  <div className="w-12 h-12 bg-dd-success/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-dd-success" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="font-bold text-dd-text">{deliveryPersonDetails.name}</div>
                    <div className="text-sm text-dd-muted">{deliveryPersonDetails.id}</div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-dd-muted">
                Closing automatically in 3 seconds...
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {currentStep !== 'success' && (
          <div className="bg-gray-50 border-t border-dd-border p-4 sm:p-6 flex items-center justify-between">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-white border-2 border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors font-semibold whitespace-nowrap"
              style={{ minHeight: '52px' }}
            >
              Reset
            </button>
            <button
              onClick={handleClose}
              className="px-6 py-3 bg-dd-navy text-white rounded-xl hover:bg-dd-navy/90 transition-colors font-semibold whitespace-nowrap"
              style={{ minHeight: '52px' }}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
