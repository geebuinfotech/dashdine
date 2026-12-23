import { useState } from 'react';
import {
  Search,
  Download,
  Filter,
  RefreshCw,
  X,
  Eye,
  Printer,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  MoreVertical,
  Route,
  Ban,
  Settings,
  Shield
} from 'lucide-react';

interface PrintQueueProps {
  onNavigate: (screen: string) => void;
}

interface PrintJob {
  id: string;
  time: string;
  docType: string;
  docNo: string;
  customer: string;
  outlet: string;
  printer: string;
  copies: number;
  template: string;
  templateVersion: string;
  status: 'queued' | 'sending' | 'printed' | 'failed' | 'cancelled';
  attemptCount: number;
  requestedBy: string;
  isReprint: boolean;
  reprintCount: number;
  reprintReason?: string;
  approvedBy?: string;
  errorMessage?: string;
}

export default function PrintQueue({ onNavigate }: PrintQueueProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<PrintJob | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  const [filterOutlet, setFilterOutlet] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDocType, setFilterDocType] = useState('all');

  const mockJobs: PrintJob[] = [
    {
      id: 'J001',
      time: '2025-01-07 14:35:22',
      docType: 'Invoice',
      docNo: 'INV-2025-0542',
      customer: 'Mohammed Al-Rahman',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 2,
      template: 'Tax Invoice - Main Branch',
      templateVersion: 'v2.1',
      status: 'printed',
      attemptCount: 1,
      requestedBy: 'Sarah Ahmed',
      isReprint: false,
      reprintCount: 0
    },
    {
      id: 'J002',
      time: '2025-01-07 14:34:15',
      docType: 'Receipt',
      docNo: 'RCP-2025-0125',
      customer: 'Walk-in Customer',
      outlet: 'Main Branch',
      printer: 'Thermal Printer 1',
      copies: 1,
      template: 'Thermal Receipt - 80mm',
      templateVersion: 'v1.5',
      status: 'printed',
      attemptCount: 1,
      requestedBy: 'POS Terminal 1',
      isReprint: false,
      reprintCount: 0
    },
    {
      id: 'J003',
      time: '2025-01-07 14:30:45',
      docType: 'Invoice',
      docNo: 'INV-2025-0540',
      customer: 'Ahmed Hassan',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 1,
      template: 'Tax Invoice - Main Branch',
      templateVersion: 'v2.1',
      status: 'failed',
      attemptCount: 2,
      requestedBy: 'Mohammed Ali',
      isReprint: true,
      reprintCount: 1,
      reprintReason: 'Customer requested copy',
      approvedBy: 'Manager',
      errorMessage: 'Printer offline'
    },
    {
      id: 'J004',
      time: '2025-01-07 14:28:30',
      docType: 'Quote',
      docNo: 'QT-2025-0124',
      customer: 'Fatima Ali',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 1,
      template: 'Quotation - Corporate',
      templateVersion: 'v1.0',
      status: 'sending',
      attemptCount: 1,
      requestedBy: 'Sales Rep',
      isReprint: false,
      reprintCount: 0
    },
    {
      id: 'J005',
      time: '2025-01-07 14:25:18',
      docType: 'Pro-forma',
      docNo: 'PF-2025-0025',
      customer: 'Sarah Ahmed',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 2,
      template: 'Pro-forma - Catering',
      templateVersion: 'v0.1',
      status: 'queued',
      attemptCount: 0,
      requestedBy: 'Admin',
      isReprint: false,
      reprintCount: 0
    }
  ];

  const handleToggleJob = (jobId: string) => {
    setSelectedJobs(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const handleSelectAll = () => {
    if (selectedJobs.length === mockJobs.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(mockJobs.map(j => j.id));
    }
  };

  const handleBulkRetry = () => {
    console.log('Retrying jobs:', selectedJobs);
  };

  const handleBulkCancel = () => {
    console.log('Cancelling jobs:', selectedJobs);
  };

  const getStatusBadge = (status: PrintJob['status']) => {
    const styles = {
      'queued': 'bg-blue-100 text-blue-700',
      'sending': 'bg-yellow-100 text-yellow-700',
      'printed': 'bg-green-100 text-green-700',
      'failed': 'bg-red-100 text-red-700',
      'cancelled': 'bg-gray-100 text-gray-600'
    };

    const icons = {
      'queued': Clock,
      'sending': RefreshCw,
      'printed': CheckCircle,
      'failed': XCircle,
      'cancelled': Ban
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase()}
      </span>
    );
  };

  const filteredJobs = mockJobs.filter(job => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!job.docNo.toLowerCase().includes(query) && 
          !job.customer.toLowerCase().includes(query) &&
          !job.id.toLowerCase().includes(query)) {
        return false;
      }
    }
    if (filterOutlet !== 'all' && job.outlet !== filterOutlet) return false;
    if (filterStatus !== 'all' && job.status !== filterStatus) return false;
    if (filterDocType !== 'all' && job.docType !== filterDocType) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Print Queue</h1>
            <p className="text-sm text-gray-500 mt-1">Job management & audit trail</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search doc no, customer, job ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`whitespace-nowrap px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                showFilters ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              Filters
            </button>

            {selectedJobs.length > 0 && (
              <>
                <button
                  onClick={handleBulkRetry}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4" />
                  Bulk Retry ({selectedJobs.length})
                </button>
                <button
                  onClick={handleBulkCancel}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-red-600 hover:border-red-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Ban className="w-4 h-4" />
                  Bulk Cancel
                </button>
              </>
            )}

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export Log">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4">
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Outlet</label>
                <select
                  value={filterOutlet}
                  onChange={(e) => setFilterOutlet(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Outlets</option>
                  <option value="Main Branch">Main Branch</option>
                  <option value="Branch 2">Branch 2</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Statuses</option>
                  <option value="queued">Queued</option>
                  <option value="sending">Sending</option>
                  <option value="printed">Printed</option>
                  <option value="failed">Failed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Doc Type</label>
                <select
                  value={filterDocType}
                  onChange={(e) => setFilterDocType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Types</option>
                  <option value="Invoice">Invoice</option>
                  <option value="Receipt">Receipt</option>
                  <option value="Quote">Quotation</option>
                  <option value="Pro-forma">Pro-forma</option>
                  <option value="Return">Return</option>
                  <option value="Credit Note">Credit Note</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Time Range</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="today">Today</option>
                  <option value="yesterday">Yesterday</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Printer</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All Printers</option>
                  <option value="office1">Office Printer 1</option>
                  <option value="thermal1">Thermal Printer 1</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Queue Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1200px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-center p-3 w-12">
                <input
                  type="checkbox"
                  checked={selectedJobs.length === mockJobs.length}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                />
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Time</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Doc Type</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Doc No</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Customer</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Outlet</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Printer</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">Copies</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Template</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Status</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Attempts</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Requested By</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((job) => (
              <tr
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedJobs.includes(job.id)}
                    onChange={() => handleToggleJob(job.id)}
                    className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                  />
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{job.time}</span>
                </td>
                <td className="p-3">
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">{job.docType}</span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-medium text-black">{job.docNo}</span>
                    {job.isReprint && (
                      <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded whitespace-nowrap">
                        REPRINT #{job.reprintCount}
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{job.customer}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{job.outlet}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{job.printer}</span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-xs font-medium text-black">{job.copies}</span>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs text-black">{job.template}</div>
                    <div className="text-xs text-gray-500">{job.templateVersion}</div>
                  </div>
                </td>
                <td className="p-3">{getStatusBadge(job.status)}</td>
                <td className="p-3 text-center">
                  <span className={`text-xs font-medium ${job.attemptCount > 1 ? 'text-red-600' : 'text-gray-600'}`}>
                    {job.attemptCount}
                  </span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{job.requestedBy}</span>
                </td>
                <td className="p-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    {(job.status === 'failed' || job.status === 'cancelled') && (
                      <button
                        onClick={() => console.log('Retry', job.id)}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                        title="Retry"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                    )}
                    <div className="relative group">
                      <button className="p-1.5 hover:bg-gray-200 rounded transition-colors">
                        <MoreVertical className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                      <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <Route className="w-3 h-3" />
                          Re-route
                        </button>
                        {job.status !== 'cancelled' && (
                          <button className="w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                            <Ban className="w-3 h-3" />
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <Printer className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <div className="text-gray-400">No print jobs found</div>
          </div>
        )}
      </div>

      {/* Right Drawer - Job Detail */}
      {selectedJob && (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Print Job Details</h3>
            <button onClick={() => setSelectedJob(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Job Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-black mb-0.5">Job ID: {selectedJob.id}</div>
                  <div className="text-xs text-gray-500">{selectedJob.time}</div>
                </div>
                {getStatusBadge(selectedJob.status)}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Document</span>
                  <span className="font-medium text-black">{selectedJob.docNo}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Customer</span>
                  <span className="text-black">{selectedJob.customer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Doc Type</span>
                  <span className="text-black">{selectedJob.docType}</span>
                </div>
              </div>
            </div>

            {/* Reprint Info */}
            {selectedJob.isReprint && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-purple-600" />
                  <div className="text-sm font-semibold text-purple-800">Reprint Request</div>
                </div>
                <div className="space-y-2 text-xs text-purple-700">
                  <div className="flex items-center justify-between">
                    <span>Reprint Count</span>
                    <span className="font-medium">#{selectedJob.reprintCount}</span>
                  </div>
                  {selectedJob.reprintReason && (
                    <div>
                      <div className="text-purple-600 mb-0.5">Reason:</div>
                      <div className="font-medium">{selectedJob.reprintReason}</div>
                    </div>
                  )}
                  {selectedJob.approvedBy && (
                    <div className="flex items-center justify-between">
                      <span>Approved By</span>
                      <span className="font-medium">{selectedJob.approvedBy}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Print Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Print Configuration</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Printer</span>
                  <span className="text-black">{selectedJob.printer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Template</span>
                  <span className="text-black">{selectedJob.template}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Template Version</span>
                  <span className="text-black">{selectedJob.templateVersion}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Copies</span>
                  <span className="font-medium text-black">{selectedJob.copies}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outlet</span>
                  <span className="text-black">{selectedJob.outlet}</span>
                </div>
              </div>
            </div>

            {/* Audit Trail */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Audit Trail</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Requested By</span>
                  <span className="text-black">{selectedJob.requestedBy}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Requested At</span>
                  <span className="text-black">{selectedJob.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Attempts</span>
                  <span className={`font-medium ${selectedJob.attemptCount > 1 ? 'text-red-600' : 'text-black'}`}>
                    {selectedJob.attemptCount}
                  </span>
                </div>
              </div>
            </div>

            {/* Error Details */}
            {selectedJob.status === 'failed' && selectedJob.errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <div className="text-sm font-semibold text-red-800">Error Details</div>
                </div>
                <div className="text-xs text-red-700">{selectedJob.errorMessage}</div>
              </div>
            )}
          </div>

          {/* Actions Footer */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            {selectedJob.status === 'failed' && (
              <button
                onClick={() => console.log('Retry job', selectedJob.id)}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Print Job
              </button>
            )}
            
            <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2">
              <Route className="w-4 h-4" />
              Re-route to Different Printer
            </button>

            {selectedJob.status !== 'cancelled' && (
              <button className="w-full px-4 py-2.5 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                <Ban className="w-4 h-4" />
                Cancel Job
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
