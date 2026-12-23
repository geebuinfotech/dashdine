import { useState } from 'react';
import { 
  Search,
  Download,
  Plus,
  FileText,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  Lock,
  X,
  Calendar,
  User,
  Building2,
  DollarSign,
  Paperclip,
  AlertCircle,
  Link2,
  Package,
  Receipt,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import PurchaseInvoice from './PurchaseInvoice';

interface PurchaseInvoiceListProps {
  onNavigate: (screen: string) => void;
}

export default function PurchaseInvoiceList({ onNavigate }: PurchaseInvoiceListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [showNewInvoice, setShowNewInvoice] = useState(false);

  // Mock invoice data
  const invoiceList = [
    {
      id: 1,
      invoiceNo: 'PI-2025-0156',
      date: '2025-01-12',
      vendor: 'Fresh Farms Trading LLC',
      vendorCode: 'VEN-001',
      supplierInvoice: 'FF-INV-2025-0234',
      outlet: 'Downtown Branch',
      linkedDocs: ['GRN-2025-0142', 'GRN-2025-0143'],
      items: 20,
      totalValue: 28020.50,
      dueDate: '2025-02-11',
      status: 'Draft',
      createdBy: 'John Smith',
      createdAt: '2 hours ago',
      hasAttachment: true
    },
    {
      id: 2,
      invoiceNo: 'PI-2025-0155',
      date: '2025-01-11',
      vendor: 'Premium Meats & Poultry',
      vendorCode: 'VEN-002',
      supplierInvoice: 'PM-2025-1156',
      outlet: 'Downtown Branch',
      linkedDocs: ['GRN-2025-0140'],
      items: 8,
      totalValue: 8540.00,
      dueDate: '2025-01-26',
      status: 'Posted',
      createdBy: 'Sarah Johnson',
      createdAt: '1 day ago',
      approvedBy: 'Mike Wilson',
      hasAttachment: true
    },
    {
      id: 3,
      invoiceNo: 'PI-2025-0154',
      date: '2025-01-10',
      vendor: 'Global Dairy Distributors',
      vendorCode: 'VEN-003',
      supplierInvoice: 'DB-INV-5678',
      outlet: 'Marina Outlet',
      linkedDocs: ['GRN-2025-0139', 'LPO-2025-0082'],
      items: 12,
      totalValue: 12280.00,
      dueDate: '2025-02-09',
      status: 'Submitted',
      createdBy: 'Emily Davis',
      createdAt: '2 days ago',
      hasAttachment: false
    },
    {
      id: 4,
      invoiceNo: 'PI-2025-0153',
      date: '2025-01-09',
      vendor: 'Fresh Farms Trading LLC',
      vendorCode: 'VEN-001',
      supplierInvoice: 'FF-INV-2025-0221',
      outlet: 'Airport Branch',
      linkedDocs: ['GRN-2025-0138'],
      items: 15,
      totalValue: 15840.00,
      dueDate: '2025-02-08',
      status: 'Approved',
      createdBy: 'James Brown',
      createdAt: '3 days ago',
      approvedBy: 'Mike Wilson',
      hasAttachment: true
    },
    {
      id: 5,
      invoiceNo: 'PI-2025-0152',
      date: '2025-01-08',
      vendor: 'Premium Meats & Poultry',
      vendorCode: 'VEN-002',
      supplierInvoice: 'PM-2025-1140',
      outlet: 'Downtown Branch',
      linkedDocs: ['GRN-2025-0137'],
      items: 6,
      totalValue: 6420.00,
      dueDate: '2025-01-23',
      status: 'Posted',
      createdBy: 'Sarah Johnson',
      createdAt: '4 days ago',
      approvedBy: 'Mike Wilson',
      paidDate: '2025-01-22',
      hasAttachment: true
    }
  ];

  // Mock line items for selected invoice
  const lineItems = [
    { id: 1, item: 'Fresh Tomatoes', code: 'ITM-001', unit: 'kg', qty: 165, unitCost: 8.00, discount: 0, tax: 66.00, total: 1386.00, source: 'GRN-2025-0142' },
    { id: 2, item: 'Chicken Breast', code: 'ITM-011', unit: 'kg', qty: 100, unitCost: 36.00, discount: 72, tax: 176.40, total: 3780.00, source: 'GRN-2025-0142' },
    { id: 3, item: 'Red Onions', code: 'ITM-003', unit: 'kg', qty: 75, unitCost: 6.00, discount: 0, tax: 22.50, total: 472.50, source: 'GRN-2025-0143' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Submitted': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Posted': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Draft': return Clock;
      case 'Submitted': return AlertCircle;
      case 'Approved': return CheckCircle;
      case 'Posted': return Lock;
      case 'Rejected': return XCircle;
      default: return Clock;
    }
  };

  const filteredInvoices = invoiceList.filter(invoice => {
    const matchesSearch = invoice.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         invoice.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         invoice.supplierInvoice.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || invoice.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const isOverdue = (invoice: any) => {
    return invoice.status !== 'Posted' && new Date(invoice.dueDate) < new Date();
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Purchase Invoices</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage vendor invoices and payments</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => setShowNewInvoice(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Invoice
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by invoice number, vendor, or supplier invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Draft">Draft</option>
            <option value="Submitted">Submitted</option>
            <option value="Approved">Approved</option>
            <option value="Posted">Posted</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Vendors</option>
            <option value="ven-001">Fresh Farms Trading LLC</option>
            <option value="ven-002">Premium Meats & Poultry</option>
            <option value="ven-003">Global Dairy Distributors</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Outlets</option>
            <option value="downtown">Downtown Branch</option>
            <option value="marina">Marina Outlet</option>
            <option value="airport">Airport Branch</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
          <span className="text-xs text-gray-500">to</span>
          <input
            type="date"
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-500">{filteredInvoices.length} invoices</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* Invoice List Table */}
        <div className={`${selectedInvoice ? 'flex-1' : 'w-full'} overflow-y-auto`}>
          <table className="w-full min-w-[1000px]">
            <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Invoice No.</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Date</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Vendor</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Supplier Invoice</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Linked Docs</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Items</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Total Value</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Due Date</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(invoice => {
                const StatusIcon = getStatusIcon(invoice.status);
                const overdue = isOverdue(invoice);
                return (
                  <tr 
                    key={invoice.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedInvoice?.id === invoice.id ? 'bg-[#FEF3C7]' : ''
                    }`}
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Receipt className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">{invoice.invoiceNo}</span>
                        {invoice.hasAttachment && <Paperclip className="w-3 h-3 text-gray-400" />}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{invoice.date}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{invoice.vendor}</div>
                      <div className="text-xs text-gray-500">{invoice.vendorCode}</div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{invoice.supplierInvoice}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {invoice.linkedDocs.map((doc, idx) => (
                          <span key={idx} className={`whitespace-nowrap px-1.5 py-0.5 text-xs font-medium rounded ${
                            doc.startsWith('GRN') ? 'bg-teal-100 text-teal-700' : 'bg-purple-100 text-purple-700'
                          }`}>
                            {doc}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right">{invoice.items}</td>
                    <td className="px-4 sm:px-6 py-4 text-sm font-bold text-gray-900 text-right">
                      AED {invoice.totalValue.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className={`text-sm ${overdue ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
                        {invoice.dueDate}
                      </div>
                      {overdue && (
                        <div className="flex items-center gap-1 text-xs text-red-600 mt-0.5">
                          <AlertTriangle className="w-3 h-3" />
                          Overdue
                        </div>
                      )}
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md border ${getStatusColor(invoice.status)}`}>
                        <StatusIcon className="w-3 h-3" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        {invoice.status === 'Draft' && (
                          <button className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right Drawer - Invoice Details */}
        {selectedInvoice && (
          <div className="w-full xl:w-[520px] border-t xl:border-t-0 xl:border-l border-gray-200 bg-white flex flex-col flex-shrink-0">
            {/* Drawer Header */}
            <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
              <h2 className="text-lg font-bold text-[#0B1220] min-w-0">Invoice Details</h2>
              <button 
                onClick={() => setSelectedInvoice(null)}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Header Info */}
                <div>
                  <div className="flex items-center gap-3 mb-4 max-2xl:flex-wrap">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Receipt className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1220]">{selectedInvoice.invoiceNo}</h3>
                      <p className="text-sm text-gray-500">{selectedInvoice.date}</p>
                    </div>
                    <span className={`whitespace-nowrap ml-auto px-3 py-1 text-xs font-medium rounded-md border ${getStatusColor(selectedInvoice.status)}`}>
                      {selectedInvoice.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Vendor</div>
                      <div className="text-sm font-medium text-gray-900">{selectedInvoice.vendor}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{selectedInvoice.vendorCode}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Supplier Invoice</div>
                      <div className="text-sm font-medium text-gray-900">{selectedInvoice.supplierInvoice}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Outlet</div>
                      <div className="text-sm font-medium text-gray-900">{selectedInvoice.outlet}</div>
                    </div>
                    <div className={`rounded-lg p-3 ${isOverdue(selectedInvoice) ? 'bg-red-50' : 'bg-gray-50'}`}>
                      <div className="text-xs text-gray-500 mb-1">Due Date</div>
                      <div className={`text-sm font-medium ${isOverdue(selectedInvoice) ? 'text-red-600' : 'text-gray-900'}`}>
                        {selectedInvoice.dueDate}
                      </div>
                      {isOverdue(selectedInvoice) && (
                        <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
                          <AlertTriangle className="w-3 h-3" />
                          Overdue
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Linked Documents */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Link2 className="w-4 h-4" />
                    Linked Documents ({selectedInvoice.linkedDocs.length})
                  </h4>
                  <div className="space-y-2">
                    {selectedInvoice.linkedDocs.map((doc: string, idx: number) => (
                      <div key={idx} className={`border rounded-lg p-3 ${
                        doc.startsWith('GRN') ? 'bg-teal-50 border-teal-200' : 'bg-purple-50 border-purple-200'
                      }`}>
                        <div className="flex items-center gap-2">
                          {doc.startsWith('GRN') ? (
                            <Package className="w-4 h-4 text-teal-600" />
                          ) : (
                            <FileText className="w-4 h-4 text-purple-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            doc.startsWith('GRN') ? 'text-teal-900' : 'text-purple-900'
                          }`}>
                            {doc}
                          </span>
                          <button className="ml-auto text-xs font-medium hover:underline">
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Line Items */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Line Items ({lineItems.length})</h4>
                  <div className="space-y-2">
                    {lineItems.map(line => (
                      <div key={line.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{line.item}</div>
                            <div className="text-xs text-gray-500">{line.code}</div>
                            <div className="mt-1">
                              <span className="px-1.5 py-0.5 text-xs font-medium bg-teal-100 text-teal-700 rounded whitespace-nowrap">
                                {line.source}
                              </span>
                            </div>
                          </div>
                          <div className="text-sm font-bold text-[#0B1220]">
                            AED {line.total.toFixed(2)}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-gray-500">Qty:</span> <span className="font-medium text-gray-900">{line.qty} {line.unit}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Unit Cost:</span> <span className="font-medium text-gray-900">AED {line.unitCost}</span>
                          </div>
                          {line.discount > 0 && (
                            <div>
                              <span className="text-gray-500">Discount:</span> <span className="font-medium text-amber-600">AED {line.discount}</span>
                            </div>
                          )}
                          <div>
                            <span className="text-gray-500">Tax:</span> <span className="font-medium text-blue-600">AED {line.tax}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700">Total Items:</span>
                    <span className="text-sm font-bold text-blue-900">{selectedInvoice.items}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Invoice Total:</span>
                    <span className="text-lg font-bold text-blue-900">AED {selectedInvoice.totalValue.toLocaleString()}</span>
                  </div>
                </div>

                {/* Audit Trail */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Audit Trail</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">Created by {selectedInvoice.createdBy}</div>
                        <div className="text-xs text-gray-500">{selectedInvoice.createdAt}</div>
                      </div>
                    </div>
                    {selectedInvoice.approvedBy && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900">Approved by {selectedInvoice.approvedBy}</div>
                          <div className="text-xs text-gray-500">Status: {selectedInvoice.status}</div>
                        </div>
                      </div>
                    )}
                    {selectedInvoice.paidDate && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <DollarSign className="w-4 h-4 text-purple-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900">Payment Made</div>
                          <div className="text-xs text-gray-500">{selectedInvoice.paidDate}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Attachments */}
                {selectedInvoice.hasAttachment && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Attachments</h4>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center gap-3">
                      <Paperclip className="w-4 h-4 text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">Supplier_Invoice_{selectedInvoice.supplierInvoice}.pdf</div>
                        <div className="text-xs text-gray-500">342 KB</div>
                      </div>
                      <button className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium">
                        View
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Drawer Footer - Actions based on status */}
            <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-end gap-3 bg-white flex-shrink-0 max-2xl:flex-wrap py-2">
              {selectedInvoice.status === 'Draft' && (
                <>
                  <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                    Submit for Approval
                  </button>
                </>
              )}
              {selectedInvoice.status === 'Submitted' && (
                <>
                  <button className="px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors whitespace-nowrap">
                    Reject
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                    Approve
                  </button>
                </>
              )}
              {selectedInvoice.status === 'Approved' && (
                <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                  Post Invoice
                </button>
              )}
              {selectedInvoice.status === 'Posted' && !selectedInvoice.paidDate && (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Record Payment
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* New Invoice - Full Screen Component */}
      {showNewInvoice && (
        <div className="fixed inset-0 z-50 bg-white">
          <PurchaseInvoice onBack={() => setShowNewInvoice(false)} />
        </div>
      )}
    </div>
  );
}
