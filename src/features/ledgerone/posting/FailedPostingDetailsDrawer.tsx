import { useState } from 'react';
import { X, AlertTriangle, RotateCcw, FileText, Settings, Calendar, User, Archive } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface FailedPosting {
  id: string;
  transactionNo: string;
  transactionDate: string;
  source: string;
  type: string;
  outlet: string;
  amount: number;
  currency: string;
  errorCode: string;
  errorCategory: string;
  errorMessage: string;
  retryCount: number;
  lastAttemptDate: string;
  failedDate: string;
  mappedAccount?: string;
  assignedTo?: string;
  resolution?: string;
  notes?: string;
}

export function FailedPostingDetailsDrawer({
  posting,
  onClose
}: {
  posting: FailedPosting;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('error');
  const [resolution, setResolution] = useState(posting.resolution || 'Pending');
  const [assignedTo, setAssignedTo] = useState(posting.assignedTo || '');
  const [notes, setNotes] = useState(posting.notes || '');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-red-50 to-red-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center">
                <AlertTriangle className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {posting.transactionNo}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Failed Posting Details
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
            <Badge className="bg-red-50 text-red-700 border border-red-200">
              {posting.errorCategory}
            </Badge>
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              {posting.source}
            </Badge>
            <Badge className={`border ${
              resolution === 'Resolved' 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : resolution === 'In Progress'
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}>
              {resolution}
            </Badge>
          </div>
        </div>

        {/* Quick Info */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Amount</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                {posting.currency} {Math.abs(posting.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Failed Date</div>
              <div className="text-lg font-semibold text-gray-900">{posting.failedDate}</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Retry Attempts</div>
              <div className="text-lg font-semibold text-red-600">{posting.retryCount}x</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start border-b rounded-none p-0 bg-transparent h-auto">
              <TabsTrigger 
                value="error" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Error Details
              </TabsTrigger>
              <TabsTrigger 
                value="transaction" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Transaction Info
              </TabsTrigger>
              <TabsTrigger 
                value="resolution" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Resolution
              </TabsTrigger>
            </TabsList>

            {/* Error Details Tab */}
            <TabsContent value="error" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                <h3 className="font-semibold text-red-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="size-5 text-red-600" />
                  Error Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-red-700 mb-1">Error Code</div>
                    <div className="font-mono text-lg font-semibold text-red-900">{posting.errorCode}</div>
                  </div>
                  <div>
                    <div className="text-xs text-red-700 mb-1">Error Category</div>
                    <Badge className="bg-red-100 text-red-800 border border-red-300">
                      {posting.errorCategory}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-red-700 mb-1">Error Message</div>
                    <div className="text-sm text-red-900 bg-red-100 p-3 rounded-lg border border-red-300">
                      {posting.errorMessage}
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggested Resolution */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <h3 className="font-semibold text-blue-900 mb-3">
                  Suggested Resolution
                </h3>
                <div className="text-sm text-blue-800 space-y-2">
                  {posting.errorCategory === 'Account Not Found' && (
                    <>
                      <p className="font-medium">1. Create the missing GL account in Chart of Accounts</p>
                      <p className="ml-4">• Account Code: {posting.mappedAccount?.split(' - ')[0]}</p>
                      <p className="ml-4">• Account Name: {posting.mappedAccount?.split(' - ')[1]}</p>
                      <p className="font-medium mt-3">2. Verify account activation status</p>
                      <p className="font-medium mt-3">3. Retry the posting after account creation</p>
                    </>
                  )}
                  {posting.errorCategory === 'Mapping Error' && (
                    <>
                      <p className="font-medium">1. Review posting rules configuration</p>
                      <p className="font-medium mt-3">2. Create a mapping rule for this transaction type</p>
                      <p className="font-medium mt-3">3. Test the rule and retry posting</p>
                    </>
                  )}
                  {posting.errorCategory === 'System Error' && (
                    <>
                      <p className="font-medium">1. Check system connectivity and network status</p>
                      <p className="font-medium mt-3">2. Verify accounting server is online</p>
                      <p className="font-medium mt-3">3. Wait a few minutes and retry automatically</p>
                    </>
                  )}
                </div>
              </div>

              {/* Retry History */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Retry History</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 pb-3 border-b">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900">Initial Attempt Failed</div>
                      <div className="text-xs text-gray-500">{posting.failedDate}</div>
                      <div className="text-xs text-red-600 mt-1">{posting.errorMessage}</div>
                    </div>
                  </div>
                  {Array.from({ length: posting.retryCount }).map((_, i) => (
                    <div key={i} className="flex items-start gap-3 pb-3 border-b">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">Retry Attempt #{i + 1}</div>
                        <div className="text-xs text-gray-500">{posting.lastAttemptDate}</div>
                        <div className="text-xs text-orange-600 mt-1">Same error occurred</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Transaction Info Tab */}
            <TabsContent value="transaction" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Transaction Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Transaction Number</div>
                    <div className="font-semibold text-gray-900">{posting.transactionNo}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Transaction Date</div>
                    <div className="font-medium text-gray-900">{posting.transactionDate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Source System</div>
                    <Badge className="bg-blue-50 text-blue-700">{posting.source}</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Transaction Type</div>
                    <Badge className="bg-purple-50 text-purple-700">{posting.type}</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Outlet/Branch</div>
                    <div className="font-medium text-gray-900">{posting.outlet}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Amount</div>
                    <div className="text-lg font-bold text-gray-900">
                      {posting.currency} {Math.abs(posting.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  {posting.mappedAccount && (
                    <div className="col-span-2">
                      <div className="text-xs text-gray-500 mb-1">Mapped GL Account</div>
                      <div className="font-medium text-gray-900">{posting.mappedAccount}</div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Resolution Tab */}
            <TabsContent value="resolution" className="flex-1 overflow-auto p-6 space-y-6">
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Resolution Management</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resolution Status
                    </label>
                    <select
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Assigned To
                    </label>
                    <select
                      value={assignedTo}
                      onChange={(e) => setAssignedTo(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="">Unassigned</option>
                      <option value="Finance Manager">Finance Manager</option>
                      <option value="System Admin">System Admin</option>
                      <option value="Accountant">Accountant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resolution Notes
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={4}
                      placeholder="Add notes about how this issue was resolved..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <Settings className="size-4 mr-2" />
                    Save Resolution Details
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {resolution === 'Resolved' && (
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <RotateCcw className="size-4 mr-2" />
                Retry Posting Now
              </Button>
            )}
            <Button variant="outline">
              <Archive className="size-4 mr-2" />
              Archive
            </Button>
          </div>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
