import { useState } from 'react';
import { X, Zap, AlertTriangle, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface QueueTransaction {
  id: string;
  transactionNo: string;
  amount: number;
  currency: string;
  status: string;
}

export function BatchProcessModal({
  selectedTransactionIds,
  transactions,
  onClose
}: {
  selectedTransactionIds: string[];
  transactions: QueueTransaction[];
  onClose: () => void;
}) {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processedCount, setProcessedCount] = useState(0);

  const selectedTransactions = transactions.filter(t =>
    selectedTransactionIds.includes(t.id)
  );
  const totalAmount = selectedTransactions.reduce((sum, t) => sum + t.amount, 0);

  const handleStartProcessing = () => {
    setProcessing(true);
    
    // Simulate batch processing
    let count = 0;
    const total = selectedTransactions.length;
    
    const interval = setInterval(() => {
      count++;
      setProcessedCount(count);
      setProgress((count / total) * 100);
      
      if (count >= total) {
        clearInterval(interval);
        setTimeout(() => {
          setProcessing(false);
          alert('Batch processing completed successfully!');
          onClose();
        }, 1000);
      }
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Batch Process Transactions
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Process {selectedTransactions.length} transaction(s) to General Ledger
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
                Batch Summary
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3 border border-blue-100">
                  <div className="text-xs text-blue-600 mb-1">Total Transactions</div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-900">
                    {selectedTransactions.length}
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
                    Processing Transactions...
                  </h3>
                  <span className="text-sm font-medium text-purple-700">
                    {processedCount} / {selectedTransactions.length}
                  </span>
                </div>
                <div className="w-full bg-purple-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-purple-600 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 text-sm text-purple-700 flex items-center gap-2">
                  <Clock className="size-4 animate-spin" />
                  Please wait while transactions are being posted to GL...
                </div>
              </div>
            )}

            {/* Selected Transactions */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Selected Transactions ({selectedTransactions.length})
              </h3>
              <div className="bg-white border rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-xs font-semibold text-gray-600 uppercase">
                        Transaction No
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
                    {selectedTransactions.map((txn, index) => (
                      <tr key={txn.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div className="text-sm text-gray-900">{txn.transactionNo}</div>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {txn.currency} {txn.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="p-3">
                          {processing && index < processedCount ? (
                            <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="size-3 mr-1" />
                              Posted
                            </Badge>
                          ) : processing && index === processedCount ? (
                            <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
                              <Clock className="size-3 mr-1 animate-spin" />
                              Processing
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-50 text-amber-700 border border-amber-200">
                              <Clock className="size-3 mr-1" />
                              Pending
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
                  <p className="font-medium mb-1">Before Processing:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Ensure all posting rules are correctly configured</li>
                    <li>Verify GL accounts exist in the Chart of Accounts</li>
                    <li>This action will create journal entries and cannot be easily undone</li>
                    <li>Failed transactions will be marked for retry</li>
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
                onClick={handleStartProcessing}
                className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
              >
                <Zap className="size-4 mr-2" />
                Start Batch Processing
              </Button>
            </>
          ) : (
            <Button disabled className="bg-purple-600 text-white">
              <Clock className="size-4 mr-2 animate-spin" />
              Processing {processedCount}/{selectedTransactions.length}...
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
