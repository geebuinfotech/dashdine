import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Calendar,
  Building2,
  Search,
  ChevronDown,
  Eye,
  FileText,
  Star,
  X,
  Users,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Link as LinkIcon,
  Paperclip
} from 'lucide-react';

interface CustomerStatementProps {
  onNavigate?: (screen: string) => void;
}

interface StatementEntry {
  id: string;
  date: string;
  docType: 'Invoice' | 'Receipt' | 'Credit Note' | 'Return' | 'Allocation';
  docNo: string;
  reference: string;
  debit: number; // Invoice amounts
  credit: number; // Receipt/CN amounts
  balance: number; // Running balance
  allocationStatus: 'Open' | 'Partial' | 'Allocated' | 'N/A';
  allocatedTo?: string[];
}

export default function CustomerStatement({ onNavigate }: CustomerStatementProps) {
  const [selectedCustomer, setSelectedCustomer] = useState('TechCorp Pvt Ltd');
  const [startDate, setStartDate] = useState('2025-12-01');
  const [endDate, setEndDate] = useState('2026-01-09');
  const [outlet, setOutlet] = useState('All Outlets');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<StatementEntry | null>(null);
  const [allocationDrawerOpen, setAllocationDrawerOpen] = useState(false);

  // Mock data - Statement entries with running balance
  const entries: StatementEntry[] = [
    {
      id: 'entry-1',
      date: '2025-12-01',
      docType: 'Invoice',
      docNo: 'Opening Balance',
      reference: 'B/F',
      debit: 75000,
      credit: 0,
      balance: 75000,
      allocationStatus: 'N/A'
    },
    {
      id: 'entry-2',
      date: '2025-12-05',
      docType: 'Invoice',
      docNo: 'INV-2024-856',
      reference: 'PO-TC-3456',
      debit: 45000,
      credit: 0,
      balance: 120000,
      allocationStatus: 'Allocated',
      allocatedTo: ['RV-2024-123']
    },
    {
      id: 'entry-3',
      date: '2025-12-10',
      docType: 'Receipt',
      docNo: 'RV-2024-123',
      reference: 'CHQ-456789',
      debit: 0,
      credit: 45000,
      balance: 75000,
      allocationStatus: 'Allocated',
      allocatedTo: ['INV-2024-856']
    },
    {
      id: 'entry-4',
      date: '2025-12-15',
      docType: 'Invoice',
      docNo: 'INV-2024-890',
      reference: 'PO-TC-4567',
      debit: 65000,
      credit: 0,
      balance: 140000,
      allocationStatus: 'Partial',
      allocatedTo: ['RV-2024-145']
    },
    {
      id: 'entry-5',
      date: '2025-12-20',
      docType: 'Receipt',
      docNo: 'RV-2024-145',
      reference: 'BANK-TXN-7890',
      debit: 0,
      credit: 30000,
      balance: 110000,
      allocationStatus: 'Allocated',
      allocatedTo: ['INV-2024-890']
    },
    {
      id: 'entry-6',
      date: '2025-12-25',
      docType: 'Invoice',
      docNo: 'INV-2024-923',
      reference: 'PO-TC-5678',
      debit: 55000,
      credit: 0,
      balance: 165000,
      allocationStatus: 'Open'
    },
    {
      id: 'entry-7',
      date: '2026-01-05',
      docType: 'Receipt',
      docNo: 'RV-2024-156',
      reference: 'BANK-TXN-8901',
      debit: 0,
      credit: 35000,
      balance: 130000,
      allocationStatus: 'Partial',
      allocatedTo: ['INV-2024-890']
    },
    {
      id: 'entry-8',
      date: '2026-01-08',
      docType: 'Credit Note',
      docNo: 'CN-2024-012',
      reference: 'RETURN-456',
      debit: 0,
      credit: 5000,
      balance: 125000,
      allocationStatus: 'Open'
    }
  ];

  const formatCurrency = (value: number) => {
    if (value === 0) return '-';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const openEntryDrawer = (entry: StatementEntry) => {
    setSelectedEntry(entry);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedEntry(null);
  };

  const openAllocationDrawer = () => {
    setAllocationDrawerOpen(true);
  };

  const closeAllocationDrawer = () => {
    setAllocationDrawerOpen(false);
  };

  const getDocTypeBadgeColor = (docType: string) => {
    switch (docType) {
      case 'Invoice':
        return 'bg-blue-100 text-blue-700';
      case 'Receipt':
        return 'bg-green-100 text-green-700';
      case 'Credit Note':
        return 'bg-purple-100 text-purple-700';
      case 'Return':
        return 'bg-orange-100 text-orange-700';
      case 'Allocation':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getAllocationStatusBadge = (status: string) => {
    switch (status) {
      case 'Allocated':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
            <CheckCircle2 className="w-3 h-3" />
            Allocated
          </span>
        );
      case 'Partial':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded whitespace-nowrap">
            <AlertCircle className="w-3 h-3" />
            Partial
          </span>
        );
      case 'Open':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
            <AlertCircle className="w-3 h-3" />
            Open
          </span>
        );
      default:
        return <span className="text-xs text-gray-400">-</span>;
    }
  };

  // Calculate summary metrics
  const openingBalance = entries[0]?.balance || 0;
  const closingBalance = entries[entries.length - 1]?.balance || 0;
  const totalInvoiced = entries.reduce((sum, e) => sum + e.debit, 0) - openingBalance;
  const totalReceived = entries.reduce((sum, e) => sum + e.credit, 0);

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('arap-hub')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">Customer Statement</h1>
            <p className="text-xs text-gray-500">Ledger Statement • Running Balance</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Customer Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Users className="w-4 h-4 text-gray-600" />
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer w-40"
            >
              <option value="TechCorp Pvt Ltd">TechCorp Pvt Ltd</option>
              <option value="Luxury Hotels LLC">Luxury Hotels LLC</option>
              <option value="Metro Catering">Metro Catering</option>
            </select>
          </div>

          {/* Period Range */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg max-2xl:flex-wrap">
            <Calendar className="w-4 h-4 text-gray-600" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none w-28"
            />
            <span className="text-gray-400">—</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none w-28"
            />
          </div>

          {/* Outlet Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Building2 className="w-4 h-4 text-gray-600" />
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
            </select>
          </div>

          {/* Export Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Export</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30">
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export PDF
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export Excel
              </button>
            </div>
          </div>

          <button
            onClick={openAllocationDrawer}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            <LinkIcon className="w-4 h-4" />
            <span className="text-sm font-medium">Allocate</span>
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Printer className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Star className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Statement Header Cards - Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        {/* Customer Info */}
        <div className="xl:col-span-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wide mb-3">Customer Info</h3>
          <div className="space-y-2">
            <div>
              <div className="text-sm font-bold text-blue-900">{selectedCustomer}</div>
              <div className="text-xs text-blue-700 mt-0.5">TRN: 100234567800003</div>
            </div>
            <div className="text-xs text-blue-700">B2B Corporate Customer</div>
            <div className="text-xs text-blue-700">Credit Limit: ₹5,00,000</div>
          </div>
        </div>

        {/* Balance Summary */}
        <div className="xl:col-span-4 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Balance Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2">
            <div>
              <div className="text-xs text-gray-600">Opening</div>
              <div className="text-sm font-bold text-gray-900">{formatCurrency(openingBalance)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Invoiced</div>
              <div className="text-sm font-bold text-blue-600">{formatCurrency(totalInvoiced)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Received</div>
              <div className="text-sm font-bold text-green-600">{formatCurrency(totalReceived)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Credits</div>
              <div className="text-sm font-bold text-purple-600">₹5,000</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Closing</div>
              <div className="text-sm font-bold text-red-600">{formatCurrency(closingBalance)}</div>
            </div>
          </div>
        </div>

        {/* Aging Snapshot */}
        <div className="xl:col-span-4 bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h3 className="text-xs font-bold text-orange-900 uppercase tracking-wide mb-3">Aging Snapshot</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <div className="text-xs text-orange-700">Current</div>
              <div className="text-sm font-bold text-green-600">₹75,000</div>
            </div>
            <div>
              <div className="text-xs text-orange-700">31-60</div>
              <div className="text-sm font-bold text-yellow-600">₹30,000</div>
            </div>
            <div>
              <div className="text-xs text-orange-700">61-90</div>
              <div className="text-sm font-bold text-orange-600">₹15,000</div>
            </div>
            <div>
              <div className="text-xs text-orange-700">90+</div>
              <div className="text-sm font-bold text-red-600">₹5,000</div>
            </div>
          </div>
        </div>
      </div>

      {/* Statement Table - Row 2 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Reference
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-blue-700 uppercase tracking-wider">
                      Debit (Invoice)
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                      Credit (Receipt/CN)
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Balance
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Allocation
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-900">{entry.date}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`whitespace-nowrap inline-block px-2 py-1 text-xs font-medium rounded ${getDocTypeBadgeColor(
                            entry.docType
                          )}`}
                        >
                          {entry.docType}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => openEntryDrawer(entry)}
                          className="text-sm font-medium text-[#F59E0B] hover:text-[#D97706] hover:underline"
                        >
                          {entry.docNo}
                        </button>
                        {entry.allocatedTo && entry.allocatedTo.length > 0 && (
                          <LinkIcon className="inline-block w-3 h-3 text-gray-400 ml-1" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{entry.reference}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-blue-600">
                        {formatCurrency(entry.debit)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                        {formatCurrency(entry.credit)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">
                        {formatCurrency(entry.balance)}
                      </td>
                      <td className="px-4 py-3">{getAllocationStatusBadge(entry.allocationStatus)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEntryDrawer(entry)}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          {entry.allocatedTo && entry.allocatedTo.length > 0 && (
                            <button
                              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                              title="View Allocations"
                            >
                              <LinkIcon className="w-4 h-4 text-gray-600" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

                {/* Table Footer */}
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-sm font-bold text-black">
                      CLOSING BALANCE
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-blue-600">
                      {formatCurrency(entries.reduce((sum, e) => sum + e.debit, 0))}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                      {formatCurrency(entries.reduce((sum, e) => sum + e.credit, 0))}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                      {formatCurrency(closingBalance)}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Statement for {selectedCustomer} • {startDate} to {endDate}
            </span>
            <span>Generated on: Jan 9, 2026 14:45</span>
          </div>
        </div>
      </div>

      {/* Entry Detail Drawer */}
      {drawerOpen && selectedEntry && (
        <div className="fixed inset-y-0 right-0 w-[520px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-black">{selectedEntry.docNo}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {selectedEntry.docType} • {selectedEntry.date}
              </p>
            </div>
            <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Document Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Type</span>
                  <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${getDocTypeBadgeColor(selectedEntry.docType)}`}>
                    {selectedEntry.docType}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Reference</span>
                  <span className="text-sm text-gray-900">{selectedEntry.reference}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Amount</span>
                  <span className="text-sm font-bold text-gray-900">
                    {formatCurrency(selectedEntry.debit || selectedEntry.credit)}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-sm text-gray-600">Allocation Status</span>
                  {getAllocationStatusBadge(selectedEntry.allocationStatus)}
                </div>
              </div>
            </div>

            {selectedEntry.allocatedTo && selectedEntry.allocatedTo.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="text-xs font-bold text-green-900 uppercase tracking-wide mb-3">
                  Allocated To / From
                </h4>
                <div className="space-y-2">
                  {selectedEntry.allocatedTo.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-white rounded">
                      <div className="text-sm text-gray-900">{doc}</div>
                      <button className="text-[#F59E0B] hover:text-[#D97706]">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
            <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium whitespace-nowrap">
              View Document
            </button>
            <button className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium whitespace-nowrap">
              Allocate
            </button>
          </div>
        </div>
      )}

      {/* Allocation Drawer */}
      {allocationDrawerOpen && (
        <div className="fixed inset-y-0 right-0 w-[700px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-black">Allocate Receipts & Invoices</h3>
              <p className="text-xs text-gray-500 mt-0.5">Customer: {selectedCustomer}</p>
            </div>
            <button onClick={closeAllocationDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="text-sm font-bold text-blue-900 mb-2">Smart Allocation Suggestion</h4>
              <p className="text-xs text-blue-700 mb-3">
                Auto-match ₹35,000 from RV-2024-156 to remaining balance of INV-2024-890
              </p>
              <button className="px-3 py-1.5 bg-[#F59E0B] text-dd-navy rounded text-xs font-medium hover:bg-[#D97706] whitespace-nowrap">
                Apply Suggestion
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Unallocated Receipts */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3">Unallocated Receipts</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-gray-900">RV-2024-156</div>
                    <div className="text-xs text-gray-600 mt-0.5">2026-01-05</div>
                    <div className="text-sm font-bold text-green-600 mt-1">₹35,000</div>
                    <div className="text-xs text-gray-500 mt-1">Unallocated</div>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-gray-900">CN-2024-012</div>
                    <div className="text-xs text-gray-600 mt-0.5">2026-01-08</div>
                    <div className="text-sm font-bold text-purple-600 mt-1">₹5,000</div>
                    <div className="text-xs text-gray-500 mt-1">Credit Note</div>
                  </div>
                </div>
              </div>

              {/* Open Invoices */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3">Open Invoices</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-gray-900">INV-2024-890</div>
                    <div className="text-xs text-gray-600 mt-0.5">2025-12-15</div>
                    <div className="text-sm font-bold text-blue-600 mt-1">₹65,000</div>
                    <div className="text-xs text-orange-500 mt-1">Balance: ₹35,000</div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-gray-900">INV-2024-923</div>
                    <div className="text-xs text-gray-600 mt-0.5">2025-12-25</div>
                    <div className="text-sm font-bold text-blue-600 mt-1">₹55,000</div>
                    <div className="text-xs text-red-500 mt-1">Fully open</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
            <button
              onClick={closeAllocationDrawer}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium whitespace-nowrap"
            >
              Cancel
            </button>
            <button className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium whitespace-nowrap">
              Save Allocations
            </button>
          </div>
        </div>
      )}

      {/* Overlays */}
      {(drawerOpen || allocationDrawerOpen) && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => {
            closeDrawer();
            closeAllocationDrawer();
          }}
        />
      )}
    </div>
  );
}
