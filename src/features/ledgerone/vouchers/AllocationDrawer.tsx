import { useState } from 'react';
import {
  X,
  Zap,
  Filter,
  Search,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface AllocationDocument {
  id: string;
  docNo: string;
  docType: string;
  date: string;
  dueDate: string;
  originalAmount: number;
  outstanding: number;
  overdue: boolean;
  suggested: number;
  allocate: number;
  outlet?: string;
}

interface AllocationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  
  // Configuration
  partyType: 'CUSTOMER' | 'VENDOR';
  partyId: string;
  partyName: string;
  
  sourceType: 'RECEIPT' | 'PAYMENT' | 'CREDIT_NOTE' | 'ADVANCE' | 'INVOICE';
  sourceId: string;
  sourceDocNo: string;
  
  currency: string;
  availableAmount: number;
  
  // Strategy
  defaultStrategy?: 'OLDEST_DUE' | 'OLDEST_DOC' | 'LARGEST';
  allowCrossOutlet?: boolean;
  
  // Permissions
  permissions?: {
    canAllocate: boolean;
    canDeallocate: boolean;
    requiresApprovalForOverride: boolean;
  };
  
  // Callbacks
  onApplyAllocation: (allocations: AllocationDocument[], remainingAmount: number, keepAsAdvance: boolean) => void;
}

