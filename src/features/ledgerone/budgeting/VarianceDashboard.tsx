import { useState } from 'react';
import { 
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Building2,
  BarChart3,
  ArrowRight,
  ChevronRight,
  FileText,
  Eye
} from 'lucide-react';

interface VarianceDashboardProps {
  onNavigate: (screen: string) => void;
}

interface VarianceItem {
  id: string;
  costCenter: string;
  category: string;
  budget: number;
  actual: number;
  variance: number;
  variancePercent: number;
  status: 'over' | 'under' | 'on-track';
}

export default function VarianceDashboard({ onNavigate }: VarianceDashboardProps) {
  const [selectedMonth, setSelectedMonth] = useState('Jan');
  const [selectedOutlet, setSelectedOutlet] = useState('Downtown Branch');
  const [selectedCostCenter, setSelectedCostCenter] = useState('all');
  const [showDrilldown, setShowDrilldown] = useState(false);
  const [selectedItem, setSelectedItem] = useState<VarianceItem | null>(null);

  // Mock variance data
  const varianceData: VarianceItem[] = [
    { id: '1', costCenter: 'Admin', category: 'Rent & Lease', budget: 45000, actual: 45000, variance: 0, variancePercent: 0, status: 'on-track' },
    { id: '2', costCenter: 'Admin', category: 'Utilities (DEWA)', budget: 8500, actual: 9240, variance: -740, variancePercent: -8.7, status: 'over' },
    { id: '3', costCenter: 'Admin', category: 'Software Subscriptions', budget: 4200, actual: 4200, variance: 0, variancePercent: 0, status: 'on-track' },
    { id: '4', costCenter: 'Kitchen', category: 'Staff Salaries', budget: 125000, actual: 128500, variance: -3500, variancePercent: -2.8, status: 'over' },
    { id: '5', costCenter: 'Kitchen', category: 'Equipment Repairs', budget: 4000, actual: 2850, variance: 1150, variancePercent: 28.8, status: 'under' },
    { id: '6', costCenter: 'Delivery', category: 'Platform Commissions', budget: 27000, actual: 29800, variance: -2800, variancePercent: -10.4, status: 'over' },
    { id: '7', costCenter: 'Delivery', category: 'Packaging Supplies', budget: 6000, actual: 5420, variance: 580, variancePercent: 9.7, status: 'under' },
    { id: '8', costCenter: 'Marketing', category: 'Ads & Promotions', budget: 15000, actual: 13200, variance: 1800, variancePercent: 12, status: 'under' },
  ];

  // KPIs
  const totalBudget = varianceData.reduce((sum, item) => sum + item.budget, 0);
  const totalActual = varianceData.reduce((sum, item) => sum + item.actual, 0);
  const totalVariance = totalBudget - totalActual;
  const variancePercent = ((totalVariance / totalBudget) * 100);

  const overBudgetItems = varianceData.filter(item => item.status === 'over');
  const biggestOverrun = overBudgetItems.reduce((max, item) => 
    Math.abs(item.variance) > Math.abs(max.variance) ? item : max
  , overBudgetItems[0] || { variance: 0, category: '-' });

  const underBudgetItems = varianceData.filter(item => item.status === 'under');
  const biggestSaving = underBudgetItems.reduce((max, item) => 
    item.variance > max.variance ? item : max
  , underBudgetItems[0] || { variance: 0, category: '-' });

  // Group by cost center
  const costCenterSummary = varianceData.reduce((acc, item) => {
    if (!acc[item.costCenter]) {
      acc[item.costCenter] = { budget: 0, actual: 0, variance: 0 };
    }
    acc[item.costCenter].budget += item.budget;
    acc[item.costCenter].actual += item.actual;
    acc[item.costCenter].variance += item.variance;
    return acc;
  }, {} as Record<string, { budget: number; actual: number; variance: number }>);

  // Group by category
  const categorySummary = varianceData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { budget: 0, actual: 0, variance: 0 };
    }
    acc[item.category].budget += item.budget;
    acc[item.category].actual += item.actual;
    acc[item.category].variance += item.variance;
    return acc;
  }, {} as Record<string, { budget: number; actual: number; variance: number }>);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'over':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 whitespace-nowrap">
          <TrendingUp className="w-3 h-3" />
          Over Budget
        </span>;
      case 'under':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 whitespace-nowrap">
          <TrendingDown className="w-3 h-3" />
          Under Budget
        </span>;
      case 'on-track':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 whitespace-nowrap">
          <CheckCircle className="w-3 h-3" />
          On Track
        </span>;
    }
  };

  const handleDrilldown = (item: VarianceItem) => {
    setSelectedItem(item);
    setShowDrilldown(true);
  };

  // Mock GL transactions for drilldown
  const mockTransactions = [
    { date: '2025-01-05', voucherNo: 'JV-2025-001', description: 'DEWA Bill - January 2025', account: '6210 - Electricity', amount: 5240 },
    { date: '2025-01-08', voucherNo: 'JV-2025-015', description: 'Water charges - Jan', account: '6211 - Water Charges', amount: 2850 },
    { date: '2025-01-15', voucherNo: 'JV-2025-032', description: 'Internet/Phone', account: '6212 - Communications', amount: 1150 },
  ];

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Budget vs Actual</h1>
          <p className="text-xs text-gray-500 mt-0.5">Variance tracking & performance analysis</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option>Jan 2025</option>
            <option>Feb 2025</option>
            <option>Mar 2025</option>
            <option>Apr 2025</option>
            <option>Q1 2025</option>
            <option>YTD 2025</option>
          </select>
          <select 
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option>Downtown Branch</option>
            <option>Marina Outlet</option>
            <option>Airport Branch</option>
            <option>All Outlets</option>
          </select>
          <select 
            value={selectedCostCenter}
            onChange={(e) => setSelectedCostCenter(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Cost Centers</option>
            <option value="Admin">Admin</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Delivery">Delivery</option>
            <option value="Marketing">Marketing</option>
          </select>
          <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-2 xl:grid-cols-12 gap-6 md:grid-cols-3">
            {/* Row 1: KPI Tiles */}
            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#0B1220] mb-1">
                  ${(totalBudget / 1000).toFixed(0)}K
                </div>
                <div className="text-xs text-gray-500">Budget Total</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mb-3">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#0B1220] mb-1">
                  ${(totalActual / 1000).toFixed(0)}K
                </div>
                <div className="text-xs text-gray-500">Actual Total</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                  totalVariance >= 0 ? 'bg-green-50' : 'bg-red-50'
                }`}>
                  {totalVariance >= 0 ? (
                    <TrendingDown className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className={`text-xl sm:text-2xl font-bold mb-1 ${
                  totalVariance >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${Math.abs(totalVariance / 1000).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-500">Variance</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                  variancePercent >= 0 ? 'bg-green-50' : 'bg-red-50'
                }`}>
                  {variancePercent >= 0 ? (
                    <TrendingDown className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className={`text-xl sm:text-2xl font-bold mb-1 ${
                  variancePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {Math.abs(variancePercent).toFixed(1)}%
                </div>
                <div className="text-xs text-gray-500">Variance %</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center mb-3">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-600 mb-1">
                  ${Math.abs(biggestOverrun?.variance / 1000 || 0).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-500">Biggest Overrun</div>
                <div className="text-xs text-gray-400 mt-1 truncate">{biggestOverrun?.category}</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-600 mb-1">
                  ${(biggestSaving?.variance / 1000 || 0).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-500">Biggest Saving</div>
                <div className="text-xs text-gray-400 mt-1 truncate">{biggestSaving?.category}</div>
              </div>
            </div>

            {/* Row 2: Charts */}
            <div className="xl:col-span-6 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                <h3 className="text-sm font-bold text-[#0B1220] mb-4">Variance by Cost Center</h3>
                <div className="space-y-4">
                  {Object.entries(costCenterSummary).map(([costCenter, data]) => {
                    const variance = data.variance;
                    const variancePercent = (variance / data.budget) * 100;
                    const isPositive = variance >= 0;
                    
                    return (
                      <div key={costCenter}>
                        <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-700">{costCenter}</span>
                          </div>
                          <div className="flex items-center gap-3 max-sm:flex-wrap">
                            <span className="text-xs text-gray-500">
                              Budget: AED {data.budget.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-500">
                              Actual: AED {data.actual.toLocaleString()}
                            </span>
                            <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                              {isPositive ? '+' : ''}{variancePercent.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                        <div className="relative h-6 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`absolute left-0 top-0 h-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
                            style={{ width: `${Math.min(Math.abs(variancePercent) * 2, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="xl:col-span-6 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                <h3 className="text-sm font-bold text-[#0B1220] mb-4">Variance by Category (Top 5)</h3>
                <div className="space-y-4">
                  {Object.entries(categorySummary)
                    .sort((a, b) => Math.abs(b[1].variance) - Math.abs(a[1].variance))
                    .slice(0, 5)
                    .map(([category, data]) => {
                      const variance = data.variance;
                      const variancePercent = (variance / data.budget) * 100;
                      const isPositive = variance >= 0;
                      
                      return (
                        <div key={category}>
                          <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                            <span className="text-sm font-medium text-gray-700">{category}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-gray-500">
                                AED {Math.abs(variance).toLocaleString()}
                              </span>
                              <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                {isPositive ? '+' : ''}{variancePercent.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <div className="relative h-6 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className={`absolute left-0 top-0 h-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
                              style={{ width: `${Math.min(Math.abs(variancePercent) * 2, 100)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Row 3: Over-Budget Items Table */}
            <div className="xl:col-span-12 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <h3 className="text-sm font-bold text-[#0B1220]">Detailed Variance Analysis</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[920px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Cost Center
                        </th>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Budget
                        </th>
                        <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actual
                        </th>
                        <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Variance
                        </th>
                        <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Variance %
                        </th>
                        <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="text-center px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {varianceData.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 sm:px-6 py-4 text-sm text-gray-700">{item.costCenter}</td>
                          <td className="px-4 sm:px-6 py-4 text-sm font-medium text-[#0B1220]">{item.category}</td>
                          <td className="px-4 sm:px-6 py-4 text-sm text-right text-gray-700">
                            AED {item.budget.toLocaleString()}
                          </td>
                          <td className="px-4 sm:px-6 py-4 text-sm text-right text-gray-700">
                            AED {item.actual.toLocaleString()}
                          </td>
                          <td className={`px-4 sm:px-6 py-4 text-sm text-right font-semibold ${
                            item.variance >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {item.variance >= 0 ? '+' : ''}AED {item.variance.toLocaleString()}
                          </td>
                          <td className={`px-4 sm:px-6 py-4 text-sm text-right font-semibold ${
                            item.variancePercent >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {item.variancePercent >= 0 ? '+' : ''}{item.variancePercent.toFixed(1)}%
                          </td>
                          <td className="px-4 sm:px-6 py-4">
                            {getStatusBadge(item.status)}
                          </td>
                          <td className="px-4 sm:px-6 py-4 text-center">
                            <button 
                              onClick={() => handleDrilldown(item)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-xs font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Drilldown
                            </button>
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
      </div>

      {/* Drilldown Drawer */}
      {showDrilldown && selectedItem && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDrilldown(false)} />
          
          <div className="absolute right-0 top-0 h-full w-[600px] bg-white shadow-2xl flex flex-col max-w-full">
            <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 gap-x-4 gap-y-2 py-2">
              <h2 className="text-lg font-bold text-[#0B1220] min-w-0">Variance Drilldown</h2>
              <button onClick={() => setShowDrilldown(false)} className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Summary */}
                <div className="bg-gradient-to-br from-[#0B1220] to-[#111C33] rounded-xl p-4 sm:p-6 text-white">
                  <div className="text-sm text-gray-300 mb-1">Category</div>
                  <div className="text-xl font-bold mb-4">{selectedItem.category}</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-300 mb-1">Budget</div>
                      <div className="text-lg font-semibold">AED {selectedItem.budget.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-300 mb-1">Actual</div>
                      <div className="text-lg font-semibold">AED {selectedItem.actual.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-300 mb-1">Variance</div>
                      <div className={`text-lg font-semibold ${selectedItem.variance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {selectedItem.variance >= 0 ? '+' : ''}AED {selectedItem.variance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* GL Transactions */}
                <div>
                  <h3 className="text-sm font-bold text-[#0B1220] mb-3">Actual Transactions (from LedgerOne)</h3>
                  <div className="space-y-2">
                    {mockTransactions.map((txn, index) => (
                      <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-medium text-[#0B1220]">{txn.description}</div>
                            <div className="text-xs text-gray-500 mt-1">{txn.account}</div>
                          </div>
                          <div className="text-sm font-bold text-[#0B1220]">
                            AED {txn.amount.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {txn.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {txn.voucherNo}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Total Actuals</span>
                      <span className="text-lg font-bold text-[#0B1220]">
                        AED {mockTransactions.reduce((sum, txn) => sum + txn.amount, 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Analysis Notes */}
                <div>
                  <h3 className="text-sm font-bold text-[#0B1220] mb-3">Analysis Notes</h3>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-amber-900 mb-1">Over Budget Alert</div>
                        <p className="text-xs text-amber-700">
                          Utilities exceeded budget by {Math.abs(selectedItem.variancePercent).toFixed(1)}%. 
                          Higher than expected consumption during peak season.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-end gap-3 bg-white flex-shrink-0 max-2xl:flex-wrap py-2">
              <button 
                onClick={() => setShowDrilldown(false)}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
