import { useState } from 'react';
import {
  X,
  FileText,
  Calendar,
  DollarSign,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  RotateCcw,
  Pause,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface QueueTransaction {
  id: string;
  transactionNo: string;
  transactionDate: string;
  source: 'ServePOS' | 'BillPro' | 'WaiterGo' | 'Manual';
  type: 'Sale' | 'Return' | 'Payment' | 'Expense' | 'Other';
  outlet: string;
  amount: number;
  currency: string;
  status: 'Pending' | 'Processing' | 'Posted' | 'Failed' | 'On Hold' | 'Retry';
  priority: 'High' | 'Normal' | 'Low';
  retryCount: number;
  lastAttempt?: string;
  errorMessage?: string;
  mappedAccount?: string;
  journalEntryNo?: string;
  queuedAt: string;
  postedAt?: string;
}

export function TransactionDetailsDrawer({
  transaction,
  onClose
}: {
  transaction: QueueTransaction;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const statusConfig = {
    'Pending': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    'Processing': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'Posted': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    'Failed': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    'On Hold': { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
    'Retry': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' }
  };

  const config = statusConfig[transaction.status];

  // Mock accounting entries
  const accountingEntries = [
    {
      account: '1010 - Cash',
      accountType: 'Asset',
      debit: transaction.amount > 0 ? transaction.amount : 0,
      credit: transaction.amount < 0 ? Math.abs(transaction.amount) : 0
    },
    {
      account: '4000 - Sales Revenue',
      accountType: 'Revenue',
      debit: transaction.amount < 0 ? Math.abs(transaction.amount) : 0,
      credit: transaction.amount > 0 ? transaction.amount : 0
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <FileText className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {transaction.transactionNo}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {transaction.source} • {transaction.outlet}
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
            <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
              {transaction.status}
            </Badge>
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              {transaction.type}
            </Badge>
            {transaction.priority === 'High' && (
              <Badge className="bg-red-50 text-red-700 border border-red-200">
                <AlertTriangle className="size-3 mr-1" />
                High Priority
              </Badge>
            )}
          </div>
        </div>

        {/* Quick Info */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Amount</div>
              <div className={`text-xl sm:text-2xl font-bold ${
                transaction.amount < 0 ? 'text-red-600' : 'text-gray-900'
              }`}>
                {transaction.currency} {Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Transaction Date</div>
              <div className="text-lg font-semibold text-gray-900">{transaction.transactionDate}</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Queued At</div>
              <div className="text-lg font-semibold text-gray-900">{transaction.queuedAt}</div>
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
                value="accounting" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Accounting Entries
              </TabsTrigger>
              <TabsTrigger 
                value="log" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Process Log
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-auto p-6 space-y-6">
              {/* Transaction Details */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="size-5 text-blue-600" />
                  Transaction Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Transaction Number</div>
                    <div className="font-semibold text-gray-900">{transaction.transactionNo}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Transaction Date</div>
                    <div className="font-medium text-gray-900">{transaction.transactionDate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Source System</div>
                    <Badge className="bg-blue-50 text-blue-700">{transaction.source}</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Type</div>
                    <Badge className="bg-purple-50 text-purple-700">{transaction.type}</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Outlet</div>
                    <div className="font-medium text-gray-900">{transaction.outlet}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Amount</div>
                    <div className={`text-lg font-bold ${
                      transaction.amount < 0 ? 'text-red-600' : 'text-gray-900'
                    }`}>
                      {transaction.currency} {Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Posting Information */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <DollarSign className="size-5 text-blue-600" />
                  Posting Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Mapped GL Account</div>
                    <div className="font-medium text-gray-900">{transaction.mappedAccount}</div>
                  </div>
                  {transaction.journalEntryNo && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Journal Entry</div>
                      <button className="font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                        {transaction.journalEntryNo}
                        <Eye className="size-3" />
                      </button>
                    </div>
                  )}
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Priority</div>
                    <Badge className={`${
                      transaction.priority === 'High' 
                        ? 'bg-red-50 text-red-700' 
                        : 'bg-gray-50 text-gray-700'
                    }`}>
                      {transaction.priority}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Retry Count</div>
                    <div className="font-medium text-gray-900">{transaction.retryCount}</div>
                  </div>
                </div>
              </div>

              {/* Error Information */}
              {transaction.status === 'Failed' && transaction.errorMessage && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                  <h3 className="font-semibold text-red-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="size-5 text-red-600" />
                    Error Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs text-red-700 mb-1">Error Message</div>
                      <div className="font-medium text-red-900">{transaction.errorMessage}</div>
                    </div>
                    {transaction.lastAttempt && (
                      <div>
                        <div className="text-xs text-red-700 mb-1">Last Attempt</div>
                        <div className="font-medium text-red-900">{transaction.lastAttempt}</div>
                      </div>
                    )}
                    <div className="mt-4 bg-red-100 border border-red-300 rounded-lg p-3 text-sm text-red-800">
                      <strong>Action Required:</strong> Fix the error in the posting rules or GL account configuration, then retry the transaction.
                    </div>
                  </div>
                </div>
              )}

              {/* Posted Information */}
              {transaction.status === 'Posted' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-emerald-800">
                    This transaction has been successfully posted to the General Ledger on {transaction.postedAt}.
                    Journal Entry: <strong>{transaction.journalEntryNo}</strong>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Accounting Entries Tab */}
            <TabsContent value="accounting" className="flex-1 overflow-auto p-6">
              <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h3 className="font-semibold text-gray-900">Accounting Entries</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Journal entries that will be created when posting
                  </p>
                </div>
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                        GL Account
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                        Type
                      </th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                        Debit
                      </th>
                      <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">
                        Credit
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {accountingEntries.map((entry, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="font-medium text-gray-900">{entry.account}</div>
                        </td>
                        <td className="p-4">
                          <Badge className="bg-blue-50 text-blue-700 text-xs">
                            {entry.accountType}
                          </Badge>
                        </td>
                        <td className="p-4 text-right">
                          <div className={`font-semibold ${
                            entry.debit > 0 ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {entry.debit > 0 ? `AED ${entry.debit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '-'}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <div className={`font-semibold ${
                            entry.credit > 0 ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {entry.credit > 0 ? `AED ${entry.credit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '-'}
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-gray-50 font-semibold">
                      <td colSpan={2} className="p-4 text-right">Totals:</td>
                      <td className="p-4 text-right text-gray-900">
                        AED {accountingEntries.reduce((sum, e) => sum + e.debit, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 text-right text-gray-900">
                        AED {accountingEntries.reduce((sum, e) => sum + e.credit, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Balanced Check */}
              <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-3 flex items-center gap-2 text-sm text-emerald-800">
                <CheckCircle2 className="size-4" />
                <span>Entries are balanced. Total Debit = Total Credit</span>
              </div>
            </TabsContent>

            {/* Process Log Tab */}
            <TabsContent value="log" className="flex-1 overflow-auto p-6">
              <div className="space-y-4">
                <ActivityLogItem
                  icon={Clock}
                  iconColor="text-blue-600"
                  iconBg="bg-blue-50"
                  title="Transaction Queued"
                  description={`Added to auto-posting queue from ${transaction.source}`}
                  timestamp={transaction.queuedAt}
                />
                
                {transaction.retryCount > 0 && (
                  <ActivityLogItem
                    icon={RotateCcw}
                    iconColor="text-orange-600"
                    iconBg="bg-orange-50"
                    title="Retry Attempt"
                    description={`Retry count: ${transaction.retryCount}`}
                    timestamp={transaction.lastAttempt || ''}
                  />
                )}

                {transaction.status === 'Posted' && (
                  <ActivityLogItem
                    icon={CheckCircle2}
                    iconColor="text-emerald-600"
                    iconBg="bg-emerald-50"
                    title="Successfully Posted"
                    description={`Posted to GL with Journal Entry: ${transaction.journalEntryNo}`}
                    timestamp={transaction.postedAt || ''}
                  />
                )}

                {transaction.status === 'Failed' && (
                  <ActivityLogItem
                    icon={AlertTriangle}
                    iconColor="text-red-600"
                    iconBg="bg-red-50"
                    title="Posting Failed"
                    description={transaction.errorMessage || 'Unknown error'}
                    timestamp={transaction.lastAttempt || ''}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {transaction.status === 'Pending' && (
              <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy">
                <Zap className="size-4 mr-2" />
                Process Now
              </Button>
            )}
            {transaction.status === 'Failed' && (
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <RotateCcw className="size-4 mr-2" />
                Retry Posting
              </Button>
            )}
            {transaction.status !== 'Posted' && (
              <Button variant="outline" className="text-gray-600">
                <Pause className="size-4 mr-2" />
                Put On Hold
              </Button>
            )}
          </div>

          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function ActivityLogItem({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  description,
  timestamp
}: {
  icon: any;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  timestamp: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`size-5 ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
        <div className="text-xs text-gray-400 mt-1">{timestamp}</div>
      </div>
    </div>
  );
}
