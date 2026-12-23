import { X, Edit2, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface WeighBarcodeSheetProps {
  onClose: () => void;
  onAdd: (item: any) => void;
  onEditModifiers?: () => void;
}

export default function WeighBarcodeSheet({ onClose, onAdd, onEditModifiers }: WeighBarcodeSheetProps) {
  const [parsedItem] = useState({
    name: 'Fresh Salmon',
    barcode: '2801234008252',
    weightKg: 0.825,
    pricePerKg: 120.00,
    image: 'salmon'
  });

  const [weight, setWeight] = useState(parsedItem.weightKg.toString());
  const [selectedSeat, setSelectedSeat] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('none');
  const [itemNote, setItemNote] = useState('');

  const lineTotal = parseFloat(weight) * parsedItem.pricePerKg;

  const handleAdd = () => {
    if (!weight || parseFloat(weight) <= 0) {
      alert('Please enter a valid weight');
      return;
    }

    onAdd({
      ...parsedItem,
      weight: parseFloat(weight),
      finalPrice: lineTotal,
      seat: selectedSeat,
      course: selectedCourse,
      note: itemNote
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Sheet/WeighConfirm */}
      <div className="relative bg-white rounded-t-3xl shadow-2xl w-full max-w-4xl animate-slide-up" style={{ maxHeight: '85vh' }}>
        {/* Sheet/Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-dd-border">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Confirm Weight Item</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Sheet/Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 200px)' }}>
          {/* Card/Item */}
          <div className="grid grid-cols-3 gap-4">
            {/* Media/Image */}
            <div className="col-span-1">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                <ShoppingCart className="w-16 h-16 text-gray-300" />
              </div>
            </div>

            {/* Item Info */}
            <div className="col-span-2">
              <h3 className="text-lg text-dd-text font-semibold mb-2">{parsedItem.name}</h3>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-dd-muted">Barcode:</span>
                  <span className="text-dd-text font-mono">{parsedItem.barcode}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-dd-muted">Price per Kg:</span>
                  <span className="text-dd-text font-semibold">AED {parsedItem.pricePerKg.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Parsed */}
          <div className="bg-dd-saffron/5 border border-dd-saffron/20 rounded-xl p-4">
            <h3 className="text-sm text-dd-text font-medium mb-3">Parsed Weight Details</h3>
            
            <div className="space-y-3">
              {/* Row/Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Weight (Kg)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-lg text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      min="0"
                      step="0.001"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dd-muted text-sm">Kg</span>
                    <button
                      onClick={() => {}}
                      className="absolute right-10 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-dd-muted" />
                    </button>
                  </div>
                </div>

                {/* Row/UnitPrice */}
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Price / Kg</label>
                  <div className="px-3 py-2 bg-gray-50 border border-dd-border rounded-lg">
                    <span className="text-dd-text font-semibold">AED {parsedItem.pricePerKg.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Row/Total */}
              <div className="pt-3 border-t border-dd-saffron/20">
                <div className="flex items-center justify-between">
                  <span className="text-dd-text font-medium">Line Total</span>
                  <span className="text-xl sm:text-2xl text-dd-saffron font-bold">
                    AED {lineTotal.toFixed(2)}
                  </span>
                </div>
                <div className="text-xs text-dd-muted mt-1">
                  {parseFloat(weight).toFixed(3)} Kg × AED {parsedItem.pricePerKg.toFixed(2)}/Kg
                </div>
              </div>
            </div>
          </div>

          {/* Card/Options */}
          <div className="space-y-3">
            <h3 className="text-sm text-dd-text font-medium">Additional Options</h3>

            {/* F/Select SeatTag + CourseTag */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1">Seat</label>
                <select
                  value={selectedSeat}
                  onChange={(e) => setSelectedSeat(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="all">All Seats</option>
                  <option value="seat-1">Seat 1</option>
                  <option value="seat-2">Seat 2</option>
                  <option value="seat-3">Seat 3</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-dd-muted mb-1">Course</label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="none">No Course</option>
                  <option value="starter">Starter</option>
                  <option value="main">Main</option>
                  <option value="dessert">Dessert</option>
                </select>
              </div>
            </div>

            {/* F/Textarea ItemNote */}
            <div>
              <label className="block text-xs text-dd-muted mb-1">Special Instructions (Optional)</label>
              <textarea
                value={itemNote}
                onChange={(e) => setItemNote(e.target.value)}
                placeholder="e.g., boneless, extra fresh..."
                className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* Sheet/Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center gap-2 max-sm:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          
          {onEditModifiers && (
            <button
              onClick={onEditModifiers}
              className="px-4 py-2 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Edit Modifiers
            </button>
          )}
          
          <button
            onClick={handleAdd}
            className="flex-1 px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl font-medium hover:bg-[#e6940a] transition-colors whitespace-nowrap"
            style={{ minHeight: '52px' }}
          >
            Add to KOT Draft
          </button>
        </div>
      </div>
    </div>
  );
}
