import { useState } from 'react';
import {
  Search,
  Download,
  Filter,
  RefreshCw,
  X,
  Eye,
  Copy,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Calendar,
  User
} from 'lucide-react';

interface ExportHistoryProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

interface ExportRecord {
  id: string;
  time: string;
  name: string;
  type: 'Pack' | 'Register' | 'Accounting' | 'Audit';
  outlets: string[];
  period: string;
  formats: string[];
  status: 'queued' | 'generated' | 'failed';
  generatedBy: string;
  downloads: number;
  fileSize?: string;
  downloadUrls?: { format: string; url: string; size: string }[];
  errorMessage?: string;
  parameters?: any;
}

export default function ExportHistory({ onNavigate, onBack }: ExportHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<ExportRecord | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterOutlet, setFilterOutlet] = useState('all');

  const mockRecords: ExportRecord[] = [
    {
      id: 'EXP-001',
      time: '2025-01-07 14:35:22',
      name: 'Daily Finance Pack',
      type: 'Pack',
      outlets: ['Main Branch'],
      period: '2025-01-07',
      formats: ['Excel', 'PDF'],
      status: 'generated',
      generatedBy: 'Admin',
      downloads: 3,
      fileSize: '2.4 MB',
      downloadUrls: [
        { format: 'Excel', url: '#', size: '1.8 MB' },
        { format: 'PDF', url: '#', size: '0.6 MB' }
      ],
      parameters: {
        outlets: ['Main Branch'],
        dateFrom: '2025-01-07',
        dateTo: '2025-01-07',
        documentScope: 'Posted Only',
        source: 'All Sources'
      }
    },
    {
      id: 'EXP-002',
      time: '2025-01-07 14:30:15',
      name: 'VAT Register',
      type: 'Register',
      outlets: ['All Outlets'],
      period: '2025-01-01 to 2025-01-07',
      formats: ['Excel'],
      status: 'generated',
      generatedBy: 'Sarah Ahmed',
      downloads: 5,
      fileSize: '0.8 MB',
      downloadUrls: [
        { format: 'Excel', url: '#', size: '0.8 MB' }
      ]
    },
    {
      id: 'EXP-003',
      time: '2025-01-07 14:25:45',
      name: 'Customer Aging',
      type: 'Register',
      outlets: ['Main Branch'],
      period: '2025-01-07',
      formats: ['PDF'],
      status: 'failed',
      generatedBy: 'Mohammed Ali',
      downloads: 0,
      errorMessage: 'Database connection timeout while fetching customer records'
    },
    {
      id: 'EXP-004',
      time: '2025-01-07 14:20:30',
      name: 'Sales Register (Line-wise)',
      type: 'Register',
      outlets: ['Main Branch'],
      period: '2025-01-06',
      formats: ['CSV'],
      status: 'generated',
      generatedBy: 'Admin',
      downloads: 1,
      fileSize: '5.2 MB',
      downloadUrls: [
        { format: 'CSV', url: '#', size: '5.2 MB' }
      ]
    },
    {
      id: 'EXP-005',
      time: '2025-01-07 14:15:10',
      name: 'LedgerOne Export',
      type: 'Accounting',
      outlets: ['All Outlets'],
      period: '2025-01-01 to 2025-01-07',
      formats: ['CSV', 'PDF'],
      status: 'generated',
      generatedBy: 'Finance Manager',
      downloads: 2,
      fileSize: '1.5 MB',
      downloadUrls: [
        { format: 'CSV', url: '#', size: '1.2 MB' },
        { format: 'PDF', url: '#', size: '0.3 MB' }
      ]
    },
    {
      id: 'EXP-006',
      time: '2025-01-07 14:10:05',
      name: 'Audit Log (Approvals)',
      type: 'Audit',
      outlets: ['Main Branch'],
      period: '2025-01-01 to 2025-01-07',
      formats: ['Excel'],
      status: 'generated',
      generatedBy: 'Admin',
      downloads: 1,
      fileSize: '0.3 MB',
      downloadUrls: [
        { format: 'Excel', url: '#', size: '0.3 MB' }
      ]
    }
  ];

  const getStatusBadge = (status: ExportRecord['status']) => {
    const styles = {
      'queued': 'bg-blue-100 text-blue-700',
      'generated': 'bg-green-100 text-green-700',
      'failed': 'bg-red-100 text-red-700'
    };

    const icons = {
      'queued': Clock,
      'generated': CheckCircle,
      'failed': XCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase()}
      </span>
    );
  };

  const getTypeBadge = (type: ExportRecord['type']) => {
    const styles = {
      'Pack': 'bg-blue-100 text-blue-700',
      'Register': 'bg-green-100 text-green-700',
      'Accounting': 'bg-purple-100 text-purple-700',
      'Audit': 'bg-orange-100 text-orange-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}>
        {type}
      </span>
    );
  };

  const filteredRecords = mockRecords.filter(record => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!record.name.toLowerCase().includes(query) && 
          !record.id.toLowerCase().includes(query) &&
          !record.generatedBy.toLowerCase().includes(query)) {
        return false;
      }
    }
    if (filterStatus !== 'all' && record.status !== filterStatus) return false;
    if (filterType !== 'all' && record.type !== filterType) return false;
    if (filterOutlet !== 'all' && !record.outlets.includes(filterOutlet)) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Export History</h1>
            <p className="text-sm text-gray-500 mt-1">Audit trail & download history</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exports, ID, user..."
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

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export History Log">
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
                <label className="text-xs text-gray-600 mb-1.5 block">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Statuses</option>
                  <option value="queued">Queued</option>
                  <option value="generated">Generated</option>
                  <option value="failed">Failed</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="all">All Types</option>
                  <option value="Pack">Pack</option>
                  <option value="Register">Register</option>
                  <option value="Accounting">Accounting</option>
                  <option value="Audit">Audit</option>
                </select>
              </div>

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
                <label className="text-xs text-gray-600 mb-1.5 block">Generated By</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All Users</option>
                  <option value="admin">Admin</option>
                  <option value="sarah">Sarah Ahmed</option>
                  <option value="mohammed">Mohammed Ali</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Time</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Export ID</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Export Name</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Type</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Outlet(s)</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Period</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Formats</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Status</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Generated By</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Downloads</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr
                key={record.id}
                onClick={() => setSelectedRecord(record)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <span className="text-xs text-gray-600">{record.time}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-black">{record.id}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-black">{record.name}</span>
                </td>
                <td className="p-3">{getTypeBadge(record.type)}</td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{record.outlets.join(', ')}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{record.period}</span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    {record.formats.map((format) => (
                      <span key={format} className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] font-medium rounded whitespace-nowrap">
                        {format}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-3">{getStatusBadge(record.status)}</td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{record.generatedBy}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-black">{record.downloads}</span>
                </td>
                <td className="p-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    {record.status === 'failed' && (
                      <button
                        onClick={() => console.log('Re-run', record.id)}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                        title="Re-run"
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
                          <Copy className="w-3 h-3" />
                          Duplicate Settings
                        </button>
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <Download className="w-3 h-3" />
                          Download All
                        </button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredRecords.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <div className="text-gray-400">No export records found</div>
          </div>
        )}
      </div>

      {/* Right Drawer - Export Detail */}
      {selectedRecord && (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Export Details</h3>
            <button onClick={() => setSelectedRecord(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Export Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-black mb-0.5">{selectedRecord.name}</div>
                  <div className="text-xs text-gray-500">{selectedRecord.id} • {selectedRecord.time}</div>
                </div>
                {getStatusBadge(selectedRecord.status)}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Type</span>
                  {getTypeBadge(selectedRecord.type)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Period</span>
                  <span className="text-black">{selectedRecord.period}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outlet(s)</span>
                  <span className="text-black">{selectedRecord.outlets.join(', ')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Generated By</span>
                  <span className="text-black">{selectedRecord.generatedBy}</span>
                </div>
                {selectedRecord.fileSize && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Size</span>
                    <span className="font-medium text-black">{selectedRecord.fileSize}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Downloads</span>
                  <span className="font-medium text-black">{selectedRecord.downloads}</span>
                </div>
              </div>
            </div>

            {/* Download Links */}
            {selectedRecord.status === 'generated' && selectedRecord.downloadUrls && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-black mb-3">Download Files</h4>
                <div className="space-y-2">
                  {selectedRecord.downloadUrls.map((file) => (
                    <div key={file.format} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div>
                          <div className="text-sm font-medium text-black">{file.format}</div>
                          <div className="text-xs text-gray-500">{file.size}</div>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded transition-colors flex items-center gap-2 whitespace-nowrap">
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Parameters Used */}
            {selectedRecord.parameters && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-black mb-3">Parameters Used</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Date From</span>
                    <span className="text-black">{selectedRecord.parameters.dateFrom}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Date To</span>
                    <span className="text-black">{selectedRecord.parameters.dateTo}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Document Scope</span>
                    <span className="text-black">{selectedRecord.parameters.documentScope}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Source</span>
                    <span className="text-black">{selectedRecord.parameters.source}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Error Details */}
            {selectedRecord.status === 'failed' && selectedRecord.errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-4 h-4 text-red-600" />
                  <div className="text-sm font-semibold text-red-800">Error Details</div>
                </div>
                <div className="text-xs text-red-700">{selectedRecord.errorMessage}</div>
              </div>
            )}
          </div>

          {/* Actions Footer */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            {selectedRecord.status === 'failed' && (
              <button
                onClick={() => console.log('Re-run export', selectedRecord.id)}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Re-run Export
              </button>
            )}
            
            <button
              onClick={() => onNavigate('export-builder')}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Duplicate Settings
            </button>

            {selectedRecord.status === 'generated' && (
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download All Files
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}