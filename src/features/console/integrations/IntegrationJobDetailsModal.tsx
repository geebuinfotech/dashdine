import { X, Download, Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface IntegrationJobDetailsModalProps {
  onClose: () => void;
}

export default function IntegrationJobDetailsModal({ onClose }: IntegrationJobDetailsModalProps) {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'payload', label: 'Payload' },
    { id: 'errors', label: 'Errors' },
    { id: 'logs', label: 'Logs' }
  ];

  const errors = [
    { row: 45, field: 'price', error: 'Invalid number format', suggestion: 'Use decimal format' },
    { row: 102, field: 'item_code', error: 'Duplicate code', suggestion: 'Ensure unique codes' },
    { row: 156, field: 'category', error: 'Category not found', suggestion: 'Create or map category' }
  ];

  const logLines = [
    { timestamp: '2025-01-02 14:32:15', message: 'Job started by webhook trigger' },
    { timestamp: '2025-01-02 14:32:16', message: 'Authenticating with Talabat API' },
    { timestamp: '2025-01-02 14:32:17', message: 'Authentication successful' },
    { timestamp: '2025-01-02 14:32:18', message: 'Fetching menu data from Talabat' },
    { timestamp: '2025-01-02 14:32:22', message: 'Received 142 menu items' },
    { timestamp: '2025-01-02 14:32:23', message: 'Validating menu items' },
    { timestamp: '2025-01-02 14:32:24', message: 'Mapping items to DashDine catalog' },
    { timestamp: '2025-01-02 14:32:28', message: 'Syncing 139 items to database' },
    { timestamp: '2025-01-02 14:32:32', message: 'Sync completed successfully' },
    { timestamp: '2025-01-02 14:32:33', message: 'Job completed' }
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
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
                Menu Sync • JOB-INT-000129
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
                <span className="text-dd-muted">Integration:</span>
                <span className="text-dd-text">Talabat</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Outlet:</span>
                <span className="text-dd-text">Dubai Marina</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Started At:</span>
                <span className="text-dd-text">2025-01-02 14:32:15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Completed At:</span>
                <span className="text-dd-text">2025-01-02 14:32:33</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Duration:</span>
                <span className="text-dd-text">18 seconds</span>
              </div>
              <div className="flex items-center justify-between col-span-2">
                <span className="text-dd-muted">Triggered By:</span>
                <span className="text-dd-text">Webhook</span>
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
                      <div className="text-xl sm:text-2xl text-dd-success font-bold mb-1">139</div>
                      <div className="text-sm text-dd-muted">Created</div>
                    </div>
                    <div className="p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-info font-bold mb-1">3</div>
                      <div className="text-sm text-dd-muted">Updated</div>
                    </div>
                    <div className="p-3 bg-gray-50 border border-dd-border rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-text font-bold mb-1">0</div>
                      <div className="text-sm text-dd-muted">Skipped</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <h3 className="text-dd-text font-medium mb-3">Downloads</h3>
                  <div className="space-y-2">
                    <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                      <span className="text-sm text-dd-text">Download Result Report</span>
                      <Download className="w-4 h-4 text-dd-muted" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                      <span className="text-sm text-dd-text">Download Error File</span>
                      <Download className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Payload */}
            {activeTab === 'payload' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
                    <h3 className="text-dd-text font-medium min-w-0">Request / Response (JSON)</h3>
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0">
                      <Copy className="w-4 h-4 text-dd-muted" />
                    </button>
                  </div>
                  <div className="bg-gray-900 rounded-xl p-4 font-mono text-xs text-gray-300 max-h-96 overflow-y-auto">
                    <div className="text-purple-400">{`{`}</div>
                    <div className="pl-4">
                      <div><span className="text-blue-400">"integration"</span>: <span className="text-green-400">"talabat"</span>,</div>
                      <div><span className="text-blue-400">"outlet"</span>: <span className="text-green-400">"dubai-marina"</span>,</div>
                      <div><span className="text-blue-400">"type"</span>: <span className="text-green-400">"menu-sync"</span>,</div>
                      <div><span className="text-blue-400">"timestamp"</span>: <span className="text-green-400">"2025-01-02T14:32:15Z"</span>,</div>
                      <div><span className="text-blue-400">"items"</span>: [</div>
                      <div className="pl-4">
                        <div className="text-purple-400">{`{`}</div>
                        <div className="pl-4">
                          <div><span className="text-blue-400">"item_code"</span>: <span className="text-green-400">"ITEM-001"</span>,</div>
                          <div><span className="text-blue-400">"name"</span>: <span className="text-green-400">"Margherita Pizza"</span>,</div>
                          <div><span className="text-blue-400">"price"</span>: <span className="text-yellow-400">12.99</span>,</div>
                          <div><span className="text-blue-400">"category"</span>: <span className="text-green-400">"Pizza"</span></div>
                        </div>
                        <div className="text-purple-400">{`}`}</div>
                      </div>
                      <div>]</div>
                    </div>
                    <div className="text-purple-400">{`}`}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab/Errors */}
            {activeTab === 'errors' && (
              <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Row #</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Field</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Error</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Suggestion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {errors.map((error, idx) => (
                      <tr key={idx} className="bg-dd-danger/5">
                        <td className="px-4 py-3 text-sm text-dd-text">Row {error.row}</td>
                        <td className="px-4 py-3 text-sm text-dd-text font-mono">{error.field}</td>
                        <td className="px-4 py-3 text-sm text-dd-danger">{error.error}</td>
                        <td className="px-4 py-3 text-sm text-dd-muted">{error.suggestion}</td>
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
                  {logLines.map((log, idx) => (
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
              Retry Job
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Copy className="w-4 h-4" />
              Copy Error ID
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
