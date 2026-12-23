import { useState } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';

interface ModifierDrawerProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (item: MenuItem, config: ItemConfig) => void;
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  isVeg: boolean;
  prepTime?: number;
  variants?: Variant[];
  requiredModifiers?: ModifierGroup[];
  optionalModifiers?: Modifier[];
}

interface Variant {
  id: string;
  name: string;
  priceModifier: number; // +/- from base price
}

interface ModifierGroup {
  id: string;
  name: string;
  min: number;
  max: number;
  options: ModifierOption[];
}

interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

interface Modifier {
  id: string;
  name: string;
  price: number;
  max?: number;
}

interface ItemConfig {
  variant?: Variant;
  requiredSelections: { [groupId: string]: string[] };
  optionalModifiers: { [modifierId: string]: number };
  notes: string;
  quantity: number;
}

export default function ModifierDrawer({ item, onClose, onAddToCart }: ModifierDrawerProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | undefined>(
    item.variants?.[0]
  );
  const [requiredSelections, setRequiredSelections] = useState<{ [groupId: string]: string[] }>({});
  const [optionalModifiers, setOptionalModifiers] = useState<{ [modifierId: string]: number }>({});
  const [customNote, setCustomNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Mock data for demonstration
  const mockVariants: Variant[] = item.category === 'burgers' || item.category === 'pizza' ? [
    { id: 'small', name: 'Small', priceModifier: -5 },
    { id: 'medium', name: 'Medium', priceModifier: 0 },
    { id: 'large', name: 'Large', priceModifier: 8 }
  ] : [];

  const mockRequiredModifiers: ModifierGroup[] = item.category === 'burgers' ? [
    {
      id: 'cooking',
      name: 'Cooking Level',
      min: 1,
      max: 1,
      options: [
        { id: 'rare', name: 'Rare', price: 0 },
        { id: 'medium', name: 'Medium', price: 0 },
        { id: 'well-done', name: 'Well Done', price: 0 }
      ]
    }
  ] : item.category === 'shawarma' ? [
    {
      id: 'bread',
      name: 'Bread Type',
      min: 1,
      max: 1,
      options: [
        { id: 'pita', name: 'Pita', price: 0 },
        { id: 'saj', name: 'Saj', price: 2 },
        { id: 'tortilla', name: 'Tortilla', price: 1 }
      ]
    }
  ] : [];

  const mockOptionalModifiers: Modifier[] = [
    { id: 'cheese', name: 'Extra Cheese', price: 3, max: 2 },
    { id: 'bacon', name: 'Bacon', price: 5, max: 2 },
    { id: 'sauce', name: 'Extra Sauce', price: 1.5, max: 3 },
    { id: 'pickles', name: 'Extra Pickles', price: 1, max: 2 }
  ];

  const quickNotes = [
    'No onion',
    'Extra spicy',
    'Less salt',
    'No mayo',
    'Well done',
    'Extra sauce'
  ];

  const handleRequiredSelection = (groupId: string, optionId: string) => {
    const group = mockRequiredModifiers.find(g => g.id === groupId);
    if (!group) return;

    const currentSelections = requiredSelections[groupId] || [];
    
    if (group.max === 1) {
      // Single selection
      setRequiredSelections({
        ...requiredSelections,
        [groupId]: [optionId]
      });
    } else {
      // Multiple selections
      if (currentSelections.includes(optionId)) {
        setRequiredSelections({
          ...requiredSelections,
          [groupId]: currentSelections.filter(id => id !== optionId)
        });
      } else if (currentSelections.length < group.max) {
        setRequiredSelections({
          ...requiredSelections,
          [groupId]: [...currentSelections, optionId]
        });
      }
    }
  };

  const handleOptionalModifier = (modifierId: string, delta: number) => {
    const modifier = mockOptionalModifiers.find(m => m.id === modifierId);
    if (!modifier) return;

    const current = optionalModifiers[modifierId] || 0;
    const newValue = Math.max(0, Math.min((modifier.max || 99), current + delta));
    
    if (newValue === 0) {
      const updated = { ...optionalModifiers };
      delete updated[modifierId];
      setOptionalModifiers(updated);
    } else {
      setOptionalModifiers({
        ...optionalModifiers,
        [modifierId]: newValue
      });
    }
  };

  const addQuickNote = (note: string) => {
    if (customNote.includes(note)) return;
    setCustomNote(customNote ? `${customNote}, ${note}` : note);
  };

  const calculateTotalPrice = () => {
    let total = item.price;
    
    // Add variant price modifier
    if (selectedVariant) {
      total += selectedVariant.priceModifier;
    }
    
    // Add required modifiers prices
    mockRequiredModifiers.forEach(group => {
      const selections = requiredSelections[group.id] || [];
      selections.forEach(optionId => {
        const option = group.options.find(o => o.id === optionId);
        if (option) total += option.price;
      });
    });
    
    // Add optional modifiers
    Object.entries(optionalModifiers).forEach(([modId, qty]) => {
      const modifier = mockOptionalModifiers.find(m => m.id === modId);
      if (modifier) total += modifier.price * qty;
    });
    
    return total * quantity;
  };

  const isValid = () => {
    // Check all required modifier groups are satisfied
    return mockRequiredModifiers.every(group => {
      const selections = requiredSelections[group.id] || [];
      return selections.length >= group.min && selections.length <= group.max;
    });
  };

  const handleAddToCart = () => {
    if (!isValid()) return;

    onAddToCart(item, {
      variant: selectedVariant,
      requiredSelections,
      optionalModifiers,
      notes: customNote,
      quantity
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-dd-card rounded-t-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-dd-border">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl text-dd-text mb-1">{item.name}</h2>
              <p className="text-lg text-dd-saffron">AED {item.price.toFixed(2)}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Variants/Sizes */}
          {mockVariants.length > 0 && (
            <div>
              <h3 className="text-dd-text mb-3">Select Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {mockVariants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedVariant?.id === variant.id
                        ? 'border-dd-saffron bg-dd-saffron/10'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    <div className="text-dd-text mb-1">{variant.name}</div>
                    <div className="text-sm text-dd-muted">
                      {variant.priceModifier > 0 ? `+${variant.priceModifier}` :
                       variant.priceModifier < 0 ? `${variant.priceModifier}` :
                       'Base'} AED
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Required Modifiers */}
          {mockRequiredModifiers.map((group) => (
            <div key={group.id}>
              <h3 className="text-dd-text mb-1">{group.name}</h3>
              <p className="text-sm text-dd-danger mb-3">Required • Select {group.min === group.max ? group.min : `${group.min}-${group.max}`}</p>
              <div className="space-y-2">
                {group.options.map((option) => {
                  const isSelected = (requiredSelections[group.id] || []).includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleRequiredSelection(group.id, option.id)}
                      className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-dd-saffron bg-dd-saffron/10'
                          : 'border-dd-border hover:border-dd-saffron/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-dd-saffron bg-dd-saffron' : 'border-dd-border'
                        }`}>
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <span className="text-dd-text">{option.name}</span>
                      </div>
                      {option.price > 0 && (
                        <span className="text-sm text-dd-muted">+AED {option.price.toFixed(2)}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Optional Modifiers/Toppings */}
          {mockOptionalModifiers.length > 0 && (
            <div>
              <h3 className="text-dd-text mb-3">Add Extras (Optional)</h3>
              <div className="space-y-2">
                {mockOptionalModifiers.map((modifier) => {
                  const qty = optionalModifiers[modifier.id] || 0;
                  return (
                    <div
                      key={modifier.id}
                      className="p-4 rounded-xl border border-dd-border flex items-center justify-between max-sm:flex-wrap gap-y-2"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-dd-text">{modifier.name}</p>
                        <p className="text-sm text-dd-muted">AED {modifier.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-3 max-2xl:flex-wrap">
                        <button
                          onClick={() => handleOptionalModifier(modifier.id, -1)}
                          disabled={qty === 0}
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4 text-dd-muted" />
                        </button>
                        <span className="w-8 text-center text-dd-text">{qty}</span>
                        <button
                          onClick={() => handleOptionalModifier(modifier.id, 1)}
                          disabled={qty >= (modifier.max || 99)}
                          className="w-8 h-8 flex items-center justify-center bg-dd-saffron/10 rounded-lg hover:bg-dd-saffron/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4 text-dd-saffron" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Notes */}
          <div>
            <h3 className="text-dd-text mb-3">Special Instructions</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {quickNotes.map((note) => (
                <button
                  key={note}
                  onClick={() => addQuickNote(note)}
                  className="px-3 py-1.5 text-sm bg-gray-100 text-dd-text rounded-lg hover:bg-dd-saffron/10 hover:text-dd-saffron transition-colors whitespace-nowrap"
                >
                  {note}
                </button>
              ))}
            </div>
            <textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Add custom notes..."
              rows={2}
              className="w-full border border-dd-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-dd-border bg-gray-50">
          <div className="flex items-center gap-4">
            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Minus className="w-4 h-4 text-dd-muted" />
              </button>
              <span className="w-12 text-center text-lg text-dd-text">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white border border-dd-border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Plus className="w-4 h-4 text-dd-muted" />
              </button>
            </div>

            {/* Add to Order Button */}
            <button
              onClick={handleAddToCart}
              disabled={!isValid()}
              className="flex-1 h-14 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between px-6 min-w-0"
            >
              <span className="text-lg">Add to Order</span>
              <span className="text-lg">AED {calculateTotalPrice().toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
