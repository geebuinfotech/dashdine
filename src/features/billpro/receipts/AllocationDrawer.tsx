import React from 'react';
import { X, Plus, Search, Calculator, AlertCircle } from 'lucide-react';

interface AllocationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  context: {
    customer: {
      id: string;
      name: string;
      company: string;
    };
    source?: {
      type: 'receipt' | 'invoice' | 'proforma';
      id: string;
      number: string;
      availableAmount?: number;
    };
  };
  onApply: (allocations: Allocation[]) => void;
}

interface Allocation {
  documentId: string;
  documentNo: string;
  documentType: 'invoice' | 'proforma';
  allocatedAmount: number;
}

interface OpenDocument {
  id: string;
  docNo: string;
  docType: 'invoice' | 'proforma';
  date: string;
  dueDate: string;
  outstanding: number;
  status: 'open' | 'overdue' | 'partial';
  daysOverdue?: number;
}

export default function AllocationDrawer({ isOpen, onClose, context, onApply }: AllocationDrawerProps) {
  const [allocationMode, setAllocationMode] = React.useState<'invoice' | 'proforma' | 'credit'>('invoice');
  const [allocations, setAllocations] = React.useState<Map<string, number>>(new Map());
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterOverdueOnly, setFilterOverdueOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<'oldest' | 'largest' | 'due'>('oldest');

  // Mock open documents
  const mockDocuments: OpenDocument[] = [
    {
      id: 'INV-001',
      docNo: 'INV-2025-0542',
      docType: 'invoice',
      date: '2024-12-15',
      dueDate: '2025-01-14',
      outstanding: 8500.00,
      status: 'overdue',
      daysOverdue: 7
    },
    {
      id: 'INV-002',
      docNo: 'INV-2025-0538',
      docType: 'invoice',
      date: '2024-12-28',
      dueDate: '2025-01-27',
      outstanding: 4200.50,
      status: 'open',
      daysOverdue: 0
    },
    {
      id: 'PF-001',
      docNo: 'PF-2025-0025',
      docType: 'proforma',
      date: '2025-01-05',
      dueDate: '2025-01-21',
      outstanding: 3500.00,
      status: 'partial',
      daysOverdue: 0
    }
  ];

  const availableAmount = context.source?.availableAmount || 0;

  const handleAllocationChange = (docId: string, amount: number) => {
    const newAllocations = new Map(allocations);
    if (amount > 0) {
      newAllocations.set(docId, amount);
    } else {
      newAllocations.delete(docId);
    }
    setAllocations(newAllocations);
  };

  const handleAutoAllocate = () => {
    let remaining = availableAmount;
    const newAllocations = new Map<string, number>();
    
    // Sort documents based on selected strategy
    const sortedDocs = [...filteredDocuments].sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'largest') return b.outstanding - a.outstanding;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });

    // Prioritize overdue first
    const overdueDocs = sortedDocs.filter(d => d.status === 'overdue');
    const otherDocs = sortedDocs.filter(d => d.status !== 'overdue');
    const orderedDocs = [...overdueDocs, ...otherDocs];

    for (const doc of orderedDocs) {
      if (remaining <= 0) break;
      const allocateAmount = Math.min(remaining, doc.outstanding);
      newAllocations.set(doc.id, allocateAmount);
      remaining -= allocateAmount;
    }

    setAllocations(newAllocations);
  };

  const handleClearAllocations = () => {
    setAllocations(new Map());
  };

  const handleApply = () => {
    const allocationList: Allocation[] = Array.from(allocations.entries()).map(([docId, amount]) => {
      const doc = mockDocuments.find(d => d.id === docId)!;
      return {
        documentId: docId,
        documentNo: doc.docNo,
        documentType: doc.docType,
        allocatedAmount: amount
      };
    });
    onApply(allocationList);
    onClose();
  };

  const totalAllocated = Array.from(allocations.values()).reduce((sum, amt) => sum + amt, 0);
  const remainingAmount = availableAmount - totalAllocated;
  const hasValidationError = totalAllocated > availableAmount;

  const filteredDocuments = mockDocuments.filter(doc => {
    if (allocationMode === 'invoice' && doc.docType !== 'invoice') return false;
    if (allocationMode === 'proforma' && doc.docType !== 'proforma') return false;
    if (filterOverdueOnly && doc.status !== 'overdue') return false;
    if (searchQuery && !doc.docNo.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl border border-gray-200 w-full max-w-3xl max-h-[90vh] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Allocate Payment</h3>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap">
              {context.customer.name} • {context.customer.company}
            </span>
            {context.source && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full whitespace-nowrap">
                {context.source.number}
              </span>
            )}
            {availableAmount > 0 && (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
                Available: ₹{availableAmount.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Mode Switch */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg p-1 max-sm:flex-wrap">
            <button
              onClick={() => setAllocationMode('invoice')}
              className={`whitespace-nowrap flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                allocationMode === 'invoice' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
              }`}
            >
              Allocate to Invoices
            </button>
            <button
              onClick={() => setAllocationMode('proforma')}
              className={`whitespace-nowrap flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                allocationMode === 'proforma' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
              }`}
            >
              Allocate to Pro-forma
            </button>
            <button
              onClick={() => setAllocationMode('credit')}
              className={`whitespace-nowrap flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                allocationMode === 'credit' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
              }`}
            >
              Apply Credit Notes
            </button>
          </div>
        </div>

        {/* Filters & Tools */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0 bg-gray-50">
          <div className="flex items-center justify-between gap-3 max-2xl:flex-wrap">
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search document no..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterOverdueOnly}
                  onChange={(e) => setFilterOverdueOnly(e.target.checked)}
                  className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                />
                Overdue only
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="oldest">Oldest First</option>
                <option value="largest">Largest First</option>
                <option value="due">Due Date</option>
              </select>
            </div>

            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button
                onClick={handleAutoAllocate}
                className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                Auto-allocate
              </button>
              <button
                onClick={handleClearAllocations}
                className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-lg hover:border-gray-300 transition-colors whitespace-nowrap"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Documents Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full min-w-[690px]">
            <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
              <tr>
                <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Doc No</th>
                <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Date</th>
                <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Due Date</th>
                <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Outstanding</th>
                <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Allocate Now</th>
                <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => {
                const allocatedAmount = allocations.get(doc.id) || 0;
                return (
                  <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-3">
                      <span className="text-xs font-medium text-black">{doc.docNo}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs text-gray-600">{doc.date}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs text-gray-600">{doc.dueDate}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs font-medium text-[#F59E0B] text-right block">
                        ₹{doc.outstanding.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">₹</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max={doc.outstanding}
                          value={allocatedAmount || ''}
                          onChange={(e) => handleAllocationChange(doc.id, parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="flex-1 px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] max-sm:basis-full min-w-0"
                        />
                        <button
                          onClick={() => handleAllocationChange(doc.id, doc.outstanding)}
                          className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                        >
                          Full
                        </button>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        doc.status === 'overdue' ? 'bg-red-100 text-red-700' :
                        doc.status === 'partial' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {doc.status === 'overdue' ? `${doc.daysOverdue}d overdue` : doc.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-4 sm:p-6 lg:p-8 text-center text-gray-400 text-sm">
                    No open documents found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex-shrink-0">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Available Amount</span>
              <span className="text-sm font-medium text-black">₹{availableAmount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Allocated Amount</span>
              <span className="text-sm font-medium text-[#F59E0B]">₹{totalAllocated.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <span className="text-sm font-semibold text-gray-700">Remaining Amount</span>
              <span className={`text-lg font-bold ${remainingAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{remainingAmount.toFixed(2)}
              </span>
            </div>
          </div>

          {hasValidationError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-red-700">
                <div className="font-medium">Allocation exceeds available amount</div>
                <div>Please reduce allocated amounts to continue</div>
              </div>
            </div>
          )}

          <div className="flex gap-2 max-sm:flex-wrap">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 font-medium hover:border-gray-300 transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={hasValidationError || totalAllocated === 0}
              className={`whitespace-nowrap flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                hasValidationError || totalAllocated === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy'
              }`}
            >
              Apply Allocation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
