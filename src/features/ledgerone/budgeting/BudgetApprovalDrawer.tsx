import { useState } from 'react';
import { X, CheckCircle, XCircle, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ApprovalRequest {
  id: string;
  budgetName: string;
  fiscalYear: string;
  submittedBy: string;
  submittedDate: string;
  totalAmount: number;
  status: string;
  outlets: number;
  categories: number;
}

interface BudgetApprovalDrawerProps {
  request: ApprovalRequest;
  onClose: () => void;
  onApprove: (comments: string) => void;
  onReject: (comments: string) => void;
}

export function BudgetApprovalDrawer({
  request,
  onClose,
  onApprove,
  onReject
}: BudgetApprovalDrawerProps) {
  const [comments, setComments] = useState('');
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const handleSubmit = () => {
    if (action === 'approve') {
      onApprove(comments);
    } else if (action === 'reject') {
      onReject(comments);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <FileText className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{request.budgetName}</h2>
                <p className="text-sm text-gray-600 mt-1">Review budget for approval</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              {request.id}
            </Badge>
            <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
              FY {request.fiscalYear}
            </Badge>
            <Badge className={`${
              request.status === 'Pending'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : request.status === 'Approved'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-red-50 text-red-700 border-red-200'
            } border`}>
              {request.status}
            </Badge>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6">
          {/* Budget Summary */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Budget Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-xs text-blue-700 mb-1">Total Budget</div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900">
                  AED {(request.totalAmount / 1000000).toFixed(2)}M
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-xs text-purple-700 mb-1">Outlets Covered</div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900">{request.outlets}</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="text-xs text-emerald-700 mb-1">Categories</div>
                <div className="text-xl sm:text-2xl font-bold text-emerald-900">{request.categories}</div>
              </div>
            </div>
          </div>

          {/* Submission Details */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Submission Details</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Submitted By</span>
                <span className="text-sm font-medium text-gray-900">{request.submittedBy}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Submission Date</span>
                <span className="text-sm font-medium text-gray-900">{request.submittedDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Fiscal Year</span>
                <span className="text-sm font-medium text-gray-900">FY {request.fiscalYear}</span>
              </div>
            </div>
          </div>

          {/* Mock Budget Lines */}
          <div className="bg-white border rounded-xl overflow-hidden">
            <div className="p-4 bg-gray-50 border-b">
              <h3 className="font-semibold text-gray-900">Budget Lines Preview</h3>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600">Category</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-600">Cost Center</th>
                  <th className="text-right p-4 text-xs font-semibold text-gray-600">Annual Budget</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { category: 'Staff Salaries', costCenter: 'HR', amount: 1500000 },
                  { category: 'Rent & Lease', costCenter: 'Operations', amount: 540000 },
                  { category: 'Marketing', costCenter: 'Marketing', amount: 180000 },
                  { category: 'Utilities', costCenter: 'Operations', amount: 102000 }
                ].map((line, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-900">{line.category}</td>
                    <td className="p-4 text-sm text-gray-600">{line.costCenter}</td>
                    <td className="p-4 text-right font-semibold text-gray-900">
                      AED {line.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Approval Section */}
          {request.status === 'Pending' && (
            <div className="bg-white border rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Approval Decision</h3>
              
              <div className="flex items-center gap-3 mb-4 max-sm:flex-wrap">
                <button
                  onClick={() => setAction('approve')}
                  className={` flex-1 p-4 border-2 rounded-lg transition-all ${
                    action === 'approve'
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  <CheckCircle className={`size-6 mx-auto mb-2 ${
                    action === 'approve' ? 'text-emerald-600' : 'text-gray-400'
                  }`} />
                  <div className={`font-medium ${
                    action === 'approve' ? 'text-emerald-900' : 'text-gray-600'
                  }`}>
                    Approve Budget
                  </div>
                </button>

                <button
                  onClick={() => setAction('reject')}
                  className={` flex-1 p-4 border-2 rounded-lg transition-all ${
                    action === 'reject'
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <XCircle className={`size-6 mx-auto mb-2 ${
                    action === 'reject' ? 'text-red-600' : 'text-gray-400'
                  }`} />
                  <div className={`font-medium ${
                    action === 'reject' ? 'text-red-900' : 'text-gray-600'
                  }`}>
                    Reject Budget
                  </div>
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comments {action && <span className="text-red-500">*</span>}
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={4}
                  placeholder={
                    action === 'approve'
                      ? 'Add any notes or conditions for approval...'
                      : action === 'reject'
                      ? 'Explain the reason for rejection...'
                      : 'Select an action above'
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!action}
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export PDF
          </Button>
          
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {request.status === 'Pending' && action && (
              <Button
                onClick={handleSubmit}
                disabled={!comments.trim()}
                className={action === 'approve' ? '' : 'bg-red-600 hover:bg-red-700'}
              >
                {action === 'approve' ? (
                  <CheckCircle className="size-4 mr-2" />
                ) : (
                  <XCircle className="size-4 mr-2" />
                )}
                Confirm {action === 'approve' ? 'Approval' : 'Rejection'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
