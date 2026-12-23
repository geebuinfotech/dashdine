import React from 'react';
import {
  X,
  Plus,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Calendar,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  FileText,
  Upload,
  Bell,
  AlertTriangle
} from 'lucide-react';

interface CollectionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  customer: {
    id: string;
    name: string;
    company: string;
    overdueAmount: number;
  };
}

interface FollowUp {
  id: string;
  date: string;
  time: string;
  assignedTo: string;
  method: string;
  status: 'planned' | 'done' | 'missed';
  linkedInvoices: string[];
  notes: string;
}

interface CallLog {
  id: string;
  datetime: string;
  agent: string;
  type: string;
  outcome: string;
  promiseDate?: string;
  promiseAmount?: number;
  notes: string;
  linkedInvoices: string[];
}

export default function CollectionsDrawer({ isOpen, onClose, customer }: CollectionsDrawerProps) {
  const [activeTab, setActiveTab] = React.useState<'followups' | 'calllog' | 'reminders' | 'disputes'>('followups');
  const [nextFollowupDate, setNextFollowupDate] = React.useState('');
  const [nextFollowupTime, setNextFollowupTime] = React.useState('');
  const [assignedTo, setAssignedTo] = React.useState('');
  const [priority, setPriority] = React.useState<'normal' | 'urgent'>('normal');
  const [selectedMethod, setSelectedMethod] = React.useState<string[]>([]);
  const [followupNotes, setFollowupNotes] = React.useState('');

  const [callLogType, setCallLogType] = React.useState('call');
  const [callLogOutcome, setCallLogOutcome] = React.useState('');
  const [promiseDate, setPromiseDate] = React.useState('');
  const [promiseAmount, setPromiseAmount] = React.useState('');
  const [callLogNotes, setCallLogNotes] = React.useState('');

  // Mock data
  const mockFollowUps: FollowUp[] = [
    {
      id: '1',
      date: '2025-01-09',
      time: '10:00',
      assignedTo: 'Sarah Ahmed',
      method: 'WhatsApp',
      status: 'planned',
      linkedInvoices: ['INV-2025-0542'],
      notes: 'Follow up on overdue invoice'
    },
    {
      id: '2',
      date: '2025-01-07',
      time: '14:30',
      assignedTo: 'Mohammed Ali',
      method: 'Call',
      status: 'done',
      linkedInvoices: ['INV-2025-0538'],
      notes: 'Customer promised payment by Friday'
    }
  ];

  const mockCallLogs: CallLog[] = [
    {
      id: '1',
      datetime: '2025-01-07 14:30',
      agent: 'Mohammed Ali',
      type: 'Call',
      outcome: 'Promised Date',
      promiseDate: '2025-01-10',
      promiseAmount: 8500.00,
      notes: 'Customer confirmed payment will be processed on Friday',
      linkedInvoices: ['INV-2025-0542']
    },
    {
      id: '2',
      datetime: '2025-01-05 11:15',
      agent: 'Sarah Ahmed',
      type: 'WhatsApp',
      outcome: 'No Response',
      notes: 'Sent payment reminder, no reply yet',
      linkedInvoices: ['INV-2025-0542', 'INV-2025-0538']
    }
  ];

  const handleToggleMethod = (method: string) => {
    setSelectedMethod(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const handleSaveFollowup = () => {
    console.log('Save follow-up', {
      date: nextFollowupDate,
      time: nextFollowupTime,
      assignedTo,
      priority,
      methods: selectedMethod,
      notes: followupNotes
    });
  };

  const handleAddCallLog = () => {
    console.log('Add call log', {
      type: callLogType,
      outcome: callLogOutcome,
      promiseDate,
      promiseAmount,
      notes: callLogNotes
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-[520px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-black">Collections</h3>
            <p className="text-xs text-gray-500 mt-0.5">{customer.name} • {customer.company}</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {customer.overdueAmount > 0 && (
          <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
            <span className="text-xs text-red-700">Overdue Amount</span>
            <span className="text-sm font-bold text-red-700">₹{customer.overdueAmount.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-1 px-4 overflow-x-auto">
          {[
            { id: 'followups', label: 'Follow-ups' },
            { id: 'calllog', label: 'Call Log' },
            { id: 'reminders', label: 'Reminders' },
            { id: 'disputes', label: 'Disputes' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors relative ${
                activeTab === tab.id ? 'text-[#F59E0B]' : 'text-gray-600 hover:text-black'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]" />}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Follow-ups Tab */}
        {activeTab === 'followups' && (
          <div className="p-4 space-y-4">
            {/* Next Action Panel */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Schedule Next Follow-up</h4>
              
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Date *</label>
                    <input
                      type="date"
                      value={nextFollowupDate}
                      onChange={(e) => setNextFollowupDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Time *</label>
                    <input
                      type="time"
                      value={nextFollowupTime}
                      onChange={(e) => setNextFollowupTime(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Assigned To</label>
                  <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">Select user...</option>
                    <option value="sarah">Sarah Ahmed</option>
                    <option value="mohammed">Mohammed Ali</option>
                    <option value="admin">Admin User</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Priority</label>
                  <div className="flex gap-2 max-sm:flex-wrap">
                    <button
                      onClick={() => setPriority('normal')}
                      className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        priority === 'normal' ? 'bg-[#F59E0B] text-dd-navy' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Normal
                    </button>
                    <button
                      onClick={() => setPriority('urgent')}
                      className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        priority === 'urgent' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Urgent
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Communication Method</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'call', label: 'Call', icon: Phone },
                      { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                      { id: 'email', label: 'Email', icon: Mail },
                      { id: 'visit', label: 'Visit', icon: MapPin }
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => handleToggleMethod(method.id)}
                        className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
                          selectedMethod.includes(method.id)
                            ? 'bg-[#F59E0B] text-dd-navy'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <method.icon className="w-3.5 h-3.5" />
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Notes</label>
                  <textarea
                    value={followupNotes}
                    onChange={(e) => setFollowupNotes(e.target.value)}
                    placeholder="Add notes about this follow-up..."
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <button
                  onClick={handleSaveFollowup}
                  className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
                >
                  Save Follow-up
                </button>
              </div>
            </div>

            {/* Upcoming Follow-ups List */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Upcoming Follow-ups</h4>
              
              <div className="space-y-2">
                {mockFollowUps.map((followup) => (
                  <div key={followup.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">
                          {followup.date} at {followup.time}
                        </div>
                        <div className="text-xs text-gray-500">
                          {followup.assignedTo} • {followup.method}
                        </div>
                      </div>
                      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        followup.status === 'done' ? 'bg-green-100 text-green-700' :
                        followup.status === 'missed' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {followup.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 mb-2">{followup.notes}</div>
                    {followup.linkedInvoices.length > 0 && (
                      <div className="flex items-center gap-1 flex-wrap">
                        {followup.linkedInvoices.map((inv) => (
                          <span key={inv} className="px-2 py-0.5 bg-white border border-gray-200 text-xs text-gray-700 rounded whitespace-nowrap">
                            {inv}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Call Log Tab */}
        {activeTab === 'calllog' && (
          <div className="p-4 space-y-4">
            {/* Add Log Entry Form */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Add Interaction Log</h4>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Interaction Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['call', 'whatsapp', 'email', 'visit'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setCallLogType(type)}
                        className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${
                          callLogType === type ? 'bg-[#F59E0B] text-dd-navy' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Outcome</label>
                  <select
                    value={callLogOutcome}
                    onChange={(e) => setCallLogOutcome(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">Select outcome...</option>
                    <option value="promised">Promised Date</option>
                    <option value="partial">Partial Payment</option>
                    <option value="dispute">Dispute</option>
                    <option value="no-response">No Response</option>
                    <option value="wrong-contact">Wrong Contact</option>
                  </select>
                </div>

                {callLogOutcome === 'promised' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Promise to Pay Date</label>
                      <input
                        type="date"
                        value={promiseDate}
                        onChange={(e) => setPromiseDate(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Amount</label>
                      <input
                        type="number"
                        step="0.01"
                        value={promiseAmount}
                        onChange={(e) => setPromiseAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Notes *</label>
                  <textarea
                    value={callLogNotes}
                    onChange={(e) => setCallLogNotes(e.target.value)}
                    placeholder="Describe the interaction..."
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <button
                  onClick={handleAddCallLog}
                  className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
                >
                  Add Log Entry
                </button>
              </div>
            </div>

            {/* Log History */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Interaction History</h4>
              
              <div className="space-y-2">
                {mockCallLogs.map((log) => (
                  <div key={log.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">{log.datetime}</div>
                        <div className="text-xs text-gray-500">{log.agent} • {log.type}</div>
                      </div>
                      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        log.outcome === 'Promised Date' ? 'bg-green-100 text-green-700' :
                        log.outcome === 'No Response' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {log.outcome}
                      </span>
                    </div>

                    {log.promiseDate && (
                      <div className="mb-2 p-2 bg-green-50 border border-green-200 rounded text-xs">
                        <div className="font-medium text-green-800 mb-0.5">Promise to Pay</div>
                        <div className="text-green-700">
                          {log.promiseDate} • ₹{log.promiseAmount?.toLocaleString()}
                        </div>
                      </div>
                    )}

                    <div className="text-xs text-gray-600 mb-2">{log.notes}</div>
                    
                    {log.linkedInvoices.length > 0 && (
                      <div className="flex items-center gap-1 flex-wrap">
                        {log.linkedInvoices.map((inv) => (
                          <span key={inv} className="px-2 py-0.5 bg-white border border-gray-200 text-xs text-gray-700 rounded whitespace-nowrap">
                            {inv}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reminders Tab */}
        {activeTab === 'reminders' && (
          <div className="p-4 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Schedule Reminder</h4>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Reminder Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option value="payment-due">Payment Due</option>
                    <option value="overdue">Overdue</option>
                    <option value="statement">Statement Send</option>
                    <option value="followup">Follow-up Ping</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Time</label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Channel</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['WhatsApp', 'Email', 'SMS'].map((channel) => (
                      <button
                        key={channel}
                        className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
                      >
                        {channel}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Bell className="w-4 h-4" />
                  Schedule Reminder
                </button>
              </div>
            </div>

            <div className="text-center py-8 text-gray-400 text-sm">
              No reminders scheduled yet
            </div>
          </div>
        )}

        {/* Disputes Tab */}
        {activeTab === 'disputes' && (
          <div className="p-4 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Create Dispute</h4>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Linked Invoice</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option value="">Select invoice...</option>
                    <option value="inv1">INV-2025-0542</option>
                    <option value="inv2">INV-2025-0538</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Reason</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option value="">Select reason...</option>
                    <option value="price">Price Mismatch</option>
                    <option value="missing">Missing Item</option>
                    <option value="delivery">Delivery Issue</option>
                    <option value="tax">Tax Query</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Details</label>
                  <textarea
                    placeholder="Describe the dispute..."
                    rows={4}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <button className="w-full px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Create Dispute
                </button>
              </div>
            </div>

            <div className="text-center py-8 text-gray-400 text-sm">
              No disputes logged
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
