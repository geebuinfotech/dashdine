import { useState } from 'react';
import {
  FileText,
  FilePlus,
  FileEdit,
  FileOutput,
  FileSpreadsheet,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  FileX,
  RotateCcw,
  Users,
  Building2,
  Calendar,
  Filter,
  ChevronRight,
  Zap
} from 'lucide-react';

interface BillProHomeProps {
  onNavigate: (screen: string) => void;
}

export default function BillProHome({ onNavigate }: BillProHomeProps) {
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  // Mock data for KPI tiles
  const kpis = [
    {
      label: 'Today\'s Invoices',
      value: '₹1,24,500',
      count: '43 invoices',
      change: '+12.5%',
      icon: FileText,
      color: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/10'
    },
    {
      label: 'Pending Approvals',
      value: '8',
      count: '₹45,200 value',
      icon: AlertCircle,
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#F59E0B]/10'
    },
    {
      label: 'Outstanding Amount',
      value: '₹3,24,100',
      count: '24 customers',
      icon: TrendingUp,
      color: 'text-[#EF4444]',
      bgColor: 'bg-[#EF4444]/10'
    },
    {
      label: 'Draft Documents',
      value: '12',
      count: 'Need attention',
      icon: Clock,
      color: 'text-[#6366F1]',
      bgColor: 'bg-[#6366F1]/10'
    }
  ];

  // Mock data for unified document timeline
  const documents = [
    {
      id: 'INV-2024-00156',
      type: 'Invoice',
      typeColor: 'text-[#10B981]',
      status: 'Posted',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      customer: 'Al Reef Restaurant',
      outlet: 'Main Branch',
      amount: '₹12,450',
      date: '2024-01-06 14:32',
      source: 'POS',
      sourceIcon: 'bg-[#F59E0B]/10 text-[#F59E0B]'
    },
    {
      id: 'QUO-2024-00089',
      type: 'Quotation',
      typeColor: 'text-[#3B82F6]',
      status: 'Sent',
      statusColor: 'bg-[#3B82F6]/10 text-[#3B82F6]',
      customer: 'Marina Bay Hotel',
      outlet: 'Main Branch',
      amount: '₹45,600',
      date: '2024-01-06 13:15',
      source: 'Back Office',
      sourceIcon: 'bg-[#6366F1]/10 text-[#6366F1]'
    },
    {
      id: 'RET-2024-00023',
      type: 'Sales Return',
      typeColor: 'text-[#F59E0B]',
      status: 'Pending Approval',
      statusColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      customer: 'Downtown Café',
      outlet: 'Branch 2',
      amount: '-₹2,340',
      date: '2024-01-06 12:48',
      source: 'POS',
      sourceIcon: 'bg-[#F59E0B]/10 text-[#F59E0B]'
    },
    {
      id: 'SO-2024-00134',
      type: 'Sales Order',
      typeColor: 'text-[#8B5CF6]',
      status: 'Confirmed',
      statusColor: 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
      customer: 'Corporate Catering Co.',
      outlet: 'Main Branch',
      amount: '₹89,500',
      date: '2024-01-06 11:20',
      source: 'Back Office',
      sourceIcon: 'bg-[#6366F1]/10 text-[#6366F1]'
    },
    {
      id: 'INV-2024-00155',
      type: 'Invoice',
      typeColor: 'text-[#10B981]',
      status: 'Posted',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      customer: 'Beach View Restaurant',
      outlet: 'Main Branch',
      amount: '₹8,750',
      date: '2024-01-06 10:15',
      source: 'POS',
      sourceIcon: 'bg-[#F59E0B]/10 text-[#F59E0B]'
    },
    {
      id: 'CN-2024-00012',
      type: 'Credit Note',
      typeColor: 'text-[#EF4444]',
      status: 'Posted',
      statusColor: 'bg-[#EF4444]/10 text-[#EF4444]',
      customer: 'Park Lane Bistro',
      outlet: 'Branch 3',
      amount: '-₹3,200',
      date: '2024-01-06 09:45',
      source: 'Back Office',
      sourceIcon: 'bg-[#6366F1]/10 text-[#6366F1]'
    }
  ];

  const quickActions = [
    {
      label: 'New Sales Invoice',
      description: 'Create back-office invoice',
      icon: FilePlus,
      onClick: () => onNavigate('new-invoice'),
      primary: true
    },
    {
      label: 'Quotation',
      description: 'Draft customer quote',
      icon: FileEdit,
      onClick: () => onNavigate('quotations')
    },
    {
      label: 'Sales Order',
      description: 'Create sales order',
      icon: FileOutput,
      onClick: () => onNavigate('sales-orders')
    },
    {
      label: 'Pro-forma',
      description: 'Draft pro-forma invoice',
      icon: FileText,
      onClick: () => onNavigate('proforma')
    },
    {
      label: 'Bulk Invoice',
      description: 'Generate multiple invoices',
      icon: FileSpreadsheet,
      onClick: () => onNavigate('bulk-invoicing')
    },
    {
      label: 'Price List',
      description: 'Manage pricing',
      icon: DollarSign,
      onClick: () => onNavigate('price-lists')
    }
  ];

  const approvalInbox = [
    {
      id: 'APPR-001',
      type: 'Sales Return',
      description: 'Return approval - RET-2024-00023',
      amount: '₹2,340',
      requester: 'John Doe',
      time: '25 min ago'
    },
    {
      id: 'APPR-002',
      type: 'Price Override',
      description: 'Discount 15% - INV-2024-00157',
      amount: '₹4,560',
      requester: 'Sarah Smith',
      time: '1 hour ago'
    },
    {
      id: 'APPR-003',
      type: 'Credit Limit',
      description: 'Exceed credit - Marina Bay Hotel',
      amount: '₹45,600',
      requester: 'Mike Johnson',
      time: '2 hours ago'
    }
  ];

  const docCounters = [
    { label: 'Drafts', count: 12, color: 'text-gray-400', icon: FileEdit },
    { label: 'Pending', count: 8, color: 'text-[#F59E0B]', icon: Clock },
    { label: 'Posted', count: 156, color: 'text-[#10B981]', icon: CheckCircle2 },
    { label: 'Cancelled', count: 3, color: 'text-[#EF4444]', icon: XCircle }
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-bold text-black">BillPro Dashboard</h1>
            <p className="text-sm text-gray-600 mt-0.5">
              Professional back-office billing & invoicing
            </p>
          </div>
          
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <select
              value={selectedOutlet}
              onChange={(e) => setSelectedOutlet(e.target.value)}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Outlets</option>
              <option value="main">Main Branch</option>
              <option value="branch2">Branch 2</option>
              <option value="branch3">Branch 3</option>
            </select>
            
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        {/* KPI Tiles */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {kpis.map((kpi, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl p-4 hover:border-[#F59E0B]/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
                {kpi.change && (
                  <span className="text-xs text-[#10B981] font-medium">{kpi.change}</span>
                )}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpi.value}</div>
              <div className="text-xs text-gray-700">{kpi.label}</div>
              <div className="text-xs text-gray-500 mt-1">{kpi.count}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-[#F59E0B]" />
            <h2 className="text-sm font-semibold text-black">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={action.onClick}
                className={`p-3 rounded-lg border transition-all group text-left ${
                  action.primary
                    ? 'bg-[#F59E0B] border-[#F59E0B] hover:bg-[#F59E0B]/90'
                    : 'bg-white border-gray-200 hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/5'
                }`}
              >
                <action.icon className={`w-5 h-5 mb-2 ${
                  action.primary ? 'text-dd-navy' : 'text-[#F59E0B]'
                }`} />
                <div className={`text-xs font-medium mb-0.5 ${
                  action.primary ? 'text-dd-navy' : 'text-black'
                }`}>
                  {action.label}
                </div>
                <div className={`text-[10px] ${
                  action.primary ? 'text-dd-navy/80' : 'text-gray-500'
                }`}>
                  {action.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document Counters */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-black mb-4">Document Status</h2>
            <div className="space-y-3">
              {docCounters.map((counter, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onNavigate('invoices')}
                >
                  <div className="flex items-center gap-3">
                    <counter.icon className={`w-4 h-4 ${counter.color}`} />
                    <span className="text-xs text-gray-700">{counter.label}</span>
                  </div>
                  <span className={`text-sm font-semibold ${counter.color}`}>
                    {counter.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Approval Inbox */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h2 className="text-sm font-semibold text-black">Approval Inbox</h2>
              <button
                onClick={() => onNavigate('approvals')}
                className="text-xs text-[#F59E0B] hover:text-[#F59E0B]/80 transition-colors"
              >
                View All
              </button>
            </div>
            <div className="space-y-2">
              {approvalInbox.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-[#F59E0B]/30 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-xs font-medium text-black mb-0.5">
                        {item.type}
                      </div>
                      <div className="text-xs text-gray-600">{item.description}</div>
                    </div>
                    <div className="text-xs font-semibold text-[#F59E0B]">
                      {item.amount}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] text-gray-500">
                      {item.requester} • {item.time}
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#F59E0B] transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Document Timeline */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h2 className="text-sm font-semibold text-black">Recent Documents</h2>
            <button
              onClick={() => onNavigate('invoices')}
              className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              View All Documents
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Doc No
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Type
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Customer
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Outlet
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Amount
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Status
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Date/Time
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => onNavigate('invoices')}
                  >
                    <td className="py-3 px-3">
                      <span className="text-xs font-medium text-[#F59E0B]">{doc.id}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-medium ${doc.typeColor}`}>
                        {doc.type}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs text-gray-700">{doc.customer}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs text-gray-600">{doc.outlet}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs font-medium text-black">{doc.amount}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`whitespace-nowrap text-[10px] px-2 py-1 rounded-full font-medium ${doc.statusColor}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs text-gray-600">{doc.date}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`whitespace-nowrap text-[10px] px-2 py-1 rounded-full font-medium ${doc.sourceIcon}`}>
                        {doc.source}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}