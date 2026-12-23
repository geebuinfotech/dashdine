import { X, TrendingUp, AlertTriangle, XCircle, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FailedPosting {
  errorCategory: string;
  source: string;
  failedDate: string;
}

export function ErrorAnalyticsModal({
  postings,
  onClose
}: {
  postings: FailedPosting[];
  onClose: () => void;
}) {
  // Group by error category
  const errorsByCategory = postings.reduce((acc, p) => {
    acc[p.errorCategory] = (acc[p.errorCategory] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Group by source
  const errorsBySource = postings.reduce((acc, p) => {
    acc[p.source] = (acc[p.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalErrors = postings.length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Error Analytics
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Analysis of failed posting patterns and trends
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-6">
            {/* Error by Category */}
            <div className="bg-white border rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="size-5 text-red-600" />
                Errors by Category
              </h3>
              <div className="space-y-3">
                {Object.entries(errorsByCategory)
                  .sort(([, a], [, b]) => b - a)
                  .map(([category, count]) => (
                    <div key={category} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">{category}</span>
                          <span className="text-sm font-semibold text-gray-700">
                            {count} ({((count / totalErrors) * 100).toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-500 h-2 rounded-full transition-all"
                            style={{ width: `${(count / totalErrors) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Error by Source */}
            <div className="bg-white border rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="size-5 text-blue-600" />
                Errors by Source System
              </h3>
              <div className="space-y-3">
                {Object.entries(errorsBySource)
                  .sort(([, a], [, b]) => b - a)
                  .map(([source, count]) => (
                    <div key={source} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">{source}</span>
                          <span className="text-sm font-semibold text-gray-700">
                            {count} ({((count / totalErrors) * 100).toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all"
                            style={{ width: `${(count / totalErrors) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                <TrendingUp className="size-5 text-amber-600" />
                Recommendations
              </h3>
              <ul className="space-y-2 text-sm text-amber-800">
                {errorsByCategory['Account Not Found'] > 0 && (
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5" />
                    <span>
                      Review and create missing GL accounts ({errorsByCategory['Account Not Found']} errors)
                    </span>
                  </li>
                )}
                {errorsByCategory['Mapping Error'] > 0 && (
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5" />
                    <span>
                      Configure posting rules for unmapped transaction types ({errorsByCategory['Mapping Error']} errors)
                    </span>
                  </li>
                )}
                {errorsByCategory['System Error'] > 0 && (
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5" />
                    <span>
                      Check system connectivity and server status ({errorsByCategory['System Error']} errors)
                    </span>
                  </li>
                )}
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5" />
                  <span>
                    Enable auto-retry for resolved issues to reduce manual intervention
                  </span>
                </li>
              </ul>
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
