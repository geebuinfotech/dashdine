import { useState } from 'react';
import { X, Store, TrendingUp, TrendingDown, Download, Calendar, BarChart3, PieChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface OutletData {
  outletId: string;
  outletName: string;
  location: string;
  manager: string;
  revenue: {
    food: number;
    beverage: number;
    other: number;
    total: number;
  };
  cogs: {
    food: number;
    beverage: number;
    other: number;
    total: number;
  };
  expenses: {
    salaries: number;
    rent: number;
    utilities: number;
    marketing: number;
    maintenance: number;
    other: number;
    total: number;
  };
  grossProfit: number;
  grossMargin: number;
  ebitda: number;
  ebitdaMargin: number;
  netProfit: number;
  netMargin: number;
  previousMonth?: {
    revenue: number;
    netProfit: number;
  };
}

export function OutletPLDetailsDrawer({
  outlet,
  period,
  onClose
}: {
  outlet: OutletData;
  period: string;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('pl');

  const revenueGrowth = outlet.previousMonth 
    ? ((outlet.revenue.total - outlet.previousMonth.revenue) / outlet.previousMonth.revenue) * 100
    : 0;

  const profitGrowth = outlet.previousMonth
    ? ((outlet.netProfit - outlet.previousMonth.netProfit) / outlet.previousMonth.netProfit) * 100
    : 0;

  // Calculate percentages
  const foodCostPercent = (outlet.cogs.food / outlet.revenue.food) * 100;
  const bevCostPercent = (outlet.cogs.beverage / outlet.revenue.beverage) * 100;
  const expensePercent = (outlet.expenses.total / outlet.revenue.total) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[1000px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <Store className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {outlet.outletName}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {outlet.location} • Manager: {outlet.manager}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              <Calendar className="size-3 mr-1" />
              {period}
            </Badge>
            <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
              Margin: {outlet.netMargin.toFixed(1)}%
            </Badge>
            <Badge className={`border ${
              profitGrowth >= 0 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}>
              {profitGrowth >= 0 ? <TrendingUp className="size-3 mr-1" /> : <TrendingDown className="size-3 mr-1" />}
              {profitGrowth >= 0 ? '+' : ''}{profitGrowth.toFixed(1)}% vs prev
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Revenue</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                AED {outlet.revenue.total.toLocaleString()}
              </div>
              {outlet.previousMonth && (
                <div className="flex items-center gap-1 text-xs mt-1">
                  {revenueGrowth >= 0 ? (
                    <TrendingUp className="size-3 text-emerald-600" />
                  ) : (
                    <TrendingDown className="size-3 text-red-600" />
                  )}
                  <span className={revenueGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                    {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
            
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Gross Profit</div>
              <div className="text-xl sm:text-2xl font-bold text-emerald-700">
                AED {outlet.grossProfit.toLocaleString()}
              </div>
              <div className="text-xs text-emerald-600 mt-1">
                {outlet.grossMargin.toFixed(1)}% margin
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">EBITDA</div>
              <div className="text-xl sm:text-2xl font-bold text-purple-700">
                AED {outlet.ebitda.toLocaleString()}
              </div>
              <div className="text-xs text-purple-600 mt-1">
                {outlet.ebitdaMargin.toFixed(1)}% margin
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Net Profit</div>
              <div className="text-xl sm:text-2xl font-bold text-blue-700">
                AED {outlet.netProfit.toLocaleString()}
              </div>
              <div className="text-xs text-blue-600 mt-1">
                {outlet.netMargin.toFixed(1)}% margin
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start border-b rounded-none p-0 bg-transparent h-auto">
              <TabsTrigger 
                value="pl" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                P&L Statement
              </TabsTrigger>
              <TabsTrigger 
                value="ratios" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Key Ratios
              </TabsTrigger>
              <TabsTrigger 
                value="trends" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Trends
              </TabsTrigger>
            </TabsList>

            {/* P&L Statement Tab */}
            <TabsContent value="pl" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h3 className="font-semibold text-gray-900">Profit & Loss Statement</h3>
                </div>
                
                <table className="w-full">
                  <tbody>
                    {/* Revenue Section */}
                    <tr className="bg-blue-50 border-b">
                      <td className="p-3 font-semibold text-blue-900">REVENUE</td>
                      <td className="p-3 text-right font-semibold text-blue-900">
                        AED {outlet.revenue.total.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-semibold text-blue-700">100.0%</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Food Sales</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.revenue.food.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.revenue.food / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Beverage Sales</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.revenue.beverage.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.revenue.beverage / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Other Revenue</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.revenue.other.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.revenue.other / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>

                    {/* COGS Section */}
                    <tr className="bg-orange-50 border-b">
                      <td className="p-3 font-semibold text-orange-900">COST OF GOODS SOLD</td>
                      <td className="p-3 text-right font-semibold text-orange-900">
                        AED {outlet.cogs.total.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-semibold text-orange-700">
                        {((outlet.cogs.total / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Food Cost</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.cogs.food.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.cogs.food / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Beverage Cost</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.cogs.beverage.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.cogs.beverage / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Other COGS</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.cogs.other.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.cogs.other / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>

                    {/* Gross Profit */}
                    <tr className="bg-emerald-50 border-b">
                      <td className="p-3 font-semibold text-emerald-900">GROSS PROFIT</td>
                      <td className="p-3 text-right font-semibold text-emerald-900">
                        AED {outlet.grossProfit.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-semibold text-emerald-700">
                        {outlet.grossMargin.toFixed(1)}%
                      </td>
                    </tr>

                    {/* Operating Expenses Section */}
                    <tr className="bg-purple-50 border-b">
                      <td className="p-3 font-semibold text-purple-900">OPERATING EXPENSES</td>
                      <td className="p-3 text-right font-semibold text-purple-900">
                        AED {outlet.expenses.total.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-semibold text-purple-700">
                        {((outlet.expenses.total / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Salaries & Wages</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.salaries.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.salaries / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Rent</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.rent.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.rent / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Utilities</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.utilities.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.utilities / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Marketing</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.marketing.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.marketing / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Maintenance</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.maintenance.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.maintenance / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 pl-8 text-sm text-gray-700">Other Expenses</td>
                      <td className="p-3 text-right text-sm text-gray-900">
                        AED {outlet.expenses.other.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-sm text-gray-600">
                        {((outlet.expenses.other / outlet.revenue.total) * 100).toFixed(1)}%
                      </td>
                    </tr>

                    {/* EBITDA */}
                    <tr className="bg-purple-100 border-b">
                      <td className="p-3 font-semibold text-purple-900">EBITDA</td>
                      <td className="p-3 text-right font-semibold text-purple-900">
                        AED {outlet.ebitda.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-semibold text-purple-700">
                        {outlet.ebitdaMargin.toFixed(1)}%
                      </td>
                    </tr>

                    {/* Net Profit */}
                    <tr className="bg-blue-100 border-b-2">
                      <td className="p-4 font-bold text-blue-900">NET PROFIT</td>
                      <td className="p-4 text-right font-bold text-blue-900 text-lg">
                        AED {outlet.netProfit.toLocaleString()}
                      </td>
                      <td className="p-4 text-right font-bold text-blue-700 text-lg">
                        {outlet.netMargin.toFixed(1)}%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Key Ratios Tab */}
            <TabsContent value="ratios" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Profitability Ratios */}
                <div className="bg-white border rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Profitability Ratios</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Gross Margin</span>
                      <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {outlet.grossMargin.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">EBITDA Margin</span>
                      <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                        {outlet.ebitdaMargin.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Net Margin</span>
                      <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
                        {outlet.netMargin.toFixed(1)}%
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Cost Ratios */}
                <div className="bg-white border rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Cost Ratios</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Food Cost %</span>
                      <Badge className="bg-orange-50 text-orange-700 border border-orange-200">
                        {foodCostPercent.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Beverage Cost %</span>
                      <Badge className="bg-orange-50 text-orange-700 border border-orange-200">
                        {bevCostPercent.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Operating Expense %</span>
                      <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                        {expensePercent.toFixed(1)}%
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Revenue Mix */}
                <div className="bg-white border rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Revenue Mix</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700">Food</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {((outlet.revenue.food / outlet.revenue.total) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(outlet.revenue.food / outlet.revenue.total) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700">Beverage</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {((outlet.revenue.beverage / outlet.revenue.total) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-emerald-500 h-2 rounded-full"
                          style={{ width: `${(outlet.revenue.beverage / outlet.revenue.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expense Breakdown */}
                <div className="bg-white border rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-4">Expense Breakdown</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">Salaries</span>
                      <span className="font-medium text-gray-900">
                        {((outlet.expenses.salaries / outlet.expenses.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">Rent</span>
                      <span className="font-medium text-gray-900">
                        {((outlet.expenses.rent / outlet.expenses.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">Utilities</span>
                      <span className="font-medium text-gray-900">
                        {((outlet.expenses.utilities / outlet.expenses.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">Other</span>
                      <span className="font-medium text-gray-900">
                        {(((outlet.expenses.marketing + outlet.expenses.maintenance + outlet.expenses.other) / outlet.expenses.total) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Trends Tab */}
            <TabsContent value="trends" className="flex-1 overflow-auto p-6">
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Month-over-Month Comparison</h3>
                {outlet.previousMonth ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="text-xs text-blue-700 mb-1">Revenue Growth</div>
                        <div className={`text-xl sm:text-2xl font-bold ${revenueGrowth >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                          {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          Prev: AED {outlet.previousMonth.revenue.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-emerald-50 rounded-lg p-4">
                        <div className="text-xs text-emerald-700 mb-1">Profit Growth</div>
                        <div className={`text-xl sm:text-2xl font-bold ${profitGrowth >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                          {profitGrowth >= 0 ? '+' : ''}{profitGrowth.toFixed(1)}%
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          Prev: AED {outlet.previousMonth.netProfit.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No historical data available for comparison
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export to PDF
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
