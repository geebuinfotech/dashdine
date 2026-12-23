import { useState } from 'react';
import { X, RotateCcw, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FailedPosting {
  id: string;
  transactionNo: string;
  amount: number;
  currency: string;
  errorCategory: string;
  resolution?: string;
}

export function BulkRetryModal({
  selectedPostingIds,
  postings,
  onClose
}: {
  selectedPostingIds: string[];
  postings: FailedPosting[];
  onClose: () => void;
}) {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{ [key: string]: 'success' | 'failed' }>({});

  const selectedPostings = postings.filter(p => selectedPostingIds.includes(p.id));
  const totalAmount = selectedPostings.reduce((sum, p) => sum + Math.abs(p.amount), 0);

  const handleStartRetry = () => {
    setProcessing(true);
    
    // Simulate retry processing
    let count = 0;
    const total = selectedPostings.length;
    const newResults: { [key: string]: 'success' | 'failed' } = {};
    
    const interval = setInterval(() => {
      const posting = selectedPostings[count];
      // Simulate success/failure (80% success rate for resolved items)
      const success = posting.resolution === 'Resolved' ? Math.random() > 0.2 : Math.random() > 0.7;
      newResults[posting.id] = success ? 'success' : 'failed';
      setResults({ ...newResults });
      
      count++;
      setProgress((count / total) * 100);
      
      if (count >= total) {
        clearInterval(interval);
        setTimeout(() => {
          setProcessing(false);
          const successCount = Object.values(newResults).filter(r => r === 'success').length;
          alert(`Retry completed!\n${successCount} successful, ${total - successCount} failed`);
        }, 500);
      }
    }, 800);
  };

  const successCount = Object.values(results).filter(r => r === 'success').length;
  const failedCount = Object.values(results).filter(r => r === 'failed').length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Bulk Retry Failed Postings
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Retry {selectedPostings.length} failed transaction(s)
            </p>
          </div>
          {!processing && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="size-5" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-6">
            {/* Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-blue-900 mb-3">
                Retry Summary
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3 border border-blue-100">
                  <div className="text-xs text-blue-600 mb-1">Total Transactions</div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-900">
                    {selectedPostings.length}
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-100">
                  <div className="text-xs text-blue-600 mb-1">Total Amount</div>
                  <div className="text-xl font-bold text-blue-900">
                    AED {totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress */}
            {processing && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-purple-900">
                    Retrying Postings...
                  </h3>
                  <span className="text-sm font-medium text-purple-700">
                    {Object.keys(results).length} / {selectedPostings.length}
                  </span>
                </div>
                <div className="w-full bg-purple-200 rounded-full h-3 overflow-hidden mb-3">
                  <div
                    className="bg-purple-600 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 className="size-4" />
                    <span>{successCount} succeeded</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-700">
                    <XCircle className="size-4" />
                    <span>{failedCount} failed</span>
                  </div>
                </div>
              </div>
            )}

            {/* Selected Transactions */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Selected Transactions ({selectedPostings.length})
              </h3>
              <div className="bg-white border rounded-xl overflow-hidden max-h-80 overflow-y-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="sticky top-0 bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600 uppercase">
                        Transaction No
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600 uppercase">
                        Error Type
                      </th>
                      <th className="text-right p-3 text-xs font-semibold text-gray-600 uppercase">
                        Amount
                      </th>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedPostings.map((posting) => (
                      <tr key={posting.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div className="text-sm text-gray-900">{posting.transactionNo}</div>
                        </td>
                        <td className="p-3">
                          <Badge className="bg-red-50 text-red-700 text-xs">
                            {posting.errorCategory}
                          </Badge>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {posting.currency} {Math.abs(posting.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="p-3">
                          {results[posting.id] === 'success' ? (
                            <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="size-3 mr-1" />
                              Success
                            </Badge>
                          ) : results[posting.id] === 'failed' ? (
                            <Badge className="bg-red-50 text-red-700 border border-red-200">
                              <XCircle className="size-3 mr-1" />
                              Failed
                            </Badge>
                          ) : processing ? (
                            <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                              <RotateCcw className="size-3 mr-1 animate-spin" />
                              Pending
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-50 text-amber-700 border border-amber-200">
                              Queued
                            </Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Warning */}
            {!processing && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                <AlertTriangle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-1">Before Retrying:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Ensure the root cause of failures has been resolved</li>
                    <li>Verify GL accounts exist and are active</li>
                    <li>Check that posting rules are configured correctly</li>
                    <li>Some transactions may fail again if issues persist</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          {!processing ? (
            <>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleStartRetry}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <RotateCcw className="size-4 mr-2" />
                Start Retry Process
              </Button>
            </>
          ) : (
            <Button disabled className="bg-purple-600 text-white">
              <RotateCcw className="size-4 mr-2 animate-spin" />
              Retrying {Object.keys(results).length}/{selectedPostings.length}...
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
