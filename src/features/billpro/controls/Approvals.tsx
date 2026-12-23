import { useState } from 'react';
import {
  AlertCircle,
  Clock,
  Check,
  X,
  TrendingUp,
  DollarSign,
  FileText,
  User,
  Shield,
  Bell,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  MessageSquare
} from 'lucide-react';

interface ApprovalsProps {
  onNavigate: (screen: string) => void;
}

export default function Approvals({ onNavigate }: ApprovalsProps) {
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedApproval, setSelectedApproval] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const tabs = [
    { id: 'pending', label: 'Pending', count: 8, color: 'text-[#F59E0B]' },
    { id: 'approved', label: 'Approved', count: 45, color: 'text-[#10B981]' },
    { id: 'rejected', label: 'Rejected', count: 3, color: 'text-[#EF4444]' },
    { id: 'expired', label: 'Expired', count: 2, color: 'text-gray-500' }
  ];

  const approvals = [
    {
      id: 'APPR-001',
      type: 'Sales Return',
      typeIcon: RotateCcw,
      typeColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      description: 'Return approval for RET-2024-00023',
      details: 'Customer requested return of 2 items due to quality issue. Total refund amount: ₹2,340',
      amount: '₹2,340',
      impact: 'High',
      impactColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      requester: 'John Doe',
      requesterRole: 'Cashier',
      outlet: 'Branch 2',
      requestedAt: '2024-01-06 14:25',
      priority: 'High',
      priorityColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      status: 'Pending',
      originalDoc: 'INV-2024-00156',
      reason: 'Product quality did not meet expectations'
    },
    {
      id: 'APPR-002',
      type: 'Price Override',
      typeIcon: DollarSign,
      typeColor: 'bg-[#3B82F6]/10 text-[#3B82F6]',
      description: 'Discount 15% on invoice INV-2024-00157',
      details: 'VIP customer requested special discount. Item: Grilled Chicken Platter (Qty: 10)',
      amount: '₹4,560',
      impact: 'Medium',
      impactColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      requester: 'Sarah Smith',
      requesterRole: 'Manager',
      outlet: 'Main Branch',
      requestedAt: '2024-01-06 13:45',
      priority: 'Medium',
      priorityColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      status: 'Pending',
      originalDoc: 'INV-2024-00157',
      reason: 'Long-term VIP customer bulk order'
    },
    {
      id: 'APPR-003',
      type: 'Credit Limit Exceed',
      typeIcon: AlertCircle,
      typeColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      description: 'Customer credit limit exceeded - Marina Bay Hotel',
      details: 'Customer has outstanding balance of ₹45,600. Credit limit: ₹50,000. New order: ₹12,450',
      amount: '₹12,450',
      impact: 'High',
      impactColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      requester: 'Mike Johnson',
      requesterRole: 'Sales Executive',
      outlet: 'Main Branch',
      requestedAt: '2024-01-06 12:15',
      priority: 'High',
      priorityColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      status: 'Pending',
      originalDoc: 'QUO-2024-00089',
      reason: 'Established customer with good payment history'
    },
    {
      id: 'APPR-004',
      type: 'Below Minimum Price',
      typeIcon: TrendingUp,
      typeColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      description: 'Price below minimum for item ITM-005',
      details: 'Selling Margherita Pizza at ₹35 (Minimum: ₹40). Customer: Corporate Catering Co.',
      amount: '₹350',
      impact: 'Low',
      impactColor: 'bg-[#10B981]/10 text-[#10B981]',
      requester: 'Emily Davis',
      requesterRole: 'Sales Rep',
      outlet: 'Main Branch',
      requestedAt: '2024-01-06 11:30',
      priority: 'Low',
      priorityColor: 'bg-[#10B981]/10 text-[#10B981]',
      status: 'Pending',
      originalDoc: 'DRAFT-00013',
      reason: 'Bulk order (10 units) - promotional offer'
    },
    {
      id: 'APPR-005',
      type: 'Credit Note',
      typeIcon: FileText,
      typeColor: 'bg-[#6366F1]/10 text-[#6366F1]',
      description: 'Credit note for service issue',
      details: 'Issue credit note for delayed delivery. Customer: Al Reef Restaurant',
      amount: '₹1,200',
      impact: 'Medium',
      impactColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      requester: 'Admin',
      requesterRole: 'Admin',
      outlet: 'Main Branch',
      requestedAt: '2024-01-06 10:45',
      priority: 'Medium',
      priorityColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      status: 'Pending',
      originalDoc: 'INV-2024-00145',
      reason: 'Service complaint resolution'
    }
  ];

  const stats = [
    {
      label: 'Pending Approvals',
      value: '8',
      icon: Clock,
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#F59E0B]/10'
    },
    {
      label: 'Total Value',
      value: '₹45,200',
      icon: DollarSign,
      color: 'text-[#3B82F6]',
      bgColor: 'bg-[#3B82F6]/10'
    },
    {
      label: 'Avg Response Time',
      value: '45 min',
      icon: TrendingUp,
      color: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/10'
    },
    {
      label: 'Approval Rate',
      value: '94%',
      icon: CheckCircle2,
      color: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/10'
    }
  ];

  const handleApprove = (id: string) => {
    console.log('Approve:', id);
    // In production, this would call API
  };

  const handleReject = (id: string) => {
    console.log('Reject:', id);
    // In production, this would call API
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Approval Workflows</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Review and manage approval requests
            </p>
          </div>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Shield className="w-4 h-4" />
            Approval Settings
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-3 border border-gray-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <div className="text-lg font-bold text-black mb-0.5">{stat.value}</div>
              <div className="text-[10px] text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'bg-gray-100 text-gray-600 hover:text-black hover:bg-gray-200'
              }`}
            >
              {tab.label}
              <span className={`ml-2 ${activeTab === tab.id ? 'opacity-80' : 'opacity-60'}`}>
                ({tab.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex-1 relative max-sm:basis-full min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search approvals..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
          
          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Types</option>
            <option>Sales Return</option>
            <option>Price Override</option>
            <option>Credit Limit</option>
            <option>Credit Note</option>
          </select>

          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* Approvals List */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="space-y-3">
          {approvals
            .filter(approval => {
              if (activeTab === 'pending') return approval.status === 'Pending';
              if (activeTab === 'approved') return approval.status === 'Approved';
              if (activeTab === 'rejected') return approval.status === 'Rejected';
              if (activeTab === 'expired') return approval.status === 'Expired';
              return true;
            })
            .map((approval) => (
              <div
                key={approval.id}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#F59E0B]/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`p-2.5 rounded-lg ${approval.typeColor}`}>
                      <approval.typeIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1 max-sm:flex-wrap">
                            <h3 className="text-sm font-semibold text-black">{approval.type}</h3>
                            <span className={`whitespace-nowrap text-[10px] px-2 py-0.5 rounded-full font-medium ${approval.priorityColor}`}>
                              {approval.priority}
                            </span>
                            <span className={`whitespace-nowrap text-[10px] px-2 py-0.5 rounded-full font-medium ${approval.impactColor}`}>
                              {approval.impact} Impact
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">{approval.description}</p>
                          <p className="text-xs text-gray-500">{approval.details}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-[#F59E0B] mb-1">
                            {approval.amount}
                          </div>
                          <div className="text-[10px] text-gray-500">
                            {approval.id}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 max-sm:flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" />
                          {approval.requester} ({approval.requesterRole})
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {approval.requestedAt}
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5" />
                          {approval.originalDoc}
                        </div>
                      </div>

                      <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="text-[10px] text-gray-500 uppercase mb-1">Reason</div>
                        <div className="text-xs text-gray-600">{approval.reason}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {activeTab === 'pending' && (
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                    <button
                      onClick={() => handleApprove(approval.id)}
                      className="flex-1 px-4 py-2.5 bg-[#10B981] hover:bg-[#10B981]/90 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(approval.id)}
                      className="flex-1 px-4 py-2.5 bg-[#EF4444] hover:bg-[#EF4444]/90 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => {
                        setSelectedApproval(approval.id);
                        setShowDetails(true);
                      }}
                      className="px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4" />
                      Details
                    </button>
                    <button className="px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                      <MessageSquare className="w-4 h-4" />
                      Comment
                    </button>
                  </div>
                )}

                {activeTab === 'approved' && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                      <span className="text-gray-600">Approved by Admin on 2024-01-06 15:30</span>
                    </div>
                  </div>
                )}

                {activeTab === 'rejected' && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-xs">
                      <XCircle className="w-4 h-4 text-[#EF4444]" />
                      <span className="text-gray-600">Rejected by Manager on 2024-01-06 15:30</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

          {approvals.filter(a => {
            if (activeTab === 'pending') return a.status === 'Pending';
            return false;
          }).length === 0 && activeTab === 'pending' && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">All caught up!</h3>
              <p className="text-sm text-gray-600">No pending approvals at the moment</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}