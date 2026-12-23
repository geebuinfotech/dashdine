import { X, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

interface ModifiersSheetProps {
  item: {
    id: string;
    name: string;
    price: number;
    station?: string;
  };
  onClose: () => void;
  onAdd: (item: any) => void;
  mode?: 'add' | 'edit';
  roundNumber?: number;
}

export default function ModifiersSheet({ item, onClose, onAdd, mode = 'add', roundNumber = 3 }: ModifiersSheetProps) {
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('regular');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedCooking, setSelectedCooking] = useState('');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [itemNote, setItemNote] = useState('');
  const [showSizeError, setShowSizeError] = useState(false);
  const [showCookingError, setShowCookingError] = useState(false);
  const [showAddOnError, setShowAddOnError] = useState(false);

  const MAX_ADDONS = 3;

  const variants = [
    { id: 'regular', name: 'Regular', price: 0 },
    { id: 'large', name: 'Large', price: 5 }
  ];

  const sizeOptions = [
    { id: 'regular', name: 'Regular', price: 0 },
    { id: 'large', name: 'Large', price: 3 },
    { id: 'extra-large', name: 'Extra Large', price: 6 }
  ];

  const cookingOptions = [
    { id: 'rare', name: 'Rare', price: 0 },
    { id: 'medium', name: 'Medium', price: 0 },
    { id: 'well-done', name: 'Well Done', price: 0 }
  ];

  const addOnOptions = [
    { id: 'extra-cheese', name: 'Extra Cheese', price: 2 },
    { id: 'bacon', name: 'Bacon', price: 4 },
    { id: 'mushrooms', name: 'Mushrooms', price: 3 },
    { id: 'olives', name: 'Olives', price: 2 },
    { id: 'jalapenos', name: 'Jalapeños', price: 2 },
    { id: 'avocado', name: 'Avocado', price: 5 }
  ];

  const quickNotes = [
    { id: 'no-onion', label: 'No Onion' },
    { id: 'extra-spicy', label: 'Extra Spicy' },
    { id: 'cut-in-half', label: 'Cut in Half' }
  ];

  const handleAddOnToggle = (optionId: string) => {
    if (selectedAddOns.includes(optionId)) {
      setSelectedAddOns(selectedAddOns.filter((id) => id !== optionId));
      setShowAddOnError(false);
    } else {
      if (selectedAddOns.length >= MAX_ADDONS) {
        setShowAddOnError(true);
        setTimeout(() => setShowAddOnError(false), 3000);
      } else {
        setSelectedAddOns([...selectedAddOns, optionId]);
      }
    }
  };

  const handleQuickNoteClick = (note: string) => {
    if (itemNote.includes(note)) {
      setItemNote(itemNote.replace(note, '').trim());
    } else {
      setItemNote(itemNote ? `${itemNote}, ${note}` : note);
    }
  };

  const handleClear = () => {
    setQty(1);
    setSelectedVariant('regular');
    setSelectedSize('');
    setSelectedCooking('');
    setSelectedAddOns([]);
    setItemNote('');
    setShowSizeError(false);
    setShowCookingError(false);
    setShowAddOnError(false);
  };

  const calculateTotal = () => {
    let total = item.price;
    
    // Add variant price
    const variant = variants.find((v) => v.id === selectedVariant);
    if (variant) total += variant.price;
    
    // Add size price
    if (selectedSize) {
      const size = sizeOptions.find((s) => s.id === selectedSize);
      if (size) total += size.price;
    }
    
    // Add selected add-ons prices
    selectedAddOns.forEach((addonId) => {
      const addon = addOnOptions.find((a) => a.id === addonId);
      if (addon) total += addon.price;
    });
    
    return total * qty;
  };

  const getAddOnTotal = () => {
    let addOnTotal = 0;
    selectedAddOns.forEach((addonId) => {
      const addon = addOnOptions.find((a) => a.id === addonId);
      if (addon) addOnTotal += addon.price;
    });
    return addOnTotal * qty;
  };

  const handleAdd = () => {
    // Validate required fields
    if (!selectedSize) {
      setShowSizeError(true);
      return;
    }
    if (!selectedCooking) {
      setShowCookingError(true);
      return;
    }

    const modifiers: string[] = [];
    
    // Add selected variant
    const variant = variants.find((v) => v.id === selectedVariant);
    if (variant && variant.id !== 'regular') modifiers.push(variant.name);
    
    // Add selected size
    if (selectedSize) {
      const size = sizeOptions.find((s) => s.id === selectedSize);
      if (size) modifiers.push(size.name);
    }
    
    // Add selected cooking
    if (selectedCooking) {
      const cooking = cookingOptions.find((c) => c.id === selectedCooking);
      if (cooking) modifiers.push(cooking.name);
    }
    
    // Add selected add-ons
    selectedAddOns.forEach((addonId) => {
      const addon = addOnOptions.find((a) => a.id === addonId);
      if (addon) modifiers.push(addon.name);
    });

    onAdd({
      ...item,
      qty,
      modifiers,
      note: itemNote || undefined,
      finalPrice: calculateTotal() / qty
    });
    
    onClose();
  };

  const isValid = selectedSize !== '' && selectedCooking !== '';
  const totalPrice = calculateTotal();
  const basePrice = item.price * qty;
  const addOnPrice = getAddOnTotal();

  const getStationColor = (station: string) => {
    switch (station) {
      case 'Kitchen':
        return 'bg-dd-info/10 text-dd-info';
      case 'Bar':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'Dessert':
        return 'bg-dd-teal/10 text-dd-teal';
      default:
        return 'bg-gray-100 text-dd-muted';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal/Modifiers - Centered popup */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl flex flex-col animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto" style={{ maxHeight: '90vh' }}>
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-dd-border flex items-center justify-between flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Group/ItemMeta */}
          <div>
            <h2 className="text-xl text-dd-text font-bold mb-1">{item.name}</h2>
            <p className="text-sm text-dd-muted">Base: AED {item.price.toFixed(2)}</p>
          </div>

          <div className="flex items-center gap-2">
            {/* C/Chip Station */}
            {item.station && (
              <span className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${getStationColor(item.station)}`}>
                {item.station}
              </span>
            )}
            
            {/* C/IconButton I/Close */}
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-4">
            {/* Card/QtyAndVariant */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Row/Qty */}
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Qty</label>
                  <div className="flex items-center gap-2 bg-gray-50 border border-dd-border rounded-lg p-1 w-fit max-2xl:flex-wrap">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white rounded transition-colors"
                    >
                      <Minus className="w-4 h-4 text-dd-muted" />
                    </button>
                    <div className="w-12 h-10 flex items-center justify-center font-semibold text-dd-text">
                      {qty}
                    </div>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white rounded transition-colors"
                    >
                      <Plus className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                </div>

                {/* Row/Variant */}
                <div>
                  <label className="block text-sm text-dd-text font-medium mb-2">Variant</label>
                  <div className="flex gap-2">
                    {variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        className={`min-w-0 flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedVariant === variant.id
                            ? 'bg-dd-saffron text-dd-navy'
                            : 'bg-gray-50 text-dd-text border border-dd-border hover:bg-gray-100'
                        }`}
                      >
                        {variant.name}
                        {variant.price > 0 && <span className="ml-1">+{variant.price}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card/RequiredGroup - Size */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              {/* Row/Title */}
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-dd-text font-medium">Choose Size</h3>
                <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                  Required
                </span>
                <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  Pick 1
                </span>
              </div>

              {/* List/Options */}
              <div className="space-y-2">
                {sizeOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                      selectedSize === option.id
                        ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="size"
                        checked={selectedSize === option.id}
                        onChange={() => {
                          setSelectedSize(option.id);
                          setShowSizeError(false);
                        }}
                        className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text font-medium">{option.name}</span>
                    </div>
                    <span className="text-sm text-dd-muted">
                      {option.price > 0 ? `+${option.price.toFixed(2)}` : '+0'}
                    </span>
                  </label>
                ))}
              </div>

              {/* State/ErrorMissing */}
              {showSizeError && (
                <div className="mt-2 text-xs text-dd-danger">
                  Please select 1 option
                </div>
              )}
            </div>

            {/* Card/RequiredGroup - Cooking Level */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              {/* Row/Title */}
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-dd-text font-medium">Cooking Level</h3>
                <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                  Required
                </span>
                <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  Pick 1
                </span>
              </div>

              {/* List/Options */}
              <div className="space-y-2">
                {cookingOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                      selectedCooking === option.id
                        ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="cooking"
                        checked={selectedCooking === option.id}
                        onChange={() => {
                          setSelectedCooking(option.id);
                          setShowCookingError(false);
                        }}
                        className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text font-medium">{option.name}</span>
                    </div>
                    <span className="text-sm text-dd-muted">
                      {option.price > 0 ? `+${option.price.toFixed(2)}` : '+0'}
                    </span>
                  </label>
                ))}
              </div>

              {/* State/ErrorMissing */}
              {showCookingError && (
                <div className="mt-2 text-xs text-dd-danger">
                  Please select 1 option
                </div>
              )}
            </div>

            {/* Card/AddOnsGroup */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              {/* Row/Title */}
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-dd-text font-medium">Add Toppings</h3>
                <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                  Optional
                </span>
                <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded text-xs font-medium whitespace-nowrap">
                  Up to {MAX_ADDONS}
                </span>
              </div>

              {/* Grid/Options */}
              <div className="grid grid-cols-3 gap-2">
                {addOnOptions.map((addon) => {
                  const isSelected = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => handleAddOnToggle(addon.id)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        isSelected
                          ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="mt-0.5 w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-dd-text font-medium truncate">{addon.name}</div>
                          <div className="text-xs text-dd-muted">+{addon.price.toFixed(2)}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* State/ErrorMax */}
              {showAddOnError && (
                <div className="mt-2 text-xs text-dd-danger">
                  Maximum {MAX_ADDONS} toppings allowed
                </div>
              )}
            </div>

            {/* Card/Notes */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Special Instructions</h3>
              
              {/* F/Textarea ItemNote */}
              <textarea
                value={itemNote}
                onChange={(e) => setItemNote(e.target.value)}
                placeholder="e.g., no onion, less spicy..."
                className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none mb-3"
                rows={2}
              />

              {/* Row/QuickNotes */}
              <div className="flex flex-wrap gap-2">
                {quickNotes.map((note) => (
                  <button
                    key={note.id}
                    onClick={() => handleQuickNoteClick(note.label)}
                    className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      itemNote.includes(note.label)
                        ? 'bg-dd-saffron text-dd-navy'
                        : 'bg-gray-100 text-dd-text hover:bg-gray-200'
                    }`}
                  >
                    {note.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal/SummaryBar */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-dd-muted mb-1">Total</div>
              <div className="text-xl sm:text-2xl text-dd-text font-bold">AED {totalPrice.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-dd-muted">
                Base {basePrice.toFixed(2)} {addOnPrice > 0 && `+ Add-ons ${addOnPrice.toFixed(2)}`}
              </div>
              <div className="text-xs text-dd-muted mt-1">
                Qty: {qty} × {(totalPrice / qty).toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center gap-3 flex-shrink-0 max-sm:flex-wrap">
          {/* C/Button Ghost Cancel */}
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
          >
            Cancel
          </button>

          {/* C/Button Secondary Clear */}
          <button
            onClick={handleClear}
            className="px-6 py-3 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
          >
            Clear
          </button>

          {/* C/Button Primary AddToRound */}
          <button
            onClick={handleAdd}
            disabled={!isValid}
            className={`whitespace-nowrap flex-1 px-8 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              isValid
                ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
            style={{ minHeight: '56px' }}
          >
            <Plus className="w-5 h-5" />
            {mode === 'edit' ? 'Update Item' : `Add to KOT ${roundNumber}`}
          </button>
        </div>

        {/* Footer/Hint */}
        {!isValid && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 px-4 py-2 bg-dd-danger text-white rounded-lg text-sm shadow-lg">
            Select required options to continue
          </div>
        )}
      </div>
    </div>
  );
}