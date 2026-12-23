import { X, Search, Plus, User } from 'lucide-react';
import { useState } from 'react';

interface CustomerModalProps {
  onClose: () => void;
  onSelect: (customer: { name: string; phone: string | null }) => void;
}

export default function CustomerModal({ onClose, onSelect }: CustomerModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newName, setNewName] = useState('');

  const customers = [
    { id: '1', name: 'Ahmed Hassan', phone: '+971 50 123 4567', visits: 12, loyalty: 450 },
    { id: '2', name: 'Sarah Mohammed', phone: '+971 55 987 6543', visits: 8, loyalty: 320 },
    { id: '3', name: 'John Smith', phone: '+971 54 555 1234', visits: 5, loyalty: 180 },
    { id: '4', name: 'Fatima Ali', phone: '+971 56 888 9999', visits: 15, loyalty: 620 }
  ];

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const handleCreateCustomer = () => {
    if (!newPhone || !newName) {
      alert('Please enter both phone and name');
      return;
    }
    onSelect({ name: newName, phone: newPhone });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal Customer */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 flex flex-col max-h-[90vh]">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Customer</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>

          {/* F/Search CustomerSearch */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or phone..."
              className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Card/QuickAdd */}
          <div className="bg-dd-saffron/5 border border-dd-saffron/20 rounded-xl p-4">
            <h3 className="text-sm text-dd-text font-medium mb-3">Quick Add New Customer</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="tel"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Phone number"
                className="px-3 py-2 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Customer name"
                className="px-3 py-2 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
            <button
              onClick={handleCreateCustomer}
              className="mt-3 w-full px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg text-sm font-medium hover:bg-[#e6940a] transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Customer
            </button>
          </div>

          {/* Card/Results */}
          <div>
            <h3 className="text-sm text-dd-muted font-medium mb-3">
              {searchQuery ? `Search Results (${filteredCustomers.length})` : 'Recent Customers'}
            </h3>
            
            {filteredCustomers.length === 0 ? (
              <div className="text-center py-12">
                <User className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
                <p className="text-sm text-dd-muted">No customers found</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredCustomers.map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => onSelect({ name: customer.name, phone: customer.phone })}
                    className="w-full flex items-center justify-between p-4 bg-white border-2 border-dd-border rounded-xl hover:border-dd-saffron hover:bg-dd-saffron/5 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-dd-navy/10 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-dd-navy" />
                      </div>
                      <div className="text-left">
                        <div className="text-dd-text font-medium">{customer.name}</div>
                        <div className="text-sm text-dd-muted">{customer.phone}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-dd-muted">{customer.visits} visits</div>
                      <div className="text-xs text-dd-info font-medium">{customer.loyalty} pts</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center justify-between flex-shrink-0">
          <button
            onClick={() => onSelect({ name: 'Walk-in', phone: null })}
            className="text-sm text-dd-muted hover:text-dd-text transition-colors"
          >
            Continue as Walk-in
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
