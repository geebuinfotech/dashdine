import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  X,
  Save,
  Printer,
  Mail,
  MessageCircle,
  DollarSign,
  User,
  Building2,
  Phone,
  MapPin,
  CreditCard,
  AlertCircle,
  Check,
  FileText,
  Trash2,
  Edit3,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

interface SalesInvoiceProps {
  onBack: () => void;
}

interface LineItem {
  id: string;
  code: string;
  name: string;
  qty: number;
  uom: string;
  price: number;
  discount: number;
  tax: number;
  total: number;
  remarks: string;
}

export default function SalesInvoice({ onBack }: SalesInvoiceProps) {
  const [customer, setCustomer] = useState<any>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [itemSearchQuery, setItemSearchQuery] = useState('');
  const [showItemSearch, setShowItemSearch] = useState(false);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const itemSearchRef = useRef<HTMLInputElement>(null);

  // Mock customer data
  const mockCustomers = [
    {
      id: '1',
      name: 'Al Reef Restaurant',
      trn: 'TRN12345678',
      phone: '+971-50-123-4567',
      email: 'contact@alreef.ae',
      creditLimit: 50000,
      balance: 12450,
      paymentTerms: 'Net 30',
      address: 'Sheikh Zayed Road, Dubai, UAE'
    },
    {
      id: '2',
      name: 'Marina Bay Hotel',
      trn: 'TRN87654321',
      phone: '+971-50-765-4321',
      email: 'billing@marinabay.ae',
      creditLimit: 100000,
      balance: 45600,
      paymentTerms: 'Net 15',
      address: 'Dubai Marina, Dubai, UAE'
    },
    {
      id: '3',
      name: 'Corporate Catering Co.',
      trn: 'TRN11223344',
      phone: '+971-50-111-2222',
      email: 'orders@corpcat.ae',
      creditLimit: 75000,
      balance: 31750,
      paymentTerms: 'Net 45',
      address: 'Business Bay, Dubai, UAE'
    }
  ];

  // Mock item data
  const mockItems = [
    { code: 'ITM-001', name: 'Grilled Chicken Platter', price: 45.00, tax: 5, uom: 'Pc' },
    { code: 'ITM-002', name: 'Beef Biryani', price: 38.00, tax: 5, uom: 'Pc' },
    { code: 'ITM-003', name: 'Fresh Orange Juice', price: 12.00, tax: 5, uom: 'Glass' },
    { code: 'ITM-004', name: 'Caesar Salad', price: 28.00, tax: 5, uom: 'Bowl' },
    { code: 'ITM-005', name: 'Margherita Pizza', price: 42.00, tax: 5, uom: 'Pc' },
    { code: 'ITM-006', name: 'Seafood Pasta', price: 55.00, tax: 5, uom: 'Pc' },
    { code: 'ITM-007', name: 'Chocolate Lava Cake', price: 18.00, tax: 5, uom: 'Pc' }
  ];

  const filteredItems = mockItems.filter(
    item =>
      item.code.toLowerCase().includes(itemSearchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(itemSearchQuery.toLowerCase())
  );

  useEffect(() => {
    // Focus item search on mount
    if (itemSearchRef.current) {
      itemSearchRef.current.focus();
    }
  }, []);

  const handleAddCustomer = (cust: any) => {
    setCustomer(cust);
    setShowCustomerSearch(false);
  };

  const handleAddItem = (item: any) => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      code: item.code,
      name: item.name,
      qty: 1,
      uom: item.uom,
      price: item.price,
      discount: 0,
      tax: item.tax,
      total: item.price + (item.price * item.tax / 100),
      remarks: ''
    };

    setLineItems([...lineItems, newItem]);
    setItemSearchQuery('');
    setShowItemSearch(false);
    setCurrentLineIndex(lineItems.length);

    // Refocus search
    setTimeout(() => {
      if (itemSearchRef.current) {
        itemSearchRef.current.focus();
      }
    }, 100);
  };

  const handleUpdateLine = (index: number, field: keyof LineItem, value: any) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], [field]: value };

    // Recalculate total
    const item = updated[index];
    const subtotal = item.qty * item.price;
    const discountAmount = subtotal * (item.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = afterDiscount * (item.tax / 100);
    item.total = afterDiscount + taxAmount;

    setLineItems(updated);
  };

  const handleRemoveLine = (index: number) => {
    const updated = lineItems.filter((_, i) => i !== index);
    setLineItems(updated);
  };

  const toggleRowExpansion = (itemId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedRows(newExpanded);
  };

  // Calculate totals
  const grossTotal = lineItems.reduce((sum, item) => {
    return sum + (item.qty * item.price);
  }, 0);

  const totalDiscount = lineItems.reduce((sum, item) => {
    return sum + ((item.qty * item.price) * (item.discount / 100));
  }, 0);

  const taxableAmount = grossTotal - totalDiscount;

  const totalTax = lineItems.reduce((sum, item) => {
    const subtotal = item.qty * item.price;
    const discountAmount = subtotal * (item.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    return sum + (afterDiscount * (item.tax / 100));
  }, 0);

  const grandTotal = taxableAmount + totalTax;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // F2 to search items
    if (e.key === 'F2') {
      e.preventDefault();
      setShowItemSearch(true);
      setTimeout(() => itemSearchRef.current?.focus(), 100);
    }

    // F3 to search customers
    if (e.key === 'F3') {
      e.preventDefault();
      setShowCustomerSearch(true);
    }

    // F9 to save draft
    if (e.key === 'F9') {
      e.preventDefault();
      console.log('Save Draft');
    }

    // F12 to post
    if (e.key === 'F12') {
      e.preventDefault();
      console.log('Post Invoice');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">New Sales Invoice</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Back Office Invoice • Use F2 for items, F3 for customers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              <span className="text-xs">F9</span> Save Draft
            </button>
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
              <span className="text-xs">F12</span> Post Invoice
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 flex flex-col max-h-[50vh] xl:max-h-none">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-sm font-semibold text-black">Customer Details</h3>
              <button
                onClick={() => setShowCustomerSearch(true)}
                className="text-xs text-[#F59E0B] hover:text-[#F59E0B]/80 transition-colors"
              >
                Change
              </button>
            </div>

            {customer ? (
              <div className="space-y-3">
                <div className="p-3 bg-white border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black mb-0.5">
                        {customer.name}
                      </div>
                      <div className="text-xs text-gray-500">TRN: {customer.trn}</div>
                    </div>
                    <div className={`text-xs px-2 py-0.5 rounded-full ${
                      customer.balance > customer.creditLimit * 0.8
                        ? 'bg-red-50 text-red-600'
                        : 'bg-green-50 text-green-600'
                    }`}>
                      {customer.balance > customer.creditLimit * 0.8 ? 'High Balance' : 'Good'}
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-3.5 h-3.5" />
                      {customer.phone}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-3.5 h-3.5" />
                      {customer.email}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-3.5 h-3.5" />
                      {customer.address}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white border border-gray-200 rounded-lg">
                    <div className="text-[10px] text-gray-500 uppercase mb-1">Credit Limit</div>
                    <div className="text-sm font-medium text-black">
                      ₹{customer.creditLimit.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-3 bg-white border border-gray-200 rounded-lg">
                    <div className="text-[10px] text-gray-500 uppercase mb-1">Balance</div>
                    <div className="text-sm font-medium text-[#F59E0B]">
                      ₹{customer.balance.toLocaleString()}
                    </div>
                  </div>
                  <div className="col-span-2 p-3 bg-white border border-gray-200 rounded-lg">
                    <div className="text-[10px] text-gray-500 uppercase mb-1">Payment Terms</div>
                    <div className="text-sm font-medium text-black">{customer.paymentTerms}</div>
                  </div>
                </div>

                {customer.balance > customer.creditLimit * 0.8 && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-red-600">
                        Customer approaching credit limit. Current outstanding: ₹{customer.balance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowCustomerSearch(true)}
                className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/5 transition-colors group"
              >
                <Search className="w-8 h-8 text-gray-400 group-hover:text-[#F59E0B] mx-auto mb-2 transition-colors" />
                <div className="text-sm text-gray-600 group-hover:text-black transition-colors">
                  Select Customer
                </div>
                <div className="text-xs text-gray-400 mt-1">Press F3</div>
              </button>
            )}
          </div>

          {/* Document Settings */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-black mb-3">Document Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Invoice Date</label>
                <input
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Due Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Reference / PO No</label>
                <input
                  type="text"
                  placeholder="Optional"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Price List</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Standard Pricing</option>
                  <option>B2B Pricing</option>
                  <option>Corporate Pricing</option>
                  <option>Catering Pricing</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Panel - Item Entry Grid */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Item Search Bar */}
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                ref={itemSearchRef}
                type="text"
                placeholder="Search items by name, code, or barcode... (Press F2)"
                value={itemSearchQuery}
                onChange={(e) => {
                  setItemSearchQuery(e.target.value);
                  setShowItemSearch(e.target.value.length > 0);
                }}
                onFocus={() => {
                  if (itemSearchQuery.length > 0) {
                    setShowItemSearch(true);
                  }
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />

              {/* Item Search Dropdown */}
              {showItemSearch && filteredItems.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-80 overflow-y-auto">
                  {filteredItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAddItem(item)}
                      className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-black mb-0.5">
                            {item.name}
                          </div>
                          <div className="text-xs text-gray-500">{item.code}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-[#F59E0B]">
                            ₹{item.price.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-400">{item.uom}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Items Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[900px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Item Code
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                    Item Name
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Qty
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">
                    UoM
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Price
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Disc %
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Tax %
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                    Total
                  </th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-12">
                    
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.flatMap((item, index) => {
                  const rows = [
                    <tr key={`item-${item.id}`} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleRowExpansion(item.id)}
                            className="p-0.5 hover:bg-gray-200 rounded transition-colors"
                          >
                            {expandedRows.has(item.id) ? (
                              <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
                            )}
                          </button>
                          <span className="text-xs text-gray-500 font-mono">{item.code}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleUpdateLine(index, 'name', e.target.value)}
                          className="w-full px-2 py-1 bg-transparent border-0 text-xs text-black focus:outline-none focus:bg-gray-50 rounded"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={item.qty}
                          onChange={(e) => handleUpdateLine(index, 'qty', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                        />
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-500">{item.uom}</span>
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          step="0.01"
                          value={item.price}
                          onChange={(e) => handleUpdateLine(index, 'price', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={item.discount}
                          onChange={(e) => handleUpdateLine(index, 'discount', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 bg-transparent border-0 text-xs text-black text-right focus:outline-none focus:bg-gray-50 rounded"
                        />
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-500 text-right block">{item.tax}%</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs font-medium text-black text-right block">
                          ₹{item.total.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleRemoveLine(index)}
                          className="p-1.5 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-red-600" />
                        </button>
                      </td>
                    </tr>
                  ];

                  // Add notes row if expanded
                  if (expandedRows.has(item.id)) {
                    rows.push(
                      <tr key={`notes-${item.id}`} className="bg-gray-50 border-b border-gray-100">
                        <td colSpan={9} className="p-4">
                          <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <label className="text-xs font-medium text-gray-600 mb-2 block">
                                Item Notes / Description
                              </label>
                              <textarea
                                value={item.remarks}
                                onChange={(e) => handleUpdateLine(index, 'remarks', e.target.value)}
                                placeholder="Add special instructions, notes, or description for this item..."
                                rows={3}
                                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  return rows;
                })}

                {lineItems.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-4 sm:p-6 lg:p-8 text-center">
                      <div className="text-gray-400 mb-2">No items added yet</div>
                      <div className="text-xs text-gray-400">
                        Search for items above or press F2
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel - Totals */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 p-4">
          <h3 className="text-sm font-semibold text-black mb-4">Invoice Summary</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-xs text-gray-600">Gross Total</span>
              <span className="text-sm text-black">₹{grossTotal.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-xs text-gray-600">Discount</span>
              <span className="text-sm text-[#F59E0B]">-₹{totalDiscount.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-gray-200">
              <span className="text-xs text-gray-600">Taxable Amount</span>
              <span className="text-sm text-black">₹{taxableAmount.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-xs text-gray-600">Tax (5%)</span>
              <span className="text-sm text-black">₹{totalTax.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-t border-gray-200">
              <span className="text-sm font-semibold text-black">Grand Total</span>
              <span className="text-lg font-bold text-[#F59E0B]">₹{grandTotal.toFixed(2)}</span>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <label className="text-xs text-gray-600 mb-2 block">Round Off</label>
              <input
                type="number"
                step="0.01"
                defaultValue="0.00"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div className="pt-3 border-t border-gray-200">
              <label className="text-xs text-gray-600 mb-2 block">Notes / Terms & Conditions</label>
              <textarea
                rows={4}
                placeholder="Optional notes..."
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
              />
            </div>

            <div className="pt-3 border-t border-gray-200">
              <label className="text-xs text-gray-600 mb-2 block">Attachments</label>
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors">
                + Add Files
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              Post Invoice
            </button>
            <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2">
              <Save className="w-4 h-4" />
              Save as Draft
            </button>
            <div className="grid grid-cols-3 gap-2">
              <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap">
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap">
                <Mail className="w-3.5 h-3.5" />
                Email
              </button>
              <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap">
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Search Modal */}
      {showCustomerSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Select Customer</h3>
              <button
                onClick={() => setShowCustomerSearch(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {mockCustomers.map((cust) => (
                  <button
                    key={cust.id}
                    onClick={() => handleAddCustomer(cust)}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left border border-gray-200 hover:border-[#F59E0B]/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">{cust.name}</div>
                        <div className="text-xs text-gray-500">TRN: {cust.trn}</div>
                      </div>
                      <div className="text-xs text-[#F59E0B]">
                        Balance: ₹{cust.balance.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 max-sm:flex-wrap">
                      <span>{cust.phone}</span>
                      <span>•</span>
                      <span>{cust.email}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}