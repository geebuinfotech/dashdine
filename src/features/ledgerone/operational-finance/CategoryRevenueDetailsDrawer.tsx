import { useState } from 'react';
import { X, Package, TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface CategoryData {
  categoryId: string;
  categoryName: string;
  categoryType: string;
  revenue: number;
  quantity: number;
  avgPrice: number;
  previousMonth: {
    revenue: number;
    quantity: number;
  };
  outlets: {
    outletName: string;
    revenue: number;
    quantity: number;
  }[];
  topItems: {
    itemName: string;
    revenue: number;
    quantity: number;
  }[];
}

export function CategoryRevenueDetailsDrawer({
  category,
  period,
  onClose
}: {
  category: CategoryData;
  period: string;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const revenueGrowth = ((category.revenue - category.previousMonth.revenue) / category.previousMonth.revenue) * 100;
  const qtyGrowth = ((category.quantity - category.previousMonth.quantity) / category.previousMonth.quantity) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <Package className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {category.categoryName}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Category Revenue Details
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg transition-colors flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              <Calendar className="size-3 mr-1" />
              {period}
            </Badge>
            <Badge className={`border ${
              category.categoryType === 'Food' 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-purple-50 text-purple-700 border-purple-200'
            }`}>
              {category.categoryType}
            </Badge>
            <Badge className={`border ${
              revenueGrowth >= 0 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}>
              {revenueGrowth >= 0 ? <TrendingUp className="size-3 mr-1" /> : <TrendingDown className="size-3 mr-1" />}
              {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}% vs prev
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Total Revenue</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                AED {category.revenue.toLocaleString()}
              </div>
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
            </div>
            
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Quantity Sold</div>
              <div className="text-xl sm:text-2xl font-bold text-blue-700">
                {category.quantity.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs mt-1">
                {qtyGrowth >= 0 ? (
                  <TrendingUp className="size-3 text-emerald-600" />
                ) : (
                  <TrendingDown className="size-3 text-red-600" />
                )}
                <span className={qtyGrowth >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                  {qtyGrowth >= 0 ? '+' : ''}{qtyGrowth.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Average Price</div>
              <div className="text-xl sm:text-2xl font-bold text-purple-700">
                AED {category.avgPrice.toFixed(2)}
              </div>
              <div className="text-xs text-gray-500 mt-1">Per unit</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start border-b rounded-none p-0 bg-transparent h-auto">
              <TabsTrigger 
                value="overview" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="items" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Top Items
              </TabsTrigger>
              <TabsTrigger 
                value="outlets" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                By Outlet
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Current Month Revenue</div>
                    <div className="text-xl font-bold text-gray-900">
                      AED {category.revenue.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Previous Month Revenue</div>
                    <div className="text-xl font-bold text-gray-600">
                      AED {category.previousMonth.revenue.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Current Month Quantity</div>
                    <div className="text-xl font-bold text-gray-900">
                      {category.quantity.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Previous Month Quantity</div>
                    <div className="text-xl font-bold text-gray-600">
                      {category.previousMonth.quantity.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                  <h3 className="font-semibold text-emerald-900 mb-3">Revenue Growth</h3>
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-700">
                    {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
                  </div>
                  <div className="text-sm text-emerald-700 mt-2">
                    {revenueGrowth >= 0 ? 'Increase' : 'Decrease'} of AED {Math.abs(category.revenue - category.previousMonth.revenue).toLocaleString()}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                  <h3 className="font-semibold text-blue-900 mb-3">Quantity Growth</h3>
                  <div className="text-2xl sm:text-3xl font-bold text-blue-700">
                    {qtyGrowth >= 0 ? '+' : ''}{qtyGrowth.toFixed(1)}%
                  </div>
                  <div className="text-sm text-blue-700 mt-2">
                    {qtyGrowth >= 0 ? 'Increase' : 'Decrease'} of {Math.abs(category.quantity - category.previousMonth.quantity).toLocaleString()} units
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Top Items Tab */}
            <TabsContent value="items" className="flex-1 overflow-auto p-6">
              <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h3 className="font-semibold text-gray-900">Top Selling Items</h3>
                </div>
                <table className="w-full min-w-[575px]">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Item Name</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Quantity</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Avg Price</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">% of Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.topItems.map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="font-medium text-sm text-gray-900">{item.itemName}</div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="font-semibold text-sm text-gray-900">
                            AED {item.revenue.toLocaleString()}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="text-sm text-gray-900">{item.quantity.toLocaleString()}</div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="text-sm text-gray-900">
                            AED {(item.revenue / item.quantity).toFixed(2)}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
                            {((item.revenue / category.revenue) * 100).toFixed(1)}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Outlets Tab */}
            <TabsContent value="outlets" className="flex-1 overflow-auto p-6">
              <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h3 className="font-semibold text-gray-900">Revenue by Outlet</h3>
                </div>
                <table className="w-full min-w-[575px]">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Outlet</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Quantity</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Avg Price</th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">% of Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.outlets.map((outlet, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="font-medium text-sm text-gray-900">{outlet.outletName}</div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="font-semibold text-sm text-gray-900">
                            AED {outlet.revenue.toLocaleString()}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="text-sm text-gray-900">{outlet.quantity.toLocaleString()}</div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="text-sm text-gray-900">
                            AED {(outlet.revenue / outlet.quantity).toFixed(2)}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                            {((outlet.revenue / category.revenue) * 100).toFixed(1)}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
