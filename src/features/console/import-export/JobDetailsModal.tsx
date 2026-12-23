import { useState } from 'react';
import { X, Download, CheckCircle, AlertTriangle } from 'lucide-react';

interface JobDetailsModalProps {
  onClose: () => void;
}

export default function JobDetailsModal({ onClose }: JobDetailsModalProps) {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'changes', label: 'Changes' },
    { id: 'issues', label: 'Issues' },
    { id: 'logs', label: 'Logs' }
  ];

  const changes = [
    { entity: 'Menu Items', created: 142, updated: 28, deleted: 0 },
    { entity: 'Categories', created: 5, updated: 2, deleted: 0 },
    { entity: 'Modifiers', created: 18, updated: 4, deleted: 1 }
  ];

  const issues = [
    { row: 45, column: 'Price', issue: 'Invalid number format', severity: 'error' },
    { row: 102, column: 'ItemCode', issue: 'Duplicate code', severity: 'error' },
    { row: 89, column: 'Description', issue: 'Exceeds 500 characters', severity: 'warning' }
  ];

  const logs = [
    { timestamp: '2025-01-02 14:32:15', message: 'Job started by admin@dashdine.com' },
    { timestamp: '2025-01-02 14:32:16', message: 'File uploaded: menu_items.xlsx (2,010 rows)' },
    { timestamp: '2025-01-02 14:32:17', message: 'Column mapping validated' },
    { timestamp: '2025-01-02 14:32:18', message: 'Data validation started' },
    { timestamp: '2025-01-02 14:32:22', message: 'Validation complete: 1,990 valid, 12 errors, 8 warnings' },
    { timestamp: '2025-01-02 14:32:23', message: 'Import started (append mode)' },
    { timestamp: '2025-01-02 14:32:45', message: 'Imported 1,842 rows successfully' },
    { timestamp: '2025-01-02 14:32:46', message: 'Skipped 148 rows with errors' },
    { timestamp: '2025-01-02 14:32:47', message: 'Job completed successfully' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal JobDetails */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Job Details</h2>
              <p className="text-sm text-dd-muted">
                Import Menu Items • JOB-2025-1209-0012
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Card/Meta */}
          <div className="p-4 sm:p-6 border-b border-dd-border">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Status:</span>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-dd-success" />
                  <span className="text-dd-success font-medium">Success</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Started At:</span>
                <span className="text-dd-text">2025-01-02 14:32:15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Completed At:</span>
                <span className="text-dd-text">2025-01-02 14:32:47</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Duration:</span>
                <span className="text-dd-text">32 seconds</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Performed By:</span>
                <span className="text-dd-text">admin@dashdine.com</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Scope:</span>
                <span className="text-dd-text">Dubai Marina</span>
              </div>
              <div className="flex items-center justify-between col-span-2">
                <span className="text-dd-muted">File Name:</span>
                <span className="text-dd-text">menu_items.xlsx</span>
              </div>
            </div>
          </div>

          {/* Tabs/Job */}
          <div className="border-b border-dd-border px-4 sm:px-6">
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-all relative ${
                    activeTab === tab.id
                      ? 'text-dd-saffron'
                      : 'text-dd-muted hover:text-dd-text'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dd-saffron" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-4 sm:p-6">
            {/* Tab/Summary */}
            {activeTab === 'summary' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-3">Counts</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 bg-dd-success/5 border border-dd-success/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-success font-bold mb-1">1,842</div>
                      <div className="text-sm text-dd-muted">Imported</div>
                    </div>
                    <div className="p-3 bg-gray-50 border border-dd-border rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-text font-bold mb-1">148</div>
                      <div className="text-sm text-dd-muted">Skipped</div>
                    </div>
                    <div className="p-3 bg-dd-danger/5 border border-dd-danger/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-danger font-bold mb-1">12</div>
                      <div className="text-sm text-dd-muted">Errors</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-3">Downloads</h3>
                  <div className="space-y-2">
                    <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                      <span className="text-sm text-dd-text">Download Result File</span>
                      <Download className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                      <span className="text-sm text-dd-text">Download Error File</span>
                      <Download className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                      <span className="text-sm text-dd-text">Download Mapping</span>
                      <Download className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Changes */}
            {activeTab === 'changes' && (
              <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Entity</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Created</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Updated</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Deleted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {changes.map((change, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm text-dd-text font-medium">{change.entity}</td>
                        <td className="px-4 py-3 text-sm text-dd-success font-medium">{change.created}</td>
                        <td className="px-4 py-3 text-sm text-dd-info font-medium">{change.updated}</td>
                        <td className="px-4 py-3 text-sm text-dd-danger font-medium">{change.deleted}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab/Issues */}
            {activeTab === 'issues' && (
              <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Row #</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Column</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Issue</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Severity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {issues.map((issue, idx) => (
                      <tr key={idx} className={issue.severity === 'error' ? 'bg-dd-danger/5' : 'bg-dd-warning/5'}>
                        <td className="px-4 py-3 text-sm text-dd-text">Row {issue.row}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{issue.column}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{issue.issue}</td>
                        <td className="px-4 py-3">
                          <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${
                            issue.severity === 'error'
                              ? 'bg-dd-danger/10 text-dd-danger'
                              : 'bg-dd-warning/10 text-dd-warning'
                          }`}>
                            {issue.severity === 'error' ? 'Error' : 'Warning'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab/Logs */}
            {activeTab === 'logs' && (
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Log Viewer</h3>
                <div className="bg-gray-900 rounded-xl p-4 font-mono text-xs max-h-96 overflow-y-auto">
                  {logs.map((log, idx) => (
                    <div key={idx} className="text-gray-300 mb-1">
                      <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                      <span>{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Re-run Job
            </button>
            <button
              disabled
              className="px-4 py-2 bg-gray-300 text-gray-500 rounded-xl cursor-not-allowed whitespace-nowrap"
            >
              Rollback
            </button>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
