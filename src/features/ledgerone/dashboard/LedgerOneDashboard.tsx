import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  Building2,
  Users,
  FileText,
  AlertCircle,
  CheckCircle2,
  Clock,
  Upload,
  Download,
  Settings,
  Calendar,
  ChevronDown,
  ChevronRight,
  DollarSign,
  ArrowUpRight,
  AlertTriangle,
  RefreshCw,
  Lock,
  Unlock
} from 'lucide-react';

export default function LedgerOneDashboard() {
  const [dateRange, setDateRange] = useState('MTD');
  const [selectedOutlet, setSelectedOutlet] = useState('All Outlets');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showOutletPicker, setShowOutletPicker] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Mock data - in production this would come from API
  const kpiData = {
    netSales: { value: 245680, change: 12.5, trend: 'up' },
    cashInHand: { value: 15420, expected: 15850, variance: -430 },
    cardReceipts: { clearing: 89340, settled: 82150 },
    bankBalance: { value: 124560, bank: 'Emirates NBD' },
    arOutstanding: { value: 45280, overdue: 18920 },
    apOutstanding: { value: 38450, due: 12340 }
  };

  const cashBookData = {
    openingCash: 8540,
    cashSales: 12450,
    receipts: 2340,
    payouts: -7910,
    expectedCash: 15420,
    variance: -430
  };

  const brsData = {
    bookBalance: 124560,
    statementImported: true,
    unreconciledCount: 8,
    oldestUnreconciledDays: 12
  };

  const cardClearingData = {
    cardSales: 89340,
    settled: 82150,
    pendingClearing: 7190
  };

  const arAging = [
    { range: '0-30 days', amount: 26360 },
    { range: '31-60 days', amount: 12450 },
    { range: '61-90 days', amount: 4830 },
    { range: '90+ days', amount: 1640 }
  ];

  const topOverdueCustomers = [
    { name: 'Marriott Hotel', amount: 8450, days: 45 },
    { name: 'Corporate Catering Co', amount: 5230, days: 38 },
    { name: 'Events Plus LLC', amount: 3140, days: 52 },
    { name: 'Grand Banquet Hall', amount: 1560, days: 28 },
    { name: 'Skyline Restaurant', amount: 540, days: 15 }
  ];

  const apAging = [
    { range: '0-30 days', amount: 24120 },
    { range: '31-60 days', amount: 10230 },
    { range: '61-90 days', amount: 3450 },
    { range: '90+ days', amount: 650 }
  ];

  const topVendorsDue = [
    { name: 'Fresh Foods Supplier', amount: 6540, days: 5 },
    { name: 'Al Ain Dairy', amount: 4230, days: 12 },
    { name: 'Metro Cash & Carry', amount: 3890, days: 8 },
    { name: 'Spice Market Trading', amount: 2140, days: 3 },
    { name: 'Packaging Solutions', amount: 1540, days: 18 }
  ];

  const postingQueue = {
    posted: 156,
    failed: 3,
    pendingApproval: 2
  };

  const failedPostings = [
    { doc: 'INV-2025-0034', reason: 'Missing account mapping', outlet: 'Main Branch' },
    { doc: 'INV-2025-0041', reason: 'Customer ledger missing', outlet: 'Marina Mall' },
    { doc: 'PO-2025-0015', reason: 'Tax code not mapped', outlet: 'JBR' }
  ];

  const monthEndChecklist = [
    { task: 'All outlets posted today', status: 'complete', critical: true },
    { task: 'BRS done for main bank', status: 'pending', critical: true },
    { task: 'Cash variance reviewed', status: 'warning', critical: true },
    { task: 'VAT summary reviewed', status: 'pending', critical: false },
    { task: 'Period lock status', status: 'open', critical: false }
  ];

  const plSnapshot = {
    revenue: 245680,
    cogs: 73704, // 30%
    grossProfit: 171976,
    grossMargin: 70,
    topExpenses: [
      { category: 'Staff Salaries', amount: 45230 },
      { category: 'Rent', amount: 28900 },
      { category: 'Utilities', amount: 8450 },
      { category: 'Marketing', amount: 6780 },
      { category: 'Repairs & Maintenance', amount: 4560 }
    ]
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'complete': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'warning': return 'bg-orange-500';
      case 'open': return 'bg-blue-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-black">LedgerOne</h1>
            <p className="text-sm text-gray-500">Finance Dashboard</p>
          </div>

          {/* Center - Date Range & Outlet */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Date Range Picker */}
            <div className="relative">
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-black font-medium">{dateRange}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
              
              {showDatePicker && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowDatePicker(false)} />
                  <div className="absolute top-full mt-2 right-0 w-48 bg-white rounded-lg border border-gray-200 shadow-lg z-20 py-2">
                    {['Today', 'Yesterday', 'MTD', 'Last Month', 'QTD', 'YTD', 'Custom'].map((range) => (
                      <button
                        key={range}
                        onClick={() => {
                          setDateRange(range);
                          setShowDatePicker(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                          dateRange === range ? 'bg-gray-50 text-black font-medium' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Outlet Selector */}
            <div className="relative">
              <button
                onClick={() => setShowOutletPicker(!showOutletPicker)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Building2 className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-black font-medium">{selectedOutlet}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
              
              {showOutletPicker && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowOutletPicker(false)} />
                  <div className="absolute top-full mt-2 right-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg z-20 py-2">
                    {['All Outlets', 'Main Branch', 'Marina Mall', 'JBR', 'City Walk'].map((outlet) => (
                      <button
                        key={outlet}
                        onClick={() => {
                          setSelectedOutlet(outlet);
                          setShowOutletPicker(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                          selectedOutlet === outlet ? 'bg-gray-50 text-black font-medium' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {outlet}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Postings Queue Badge */}
            <button className="relative flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Upload className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-black">Posting Queue</span>
              {postingQueue.failed > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {postingQueue.failed}
                </span>
              )}
            </button>

            {/* Export */}
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Download className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-black">Export</span>
            </button>

            {/* Settings */}
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Row 1 - Primary KPI Strip (6 tiles) */}
        <div className="grid grid-cols-2 xl:grid-cols-12 gap-4 md:grid-cols-3">
          {/* Net Sales */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                kpiData.netSales.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {kpiData.netSales.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpiData.netSales.change}%
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.netSales.value)}
            </div>
            <div className="text-xs text-gray-500">Net Sales (MTD)</div>
          </div>

          {/* Cash in Hand */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-blue-600" />
              </div>
              {cashBookData.variance !== 0 && (
                <div className="flex items-center gap-1 text-xs font-medium text-orange-600">
                  <AlertTriangle className="w-3 h-3" />
                  Variance
                </div>
              )}
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.cashInHand.value)}
            </div>
            <div className="text-xs text-gray-500">
              Cash in Hand • Exp: {formatCurrency(kpiData.cashInHand.expected)}
            </div>
          </div>

          {/* Card Receipts */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.cardReceipts.settled)}
            </div>
            <div className="text-xs text-gray-500">
              Card Receipts • Clearing: {formatCurrency(kpiData.cardReceipts.clearing - kpiData.cardReceipts.settled)}
            </div>
          </div>

          {/* Bank Balance */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.bankBalance.value)}
            </div>
            <div className="text-xs text-gray-500">{kpiData.bankBalance.bank}</div>
          </div>

          {/* AR Outstanding */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="w-3 h-3" />
                {formatCurrency(kpiData.arOutstanding.overdue)}
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.arOutstanding.value)}
            </div>
            <div className="text-xs text-gray-500">AR Outstanding (Dr)</div>
          </div>

          {/* AP Outstanding */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-orange-600">
                <Clock className="w-3 h-3" />
                {formatCurrency(kpiData.apOutstanding.due)}
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">
              {formatCurrency(kpiData.apOutstanding.value)}
            </div>
            <div className="text-xs text-gray-500">AP Outstanding (Cr)</div>
          </div>
        </div>

        {/* Row 2 - Cash / Bank / Clearing */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Cash Book Snapshot */}
          <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Cash Book Snapshot</h3>
                <Wallet className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Opening Cash</span>
                <span className="font-medium text-black">{formatCurrency(cashBookData.openingCash)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">+ Cash Sales</span>
                <span className="font-medium text-green-600">{formatCurrency(cashBookData.cashSales)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">+ Receipts</span>
                <span className="font-medium text-green-600">{formatCurrency(cashBookData.receipts)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">- Payouts / Petty Cash</span>
                <span className="font-medium text-red-600">{formatCurrency(cashBookData.payouts)}</span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium text-black">Expected Cash in Drawer</span>
                  <span className="font-bold text-black">{formatCurrency(cashBookData.expectedCash)}</span>
                </div>
                {cashBookData.variance !== 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-orange-600 font-medium">Variance</span>
                    <span className="font-bold text-orange-600">{formatCurrency(cashBookData.variance)}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Cash Variance Review
              </button>
            </div>
          </div>

          {/* Bank & BRS Status */}
          <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Bank & BRS Status</h3>
                <Building2 className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Bank Balance (Books)</span>
                <span className="font-bold text-black">{formatCurrency(brsData.bookBalance)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Statement Imported?</span>
                <div className="flex items-center gap-2">
                  {brsData.statementImported ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-600">Yes</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="font-medium text-orange-600">No</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Unreconciled Entries</span>
                <span className="font-medium text-black">{brsData.unreconciledCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Oldest Unreconciled</span>
                <span className={`font-medium ${
                  brsData.oldestUnreconciledDays > 7 ? 'text-red-600' : 'text-black'
                }`}>
                  {brsData.oldestUnreconciledDays} days
                </span>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Open BRS
              </button>
            </div>
          </div>

          {/* Card Clearing & Settlements */}
          <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Card Clearing & Settlements</h3>
                <CreditCard className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Card Sales (Period)</span>
                <span className="font-bold text-black">{formatCurrency(cardClearingData.cardSales)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Settled Amount</span>
                <span className="font-medium text-green-600">{formatCurrency(cardClearingData.settled)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Pending in Clearing</span>
                <span className="font-medium text-orange-600">{formatCurrency(cardClearingData.pendingClearing)}</span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  Settlement cycle: T+2 days
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Settlement Matching
              </button>
            </div>
          </div>
        </div>

        {/* Row 3 - AR/AP + Alerts */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Accounts Receivable (AR) */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Accounts Receivable (AR)</h3>
                <Users className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4">
              {/* Aging Table */}
              <div className="mb-4">
                <div className="text-xs font-medium text-gray-500 mb-2">Aging Summary</div>
                <div className="space-y-2">
                  {arAging.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{item.range}</span>
                      <span className={`font-medium ${
                        idx >= 2 ? 'text-red-600' : 'text-black'
                      }`}>
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Overdue */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-500 mb-2">Top Overdue Customers</div>
                <div className="space-y-2">
                  {topOverdueCustomers.map((customer, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex-1 min-w-0">
                        <div className="text-black font-medium">{customer.name}</div>
                        <div className="text-xs text-gray-500">{customer.days} days overdue</div>
                      </div>
                      <div className="font-medium text-black">{formatCurrency(customer.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Customer Statements
              </button>
            </div>
          </div>

          {/* Accounts Payable (AP) */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Accounts Payable (AP)</h3>
                <FileText className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4">
              {/* Aging Table */}
              <div className="mb-4">
                <div className="text-xs font-medium text-gray-500 mb-2">Aging Summary</div>
                <div className="space-y-2">
                  {apAging.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{item.range}</span>
                      <span className={`font-medium ${
                        idx >= 2 ? 'text-orange-600' : 'text-black'
                      }`}>
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Vendors Due */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-500 mb-2">Top Vendors Due</div>
                <div className="space-y-2">
                  {topVendorsDue.map((vendor, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex-1 min-w-0">
                        <div className="text-black font-medium">{vendor.name}</div>
                        <div className="text-xs text-gray-500">Due in {vendor.days} days</div>
                      </div>
                      <div className="font-medium text-black">{formatCurrency(vendor.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Vendor Aging / Payments
              </button>
            </div>
          </div>
        </div>

        {/* Row 4 - Posting Health + Period Readiness */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Auto-Posting Queue Health */}
          <div className="xl:col-span-7 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Auto-Posting Queue Health</h3>
                <Upload className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-green-600">{postingQueue.posted}</div>
                  <div className="text-xs text-gray-600 mt-1">Posted</div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-red-600">{postingQueue.failed}</div>
                  <div className="text-xs text-gray-600 mt-1">Failed</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600">{postingQueue.pendingApproval}</div>
                  <div className="text-xs text-gray-600 mt-1">Pending Approval</div>
                </div>
              </div>

              {/* Failed Postings List */}
              {failedPostings.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-medium text-gray-500 mb-2">Failed Postings</div>
                  {failedPostings.map((posting, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-black">{posting.doc}</span>
                          <span className="text-xs text-gray-500">• {posting.outlet}</span>
                        </div>
                        <div className="text-xs text-red-600">{posting.reason}</div>
                      </div>
                      <button className="p-1.5 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                        <RefreshCw className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Open Posting Console
              </button>
            </div>
          </div>

          {/* Month-End Checklist */}
          <div className="xl:col-span-5 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Month-End Checklist</h3>
                <CheckCircle2 className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4 space-y-2">
              {monthEndChecklist.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getStatusDot(item.status)}`} />
                  <span className="flex-1 text-sm text-black min-w-0">{item.task}</span>
                  {item.critical && (
                    <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  )}
                  {item.status === 'complete' && (
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">Period Status</span>
                <div className="flex items-center gap-2">
                  <Unlock className="w-3 h-3 text-blue-500" />
                  <span className="text-xs font-medium text-blue-600">Open</span>
                </div>
              </div>
              <button className="w-full py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" />
                  Close Period
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Row 5 - P&L + Notes */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* P&L Snapshot */}
          <div className="xl:col-span-8 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">P&L Snapshot (MTD)</h3>
                <DollarSign className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4">
              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Revenue</div>
                  <div className="text-xl font-bold text-black">{formatCurrency(plSnapshot.revenue)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">COGS (30%)</div>
                  <div className="text-xl font-bold text-black">{formatCurrency(plSnapshot.cogs)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Gross Profit</div>
                  <div className="text-xl font-bold text-green-600">{formatCurrency(plSnapshot.grossProfit)}</div>
                  <div className="text-xs text-green-600 mt-1">{plSnapshot.grossMargin}% Margin</div>
                </div>
              </div>

              {/* Top Expenses */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-500 mb-3">Top 5 Expenses</div>
                <div className="space-y-2">
                  {plSnapshot.topExpenses.map((expense, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="text-xs text-gray-500 w-4">{idx + 1}</div>
                        <div className="text-sm text-black">{expense.category}</div>
                      </div>
                      <div className="font-medium text-black text-sm">{formatCurrency(expense.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2">
                Open P&L
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Notes / Follow-ups */}
          <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">Notes & Follow-ups</h3>
                <FileText className="w-4 h-4 text-gray-400" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                <div className="text-xs font-medium text-black mb-1">Import bank statement</div>
                <div className="text-xs text-gray-600">Emirates NBD - Jan 6, 2026</div>
              </div>
              <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                <div className="text-xs font-medium text-black mb-1">Follow-up: Marriott payment</div>
                <div className="text-xs text-gray-600">AED 8,450 - Due 45 days ago</div>
              </div>
              <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded">
                <div className="text-xs font-medium text-black mb-1">VAT filing reminder</div>
                <div className="text-xs text-gray-600">Due: Jan 28, 2026</div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
