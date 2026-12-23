import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  X,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Building2
} from 'lucide-react';

interface ProformaInvoicesProps {
  onNavigate: (screen: string) => void;
}

interface Proforma {
  pfNo: string;
  date: string;
  customer: string;
  company: string;
  source: string;
  validUntil: string;
  total: number;
  paid: number;
  balance: number;
  status: 'draft' | 'sent' | 'partial' | 'paid' | 'converted' | 'expired';
  convertedTo: string;
  depositRequested: boolean;
}

export default function ProformaInvoices({ onNavigate }: ProformaInvoicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProforma, setSelectedProforma] = useState<Proforma | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'draft' | 'sent' | 'partial' | 'paid' | 'converted' | 'expired'>('all');

  const mockProformas: Proforma[] = [
    {
      pfNo: 'PF-2025-0025',
      date: '2025-01-07',
      customer: 'Mohammed Al-Rahman',
      company: 'Al Reef Corporate Events',
      source: 'SO-2025-0045',
      validUntil: '2025-01-21',
      total: 13125.00,
      paid: 3937.50,
      balance: 9187.50,
      status: 'partial',
      convertedTo: '',
      depositRequested: true
    },
    {
      pfNo: 'PF-2025-0024',
      date: '2025-01-06',
      customer: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      source: 'QT-2025-0124',
      validUntil: '2025-01-20',
      total: 9345.00,
      paid: 9345.00,
      balance: 0,
      status: 'paid',
      convertedTo: '',
      depositRequested: true
    },
    {
      pfNo: 'PF-2025-0023',
      date: '2025-01-05',
      customer: 'Ahmed Hassan',
      company: 'Dubai Catering Co',
      source: 'Standalone',
      validUntil: '2025-01-19',
      total: 5880.00,
      paid: 0,
      balance: 5880.00,
      status: 'sent',
      convertedTo: '',
      depositRequested: false
    },
    {
      pfNo: 'PF-2025-0022',
      date: '2025-01-04',
      customer: 'Fatima Ali',
      company: 'Sharjah Foods LLC',
      source: 'SO-2025-0042',
      validUntil: '2025-01-18',
      total: 4200.00,
      paid: 4200.00,
      balance: 0,
      status: 'converted',
      convertedTo: 'INV-2025-0542',
      depositRequested: true
    }
  ];

  const getStatusBadge = (status: Proforma['status']) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      sent: 'bg-blue-100 text-blue-700',
      partial: 'bg-yellow-100 text-yellow-700',
      paid: 'bg-green-100 text-green-700',
      converted: 'bg-purple-100 text-purple-700',
      expired: 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status === 'partial' ? 'PARTIALLY PAID' : status.toUpperCase()}
      </span>
    );
  };

  const filteredProformas = mockProformas.filter(pf => {
    if (activeTab === 'all') return true;
    return pf.status === activeTab;
  });

  const tabCounts = {
    all: mockProformas.length,
    draft: mockProformas.filter(p => p.status === 'draft').length,
    sent: mockProformas.filter(p => p.status === 'sent').length,
    partial: mockProformas.filter(p => p.status === 'partial').length,
    paid: mockProformas.filter(p => p.status === 'paid').length,
    converted: mockProformas.filter(p => p.status === 'converted').length,
    expired: mockProformas.filter(p => p.status === 'expired').length
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Pro-forma Invoices</h1>
            <p className="text-sm text-gray-500 mt-1">Payment requests before final invoicing</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search pro-forma, customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`whitespace-nowrap px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                showFilters ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              Filters
            </button>
            <button
              onClick={() => onNavigate('new-proforma')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Pro-forma
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 px-4 sm:px-6 bg-gray-50">
        <div className="flex items-center gap-1 overflow-x-auto">
          {[
            { id: 'all', label: 'All' },
            { id: 'draft', label: 'Draft' },
            { id: 'sent', label: 'Sent' },
            { id: 'partial', label: 'Partially Paid' },
            { id: 'paid', label: 'Paid' },
            { id: 'converted', label: 'Converted' },
            { id: 'expired', label: 'Expired/Cancelled' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors relative ${
                activeTab === tab.id ? 'text-[#F59E0B]' : 'text-gray-600 hover:text-black'
              }`}
            >
              {tab.label}
              <span className={`whitespace-nowrap ml-2 px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'bg-gray-100 text-gray-600'
              }`}>
                {tabCounts[tab.id as keyof typeof tabCounts]}
              </span>
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]" />}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Outlet</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All Outlets</option>
                  <option value="main">Main Branch</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Source</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All Sources</option>
                  <option value="so">Sales Order</option>
                  <option value="quote">Quotation</option>
                  <option value="standalone">Standalone</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Validity</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All</option>
                  <option value="valid">Valid</option>
                  <option value="expiring">Expiring Soon</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Deposit Status</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All</option>
                  <option value="requested">Requested</option>
                  <option value="received">Received</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">PF No</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Date</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Customer / Company</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Source</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Valid Until</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Total</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Paid</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Balance</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Status</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Converted To</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProformas.map((pf) => (
              <tr
                key={pf.pfNo}
                onClick={() => setSelectedProforma(pf)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-black">{pf.pfNo}</span>
                    {pf.depositRequested && (
                      <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-medium rounded whitespace-nowrap">DEP</span>
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{pf.date}</span>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs font-medium text-black">{pf.customer}</div>
                    <div className="text-xs text-gray-500">{pf.company}</div>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{pf.source}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{pf.validUntil}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-black text-right block">₹{pf.total.toFixed(2)}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-green-600 text-right block">₹{pf.paid.toFixed(2)}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-[#F59E0B] font-medium text-right block">₹{pf.balance.toFixed(2)}</span>
                </td>
                <td className="p-3">{getStatusBadge(pf.status)}</td>
                <td className="p-3">
                  {pf.convertedTo ? (
                    <div className="flex items-center gap-1 text-xs text-green-700">
                      <FileText className="w-3 h-3" />
                      {pf.convertedTo}
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('new-proforma');
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View/Edit"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Print', pf.pfNo);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Print"
                    >
                      <Printer className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Drawer */}
      {selectedProforma && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Pro-forma Details</h3>
            <button onClick={() => setSelectedProforma(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="text-sm font-medium text-black mb-1">{selectedProforma.pfNo}</div>
              <div className="text-xs text-gray-500 mb-3">{selectedProforma.date}</div>
              <div className="text-xl sm:text-2xl font-bold text-[#F59E0B] mb-2">₹{selectedProforma.total.toFixed(2)}</div>
              <div className="flex items-center gap-2 mb-3">{getStatusBadge(selectedProforma.status)}</div>
              <div className="space-y-1 text-xs pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Paid</span>
                  <span className="font-medium text-green-600">₹{selectedProforma.paid.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Balance</span>
                  <span className="font-medium text-[#F59E0B]">₹{selectedProforma.balance.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Details</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Customer</span>
                  <span className="font-medium text-black">{selectedProforma.customer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Company</span>
                  <span className="font-medium text-black">{selectedProforma.company}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Source</span>
                  <span className="font-medium text-black">{selectedProforma.source}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Valid Until</span>
                  <span className="font-medium text-black">{selectedProforma.validUntil}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => onNavigate('new-proforma')}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
              >
                Edit Pro-forma
              </button>
              {selectedProforma.status === 'paid' && !selectedProforma.convertedTo && (
                <button className="w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">
                  Convert to Invoice
                </button>
              )}
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Print Pro-forma
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}