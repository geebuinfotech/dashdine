import { X, Package, Download, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FoodCostData {
  categoryName: string;
  type: string;
  revenue: number;
  cogs: number;
  cogsPercent: number;
  targetPercent: number;
  variance: number;
  status: string;
  previousMonth: {
    cogs: number;
    cogsPercent: number;
  };
  outlets: {
    outletName: string;
    revenue: number;
    cogs: number;
    cogsPercent: number;
  }[];
}

export function FoodCostDetailsDrawer({
  category,
  period,
  onClose
}: {
  category: FoodCostData;
  period: string;
  onClose: () => void;
}) {
  const cogsChange = category.cogs - category.previousMonth.cogs;
  const cogsChangePercent = ((cogsChange) / category.previousMonth.cogs) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[800px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-purple-50 to-purple-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center">
                <Package className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{category.categoryName}</h2>
                <p className="text-sm text-gray-600 mt-1">COGS Analysis</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white border rounded-lg p-4">
              <div className="text-xs text-gray-500 mb-1">COGS Amount</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                AED {category.cogs.toLocaleString()}
              </div>
            </div>
            <div className="bg-white border rounded-lg p-4">
              <div className="text-xs text-gray-500 mb-1">COGS %</div>
              <div className="text-xl sm:text-2xl font-bold text-purple-700">
                {category.cogsPercent.toFixed(1)}%
              </div>
            </div>
            <div className="bg-white border rounded-lg p-4">
              <div className="text-xs text-gray-500 mb-1">vs Target</div>
              <div className={`text-xl sm:text-2xl font-bold ${category.variance <= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                {category.variance > 0 ? '+' : ''}{category.variance.toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-xl overflow-hidden">
            <div className="p-4 bg-gray-50 border-b">
              <h3 className="font-semibold text-gray-900">Outlet Breakdown</h3>
            </div>
            <table className="w-full min-w-[560px]">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600">Outlet</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600">Revenue</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600">COGS</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600">COGS %</th>
                </tr>
              </thead>
              <tbody>
                {category.outlets.map((outlet, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-900">{outlet.outletName}</td>
                    <td className="p-4 text-right text-sm text-gray-900">
                      AED {outlet.revenue.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-sm font-semibold text-gray-900">
                      AED {outlet.cogs.toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                        {outlet.cogsPercent.toFixed(1)}%
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
