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
  XCircle,
  X,
  AlertCircle,
  Link2,
  Package,
  Receipt,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  Pause,
  FileWarning,
  Filter,
  ChevronDown,
  Building2,
  Calendar,
  RefreshCw
} from 'lucide-react';
import PurchaseInvoice from './PurchaseInvoice';

interface PurchaseInvoiceProfessionalProps {
  onNavigate: (screen: string) => void;
}

export default function PurchaseInvoiceProfessional({ onNavigate }: PurchaseInvoiceProfessionalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCurrency, setSelectedCurrency] = useState('all');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState('all');
  const [hasLandedCost, setHasLandedCost] = useState(false);
  const [unallocatedLC, setUnallocatedLC] = useState(false);
  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [showConvertModal, setShowConvertModal] = useState(false);

  // Mock KPI data
  const kpiData = [
    { label: 'Draft', count: 12, value: 145680, color: 'bg-gray-100 text-gray-700 border-gray-200', icon: Clock },
    { label: 'Pending Approval', count: 8, value: 89420, color: 'bg-blue-100 text-blue-700 border-blue-200', icon: AlertCircle },
    { label: 'Posted', count: 156, value: 2456890, color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
    { label: 'On Hold', count: 3, value: 24560, color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Pause },
    { label: 'Disputed', count: 2, value: 18920, color: 'bg-red-100 text-red-700 border-red-200', icon: FileWarning },
    { label: 'Unmatched GRNs', count: 15, value: 125340, color: 'bg-purple-100 text-purple-700 border-purple-200', icon: AlertTriangle }
  ];

  // Mock invoice data
  const invoiceList = [
    {
      id: 1,
      piNo: 'PI-2025-0234',
      vendor: 'Fresh Farms Trading LLC',
      vendorCode: 'VEN-001',
      supplierInvoice: 'FF-INV-2025-0567',
      date: '2025-01-12',
      outlet: 'Downtown Branch',
      currency: 'AED',
      total: 28420.50,
      baseCurrTotal: 28420.50,
      status: 'Draft',
      linkedGRNs: ['GRN-2025-0142', 'GRN-2025-0143'],
      linkedLPOs: ['LPO-2025-0089'],
      hasLandedCost: true,
      landedCost: 1200,
      matchStatus: 'Matched',
      createdBy: 'John Smith',
      createdAt: '2 hours ago'
    },
    {
      id: 2,
      piNo: 'PI-2025-0233',
      vendor: 'Premium Meats & Poultry',
      vendorCode: 'VEN-002',
      supplierInvoice: 'PM-2025-1234',
      date: '2025-01-11',
      outlet: 'Downtown Branch',
      currency: 'USD',
      total: 5420.00,
      baseCurrTotal: 19893.40,
      exchangeRate: 3.67,
      status: 'Posted',
      linkedGRNs: ['GRN-2025-0140'],
      linkedLPOs: [],
      hasLandedCost: false,
      matchStatus: 'Matched',
      postedBy: 'Mike Wilson',
      postedAt: '1 day ago'
    },
    {
      id: 3,
      piNo: 'PI-2025-0232',
      vendor: 'Global Dairy Distributors',
      vendorCode: 'VEN-003',
      supplierInvoice: 'GDD-INV-8901',
      date: '2025-01-10',
      outlet: 'Marina Outlet',
      currency: 'AED',
      total: 15680.00,
      baseCurrTotal: 15680.00,
      status: 'On Hold',
      holdReason: 'Price variance - awaiting vendor confirmation',
      linkedGRNs: ['GRN-2025-0139'],
      linkedLPOs: ['LPO-2025-0085'],
      hasLandedCost: true,
      landedCost: 800,
      matchStatus: 'Price Variance',
      variance: -234.50,
      createdBy: 'Sarah Johnson'
    },
    {
      id: 4,
      piNo: 'PI-2025-0231',
      vendor: 'Fresh Farms Trading LLC',
      vendorCode: 'VEN-001',
      supplierInvoice: 'FF-INV-2025-0556',
      date: '2025-01-09',
      outlet: 'Airport Branch',
      currency: 'AED',
      total: 12340.00,
      baseCurrTotal: 12340.00,
      status: 'Disputed',
      disputeType: 'Quantity mismatch',
      disputeNotes: 'Invoice shows 100kg but received only 95kg',
      linkedGRNs: ['GRN-2025-0138'],
      linkedLPOs: [],
      hasLandedCost: false,
      matchStatus: 'Qty Variance',
      variance: -5,
      createdBy: 'Emily Davis'
    },
    {
      id: 5,
      piNo: 'PI-2025-0230',
      vendor: 'Premium Meats & Poultry',
      vendorCode: 'VEN-002',
      supplierInvoice: 'PM-2025-1220',
      date: '2025-01-08',
      outlet: 'Downtown Branch',
      currency: 'AED',
      total: 8920.00,
      baseCurrTotal: 8920.00,
      status: 'Pending Approval',
      linkedGRNs: ['GRN-2025-0137'],
      linkedLPOs: ['LPO-2025-0083'],
      hasLandedCost: true,
      landedCost: 450,
      landedCostUnallocated: 150,
      matchStatus: 'Matched',
      createdBy: 'James Brown',
      approvalPending: 'Mike Wilson'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Pending Approval': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Posted': return 'bg-green-100 text-green-700 border-green-200';
      case 'On Hold': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Disputed': return 'bg-red-100 text-red-700 border-red-200';
      case 'Cancelled': return 'bg-gray-300 text-gray-600 border-gray-400';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getMatchStatusColor = (status: string) => {
    switch (status) {
      case 'Matched': return 'text-green-600';
      case 'Price Variance': return 'text-amber-600';
      case 'Qty Variance': return 'text-red-600';
      case 'Unmatched': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const filteredInvoices = invoiceList.filter(inv => {
    const matchesSearch = inv.piNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         inv.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         inv.supplierInvoice.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         inv.linkedGRNs.some(grn => grn.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = selectedStatus === 'all' || inv.status === selectedStatus;
    const matchesCurrency = selectedCurrency === 'all' || inv.currency === selectedCurrency;
    const matchesOutlet = selectedOutlet === 'all' || inv.outlet === selectedOutlet;
    const matchesVendor = selectedVendor === 'all' || inv.vendorCode === selectedVendor;
    const matchesLC = !hasLandedCost || inv.hasLandedCost;
    const matchesUnallocated = !unallocatedLC || inv.landedCostUnallocated;
    
    return matchesSearch && matchesStatus && matchesCurrency && matchesOutlet && matchesVendor && matchesLC && matchesUnallocated;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Top Bar (72px) */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Purchase Invoices</h1>
          <p className="text-xs text-gray-500 mt-0.5">Professional invoice entry with landed cost & 3-way matching</p>
        </div>

        {/* Center Search */}
        <div className="flex-1 max-w-xl lg:mx-6 max-sm:basis-full min-w-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search PI no, vendor, invoice no, GRN/LPO ref..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button
            onClick={() => setShowConvertModal(true)}
            className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            Convert
          </button>
          <button className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => setShowNewInvoice(true)}
            className="px-5 py-2.5 bg-[#F59E0B] text-dd-navy text-sm font-bold rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Purchase Invoice
          </button>
        </div>
      </div>

      {/* Main Content - 12 Column Grid */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6">
        <div className="grid grid-cols-2 xl:grid-cols-12 gap-6 md:grid-cols-3">
          {/* Row 1 - KPI Tiles (6 tiles, col-span-2 each) */}
          {kpiData.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div key={idx} className="xl:col-span-2">
                <div className={`bg-white border-2 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer ${kpi.color}`}>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-5 h-5" />
                    <span className="text-xl sm:text-2xl font-bold">{kpi.count}</span>
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wide mb-1">{kpi.label}</div>
                  <div className="text-sm font-bold">AED {kpi.value.toLocaleString()}</div>
                </div>
              </div>
            );
          })}

          {/* Row 2 - Filters (112px height, col-span-12) */}
          <div className="xl:col-span-12 col-span-full">
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-3">
                {/* Date Range */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">DATE FROM</label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">DATE TO</label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                    />
                  </div>
                </div>

                {/* Outlet */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">OUTLET</label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <select 
                      value={selectedOutlet}
                      onChange={(e) => setSelectedOutlet(e.target.value)}
                      className="w-full pl-8 pr-8 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white appearance-none"
                    >
                      <option value="all">All Outlets</option>
                      <option value="downtown">Downtown Branch</option>
                      <option value="marina">Marina Outlet</option>
                      <option value="airport">Airport Branch</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Vendor */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">VENDOR</label>
                  <select 
                    value={selectedVendor}
                    onChange={(e) => setSelectedVendor(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                  >
                    <option value="all">All Vendors</option>
                    <option value="VEN-001">Fresh Farms Trading LLC</option>
                    <option value="VEN-002">Premium Meats & Poultry</option>
                    <option value="VEN-003">Global Dairy Distributors</option>
                  </select>
                </div>

                {/* Status */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">STATUS</label>
                  <select 
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                  >
                    <option value="all">All Status</option>
                    <option value="Draft">Draft</option>
                    <option value="Pending Approval">Pending Approval</option>
                    <option value="Posted">Posted</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Disputed">Disputed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Currency */}
                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">CURRENCY</label>
                  <div className="relative">
                    <DollarSign className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <select 
                      value={selectedCurrency}
                      onChange={(e) => setSelectedCurrency(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-white"
                    >
                      <option value="all">All Currencies</option>
                      <option value="AED">AED</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Second row of filters - toggles */}
              <div className="flex items-center gap-4 pt-3 border-t border-gray-200 max-2xl:flex-wrap">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasLandedCost}
                    onChange={(e) => setHasLandedCost(e.target.checked)}
                    className="w-4 h-4 text-[#F59E0B] rounded focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <span className="text-xs font-semibold text-gray-700">Has Landed Cost</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={unallocatedLC}
                    onChange={(e) => setUnallocatedLC(e.target.checked)}
                    className="w-4 h-4 text-[#F59E0B] rounded focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <span className="text-xs font-semibold text-gray-700">Unallocated Landed Cost</span>
                </label>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-xs text-gray-500">{filteredInvoices.length} invoices</span>
                  <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 - Invoice Table (col-span-12) */}
          <div className="xl:col-span-12 col-span-full">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px]">
                  <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">PI No.</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Vendor</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Supplier Inv No</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Date</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Outlet</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">Currency</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase tracking-wide">Total</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Status</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase tracking-wide">Linked GRNs</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">Match</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredInvoices.map((inv, idx) => (
                      <tr key={inv.id} className={`hover:bg-gray-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <Receipt className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-bold text-black">{inv.piNo}</span>
                          </div>
                          {inv.hasLandedCost && (
                            <div className="mt-1 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3 text-green-600" />
                              <span className="text-xs text-green-600 font-medium">LC: {inv.landedCost}</span>
                              {inv.landedCostUnallocated && (
                                <span className="text-xs text-amber-600 font-medium">(⚠ {inv.landedCostUnallocated} unalloc)</span>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm font-semibold text-black">{inv.vendor}</div>
                          <div className="text-xs text-gray-500">{inv.vendorCode}</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm font-medium text-gray-900">{inv.supplierInvoice}</span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{inv.date}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{inv.outlet}</td>
                        <td className="px-4 py-4 text-center">
                          <span className="px-2 py-1 text-xs font-bold bg-gray-100 text-gray-700 rounded border border-gray-200 whitespace-nowrap">
                            {inv.currency}
                          </span>
                          {inv.exchangeRate && (
                            <div className="text-xs text-gray-500 mt-0.5">@{inv.exchangeRate}</div>
                          )}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="text-sm font-bold text-black">
                            {inv.currency} {inv.total.toLocaleString()}
                          </div>
                          {inv.exchangeRate && (
                            <div className="text-xs text-gray-500">
                              AED {inv.baseCurrTotal.toLocaleString()}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-bold rounded border ${getStatusColor(inv.status)}`}>
                            {inv.status}
                          </span>
                          {inv.holdReason && (
                            <div className="text-xs text-amber-600 mt-1">{inv.holdReason}</div>
                          )}
                          {inv.disputeType && (
                            <div className="text-xs text-red-600 mt-1">{inv.disputeType}</div>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-1">
                            {inv.linkedGRNs.map((grn, grnIdx) => (
                              <span key={grnIdx} className="px-1.5 py-0.5 text-xs font-semibold bg-teal-100 text-teal-700 rounded border border-teal-200 whitespace-nowrap">
                                {grn}
                              </span>
                            ))}
                            {inv.linkedLPOs.map((lpo, lpoIdx) => (
                              <span key={lpoIdx} className="px-1.5 py-0.5 text-xs font-semibold bg-purple-100 text-purple-700 rounded border border-purple-200 whitespace-nowrap">
                                {lpo}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className={`text-xs font-bold ${getMatchStatusColor(inv.matchStatus)}`}>
                            {inv.matchStatus}
                          </div>
                          {inv.variance && (
                            <div className={`text-xs font-semibold ${inv.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                              {inv.variance > 0 ? '+' : ''}{inv.variance}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1.5 text-gray-400 hover:text-[#F59E0B] hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            {inv.status === 'Draft' && (
                              <button className="p-1.5 text-gray-400 hover:text-[#F59E0B] hover:bg-gray-100 rounded transition-colors">
                                <Edit className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Convert Modal (LPO/GRN to Invoice) */}
      {showConvertModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl border border-gray-200 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-black">Convert to Purchase Invoice</h2>
                <p className="text-xs text-gray-500 mt-1">Select GRNs or LPOs to convert</p>
              </div>
              <button onClick={() => setShowConvertModal(false)} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-2 gap-4">
                <button className="p-6 border border-gray-200 rounded-xl hover:border-teal-500 hover:bg-teal-50 transition-all group">
                  <Package className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                  <div className="text-sm font-bold text-black mb-1">From GRNs</div>
                  <div className="text-xs text-gray-600">Convert received goods</div>
                  <div className="mt-3 px-3 py-1 bg-teal-100 text-teal-700 text-xs font-bold rounded-full inline-block">
                    15 uninvoiced
                  </div>
                </button>
                <button className="p-6 border border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all group">
                  <FileText className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-sm font-bold text-black mb-1">From LPOs</div>
                  <div className="text-xs text-gray-600">Convert purchase orders</div>
                  <div className="mt-3 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full inline-block">
                    8 pending
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Invoice - Full Screen Component */}
      {showNewInvoice && (
        <div className="fixed inset-0 z-50 bg-white">
          <PurchaseInvoice onBack={() => setShowNewInvoice(false)} />
        </div>
      )}
    </div>
  );
}