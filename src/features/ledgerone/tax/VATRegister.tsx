import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Search,
  ChevronDown,
  Star,
  Eye,
  FileText,
  X,
  Calendar,
  Building2,
  Columns,
  AlertTriangle,
  CheckCircle2,
  Paperclip
} from 'lucide-react';

interface VATRegisterProps {
  onNavigate?: (screen: string) => void;
}

type RegisterType = 'Sales' | 'Purchase' | 'Both';
type DocType = 'Invoice' | 'Return' | 'Credit Note' | 'Bill' | 'Debit Note';

interface VATRegisterEntry {
  id: string;
  docDate: string;
  docType: DocType;
  docNo: string;
  outlet: string;
  partyName: string;
  partyTRN: string;
  taxCode: string;
  vatRate: number;
  taxableAmount: number;
  vatAmount: number;
  totalAmount: number;
  hasOverride: boolean;
  reversalRef?: string;
  registerType: 'Sales' | 'Purchase';
}

export default function VATRegister({ onNavigate }: VATRegisterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [registerType, setRegisterType] = useState<RegisterType>('Sales');
  const [periodStart, setPeriodStart] = useState('2026-01-01');
  const [periodEnd, setPeriodEnd] = useState('2026-01-31');
  const [outlet, setOutlet] = useState('All Outlets');
  const [docTypeFilter, setDocTypeFilter] = useState('All');
  const [taxCodeFilter, setTaxCodeFilter] = useState('All');
  const [partyTypeFilter, setPartyTypeFilter] = useState('All');
  const [postedOnly, setPostedOnly] = useState(true);
  const [includeReversals, setIncludeReversals] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<VATRegisterEntry | null>(null);
  const [activeTab, setActiveTab] = useState<'document' | 'vat' | 'posting' | 'attachments' | 'audit'>('document');

  // Mock data - Sales Register
  const salesEntries: VATRegisterEntry[] = [
    {
      id: 'sale-1',
      docDate: '2026-01-05',
      docType: 'Invoice',
      docNo: 'INV-2026-001',
      outlet: 'Main Kitchen',
      partyName: 'TechCorp Pvt Ltd',
      partyTRN: '100234567800003',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: 125000,
      vatAmount: 6250,
      totalAmount: 131250,
      hasOverride: false,
      registerType: 'Sales'
    },
    {
      id: 'sale-2',
      docDate: '2026-01-07',
      docType: 'Invoice',
      docNo: 'INV-2026-002',
      outlet: 'City Center',
      partyName: 'Walk-in Customer',
      partyTRN: '',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: 3500,
      vatAmount: 175,
      totalAmount: 3675,
      hasOverride: false,
      registerType: 'Sales'
    },
    {
      id: 'sale-3',
      docDate: '2026-01-08',
      docType: 'Return',
      docNo: 'RTN-2026-001',
      outlet: 'Main Kitchen',
      partyName: 'TechCorp Pvt Ltd',
      partyTRN: '100234567800003',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: -12000,
      vatAmount: -600,
      totalAmount: -12600,
      hasOverride: false,
      reversalRef: 'INV-2025-856',
      registerType: 'Sales'
    },
    {
      id: 'sale-4',
      docDate: '2026-01-09',
      docType: 'Invoice',
      docNo: 'INV-2026-003',
      outlet: 'Airport Branch',
      partyName: 'Luxury Hotels LLC',
      partyTRN: '100445678900003',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: 89000,
      vatAmount: 4450,
      totalAmount: 93450,
      hasOverride: true,
      registerType: 'Sales'
    }
  ];

  // Mock data - Purchase Register
  const purchaseEntries: VATRegisterEntry[] = [
    {
      id: 'purch-1',
      docDate: '2026-01-03',
      docType: 'Bill',
      docNo: 'BILL-2026-001',
      outlet: 'Main Kitchen',
      partyName: 'Fresh Foods Pvt Ltd',
      partyTRN: '100567890100003',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: 56000,
      vatAmount: 2800,
      totalAmount: 58800,
      hasOverride: false,
      registerType: 'Purchase'
    },
    {
      id: 'purch-2',
      docDate: '2026-01-06',
      docType: 'Bill',
      docNo: 'BILL-2026-002',
      outlet: 'City Center',
      partyName: 'Packaging Solutions LLC',
      partyTRN: '',
      taxCode: 'VAT5',
      vatRate: 5,
      taxableAmount: 23000,
      vatAmount: 1150,
      totalAmount: 24150,
      hasOverride: false,
      registerType: 'Purchase'
    }
  ];

  const getEntries = () => {
    if (registerType === 'Sales') return salesEntries;
    if (registerType === 'Purchase') return purchaseEntries;
    return [...salesEntries, ...purchaseEntries];
  };

  const entries = getEntries();

  const formatCurrency = (value: number) => {
    const absValue = Math.abs(value);
    const formatted = `₹${absValue.toLocaleString('en-IN')}`;
    return value < 0 ? `(${formatted})` : formatted;
  };

  const getDocTypeBadge = (docType: string) => {
    switch (docType) {
      case 'Invoice':
        return 'bg-blue-100 text-blue-700';
      case 'Bill':
        return 'bg-purple-100 text-purple-700';
      case 'Return':
        return 'bg-orange-100 text-orange-700';
      case 'Credit Note':
        return 'bg-green-100 text-green-700';
      case 'Debit Note':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const openEntryDrawer = (entry: VATRegisterEntry) => {
    setSelectedEntry(entry);
    setDrawerOpen(true);
    setActiveTab('document');
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedEntry(null);
  };

  // Calculate totals
  const totals = {
    taxable: entries.reduce((sum, e) => sum + e.taxableAmount, 0),
    vat: entries.reduce((sum, e) => sum + e.vatAmount, 0),
    total: entries.reduce((sum, e) => sum + e.totalAmount, 0)
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('vat-summary')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">VAT Register</h1>
            <p className="text-xs text-gray-500">
              {registerType === 'Sales'
                ? 'Sales VAT Register'
                : registerType === 'Purchase'
                ? 'Purchase VAT Register'
                : 'Combined VAT Register'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Search */}
          <div className="relative max-sm:w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Doc no / Party / TRN / Ref..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-80 pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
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
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export CSV
              </button>
            </div>
          </div>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Columns className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Star className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Filters Bar - Row 1 */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Period Start */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Period From</label>
            <input
              type="date"
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Period End */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Period To</label>
            <input
              type="date"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Outlet */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Outlet</label>
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
              <option value="Airport Branch">Airport Branch</option>
            </select>
          </div>

          {/* Register Type */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Register Type</label>
            <select
              value={registerType}
              onChange={(e) => setRegisterType(e.target.value as RegisterType)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="Sales">Sales</option>
              <option value="Purchase">Purchase</option>
              <option value="Both">Both</option>
            </select>
          </div>

          {/* Doc Type */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Doc Type</label>
            <select
              value={docTypeFilter}
              onChange={(e) => setDocTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Types</option>
              {registerType === 'Sales' && (
                <>
                  <option value="Invoice">Invoice</option>
                  <option value="Return">Return</option>
                  <option value="Credit Note">Credit Note</option>
                </>
              )}
              {registerType === 'Purchase' && (
                <>
                  <option value="Bill">Bill</option>
                  <option value="Debit Note">Debit Note</option>
                  <option value="Credit Note">Credit Note</option>
                </>
              )}
              {registerType === 'Both' && (
                <>
                  <option value="Invoice">Invoice</option>
                  <option value="Bill">Bill</option>
                  <option value="Return">Return</option>
                  <option value="Credit Note">Credit Note</option>
                </>
              )}
            </select>
          </div>

          {/* Tax Code */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Tax Code</label>
            <select
              value={taxCodeFilter}
              onChange={(e) => setTaxCodeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Codes</option>
              <option value="VAT5">VAT5 - Standard @ 5%</option>
              <option value="VAT0">VAT0 - Zero-rated</option>
              <option value="EXEMPT">EXEMPT</option>
              <option value="OOS">Out of Scope</option>
            </select>
          </div>
        </div>

        {/* Second Row of Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mt-3">
          {/* Party Type */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Party Type</label>
            <select
              value={partyTypeFilter}
              onChange={(e) => setPartyTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Parties</option>
              {registerType === 'Sales' && (
                <>
                  <option value="Walk-in">Walk-in</option>
                  <option value="B2B">B2B</option>
                </>
              )}
              {registerType === 'Purchase' && <option value="Vendor">Vendor</option>}
            </select>
          </div>

          {/* Posted Only */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Status Filter</label>
            <label className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-[#F59E0B]">
              <input
                type="checkbox"
                checked={postedOnly}
                onChange={(e) => setPostedOnly(e.target.checked)}
                className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
              />
              <span className="text-gray-700">Posted only</span>
            </label>
          </div>

          {/* Include Reversals */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Reversals</label>
            <label className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-[#F59E0B]">
              <input
                type="checkbox"
                checked={includeReversals}
                onChange={(e) => setIncludeReversals(e.target.checked)}
                className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
              />
              <span className="text-gray-700">Include reversals</span>
            </label>
          </div>
        </div>
      </div>

      {/* Register Table - Row 2 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Outlet
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      {registerType === 'Sales' ? 'Customer Name' : 'Vendor Name'}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      TRN
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Tax Code
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      VAT %
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-blue-700 uppercase tracking-wider">
                      Taxable
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                      VAT Amount
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Total Incl VAT
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Flags
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-900">{entry.docDate}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`whitespace-nowrap inline-block px-2 py-1 text-xs font-medium rounded ${getDocTypeBadge(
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
                        {entry.reversalRef && (
                          <div className="text-xs text-gray-500 mt-0.5">Rev: {entry.reversalRef}</div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{entry.outlet}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{entry.partyName}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {entry.partyTRN || <span className="text-gray-400">—</span>}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{entry.taxCode}</td>
                      <td className="px-4 py-3 text-sm text-right text-gray-700">{entry.vatRate}%</td>
                      <td
                        className={`px-4 py-3 text-sm text-right font-semibold ${
                          entry.taxableAmount < 0 ? 'text-red-600' : 'text-blue-600'
                        }`}
                      >
                        {formatCurrency(entry.taxableAmount)}
                      </td>
                      <td
                        className={`px-4 py-3 text-sm text-right font-semibold ${
                          entry.vatAmount < 0 ? 'text-red-600' : 'text-green-600'
                        }`}
                      >
                        {formatCurrency(entry.vatAmount)}
                      </td>
                      <td
                        className={`px-4 py-3 text-sm text-right font-bold ${
                          entry.totalAmount < 0 ? 'text-red-600' : 'text-gray-900'
                        }`}
                      >
                        {formatCurrency(entry.totalAmount)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          {entry.hasOverride && (
                            <span
                              className="inline-block px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded whitespace-nowrap"
                              title="Manual Override"
                            >
                              Override
                            </span>
                          )}
                          {entry.reversalRef && (
                            <span
                              className="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap"
                              title="Reversal"
                            >
                              Rev
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEntryDrawer(entry)}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Document"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Posting"
                          >
                            <FileText className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

                {/* Table Footer - Totals */}
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={8} className="px-4 py-3 text-sm font-bold text-black">
                      TOTALS ({entries.length} entries)
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-blue-600">
                      {formatCurrency(totals.taxable)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                      {formatCurrency(totals.vat)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">
                      {formatCurrency(totals.total)}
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
              {registerType} Register • {periodStart} to {periodEnd} • {outlet}
            </span>
            <span>Posted transactions only • Generated on: Jan 9, 2026 14:45</span>
          </div>
        </div>
      </div>

      {/* Document Detail Drawer */}
      {drawerOpen && selectedEntry && (
        <div className="fixed inset-y-0 right-0 w-[520px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          {/* Drawer Header */}
          <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-black">{selectedEntry.docNo}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {selectedEntry.docType} • {selectedEntry.docDate}
              </p>
            </div>
            <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Drawer Tabs */}
          <div className="border-b border-gray-200 px-4 sm:px-6 flex gap-1 bg-gray-50 overflow-x-auto">
            {(['document', 'vat', 'posting', 'attachments', 'audit'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-[#F59E0B] border-b-2 border-[#F59E0B]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {activeTab === 'document' && (
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">
                    Document Details
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between py-1.5 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Party</span>
                      <span className="text-sm font-medium text-gray-900">{selectedEntry.partyName}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-gray-200">
                      <span className="text-sm text-gray-600">TRN</span>
                      <span className="text-sm text-gray-900">
                        {selectedEntry.partyTRN || <span className="text-gray-400">Not provided</span>}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Outlet</span>
                      <span className="text-sm text-gray-900">{selectedEntry.outlet}</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-sm text-gray-600">Status</span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                        <CheckCircle2 className="w-3 h-3" />
                        Posted
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vat' && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="text-xs font-bold text-green-900 uppercase tracking-wide mb-3">VAT Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-green-800">Tax Code</span>
                      <span className="text-lg font-bold text-green-900">{selectedEntry.taxCode}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-green-800">VAT Rate</span>
                      <span className="text-lg font-bold text-green-900">{selectedEntry.vatRate}%</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-green-300">
                      <span className="text-sm text-green-800">Taxable Amount</span>
                      <span className="text-lg font-bold text-blue-600">
                        {formatCurrency(selectedEntry.taxableAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-green-800">VAT Amount</span>
                      <span className="text-lg font-bold text-green-600">
                        {formatCurrency(selectedEntry.vatAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t-2 border-green-400">
                      <span className="text-sm font-bold text-green-900">Total Incl VAT</span>
                      <span className="text-xl font-bold text-gray-900">
                        {formatCurrency(selectedEntry.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedEntry.hasOverride && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-yellow-900 mb-1">Manual Tax Override</h4>
                        <p className="text-xs text-yellow-700">
                          Tax was manually overridden by Finance Manager on 2026-01-09.
                        </p>
                        <p className="text-xs text-yellow-600 mt-1">Reason: Client discount adjustment</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'posting' && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Posting Lines</h4>
                <div className="text-sm text-gray-500">
                  Posting entries to general ledger are displayed here...
                </div>
              </div>
            )}

            {activeTab === 'attachments' && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Attachments</h4>
                <div className="text-sm text-gray-500 flex items-center justify-center py-8">
                  <Paperclip className="w-5 h-5 mr-2" />
                  No attachments
                </div>
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Audit Trail</h4>
                <div className="space-y-2">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">Created:</span> Jan 9, 2026 10:30 by Admin
                  </div>
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">Posted:</span> Jan 9, 2026 10:35 by Finance Manager
                  </div>
                  {selectedEntry.hasOverride && (
                    <div className="text-xs text-yellow-700">
                      <span className="font-medium">Tax Override:</span> Jan 9, 2026 11:00 by Finance Manager
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Actions */}
          <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
            <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium whitespace-nowrap">
              View Full Document
            </button>
            <button className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium whitespace-nowrap">
              Export Details
            </button>
          </div>
        </div>
      )}

      {/* Overlay */}
      {drawerOpen && <div className="fixed inset-0 bg-black/20 z-40" onClick={closeDrawer} />}
    </div>
  );
}
