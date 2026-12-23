import React, { useState } from 'react';
import { ArrowLeft, FileBarChart, Printer, Download, RefreshCw, ChevronRight, DollarSign, TrendingUp, Users, ShoppingCart, AlertCircle, Receipt } from 'lucide-react';

interface Session {
  id: string;
  cashier: string;
  terminal: string;
  openTime: string;
  closeTime: string;
  openingFloat: number;
  closingCash: number;
  totalSales: number;
  status: 'open' | 'closed';
}

interface ZReportMainProps {
  onBack: () => void;
}

type ActiveDrawer = null | 'preview' | 'transaction-details' | 'cash-drops' | 'tips' | 'cancelled' | 'settlement' | 'audit' | 'top-items';
type ActiveTab = 'overview' | 'sales' | 'payments' | 'staff' | 'transactions' | 'taxes' | 'exceptions';

export default function ZReportMain({ onBack }: ZReportMainProps) {
  const [selectedSessions, setSelectedSessions] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [dayState, setDayState] = useState<'active' | 'closed'>('active');

  // Mock data
  const [mockSessions] = useState<Session[]>([
    { id: 'S001', cashier: 'Sarah M.', terminal: 'POS-01', openTime: '08:00', closeTime: '14:00', openingFloat: 2000, closingCash: 8450, totalSales: 12560, status: 'closed' },
    { id: 'S002', cashier: 'Mike R.', terminal: 'POS-01', openTime: '14:00', closeTime: '20:00', openingFloat: 2000, closingCash: 9200, totalSales: 15780, status: 'closed' },
    { id: 'S003', cashier: 'Lisa K.', terminal: 'POS-02', openTime: '08:00', closeTime: '14:00', openingFloat: 2000, closingCash: 7850, totalSales: 11230, status: 'closed' },
    { id: 'S004', cashier: 'John D.', terminal: 'POS-02', openTime: '14:00', closeTime: '20:00', openingFloat: 2000, closingCash: 8900, totalSales: 14120, status: 'closed' },
  ]);

  const toggleSession = (sessionId: string) => {
    setSelectedSessions(prev =>
      prev.includes(sessionId)
        ? prev.filter(id => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  const selectAll = () => {
    setSelectedSessions(mockSessions.filter(s => s.status === 'closed').map(s => s.id));
  };

  const clearAll = () => {
    setSelectedSessions([]);
  };

  const handleGenerateZ = () => {
    setActiveDrawer('preview');
  };

  const handleCloseDay = () => {
    setShowCloseModal(true);
  };

  const confirmCloseDay = () => {
    setDayState('closed');
    setShowCloseModal(false);
    // Optionally show success toast
  };

  return (
    <div className="min-h-dvh bg-dd-background flex flex-col">
      {/* Header */}
      <div className="bg-dd-navy p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="text-white hover:text-dd-saffron transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-white text-xl">Z Report (End of Day)</h2>
              <p className="text-dd-muted text-sm">
                {dayState === 'closed' ? 'Day Closed - View Only' : 'Select sessions and generate consolidated report'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="bg-dd-card text-dd-text px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button
              onClick={() => setActiveDrawer('preview')}
              className="bg-white text-dd-navy px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <FileBarChart className="w-4 h-4" />
              Preview
            </button>
            <button
              onClick={handleCloseDay}
              disabled={dayState === 'closed'}
              className="bg-dd-saffron text-dd-navy px-4 py-2 rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Receipt className="w-4 h-4" />
              Close Day
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Session Selector */}
        <div className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border p-4 overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          {/* Day Status */}
          <div className="bg-gradient-to-br from-dd-navy to-blue-900 p-4 rounded-xl mb-4 text-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-dd-muted mb-1">Business Date</p>
                <p className="text-lg">January 4, 2026</p>
              </div>
              <div className={`px-3 py-1 rounded-lg text-xs ${dayState === 'closed' ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                {dayState === 'closed' ? 'Day Closed' : 'Day Active'}
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/20">
              <button
                onClick={handleGenerateZ}
                disabled={selectedSessions.length === 0}
                className="bg-dd-saffron text-dd-navy px-4 py-2 rounded-lg hover:bg-dd-saffron/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm whitespace-nowrap"
              >
                Generate Z Report
              </button>
              <button className="text-white hover:text-dd-saffron transition-colors">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Reconciliation */}
          <div className="bg-white border border-dd-border rounded-xl p-4 mb-4">
            <h3 className="text-sm text-dd-muted mb-3">Quick Actions</h3>
            <button
              onClick={() => setActiveDrawer('cash-drops')}
              className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-dd-saffron" />
                <span className="text-sm text-dd-text">Cash Drops & Payouts</span>
              </div>
              <ChevronRight className="w-4 h-4 text-dd-muted" />
            </button>
          </div>

          {/* Closed Sessions */}
          <div className="bg-white border border-dd-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-sm text-dd-muted">Closed Sessions ({mockSessions.filter(s => s.status === 'closed').length})</h3>
              <div className="flex gap-2 max-2xl:flex-wrap">
                <button
                  onClick={selectAll}
                  className="text-xs text-dd-saffron hover:underline"
                >
                  Select All
                </button>
                <button
                  onClick={clearAll}
                  className="text-xs text-dd-muted hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {mockSessions.filter(s => s.status === 'closed').map(session => (
                <div
                  key={session.id}
                  onClick={() => toggleSession(session.id)}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    selectedSessions.includes(session.id)
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className={`mt-1 w-4 h-4 rounded border-2 flex items-center justify-center ${
                      selectedSessions.includes(session.id)
                        ? 'border-dd-saffron bg-dd-saffron'
                        : 'border-gray-300'
                    }`}>
                      {selectedSessions.includes(session.id) && (
                        <div className="w-2 h-2 bg-white rounded-sm" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-dd-text font-mono">{session.id}</span>
                        <span className="text-xs text-dd-muted">{session.terminal}</span>
                      </div>
                      <p className="text-xs text-dd-muted mb-1">{session.cashier}</p>
                      <p className="text-xs text-dd-muted">{session.openTime} - {session.closeTime}</p>
                      <div className="mt-2 pt-2 border-t border-dd-border">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-dd-muted">Sales:</span>
                          <span className="text-dd-success">AED {session.totalSales.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Report Tabs */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6">
            {/* Tabs */}
            <div className="bg-white border border-dd-border rounded-xl mb-6">
              <div className="border-b border-dd-border px-4 overflow-x-auto">
                <div className="flex gap-1 overflow-x-auto">
                  {[
                    { id: 'overview', label: 'Overview', icon: FileBarChart },
                    { id: 'sales', label: 'Sales Breakdown', icon: TrendingUp },
                    { id: 'payments', label: 'Payments', icon: DollarSign },
                    { id: 'staff', label: 'Staff', icon: Users },
                    { id: 'transactions', label: 'Transactions', icon: ShoppingCart },
                    { id: 'taxes', label: 'Taxes & Charges', icon: Receipt },
                    { id: 'exceptions', label: 'Exceptions', icon: AlertCircle },
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as ActiveTab)}
                        className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                          activeTab === tab.id
                            ? 'border-dd-saffron text-dd-saffron'
                            : 'border-transparent text-dd-muted hover:text-dd-text'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm whitespace-nowrap">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6">
                {activeTab === 'overview' && <OverviewTab onViewTopItems={() => setActiveDrawer('top-items')} />}
                {activeTab === 'sales' && <SalesTab onViewTopItems={() => setActiveDrawer('top-items')} />}
                {activeTab === 'payments' && <PaymentsTab onViewTips={() => setActiveDrawer('tips')} onViewSettlement={() => setActiveDrawer('settlement')} />}
                {activeTab === 'staff' && <StaffTab onViewAudit={() => setActiveDrawer('audit')} />}
                {activeTab === 'transactions' && <TransactionsTab onViewDetails={() => setActiveDrawer('transaction-details')} />}
                {activeTab === 'taxes' && <TaxesTab />}
                {activeTab === 'exceptions' && <ExceptionsTab onViewCancelled={() => setActiveDrawer('cancelled')} onViewAudit={() => setActiveDrawer('audit')} />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Drawers */}
      {activeDrawer === 'preview' && <ZReportPreviewDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'transaction-details' && <TransactionDetailsDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'cash-drops' && <CashDropsDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'tips' && <TipsSummaryDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'cancelled' && <CancelledReasonsDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'settlement' && <SettlementReconciliationDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'audit' && <AuditLogDrawer onClose={() => setActiveDrawer(null)} />}
      {activeDrawer === 'top-items' && <TopItemsDrawer onClose={() => setActiveDrawer(null)} />}

      {/* Close Day Modal */}
      {showCloseModal && (
        <CloseDayModal
          onClose={() => setShowCloseModal(false)}
          onConfirm={confirmCloseDay}
          onGenerateOnly={() => {
            setShowCloseModal(false);
            setActiveDrawer('preview');
          }}
        />
      )}
    </div>
  );
}

// Tab Components
function OverviewTab({ onViewTopItems }: { onViewTopItems: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Gross Sales</p>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-xl sm:text-2xl text-green-700">AED 53,690</p>
          <p className="text-xs text-green-600 mt-1">+12.5% vs yesterday</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Net Sales</p>
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xl sm:text-2xl text-blue-700">AED 48,250</p>
          <p className="text-xs text-blue-600 mt-1">After discounts & voids</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Orders</p>
            <ShoppingCart className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-xl sm:text-2xl text-purple-700">342</p>
          <p className="text-xs text-purple-600 mt-1">Avg: AED 141.08</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Guests Served</p>
            <Users className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-xl sm:text-2xl text-amber-700">856</p>
          <p className="text-xs text-amber-600 mt-1">Avg party: 2.5</p>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Top Performance</h3>
          <button
            onClick={onViewTopItems}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Details
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-dd-muted mb-1">Best Seller</p>
            <p className="text-sm text-dd-text">Chicken Biryani</p>
            <p className="text-xs text-dd-success mt-1">124 units • AED 3,720</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-dd-muted mb-1">Peak Hour</p>
            <p className="text-sm text-dd-text">19:00 - 20:00</p>
            <p className="text-xs text-dd-success mt-1">68 orders • AED 9,580</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalesTab({ onViewTopItems }: { onViewTopItems: () => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-dd-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Sales by Category</h3>
          <button
            onClick={onViewTopItems}
            className="text-sm text-dd-saffron hover:underline"
          >
            View Top Items
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Category</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Qty</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Gross</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Discounts</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Net</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">% of Total</th>
              </tr>
            </thead>
            <tbody>
              {[
                { category: 'Main Course', qty: 245, gross: 18675, disc: 935, net: 17740, pct: 36.8 },
                { category: 'Beverages', qty: 412, gross: 8240, disc: 165, net: 8075, pct: 16.7 },
                { category: 'Appetizers', qty: 186, gross: 7440, disc: 372, net: 7068, pct: 14.7 },
                { category: 'Desserts', qty: 152, gross: 6080, disc: 152, net: 5928, pct: 12.3 },
              ].map((row, idx) => (
                <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-dd-text">{row.category}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.qty}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-text">{row.gross.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-right text-red-600">-{row.disc.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-success">{row.net.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PaymentsTab({ onViewTips, onViewSettlement }: { onViewTips: () => void; onViewSettlement: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
          <p className="text-sm text-gray-600 mb-2">Cash Collected</p>
          <p className="text-xl sm:text-2xl text-green-700">AED 28,450</p>
          <p className="text-xs text-green-600 mt-1">59% of total</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
          <p className="text-sm text-gray-600 mb-2">Card Payments</p>
          <p className="text-xl sm:text-2xl text-blue-700">AED 18,230</p>
          <p className="text-xs text-blue-600 mt-1">38% of total</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
          <p className="text-sm text-gray-600 mb-2">Online/Other</p>
          <p className="text-xl sm:text-2xl text-purple-700">AED 1,570</p>
          <p className="text-xs text-purple-600 mt-1">3% of total</p>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Tips Summary</h3>
          <button
            onClick={onViewTips}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Details
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-dd-muted mb-1">Collected</p>
            <p className="text-lg text-dd-success">AED 2,340</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-dd-muted mb-1">Distributed</p>
            <p className="text-lg text-dd-text">AED 2,340</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-dd-muted mb-1">Pending</p>
            <p className="text-lg text-dd-warning">AED 0</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Card Settlement</h3>
          <button
            onClick={onViewSettlement}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Reconciliation
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-gray-600 mb-1">POS Total</p>
            <p className="text-lg text-blue-700">AED 18,230</p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-xs text-gray-600 mb-1">Gateway Settled</p>
            <p className="text-lg text-green-700">AED 18,230</p>
          </div>
        </div>
        <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">Variance</p>
            <p className="text-lg text-green-700">AED 0.00</p>
          </div>
          <p className="text-xs text-green-600 mt-1">✓ Fully reconciled</p>
        </div>
      </div>
    </div>
  );
}

function StaffTab({ onViewAudit }: { onViewAudit: () => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-dd-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-dd-border">
          <h3 className="text-dd-text">Sales by Waiter</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[575px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Waiter</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Orders</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Covers</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Net Sales</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Tips</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Sarah M.', orders: 89, covers: 215, sales: 12560, tips: 680 },
                { name: 'Mike R.', orders: 102, covers: 268, sales: 15780, tips: 820 },
                { name: 'Lisa K.', orders: 76, covers: 189, sales: 11230, tips: 520 },
                { name: 'John D.', orders: 75, covers: 184, sales: 14120, tips: 320 },
              ].map((row, idx) => (
                <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-dd-text">{row.name}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.orders}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.covers}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-success">{row.sales.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-right text-dd-saffron">{row.tips.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Manager Approvals</h3>
          <button
            onClick={onViewAudit}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Audit Log
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-xl sm:text-2xl text-dd-text mb-1">12</p>
            <p className="text-xs text-dd-muted">Discounts</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-xl sm:text-2xl text-dd-text mb-1">8</p>
            <p className="text-xs text-dd-muted">Voids</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-xl sm:text-2xl text-dd-text mb-1">3</p>
            <p className="text-xs text-dd-muted">Price Overrides</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-xl sm:text-2xl text-dd-text mb-1">2</p>
            <p className="text-xs text-dd-muted">Refunds</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TransactionsTab({ onViewDetails }: { onViewDetails: () => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-dd-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-dd-border">
          <h3 className="text-dd-text">All Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Time</th>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Order ID</th>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Type</th>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Cashier</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: '08:15', orderId: 'ORD-001', type: 'Sale', cashier: 'Sarah M.', amount: 145.50 },
                { time: '08:32', orderId: 'ORD-002', type: 'Sale', cashier: 'Sarah M.', amount: 78.00 },
                { time: '09:10', orderId: 'DROP-01', type: 'Cash Drop', cashier: 'Sarah M.', amount: -2000.00 },
                { time: '09:45', orderId: 'ORD-003', type: 'Sale', cashier: 'Mike R.', amount: 234.75 },
              ].map((row, idx) => (
                <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-dd-muted font-mono">{row.time}</td>
                  <td className="px-4 py-3 text-sm text-dd-text font-mono">{row.orderId}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
                      row.type === 'Sale' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {row.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-dd-text">{row.cashier}</td>
                  <td className={`px-4 py-3 text-sm text-right ${row.amount < 0 ? 'text-dd-danger' : 'text-dd-success'}`}>
                    {row.amount >= 0 ? '+' : ''}{row.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={onViewDetails}
                      className="text-sm text-dd-saffron hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TaxesTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-dd-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-dd-border">
          <h3 className="text-dd-text">Tax Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm text-dd-muted">Tax Type</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Rate</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Taxable Amount</th>
                <th className="text-right px-4 py-3 text-sm text-dd-muted">Tax Collected</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-dd-border">
                <td className="px-4 py-3 text-sm text-dd-text">VAT (Standard)</td>
                <td className="px-4 py-3 text-sm text-right text-dd-muted">5%</td>
                <td className="px-4 py-3 text-sm text-right text-dd-text">48,250.00</td>
                <td className="px-4 py-3 text-sm text-right text-dd-success">2,412.50</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <h3 className="text-dd-text mb-4">Service Charges</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-dd-muted">Optional Service Charge (10%)</span>
            <span className="text-sm text-dd-success">AED 3,890.00</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-dd-muted">Delivery Charges</span>
            <span className="text-sm text-dd-success">AED 450.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExceptionsTab({ onViewCancelled, onViewAudit }: { onViewCancelled: () => void; onViewAudit: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-red-50 p-4 rounded-xl border border-red-200">
          <p className="text-sm text-gray-600 mb-2">Voids</p>
          <p className="text-xl sm:text-2xl text-red-700">8</p>
          <p className="text-xs text-red-600 mt-1">AED 1,240</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
          <p className="text-sm text-gray-600 mb-2">Refunds</p>
          <p className="text-xl sm:text-2xl text-orange-700">2</p>
          <p className="text-xs text-orange-600 mt-1">AED 180</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
          <p className="text-sm text-gray-600 mb-2">Discounts</p>
          <p className="text-xl sm:text-2xl text-yellow-700">45</p>
          <p className="text-xs text-yellow-600 mt-1">AED 2,890</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
          <p className="text-sm text-gray-600 mb-2">Cancelled Items</p>
          <p className="text-xl sm:text-2xl text-purple-700">23</p>
          <p className="text-xs text-purple-600 mt-1">AED 1,150</p>
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Cancellation Reasons</h3>
          <button
            onClick={onViewCancelled}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Details
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-2">
          {[
            { reason: 'Customer Changed Mind', count: 12, amount: 580 },
            { reason: 'Out of Stock', count: 8, amount: 420 },
            { reason: 'Wrong Order', count: 3, amount: 150 },
          ].map((row, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-dd-text">{row.reason}</p>
                <p className="text-xs text-dd-muted">{row.count} items</p>
              </div>
              <p className="text-sm text-dd-danger">AED {row.amount}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-dd-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-dd-text">Manager Overrides</h3>
          <button
            onClick={onViewAudit}
            className="text-sm text-dd-saffron hover:underline flex items-center gap-1"
          >
            View Audit Log
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-dd-muted">25 total approvals requiring manager PIN</p>
      </div>
    </div>
  );
}

// Drawer Components (placeholder implementations)
function ZReportPreviewDrawer({ onClose }: { onClose: () => void }) {
  // Mock data for comprehensive Z Report
  const reportData = {
    businessDate: 'January 4, 2026',
    sessionStart: { date: 'January 4, 2026', time: '08:00:00' },
    sessionEnd: { date: 'January 4, 2026', time: '20:00:00' },
    
    sessions: [
      { id: 'S001', cashier: 'Sarah M.', terminal: 'POS-01', opened: '08:00:00', closed: '14:00:00' },
      { id: 'S002', cashier: 'Mike R.', terminal: 'POS-01', opened: '14:00:00', closed: '20:00:00' },
      { id: 'S003', cashier: 'Lisa K.', terminal: 'POS-02', opened: '08:00:00', closed: '14:00:00' },
      { id: 'S004', cashier: 'John D.', terminal: 'POS-02', opened: '14:00:00', closed: '20:00:00' },
    ],

    salesByPayMode: {
      cash: 28450.00,
      card: 18230.00,
      credit: 3560.00,
      bankTransfer: 2010.00,
    },

    salesByOrderType: [
      {
        type: 'Dine In',
        count: 25,
        payModes: { cash: 8500.00, card: 6200.00, credit: 1200.00, bankTransfer: 0 },
        total: 15900.00
      },
      {
        type: 'Take Away',
        count: 20,
        payModes: { cash: 6800.00, card: 4300.00, credit: 890.00, bankTransfer: 0 },
        total: 11990.00
      },
      {
        type: 'Delivery',
        count: 30,
        payModes: { cash: 9150.00, card: 5230.00, credit: 1470.00, bankTransfer: 2010.00 },
        total: 17860.00
      },
      {
        type: 'Online',
        count: 18,
        payModes: { cash: 4000.00, card: 2500.00, credit: 0, bankTransfer: 0 },
        total: 6500.00
      },
    ],

    salesByWaiter: [
      {
        name: 'Sarah M.',
        dineIn: 8,
        takeAway: 6,
        delivery: 10,
        online: 5,
        total: 29,
        amount: 12560.00
      },
      {
        name: 'Mike R.',
        dineIn: 10,
        takeAway: 8,
        delivery: 12,
        online: 7,
        total: 37,
        amount: 15780.00
      },
      {
        name: 'Lisa K.',
        dineIn: 5,
        takeAway: 4,
        delivery: 5,
        online: 4,
        total: 18,
        amount: 11230.00
      },
      {
        name: 'John D.',
        dineIn: 2,
        takeAway: 2,
        delivery: 3,
        online: 2,
        total: 9,
        amount: 14120.00
      },
    ],

    salesByCategory: [
      { category: 'Main Course', count: 245, amount: 17740.00 },
      { category: 'Beverages', count: 412, amount: 8075.00 },
      { category: 'Appetizers', count: 186, amount: 7068.00 },
      { category: 'Desserts', count: 152, amount: 5928.00 },
      { category: 'Sides', count: 98, amount: 3540.00 },
    ],

    customerReceipts: {
      cash: 1200.00,
      card: 850.00,
    },

    payouts: {
      cash: 450.00,
      card: 200.00,
    },
  };

  // Calculations
  const totalSalesByPayMode = 
    reportData.salesByPayMode.cash + 
    reportData.salesByPayMode.card + 
    reportData.salesByPayMode.credit + 
    reportData.salesByPayMode.bankTransfer;

  const totalCashIncome = reportData.salesByPayMode.cash + reportData.customerReceipts.cash;
  const totalCardIncome = reportData.salesByPayMode.card + reportData.customerReceipts.card;
  const totalIncome = totalCashIncome + totalCardIncome + reportData.salesByPayMode.credit + reportData.salesByPayMode.bankTransfer;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[800px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Z Report Preview</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-white border border-dd-border rounded-lg p-4 sm:p-6 space-y-6">
            {/* Header */}
            <div className="text-center border-b pb-4">
              <h2 className="text-2xl text-dd-navy mb-2">DashDine</h2>
              <p className="text-sm text-dd-muted">Z Report - End of Day</p>
              <p className="text-sm text-dd-muted">{reportData.businessDate}</p>
            </div>

            {/* 1. Session Start & End Times */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Session Period</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">Session Start</p>
                  <p className="text-sm text-dd-text">{reportData.sessionStart.date}</p>
                  <p className="text-sm text-dd-text font-mono">{reportData.sessionStart.time}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">Session End</p>
                  <p className="text-sm text-dd-text">{reportData.sessionEnd.date}</p>
                  <p className="text-sm text-dd-text font-mono">{reportData.sessionEnd.time}</p>
                </div>
              </div>
            </div>

            {/* 2. Logged Sessions */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Logged Sessions</h4>
              <div className="space-y-2">
                {reportData.sessions.map((session, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-dd-text font-mono">{session.id}</span>
                      <span className="text-xs text-dd-muted">{session.terminal}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-dd-muted">
                      <span>{session.cashier}</span>
                      <span>{session.opened} - {session.closed}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Sales by Order Type with Payment Modes */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Sales by Order Type</h4>
              {reportData.salesByOrderType.map((order, idx) => (
                <div key={idx} className="mb-4 bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm text-dd-text">{order.type}</span>
                      <span className="text-xs text-dd-muted ml-2">({order.count} Txn)</span>
                    </div>
                    <span className="text-sm text-dd-success">AED {order.total.toFixed(2)}</span>
                  </div>
                  <div className="pl-4 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-dd-muted">Cash</span>
                      <span className="text-dd-text">AED {order.payModes.cash.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-dd-muted">Card</span>
                      <span className="text-dd-text">AED {order.payModes.card.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-dd-muted">Credit</span>
                      <span className="text-dd-text">AED {order.payModes.credit.toFixed(2)}</span>
                    </div>
                    {order.payModes.bankTransfer > 0 && (
                      <div className="flex justify-between text-xs">
                        <span className="text-dd-muted">Bank Transfer</span>
                        <span className="text-dd-text">AED {order.payModes.bankTransfer.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* 5. Sales by Waiter/ess */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Sales by Waiter/ess</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[805px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-3 py-2 text-xs text-dd-muted">Waiter</th>
                      <th className="text-center px-3 py-2 text-xs text-dd-muted">Dine In</th>
                      <th className="text-center px-3 py-2 text-xs text-dd-muted">Take Away</th>
                      <th className="text-center px-3 py-2 text-xs text-dd-muted">Delivery</th>
                      <th className="text-center px-3 py-2 text-xs text-dd-muted">Online</th>
                      <th className="text-center px-3 py-2 text-xs text-dd-muted">Total Txn</th>
                      <th className="text-right px-3 py-2 text-xs text-dd-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.salesByWaiter.map((waiter, idx) => (
                      <tr key={idx} className="border-t border-dd-border">
                        <td className="px-3 py-2 text-dd-text">{waiter.name}</td>
                        <td className="px-3 py-2 text-center text-dd-muted">{waiter.dineIn}</td>
                        <td className="px-3 py-2 text-center text-dd-muted">{waiter.takeAway}</td>
                        <td className="px-3 py-2 text-center text-dd-muted">{waiter.delivery}</td>
                        <td className="px-3 py-2 text-center text-dd-muted">{waiter.online}</td>
                        <td className="px-3 py-2 text-center text-dd-text">{waiter.total}</td>
                        <td className="px-3 py-2 text-right text-dd-success">{waiter.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6. Sales by Category */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Sales by Category</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-3 py-2 text-xs text-dd-muted">Category</th>
                      <th className="text-right px-3 py-2 text-xs text-dd-muted">Count</th>
                      <th className="text-right px-3 py-2 text-xs text-dd-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.salesByCategory.map((cat, idx) => (
                      <tr key={idx} className="border-t border-dd-border">
                        <td className="px-3 py-2 text-dd-text">{cat.category}</td>
                        <td className="px-3 py-2 text-right text-dd-muted">{cat.count}</td>
                        <td className="px-3 py-2 text-right text-dd-success">{cat.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 7. Total Sales by Payment Modes */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Total Sales by Payment Modes</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <span className="text-sm text-gray-700">Cash Sales</span>
                  <span className="text-sm text-green-700">AED {reportData.salesByPayMode.cash.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <span className="text-sm text-gray-700">Card Sales</span>
                  <span className="text-sm text-blue-700">AED {reportData.salesByPayMode.card.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <span className="text-sm text-gray-700">Credit Sales</span>
                  <span className="text-sm text-purple-700">AED {reportData.salesByPayMode.credit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                  <span className="text-sm text-gray-700">Bank Transfer</span>
                  <span className="text-sm text-indigo-700">AED {reportData.salesByPayMode.bankTransfer.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-3 bg-dd-navy text-white rounded-lg">
                  <span className="text-sm">Total Sales</span>
                  <span className="text-sm">AED {totalSalesByPayMode.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* 8. Customer Receipts */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Customer Receipts</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-dd-muted">Cash Receipts</span>
                  <span className="text-sm text-dd-success">AED {reportData.customerReceipts.cash.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-dd-muted">Card Receipts</span>
                  <span className="text-sm text-dd-success">AED {reportData.customerReceipts.card.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-2 bg-green-50 rounded border border-green-200">
                  <span className="text-sm text-green-700">Total Receipts</span>
                  <span className="text-sm text-green-700">AED {(reportData.customerReceipts.cash + reportData.customerReceipts.card).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* 9. Payouts */}
            <div className="border-b pb-4">
              <h4 className="text-dd-navy mb-3">Payouts</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-dd-muted">Cash Payouts</span>
                  <span className="text-sm text-dd-danger">AED {reportData.payouts.cash.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-dd-muted">Card Payouts</span>
                  <span className="text-sm text-dd-danger">AED {reportData.payouts.card.toFixed(2)}</span>
                </div>
                <div className="flex justify-between p-2 bg-red-50 rounded border border-red-200">
                  <span className="text-sm text-red-700">Total Payouts</span>
                  <span className="text-sm text-red-700">AED {(reportData.payouts.cash + reportData.payouts.card).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* 10. Total Income */}
            <div className="bg-gradient-to-br from-dd-navy to-blue-900 p-4 sm:p-6 rounded-xl text-white">
              <h4 className="text-white mb-4 text-lg">Total Income Summary</h4>
              <div className="space-y-3">
                <div className="flex justify-between pb-2 border-b border-white/20">
                  <div>
                    <p className="text-sm text-dd-muted">Total Cash Income</p>
                    <p className="text-xs text-dd-muted">Cash Sales + Cash Receipts</p>
                  </div>
                  <p className="text-lg text-dd-saffron">{totalCashIncome.toFixed(2)}</p>
                </div>
                <div className="flex justify-between pb-2 border-b border-white/20">
                  <div>
                    <p className="text-sm text-dd-muted">Total Card Income</p>
                    <p className="text-xs text-dd-muted">Card Sales + Card Receipts</p>
                  </div>
                  <p className="text-lg text-dd-saffron">{totalCardIncome.toFixed(2)}</p>
                </div>
                <div className="flex justify-between pt-3 border-t-2 border-white/40">
                  <div>
                    <p className="text-lg text-white">Grand Total</p>
                    <p className="text-xs text-dd-muted">All Income Sources</p>
                  </div>
                  <p className="text-xl sm:text-2xl text-dd-saffron">AED {totalIncome.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Report Footer */}
            <div className="text-center text-xs text-dd-muted pt-4 border-t">
              <p>Generated on {new Date().toLocaleString()}</p>
              <p>DashDine POS System © 2026</p>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-dd-border flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 border border-dd-border rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
            Export CSV
          </button>
          <button className="px-4 py-2 border border-dd-border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>
    </div>
  );
}

function TransactionDetailsDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[500px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Transaction Details</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-xs text-dd-muted mb-1">Order ID</p>
              <p className="text-lg text-dd-text font-mono">ORD-001</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-dd-muted mb-1">Time</p>
                <p className="text-sm text-dd-text">08:15:32</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-dd-muted mb-1">Cashier</p>
                <p className="text-sm text-dd-text">Sarah M.</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-dd-text mb-3">Items</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>2x Chicken Biryani</span>
                  <span>AED 60.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>1x Mango Lassi</span>
                  <span>AED 15.00</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t flex justify-between">
                <span className="text-dd-text">Total</span>
                <span className="text-dd-success text-lg">AED 75.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CashDropsDrawer({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'drops' | 'payouts' | 'petty'>('drops');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[700px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Cash Drops & Payouts</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        
        {/* Tabs */}
        <div className="border-b border-dd-border px-4">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'drops', label: 'Cash Drops' },
              { id: 'payouts', label: 'Payouts' },
              { id: 'petty', label: 'Petty Cash' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-dd-saffron text-dd-saffron'
                    : 'border-transparent text-dd-muted hover:text-dd-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'drops' && (
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Total Cash Drops</p>
                <p className="text-xl sm:text-2xl text-green-700">AED 8,000.00</p>
                <p className="text-xs text-green-600 mt-1">4 drops today</p>
              </div>
              
              <div className="bg-white border border-dd-border rounded-lg overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Time</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Session</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Cashier</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { time: '09:10', session: 'S001', cashier: 'Sarah M.', amount: 2000 },
                      { time: '12:30', session: 'S001', cashier: 'Sarah M.', amount: 2000 },
                      { time: '15:45', session: 'S002', cashier: 'Mike R.', amount: 2000 },
                      { time: '18:20', session: 'S002', cashier: 'Mike R.', amount: 2000 },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-t border-dd-border">
                        <td className="px-4 py-3 text-sm text-dd-muted font-mono">{row.time}</td>
                        <td className="px-4 py-3 text-sm text-dd-text font-mono">{row.session}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{row.cashier}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-success">{row.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'payouts' && (
            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-600 mb-1">Total Payouts</p>
                <p className="text-xl sm:text-2xl text-orange-700">AED 450.00</p>
                <p className="text-xs text-orange-600 mt-1">3 payouts today</p>
              </div>

              <div className="bg-white border border-dd-border rounded-lg overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Time</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Reason</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Approved By</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { time: '10:30', reason: 'Supplier Payment', approver: 'Manager', amount: 200 },
                      { time: '14:15', reason: 'Refund to Customer', approver: 'Manager', amount: 150 },
                      { time: '17:45', reason: 'Petty Cash', approver: 'Manager', amount: 100 },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-t border-dd-border">
                        <td className="px-4 py-3 text-sm text-dd-muted font-mono">{row.time}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{row.reason}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{row.approver}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-danger">-{row.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'petty' && (
            <div className="text-center py-12 text-dd-muted">
              <p>No petty cash transactions for this day</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-dd-border flex justify-end">
          <button className="px-4 py-2 border border-dd-border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>
    </div>
  );
}

function TipsSummaryDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[600px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Tips Summary</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Total Collected</p>
              <p className="text-xl sm:text-2xl text-blue-700">AED 2,340</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Distributed</p>
              <p className="text-xl sm:text-2xl text-green-700">AED 2,340</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-xl sm:text-2xl text-yellow-700">AED 0</p>
            </div>
          </div>

          <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-dd-border bg-gray-50">
              <h4 className="text-dd-text">Tips by Staff</h4>
            </div>
            <table className="w-full min-w-[560px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm text-dd-muted">Staff</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Cash Tips</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Card Tips</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Total</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Sarah M.', cash: 420, card: 260, total: 680 },
                  { name: 'Mike R.', cash: 580, card: 240, total: 820 },
                  { name: 'Lisa K.', cash: 320, card: 200, total: 520 },
                  { name: 'John D.', cash: 180, card: 140, total: 320 },
                ].map((row, idx) => (
                  <tr key={idx} className="border-t border-dd-border">
                    <td className="px-4 py-3 text-sm text-dd-text">{row.name}</td>
                    <td className="px-4 py-3 text-sm text-right text-green-600">{row.cash.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-right text-blue-600">{row.card.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-success">{row.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function CancelledReasonsDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[700px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Cancelled Items & Reasons</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="text-sm text-gray-600 mb-1">Total Cancelled</p>
              <p className="text-xl sm:text-2xl text-red-700">23 items</p>
              <p className="text-xs text-red-600 mt-1">AED 1,150</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-sm text-gray-600 mb-1">Requires Manager</p>
              <p className="text-xl sm:text-2xl text-purple-700">18 items</p>
              <p className="text-xs text-purple-600 mt-1">78% approval rate</p>
            </div>
          </div>

          <div className="bg-white border border-dd-border rounded-lg overflow-hidden mb-6">
            <div className="p-4 border-b border-dd-border bg-gray-50">
              <h4 className="text-dd-text">Top Cancellation Reasons</h4>
            </div>
            <table className="w-full min-w-[560px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm text-dd-muted">Reason</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Count</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { reason: 'Customer Changed Mind', count: 12, amount: 580, pct: 50.4 },
                  { reason: 'Out of Stock', count: 8, amount: 420, pct: 36.5 },
                  { reason: 'Wrong Order', count: 3, amount: 150, pct: 13.0 },
                ].map((row, idx) => (
                  <tr key={idx} className="border-t border-dd-border">
                    <td className="px-4 py-3 text-sm text-dd-text">{row.reason}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.count}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-danger">AED {row.amount}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-dd-border bg-gray-50">
              <h4 className="text-dd-text">Recent Cancellations</h4>
            </div>
            <div className="divide-y divide-dd-border">
              {[
                { time: '19:45', item: 'Grilled Salmon', qty: 1, reason: 'Out of Stock', approver: 'Manager A', amount: 85 },
                { time: '18:30', item: 'Pasta Carbonara', qty: 2, reason: 'Customer Changed Mind', approver: 'Manager A', amount: 120 },
                { time: '17:15', item: 'Caesar Salad', qty: 1, reason: 'Wrong Order', approver: 'Manager B', amount: 45 },
              ].map((row, idx) => (
                <div key={idx} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dd-text">{row.item} <span className="text-dd-muted">x{row.qty}</span></p>
                      <p className="text-xs text-dd-muted mt-1">{row.time} • Approved by {row.approver}</p>
                    </div>
                    <p className="text-sm text-dd-danger">AED {row.amount}</p>
                  </div>
                  <span className="inline-block text-xs px-2 py-1 bg-red-100 text-red-800 rounded whitespace-nowrap">{row.reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettlementReconciliationDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[700px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Settlement Reconciliation</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">POS Total</p>
              <p className="text-xl sm:text-2xl text-blue-700">AED 18,230</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Gateway Settled</p>
              <p className="text-xl sm:text-2xl text-green-700">AED 18,230</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Variance</p>
              <p className="text-xl sm:text-2xl text-green-700">AED 0.00</p>
              <p className="text-xs text-green-600 mt-1">✓ Reconciled</p>
            </div>
          </div>

          <div className="bg-white border border-dd-border rounded-lg overflow-hidden mb-6">
            <div className="p-4 border-b border-dd-border bg-gray-50">
              <h4 className="text-dd-text">By Card Type</h4>
            </div>
            <table className="w-full min-w-[575px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm text-dd-muted">Card Type</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Transactions</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">POS Amount</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Gateway Amount</th>
                  <th className="text-right px-4 py-3 text-sm text-dd-muted">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Visa', txns: 42, pos: 10250, gateway: 10250, status: 'ok' },
                  { type: 'Mastercard', txns: 28, pos: 6380, gateway: 6380, status: 'ok' },
                  { type: 'Amex', txns: 8, pos: 1600, gateway: 1600, status: 'ok' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-t border-dd-border">
                    <td className="px-4 py-3 text-sm text-dd-text">{row.type}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.txns}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-text">{row.pos.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-right text-dd-text">{row.gateway.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded text-xs whitespace-nowrap">
                        ✓ Matched
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
              <h4 className="text-green-900">All Transactions Reconciled</h4>
            </div>
            <p className="text-sm text-green-700 ml-10">No discrepancies found between POS and payment gateway</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditLogDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[800px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Audit Log</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 text-center">
              <p className="text-xl sm:text-2xl text-yellow-700">12</p>
              <p className="text-xs text-yellow-600">Discounts</p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg border border-red-200 text-center">
              <p className="text-xl sm:text-2xl text-red-700">8</p>
              <p className="text-xs text-red-600">Voids</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200 text-center">
              <p className="text-xl sm:text-2xl text-purple-700">3</p>
              <p className="text-xs text-purple-600">Price Overrides</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg border border-orange-200 text-center">
              <p className="text-xl sm:text-2xl text-orange-700">2</p>
              <p className="text-xs text-orange-600">Refunds</p>
            </div>
          </div>

          <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-dd-border bg-gray-50">
              <h4 className="text-dd-text">All Manager Actions</h4>
            </div>
            <div className="divide-y divide-dd-border">
              {[
                { time: '19:52', action: 'Void Order', details: 'Order #ORD-045 - Wrong items sent', manager: 'Manager A', amount: 145 },
                { time: '18:30', action: 'Discount Applied', details: '20% off - Regular customer loyalty', manager: 'Manager B', amount: 48 },
                { time: '17:15', action: 'Price Override', details: 'Grilled Chicken - Damaged packaging', manager: 'Manager A', amount: 15 },
                { time: '16:45', action: 'Void Item', details: 'Caesar Salad - Customer allergy', manager: 'Manager B', amount: 35 },
                { time: '15:20', action: 'Refund', details: 'Order #ORD-032 - Cold food complaint', manager: 'Manager A', amount: 89 },
              ].map((row, idx) => (
                <div key={idx} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
                          row.action.includes('Void') ? 'bg-red-100 text-red-800' :
                          row.action.includes('Discount') ? 'bg-yellow-100 text-yellow-800' :
                          row.action.includes('Override') ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {row.action}
                        </span>
                        <span className="text-xs text-dd-muted font-mono">{row.time}</span>
                      </div>
                      <p className="text-sm text-dd-text mb-1">{row.details}</p>
                      <p className="text-xs text-dd-muted">Approved by: {row.manager}</p>
                    </div>
                    <p className="text-sm text-dd-danger ml-4">-AED {row.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopItemsDrawer({ onClose }: { onClose: () => void }) {
  const [viewMode, setViewMode] = useState<'top' | 'worst'>('top');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end">
      <div className="w-[800px] h-full bg-white shadow-2xl flex flex-col max-w-full">
        <div className="p-4 border-b border-dd-border flex items-center justify-between bg-dd-navy text-white max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg">Top Items & Performance</h3>
          <button onClick={onClose} className="hover:text-dd-saffron transition-colors">
            ✕
          </button>
        </div>

        {/* Toggle */}
        <div className="p-4 border-b border-dd-border">
          <div className="flex gap-2 max-sm:flex-wrap">
            <button
              onClick={() => setViewMode('top')}
              className={`whitespace-nowrap flex-1 px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'top'
                  ? 'bg-dd-saffron text-dd-navy'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              Top Performers
            </button>
            <button
              onClick={() => setViewMode('worst')}
              className={`whitespace-nowrap flex-1 px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'worst'
                  ? 'bg-dd-saffron text-dd-navy'
                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
              }`}
            >
              Worst Performers
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {viewMode === 'top' ? (
            <div className="space-y-6">
              <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
                <div className="p-4 border-b border-dd-border bg-gray-50">
                  <h4 className="text-dd-text">Best Sellers by Quantity</h4>
                </div>
                <div className="overflow-x-auto"><table className="w-full min-w-[690px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Rank</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Item</th>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Category</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Qty Sold</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Revenue</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Margin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { rank: 1, item: 'Chicken Biryani', cat: 'Main Course', qty: 124, rev: 3720, margin: 62 },
                      { rank: 2, item: 'Mango Lassi', cat: 'Beverages', qty: 98, rev: 1470, margin: 75 },
                      { rank: 3, item: 'Butter Chicken', cat: 'Main Course', qty: 87, rev: 2871, margin: 58 },
                      { rank: 4, item: 'Naan Bread', cat: 'Sides', qty: 156, rev: 936, margin: 80 },
                      { rank: 5, item: 'Gulab Jamun', cat: 'Desserts', qty: 65, rev: 975, margin: 68 },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                            row.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                            row.rank === 2 ? 'bg-gray-100 text-gray-600' :
                            row.rank === 3 ? 'bg-orange-100 text-orange-600' :
                            'bg-gray-50 text-gray-500'
                          }`}>
                            {row.rank}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-dd-text">{row.item}</td>
                        <td className="px-4 py-3 text-sm text-dd-muted">{row.cat}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-text">{row.qty}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-success">{row.rev.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">{row.margin}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
              </div>

              <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
                <div className="p-4 border-b border-dd-border bg-gray-50">
                  <h4 className="text-dd-text">Highest Revenue Items</h4>
                </div>
                <div className="overflow-x-auto"><table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Item</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Qty</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Avg Price</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Total Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { item: 'Chicken Biryani', qty: 124, avg: 30, rev: 3720 },
                      { item: 'Butter Chicken', qty: 87, avg: 33, rev: 2871 },
                      { item: 'Grilled Salmon', qty: 45, avg: 58, rev: 2610 },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-dd-text">{row.item}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-muted">{row.qty}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-text">{row.avg.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right text-dd-success">{row.rev.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dd-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-dd-border bg-gray-50">
                <h4 className="text-dd-text">Slow Moving Items</h4>
              </div>
              <table className="w-full min-w-[575px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 text-sm text-dd-muted">Item</th>
                    <th className="text-left px-4 py-3 text-sm text-dd-muted">Category</th>
                    <th className="text-right px-4 py-3 text-sm text-dd-muted">Qty Sold</th>
                    <th className="text-right px-4 py-3 text-sm text-dd-muted">Revenue</th>
                    <th className="text-right px-4 py-3 text-sm text-dd-muted">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { item: 'Fish Tikka', cat: 'Appetizers', qty: 3, rev: 105, status: 'Review' },
                    { item: 'Paneer Pakora', cat: 'Appetizers', qty: 5, rev: 125, status: 'Review' },
                    { item: 'Kulfi', cat: 'Desserts', qty: 7, rev: 140, status: 'Low Stock' },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-t border-dd-border hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-dd-text">{row.item}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{row.cat}</td>
                      <td className="px-4 py-3 text-sm text-right text-dd-danger">{row.qty}</td>
                      <td className="px-4 py-3 text-sm text-right text-dd-text">{row.rev.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-block px-2 py-1 bg-red-100 text-red-800 rounded text-xs whitespace-nowrap">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CloseDayModal({ onClose, onConfirm, onGenerateOnly }: { onClose: () => void; onConfirm: () => void; onGenerateOnly: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="p-4 sm:p-6 border-b border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-xl text-dd-navy">Close Day Confirmation</h3>
          <button onClick={onClose} className="text-dd-muted hover:text-dd-text transition-colors">
            ✕
          </button>
        </div>
        <div className="p-4 sm:p-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-amber-900 mb-2">
                  Closing the day will finalize all transactions and prevent further modifications.
                </p>
                <p className="text-sm text-amber-800">
                  This action cannot be undone. Make sure all sessions are closed and reconciled.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-dd-muted">Business Date:</span>
              <span className="text-dd-text">January 4, 2026</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-dd-muted">Total Sessions:</span>
              <span className="text-dd-text">4 (All Closed)</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-dd-muted">Total Sales:</span>
              <span className="text-dd-success">AED 53,690.00</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={onConfirm}
              className="w-full bg-dd-navy text-white px-6 py-3 rounded-lg hover:bg-dd-navy/90 transition-colors flex items-center justify-center gap-2"
            >
              <Receipt className="w-5 h-5" />
              Close Day Now
            </button>
            <button
              onClick={onGenerateOnly}
              className="w-full bg-white border border-dd-border text-dd-text px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <FileBarChart className="w-5 h-5" />
              Generate Z Report Only
            </button>
            <button
              onClick={onClose}
              className="w-full text-dd-muted hover:text-dd-text transition-colors py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
