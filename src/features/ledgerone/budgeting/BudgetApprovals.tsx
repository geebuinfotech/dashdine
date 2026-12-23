import { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  MessageSquare,
  Calendar,
  DollarSign,
  User,
  FileText,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BudgetApprovalDrawer } from './BudgetApprovalDrawer';

interface BudgetApprovalsProps {
  onNavigate: (screen: string) => void;
}

interface ApprovalRequest {
  id: string;
  budgetName: string;
  fiscalYear: string;
  submittedBy: string;
  submittedDate: string;
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  approver?: string;
  approvalDate?: string;
  comments?: string;
  outlets: number;
  categories: number;
}

const mockApprovalRequests: ApprovalRequest[] = [
  {
    id: 'APR-2025-001',
    budgetName: 'Q2 2025 Budget Revision',
    fiscalYear: '2025-26',
    submittedBy: 'Budget Analyst',
    submittedDate: '2025-01-20',
    totalAmount: 8750000,
    status: 'Pending',
    outlets: 5,
    categories: 18
  },
  {
    id: 'APR-2025-002',
    budgetName: 'Marketing Budget Adjustment',
    fiscalYear: '2025-26',
    submittedBy: 'Marketing Manager',
    submittedDate: '2025-01-18',
    totalAmount: 450000,
    status: 'Pending',
    outlets: 3,
    categories: 5
  },
  {
    id: 'APR-2024-015',
    budgetName: 'FY 2025-26 Annual Budget',
    fiscalYear: '2025-26',
    submittedBy: 'Finance Manager',
    submittedDate: '2024-12-15',
    totalAmount: 34500000,
    status: 'Approved',
    approver: 'CFO',
    approvalDate: '2024-12-20',
    comments: 'Approved with minor adjustments to marketing spend',
    outlets: 5,
    categories: 24
  },
  {
    id: 'APR-2024-012',
    budgetName: 'Emergency CAPEX Budget',
    fiscalYear: '2024-25',
    submittedBy: 'Operations Manager',
    submittedDate: '2024-11-10',
    totalAmount: 850000,
    status: 'Rejected',
    approver: 'CFO',
    approvalDate: '2024-11-12',
    comments: 'Insufficient justification for emergency designation. Please resubmit as regular CAPEX request.',
    outlets: 2,
    categories: 3
  }
];

export default function BudgetApprovals({ onNavigate }: BudgetApprovalsProps) {
  const [statusFilter, setStatusFilter] = useState<string>('Pending');
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null);
  const [showApprovalDrawer, setShowApprovalDrawer] = useState(false);

  const filteredRequests = mockApprovalRequests.filter(req =>
    statusFilter === 'all' || req.status === statusFilter
  );

  const pendingCount = mockApprovalRequests.filter(r => r.status === 'Pending').length;
  const approvedCount = mockApprovalRequests.filter(r => r.status === 'Approved').length;
  const rejectedCount = mockApprovalRequests.filter(r => r.status === 'Rejected').length;

  const handleViewRequest = (request: ApprovalRequest) => {
    setSelectedRequest(request);
    setShowApprovalDrawer(true);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Budget Approvals</h1>
            <p className="text-sm text-gray-500 mt-1">
              Review and approve budget submissions
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-amber-700 font-medium">Pending Review</span>
              <Clock className="size-4 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{pendingCount}</div>
            <div className="text-xs text-amber-700 mt-1">awaiting action</div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-emerald-700 font-medium">Approved</span>
              <CheckCircle className="size-4 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{approvedCount}</div>
            <div className="text-xs text-emerald-700 mt-1">this month</div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-red-700 font-medium">Rejected</span>
              <XCircle className="size-4 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-900">{rejectedCount}</div>
            <div className="text-xs text-red-700 mt-1">this month</div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-blue-700 font-medium">Total Budgets</span>
              <FileText className="size-4 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">
              {mockApprovalRequests.length}
            </div>
            <div className="text-xs text-blue-700 mt-1">all time</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {[
              { label: 'Pending', value: 'Pending', count: pendingCount },
              { label: 'Approved', value: 'Approved', count: approvedCount },
              { label: 'Rejected', value: 'Rejected', count: rejectedCount },
              { label: 'All', value: 'all', count: mockApprovalRequests.length }
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === filter.value
                    ? 'bg-[#F59E0B] text-dd-navy'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Approval Requests List */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="space-y-4 max-w-6xl mx-auto">
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-xl border hover:shadow-md transition-shadow"
            >
              <div className="p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      request.status === 'Pending'
                        ? 'bg-amber-100'
                        : request.status === 'Approved'
                        ? 'bg-emerald-100'
                        : 'bg-red-100'
                    }`}>
                      {request.status === 'Pending' ? (
                        <Clock className="size-6 text-amber-600" />
                      ) : request.status === 'Approved' ? (
                        <CheckCircle className="size-6 text-emerald-600" />
                      ) : (
                        <XCircle className="size-6 text-red-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {request.budgetName}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 max-sm:flex-wrap">
                        <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
                          {request.id}
                        </Badge>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Calendar className="size-3" />
                          FY {request.fiscalYear}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <DollarSign className="size-3" />
                          AED {(request.totalAmount / 1000000).toFixed(2)}M
                        </span>
                      </div>
                    </div>
                  </div>

                  <Badge className={`${
                    request.status === 'Pending'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : request.status === 'Approved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  } border font-medium`}>
                    {request.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Submitted By</div>
                    <div className="font-medium text-gray-900 flex items-center gap-2">
                      <User className="size-4 text-gray-400" />
                      {request.submittedBy}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{request.submittedDate}</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Outlets</div>
                    <div className="font-semibold text-gray-900 text-lg">{request.outlets}</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Categories</div>
                    <div className="font-semibold text-gray-900 text-lg">{request.categories}</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Total Amount</div>
                    <div className="font-semibold text-blue-700 text-lg">
                      AED {(request.totalAmount / 1000000).toFixed(1)}M
                    </div>
                  </div>
                </div>

                {request.approver && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <div className="flex items-start gap-3">
                      <MessageSquare className="size-4 text-blue-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-blue-900 text-sm">
                          {request.status} by {request.approver} on {request.approvalDate}
                        </div>
                        {request.comments && (
                          <div className="text-sm text-blue-800 mt-1">{request.comments}</div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 max-2xl:flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewRequest(request)}
                  >
                    <Eye className="size-4 mr-2" />
                    View Details
                  </Button>
                  {request.status === 'Pending' && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                      >
                        <CheckCircle className="size-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-700 border-red-300 hover:bg-red-50"
                      >
                        <XCircle className="size-4 mr-2" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border">
              <FileText className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No approval requests found</p>
              <p className="text-sm text-gray-400 mt-1">
                No budgets match your selected filter
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Approval Drawer */}
      {showApprovalDrawer && selectedRequest && (
        <BudgetApprovalDrawer
          request={selectedRequest}
          onClose={() => {
            setShowApprovalDrawer(false);
            setSelectedRequest(null);
          }}
          onApprove={(comments) => {
            console.log('Approving budget:', selectedRequest.id, comments);
            setShowApprovalDrawer(false);
            setSelectedRequest(null);
          }}
          onReject={(comments) => {
            console.log('Rejecting budget:', selectedRequest.id, comments);
            setShowApprovalDrawer(false);
            setSelectedRequest(null);
          }}
        />
      )}
    </div>
  );
}
