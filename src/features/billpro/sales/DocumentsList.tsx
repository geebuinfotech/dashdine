import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Printer,
  Mail,
  MessageCircle,
  Eye,
  MoreVertical,
  FileText,
  ChevronDown,
  Settings,
  Plus,
  X,
  Check,
  Save,
  Columns,
  Star
} from 'lucide-react';

interface DocumentsListProps {
  type: 'invoice' | 'all';
  onNavigate: (screen: string) => void;
}

export default function DocumentsList({ type, onNavigate }: DocumentsListProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnChooser, setShowColumnChooser] = useState(false);
  const [showSavedViews, setShowSavedViews] = useState(false);
  const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

  const tabs = [
    { id: 'all', label: 'All', count: 179 },
    { id: 'draft', label: 'Draft', count: 12 },
    { id: 'pending', label: 'Pending Approval', count: 8 },
    { id: 'posted', label: 'Posted', count: 156 },
    { id: 'cancelled', label: 'Cancelled', count: 3 }
  ];

  const [visibleColumns, setVisibleColumns] = useState({
    docNo: true,
    docType: true,
    date: true,
    customer: true,
    outlet: true,
    net: true,
    tax: true,
    total: true,
    balance: true,
    status: true,
    source: true,
    createdBy: false,
    reference: false
  });

  const savedViews = [
    { id: 'my-view', name: 'My Invoices', count: 45, starred: true },
    { id: 'unpaid', name: 'Unpaid Invoices', count: 12, starred: true },
    { id: 'this-week', name: 'This Week', count: 67, starred: false },
    { id: 'b2b', name: 'B2B Customers', count: 23, starred: false }
  ];

  const documents = [
    {
      id: 'INV-2024-00156',
      docType: 'Sales Invoice',
      date: '2024-01-06',
      customer: 'Al Reef Restaurant',
      outlet: 'Main Branch',
      net: '₹10,800',
      tax: '₹1,650',
      total: '₹12,450',
      paid: '₹12,450',
      balance: '₹0',
      status: 'Posted',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      createdBy: 'John Doe',
      source: 'POS',
      reference: '-'
    },
    {
      id: 'INV-2024-00155',
      docType: 'Sales Invoice',
      date: '2024-01-06',
      customer: 'Beach View Restaurant',
      outlet: 'Main Branch',
      net: '₹7,600',
      tax: '₹1,150',
      total: '₹8,750',
      paid: '₹8,750',
      balance: '₹0',
      status: 'Posted',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      createdBy: 'Sarah Smith',
      source: 'POS',
      reference: '-'
    },
    {
      id: 'INV-2024-00154',
      docType: 'Back Office Invoice',
      date: '2024-01-05',
      customer: 'Corporate Catering Co.',
      outlet: 'Main Branch',
      net: '₹45,000',
      tax: '₹6,750',
      total: '₹51,750',
      paid: '₹20,000',
      balance: '₹31,750',
      status: 'Partially Paid',
      statusColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      createdBy: 'Mike Johnson',
      source: 'Back Office',
      reference: 'SO-2024-00133'
    },
    {
      id: 'INV-2024-00153',
      docType: 'Sales Invoice',
      date: '2024-01-05',
      customer: 'Marina Bay Hotel',
      outlet: 'Branch 2',
      net: '₹23,400',
      tax: '₹3,510',
      total: '₹26,910',
      paid: '₹0',
      balance: '₹26,910',
      status: 'Pending Payment',
      statusColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      createdBy: 'Emily Davis',
      source: 'POS',
      reference: '-'
    },
    {
      id: 'DRAFT-00012',
      docType: 'Back Office Invoice',
      date: '2024-01-05',
      customer: 'Downtown Café',
      outlet: 'Main Branch',
      net: '₹12,800',
      tax: '₹1,920',
      total: '₹14,720',
      paid: '₹0',
      balance: '₹14,720',
      status: 'Draft',
      statusColor: 'bg-gray-500/10 text-gray-400',
      createdBy: 'Admin',
      source: 'Back Office',
      reference: '-'
    }
  ];

  const toggleDocSelection = (id: string) => {
    setSelectedDocs(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedDocs(
      selectedDocs.length === documents.length
        ? []
        : documents.map(d => d.id)
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Documents</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Manage all billing documents
            </p>
          </div>
          <button
            onClick={() => onNavigate('new-invoice')}
            className="px-4 py-2 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Invoice
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'bg-gray-100 text-gray-600 hover:text-black hover:bg-gray-200'
              }`}
            >
              {tab.label}
              <span className="ml-2 opacity-60">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex-1 relative max-sm:basis-full min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by doc#, customer, TRN, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`whitespace-nowrap px-3 py-2 rounded-lg border transition-colors flex items-center gap-2 text-xs font-medium ${
              showFilters
                ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy'
                : 'bg-white border-gray-200 text-gray-600 hover:border-[#F59E0B]/50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>

          <button
            onClick={() => setShowColumnChooser(!showColumnChooser)}
            className={`whitespace-nowrap px-3 py-2 rounded-lg border transition-colors flex items-center gap-2 text-xs font-medium ${
              showColumnChooser
                ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy'
                : 'bg-white border-gray-200 text-gray-600 hover:border-[#F59E0B]/50'
            }`}
          >
            <Columns className="w-4 h-4" />
            Columns
          </button>

          <button
            onClick={() => setShowSavedViews(!showSavedViews)}
            className={`whitespace-nowrap px-3 py-2 rounded-lg border transition-colors flex items-center gap-2 text-xs font-medium ${
              showSavedViews
                ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy'
                : 'bg-white border-gray-200 text-gray-600 hover:border-[#F59E0B]/50'
            }`}
          >
            <Star className="w-4 h-4" />
            Saved Views
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All Outlets</option>
              <option>Main Branch</option>
              <option>Branch 2</option>
              <option>Branch 3</option>
            </select>

            <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All Doc Types</option>
              <option>Sales Invoice</option>
              <option>Back Office Invoice</option>
              <option>Sales Return</option>
            </select>

            <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All Payment Status</option>
              <option>Fully Paid</option>
              <option>Partially Paid</option>
              <option>Unpaid</option>
            </select>

            <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>Last 7 Days</option>
              <option>Today</option>
              <option>Yesterday</option>
              <option>This Month</option>
              <option>Custom Range</option>
            </select>

            <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <X className="w-3.5 h-3.5" />
              Clear Filters
            </button>
          </div>
        )}

        {/* Column Chooser */}
        {showColumnChooser && (
          <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.docNo}
                onChange={() => setVisibleColumns(prev => ({ ...prev, docNo: !prev.docNo }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Doc No</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.docType}
                onChange={() => setVisibleColumns(prev => ({ ...prev, docType: !prev.docType }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Doc Type</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.date}
                onChange={() => setVisibleColumns(prev => ({ ...prev, date: !prev.date }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Date</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.customer}
                onChange={() => setVisibleColumns(prev => ({ ...prev, customer: !prev.customer }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Customer</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.outlet}
                onChange={() => setVisibleColumns(prev => ({ ...prev, outlet: !prev.outlet }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Outlet</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.net}
                onChange={() => setVisibleColumns(prev => ({ ...prev, net: !prev.net }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Net</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.tax}
                onChange={() => setVisibleColumns(prev => ({ ...prev, tax: !prev.tax }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Tax</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.total}
                onChange={() => setVisibleColumns(prev => ({ ...prev, total: !prev.total }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Total</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.balance}
                onChange={() => setVisibleColumns(prev => ({ ...prev, balance: !prev.balance }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Balance</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.status}
                onChange={() => setVisibleColumns(prev => ({ ...prev, status: !prev.status }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Status</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.source}
                onChange={() => setVisibleColumns(prev => ({ ...prev, source: !prev.source }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Source</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.createdBy}
                onChange={() => setVisibleColumns(prev => ({ ...prev, createdBy: !prev.createdBy }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Created By</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={visibleColumns.reference}
                onChange={() => setVisibleColumns(prev => ({ ...prev, reference: !prev.reference }))}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
              />
              <span className="text-xs text-gray-600">Reference</span>
            </div>
          </div>
        )}

        {/* Saved Views */}
        {showSavedViews && (
          <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            {savedViews.map(view => (
              <div key={view.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={view.starred}
                  onChange={() => {
                    const updatedViews = savedViews.map(v => ({
                      ...v,
                      starred: v.id === view.id ? !v.starred : v.starred
                    }));
                    // Update the state or send to server
                    console.log(updatedViews);
                  }}
                  className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
                />
                <span className="text-xs text-gray-600">{view.name}</span>
                <span className="text-xs text-gray-600">({view.count})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Batch Actions */}
      {selectedDocs.length > 0 && (
        <div className="border-b border-gray-200 bg-[#F59E0B]/10 px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
            <span className="text-xs text-black font-medium">
              {selectedDocs.length} document{selectedDocs.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Mail className="w-3.5 h-3.5" />
                Email
              </button>
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors whitespace-nowrap">
                Mark as Sent
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Documents Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1200px]">
          <thead className="sticky top-0 bg-white border-b border-gray-200 z-10">
            <tr>
              <th className="text-left p-3 w-10">
                <input
                  type="checkbox"
                  checked={selectedDocs.length === documents.length}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
                />
              </th>
              {visibleColumns.docNo && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Doc No
                </th>
              )}
              {visibleColumns.docType && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Doc Type
                </th>
              )}
              {visibleColumns.date && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Date
                </th>
              )}
              {visibleColumns.customer && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Customer
                </th>
              )}
              {visibleColumns.outlet && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Outlet
                </th>
              )}
              {visibleColumns.net && (
                <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Net
                </th>
              )}
              {visibleColumns.tax && (
                <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Tax
                </th>
              )}
              {visibleColumns.total && (
                <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Total
                </th>
              )}
              {visibleColumns.balance && (
                <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Balance
                </th>
              )}
              {visibleColumns.status && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Status
                </th>
              )}
              {visibleColumns.source && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Source
                </th>
              )}
              {visibleColumns.createdBy && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Created By
                </th>
              )}
              {visibleColumns.reference && (
                <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3">
                  Reference
                </th>
              )}
              <th className="text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wider p-3 w-12">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr
                key={doc.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedDocs.includes(doc.id)}
                    onChange={() => toggleDocSelection(doc.id)}
                    className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
                  />
                </td>
                {visibleColumns.docNo && (
                  <td className="p-3">
                    <span className="text-xs font-medium text-[#F59E0B]">{doc.id}</span>
                  </td>
                )}
                {visibleColumns.docType && (
                  <td className="p-3">
                    <span className="text-xs text-gray-700">{doc.docType}</span>
                  </td>
                )}
                {visibleColumns.date && (
                  <td className="p-3">
                    <span className="text-xs text-gray-600">{doc.date}</span>
                  </td>
                )}
                {visibleColumns.customer && (
                  <td className="p-3">
                    <span className="text-xs text-black">{doc.customer}</span>
                  </td>
                )}
                {visibleColumns.outlet && (
                  <td className="p-3">
                    <span className="text-xs text-gray-600">{doc.outlet}</span>
                  </td>
                )}
                {visibleColumns.net && (
                  <td className="p-3 text-right">
                    <span className="text-xs text-gray-700">{doc.net}</span>
                  </td>
                )}
                {visibleColumns.tax && (
                  <td className="p-3 text-right">
                    <span className="text-xs text-gray-600">{doc.tax}</span>
                  </td>
                )}
                {visibleColumns.total && (
                  <td className="p-3 text-right">
                    <span className="text-xs font-medium text-black">{doc.total}</span>
                  </td>
                )}
                {visibleColumns.balance && (
                  <td className="p-3 text-right">
                    <span className={`text-xs font-medium ${
                      doc.balance === '₹0' ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}>
                      {doc.balance}
                    </span>
                  </td>
                )}
                {visibleColumns.status && (
                  <td className="p-3">
                    <span className={`whitespace-nowrap text-[10px] px-2 py-1 rounded-full font-medium ${doc.statusColor}`}>
                      {doc.status}
                    </span>
                  </td>
                )}
                {visibleColumns.source && (
                  <td className="p-3">
                    <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium whitespace-nowrap">
                      {doc.source}
                    </span>
                  </td>
                )}
                {visibleColumns.createdBy && (
                  <td className="p-3">
                    <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium whitespace-nowrap">
                      {doc.createdBy}
                    </span>
                  </td>
                )}
                {visibleColumns.reference && (
                  <td className="p-3">
                    <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium whitespace-nowrap">
                      {doc.reference}
                    </span>
                  </td>
                )}
                <td className="p-3 text-center">
                  <button
                    className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    onClick={() => setActiveActionMenu(doc.id)}
                  >
                    <MoreVertical className="w-4 h-4 text-gray-600" />
                  </button>
                  {activeActionMenu === doc.id && (
                    <div className="absolute right-0 top-10 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                      <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                        <Printer className="w-3.5 h-3.5" />
                        Print
                      </button>
                      <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                        <Mail className="w-3.5 h-3.5" />
                        Email
                      </button>
                      <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                        <Download className="w-3.5 h-3.5" />
                        Export
                      </button>
                      <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black hover:border-gray-300 transition-colors whitespace-nowrap">
                        Mark as Sent
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="border-t border-gray-200 bg-white px-4 sm:px-6 py-3 max-lg:sticky max-lg:bottom-0 max-lg:z-10">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <span className="text-xs text-gray-400">
            Showing 1 to {documents.length} of 179 documents
          </span>
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              Previous
            </button>
            <button className="px-3 py-1.5 bg-[#F59E0B] text-dd-navy rounded-lg text-xs font-medium whitespace-nowrap">
              1
            </button>
            <button className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              2
            </button>
            <button className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              3
            </button>
            <button className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}