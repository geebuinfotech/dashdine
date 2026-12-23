import { useState } from 'react';
import { X, BarChart3, TrendingUp, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface OutletData {
  outletId: string;
  outletName: string;
  revenue: { total: number };
  grossProfit: number;
  grossMargin: number;
  netProfit: number;
  netMargin: number;
}

export function OutletComparisonModal({
  outlets,
  period,
  onClose
}: {
  outlets: OutletData[];
  period: string;
  onClose: () => void;
}) {
  const [comparisonMetric, setComparisonMetric] = useState<'revenue' | 'profit' | 'margin'>('revenue');

  // Sort outlets by selected metric
  const sortedOutlets = [...outlets].sort((a, b) => {
    switch (comparisonMetric) {
      case 'revenue':
        return b.revenue.total - a.revenue.total;
      case 'profit':
        return b.netProfit - a.netProfit;
      case 'margin':
        return b.netMargin - a.netMargin;
      default:
        return 0;
    }
  });

  const maxRevenue = Math.max(...outlets.map(o => o.revenue.total));
  const maxProfit = Math.max(...outlets.map(o => o.netProfit));

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">Outlet Comparison</h2>
            <p className="text-sm text-gray-500 mt-1">
              Compare performance across all outlets for {period}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Metric Selector */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-700 font-medium">Compare by:</span>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button
                onClick={() => setComparisonMetric('revenue')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  comparisonMetric === 'revenue'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Revenue
              </button>
              <button
                onClick={() => setComparisonMetric('profit')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  comparisonMetric === 'profit'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Net Profit
              </button>
              <button
                onClick={() => setComparisonMetric('margin')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  comparisonMetric === 'margin'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Net Margin %
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-4">
            {sortedOutlets.map((outlet, index) => {
              const value = comparisonMetric === 'revenue' 
                ? outlet.revenue.total
                : comparisonMetric === 'profit'
                ? outlet.netProfit
                : outlet.netMargin;

              const maxValue = comparisonMetric === 'revenue'
                ? maxRevenue
                : comparisonMetric === 'profit'
                ? maxProfit
                : 100;

              const percentage = (value / maxValue) * 100;

              return (
                <div key={outlet.outletId} className="bg-white border rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3 max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                        index === 0 
                          ? 'bg-amber-100 text-amber-700'
                          : index === 1
                          ? 'bg-gray-200 text-gray-700'
                          : index === 2
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        #{index + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{outlet.outletName}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      {comparisonMetric === 'margin' ? (
                        <div className="text-xl font-bold text-purple-700">
                          {value.toFixed(1)}%
                        </div>
                      ) : (
                        <div className="text-xl font-bold text-gray-900">
                          AED {value.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        comparisonMetric === 'revenue'
                          ? 'bg-blue-500'
                          : comparisonMetric === 'profit'
                          ? 'bg-emerald-500'
                          : 'bg-purple-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  {/* Key Metrics */}
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-xs text-blue-700 mb-1">Revenue</div>
                      <div className="font-semibold text-blue-900">
                        AED {outlet.revenue.total.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-emerald-50 rounded-lg p-3">
                      <div className="text-xs text-emerald-700 mb-1">Net Profit</div>
                      <div className="font-semibold text-emerald-900">
                        AED {outlet.netProfit.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <div className="text-xs text-purple-700 mb-1">Net Margin</div>
                      <div className="font-semibold text-purple-900">
                        {outlet.netMargin.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Stats */}
          <div className="mt-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 sm:p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-4">Overall Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-blue-700 mb-1">Total Revenue</div>
                <div className="text-lg font-bold text-blue-900">
                  AED {outlets.reduce((sum, o) => sum + o.revenue.total, 0).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-blue-700 mb-1">Total Profit</div>
                <div className="text-lg font-bold text-blue-900">
                  AED {outlets.reduce((sum, o) => sum + o.netProfit, 0).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-blue-700 mb-1">Avg Margin</div>
                <div className="text-lg font-bold text-blue-900">
                  {(outlets.reduce((sum, o) => sum + o.netMargin, 0) / outlets.length).toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-blue-700 mb-1">Best Performer</div>
                <div className="text-sm font-bold text-blue-900">
                  {sortedOutlets[0].outletName}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