export default function AllocationDrawer({
  isOpen,
  onClose,
  partyType,
  partyId,
  partyName,
  sourceType,
  sourceId,
  sourceDocNo,
  currency,
  availableAmount,
  defaultStrategy = 'OLDEST_DUE',
  allowCrossOutlet = false,
  permissions = {
    canAllocate: true,
    canDeallocate: true,
    requiresApprovalForOverride: false
  },
  onApplyAllocation
}: AllocationDrawerProps) {
  const [activeTab, setActiveTab] = useState<'allocate' | 'advance' | 'history'>('allocate');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOverdueOnly, setFilterOverdueOnly] = useState(false);
  const [keepAsAdvance, setKeepAsAdvance] = useState(false);

  // Mock open documents - in real app, fetch from API
  const [openDocs, setOpenDocs] = useState<AllocationDocument[]>([
    {
      id: '1',
      docNo: partyType === 'CUSTOMER' ? 'INV-MB-2024-1234' : 'BILL-001',
      docType: partyType === 'CUSTOMER' ? 'Invoice' : 'Bill',
      date: '2024-12-15',
      dueDate: '2024-12-30',
      originalAmount: 25000,
      outstanding: 25000,
      overdue: true,
      suggested: 25000,
      allocate: 0,
      outlet: 'Main Branch'
    },
    {
      id: '2',
      docNo: partyType === 'CUSTOMER' ? 'INV-MB-2024-1256' : 'BILL-002',
      docType: partyType === 'CUSTOMER' ? 'Invoice' : 'Bill',
      date: '2024-12-20',
      dueDate: '2025-01-04',
      originalAmount: 20000,
      outstanding: 20000,
      overdue: true,
      suggested: 20000,
      allocate: 0,
      outlet: 'Main Branch'
    },
    {
      id: '3',
      docNo: partyType === 'CUSTOMER' ? 'INV-MB-2025-0012' : 'BILL-003',
      docType: partyType === 'CUSTOMER' ? 'Invoice' : 'Bill',
      date: '2025-01-02',
      dueDate: '2025-01-17',
      originalAmount: 15000,
      outstanding: 15000,
      overdue: false,
      suggested: 0,
      allocate: 0,
      outlet: 'Main Branch'
    },
    {
      id: '4',
      docNo: partyType === 'CUSTOMER' ? 'INV-MM-2025-0024' : 'BILL-004',
      docType: partyType === 'CUSTOMER' ? 'Invoice' : 'Bill',
      date: '2025-01-05',
      dueDate: '2025-01-20',
      originalAmount: 18000,
      outstanding: 18000,
      overdue: false,
      suggested: 0,
      allocate: 0,
      outlet: 'Marina Mall'
    }
  ]);

  const totalAllocated = openDocs.reduce((sum, doc) => sum + doc.allocate, 0);
  const remaining = availableAmount - totalAllocated;
  const allocationStatus = totalAllocated === 0 ? 'Unallocated' : totalAllocated === availableAmount ? 'Full' : 'Partial';

  const hasOverAllocation = openDocs.some(doc => doc.allocate > doc.outstanding);
  const hasErrors = hasOverAllocation || totalAllocated > availableAmount;

  const handleAutoAllocate = () => {
    let remainingAmount = availableAmount;
    const updated = [...openDocs];

    // Sort based on strategy
    const sorted = [...updated].sort((a, b) => {
      if (defaultStrategy === 'OLDEST_DUE') {
        if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else if (defaultStrategy === 'OLDEST_DOC') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        return b.outstanding - a.outstanding;
      }
    });

    sorted.forEach((doc) => {
      if (remainingAmount <= 0) {
        doc.allocate = 0;
        return;
      }

      const allocateAmount = Math.min(doc.outstanding, remainingAmount);
      doc.allocate = allocateAmount;
      remainingAmount -= allocateAmount;
    });

    setOpenDocs(sorted);
  };

  const handleDocAllocationChange = (id: string, value: number) => {
    setOpenDocs(prev => prev.map(doc =>
      doc.id === id ? { ...doc, allocate: Math.max(0, value) } : doc
    ));
  };

  const handleClearAll = () => {
    setOpenDocs(prev => prev.map(doc => ({ ...doc, allocate: 0 })));
  };

  const handleApply = () => {
    const allocatedDocs = openDocs.filter(doc => doc.allocate > 0);
    onApplyAllocation(allocatedDocs, remaining, keepAsAdvance);
    onClose();
  };

  const filteredDocs = openDocs.filter(doc => {
    const matchesSearch = doc.docNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOverdue = !filterOverdueOnly || doc.overdue;
    return matchesSearch && matchesOverdue;
  });

  if (!isOpen) return null;

  const getSourceTypeLabel = () => {
    switch (sourceType) {
      case 'RECEIPT': return 'Receipt';
      case 'PAYMENT': return 'Payment';
      case 'CREDIT_NOTE': return 'Credit Note';
      case 'ADVANCE': return 'Advance';
      case 'INVOICE': return 'Invoice';
    }
  };

  const getTargetDocLabel = () => {
    return partyType === 'CUSTOMER' ? 'Invoices' : 'Bills';
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-[520px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        {/* Header */}
        <div className="flex-shrink-0 border-b border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
            <h2 className="text-xl font-bold text-black min-w-0">Allocate {getSourceTypeLabel()}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Context Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full whitespace-nowrap">
              {partyName}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap">
              {sourceDocNo}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
              Available: {availableAmount.toLocaleString('en-AE', { style: 'currency', currency })}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 mt-4 max-2xl:flex-wrap">
            <button
              onClick={handleAutoAllocate}
              className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
            >
              <Zap className="w-4 h-4" />
              Auto-Allocate
            </button>
            <button
              onClick={handleClearAll}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-shrink-0 border-b border-gray-200 bg-white">
          <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
            {[
              { id: 'allocate', label: `Allocate to ${getTargetDocLabel()}` },
              { id: 'advance', label: 'Keep as Advance' },
              { id: 'history', label: 'History' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#F59E0B] text-[#F59E0B]'
                    : 'border-transparent text-gray-600 hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'allocate' && (
            <div className="p-4 sm:p-6 space-y-4">
              {/* Tools */}
              <div className="flex items-center gap-3">
                <div className="flex-1 relative min-w-0">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search document number..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <button
                  onClick={() => setFilterOverdueOnly(!filterOverdueOnly)}
                  className={`whitespace-nowrap flex items-center gap-2 px-3 py-2 border rounded-lg text-sm transition-colors ${
                    filterOverdueOnly
                      ? 'bg-orange-50 border-orange-200 text-orange-700'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Overdue
                </button>
              </div>

              {/* Validation Errors */}
              {hasErrors && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-red-700">
                    {hasOverAllocation && <div>• Cannot allocate more than document outstanding</div>}
                    {totalAllocated > availableAmount && <div>• Total allocation exceeds available amount</div>}
                  </div>
                </div>
              )}

              {/* Documents Table */}
              <div className="border border-gray-200 rounded-lg overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">{partyType === 'CUSTOMER' ? 'Invoice' : 'Bill'} No</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Due Date</th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Outstanding</th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Allocate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredDocs.map((doc) => (
                      <tr key={doc.id} className={doc.overdue ? 'bg-orange-50' : ''}>
                        <td className="px-3 py-2">
                          <div className="text-sm font-mono text-black">{doc.docNo}</div>
                          {doc.outlet && (
                            <div className="text-xs text-gray-500">{doc.outlet}</div>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-1">
                            {doc.overdue && <Clock className="w-3 h-3 text-orange-600" />}
                            <span className={`text-sm ${doc.overdue ? 'text-orange-600 font-medium' : 'text-gray-700'}`}>
                              {doc.dueDate}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <span className="text-sm font-medium text-black">
                            {doc.outstanding.toLocaleString('en-AE', { style: 'currency', currency, minimumFractionDigits: 0 })}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <input
                            type="number"
                            value={doc.allocate || ''}
                            onChange={(e) => handleDocAllocationChange(doc.id, parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                            className={`w-24 px-2 py-1 bg-white border rounded text-sm text-right text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                              doc.allocate > doc.outstanding ? 'border-red-500 bg-red-50' : 'border-gray-200'
                            }`}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredDocs.length === 0 && (
                <div className="text-center py-8 text-sm text-gray-500">
                  No open {getTargetDocLabel().toLowerCase()} found
                </div>
              )}
            </div>
          )}

          {activeTab === 'advance' && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-700">
                    {partyType === 'CUSTOMER' 
                      ? 'Unallocated amount will be kept as customer credit and can be applied to future invoices.'
                      : 'Unallocated amount will be kept as vendor advance and can be applied to future bills.'
                    }
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepAsAdvance}
                  onChange={(e) => setKeepAsAdvance(e.target.checked)}
                  className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                />
                <span className="text-sm font-medium text-black">
                  Keep unallocated as {partyType === 'CUSTOMER' ? 'customer credit' : 'vendor advance'}
                </span>
              </label>

              {keepAsAdvance && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {partyType === 'CUSTOMER' ? 'Credit' : 'Advance'} Type
                    </label>
                    <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option>{partyType === 'CUSTOMER' ? 'Advance Payment' : 'Vendor Deposit'}</option>
                      <option>{partyType === 'CUSTOMER' ? 'Deposit' : 'Retainer'}</option>
                      <option>{partyType === 'CUSTOMER' ? 'Customer Wallet' : 'Project Advance'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder={`Reason for ${partyType === 'CUSTOMER' ? 'credit' : 'advance'}...`}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700">
                      Auto-apply on next {partyType === 'CUSTOMER' ? 'invoice' : 'bill'}
                    </span>
                  </label>
                </div>
              )}

              {remaining > 0 && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-sm font-bold text-green-900 mb-1">
                    {partyType === 'CUSTOMER' ? 'Credit' : 'Advance'} balance created:
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-green-700">
                    {remaining.toLocaleString('en-AE', { style: 'currency', currency })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="p-4 sm:p-6 text-center text-sm text-gray-500">
              No allocation history available
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-gray-200 bg-white p-4 sm:p-6">
          <div className="space-y-4">
            {/* Summary */}
            <div className="p-4 bg-gray-50 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available:</span>
                <span className="font-medium text-black">
                  {availableAmount.toLocaleString('en-AE', { style: 'currency', currency })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Allocated:</span>
                <span className="font-medium text-green-700">
                  {totalAllocated.toLocaleString('en-AE', { style: 'currency', currency })}
                </span>
              </div>
              <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                <span className="text-gray-600">Remaining:</span>
                <span className={`font-medium ${remaining > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                  {remaining.toLocaleString('en-AE', { style: 'currency', currency })}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                  allocationStatus === 'Unallocated' ? 'bg-orange-100 text-orange-700' :
                  allocationStatus === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {allocationStatus}
                </span>
              </div>
            </div>

            {/* Keep as Advance Checkbox */}
            {remaining > 0 && activeTab === 'allocate' && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepAsAdvance}
                  onChange={(e) => setKeepAsAdvance(e.target.checked)}
                  className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                />
                <span className="text-sm text-gray-700">
                  Keep remaining as {partyType === 'CUSTOMER' ? 'customer credit' : 'vendor advance'}
                </span>
              </label>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 max-sm:flex-wrap">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleApply}
                disabled={hasErrors || (!permissions.canAllocate)}
                className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                Apply Allocation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
