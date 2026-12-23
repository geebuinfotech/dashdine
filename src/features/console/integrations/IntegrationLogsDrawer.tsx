import { X, Download, Search, FileText } from 'lucide-react';
import { useState } from 'react';
import IntegrationJobDetailsModal from './IntegrationJobDetailsModal';

interface IntegrationLogsDrawerProps {
  onClose: () => void;
}

export default function IntegrationLogsDrawer({ onClose }: IntegrationLogsDrawerProps) {
  const [showJobDetails, setShowJobDetails] = useState(false);

  const logs = [
    {
      id: 'log-1',
      time: '14:32:15',
      event: 'Order Imported',
      severity: 'info',
      outlet: 'Dubai Marina',
      details: 'Order #TAL-22391'
    },
    {
      id: 'log-2',
      time: '14:28:42',
      event: 'Menu Sync Completed',
      severity: 'success',
      outlet: 'Dubai Marina',
      details: '142 items synced'
    },
    {
      id: 'log-3',
      time: '14:15:08',
      event: 'Order Import Failed',
      severity: 'error',
      outlet: 'Downtown',
      details: '401 Unauthorized'
    },
    {
      id: 'log-4',
      time: '14:12:55',
      event: 'Status Update Sent',
      severity: 'info',
      outlet: 'Dubai Marina',
      details: 'Order #TAL-22387'
    },
    {
      id: 'log-5',
      time: '14:08:33',
      event: 'Webhook Received',
      severity: 'info',
      outlet: 'Mall Outlet',
      details: 'New order notification'
    },
    {
      id: 'log-6',
      time: '13:55:21',
      event: 'Connection Test',
      severity: 'warning',
      outlet: 'All',
      details: 'Slow response (1850ms)'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right Logs */}
      <div className="relative bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Integration Logs</h2>
              <p className="text-sm text-dd-muted">
                Talabat • Last 24 hours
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

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1">
          {/* Card/Filters */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Integration</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Talabat</option>
                  <option>Zomato</option>
                  <option>WhatsApp</option>
                  <option>All Integrations</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Outlet</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All Outlets</option>
                  <option>Dubai Marina</option>
                  <option>Downtown</option>
                  <option>Mall Outlet</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Severity</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All</option>
                  <option>Info</option>
                  <option>Warning</option>
                  <option>Error</option>
                  <option>Success</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Date Range</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Last 24 hours</option>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Custom range</option>
                </select>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search logs..."
                className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>

          {/* Card/LogsTable */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[690px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-24">Time</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Event</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-32">Severity</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-40">Outlet</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Details</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dd-border">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-dd-muted font-mono">{log.time}</td>
                      <td className="px-4 py-3 text-sm text-dd-text font-medium">{log.event}</td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${
                          log.severity === 'success'
                            ? 'bg-dd-success/10 text-dd-success'
                            : log.severity === 'error'
                            ? 'bg-dd-danger/10 text-dd-danger'
                            : log.severity === 'warning'
                            ? 'bg-dd-warning/10 text-dd-warning'
                            : 'bg-dd-info/10 text-dd-info'
                        }`}>
                          {log.severity.charAt(0).toUpperCase() + log.severity.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-dd-text">{log.outlet}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{log.details}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setShowJobDetails(true)}
                          className="text-sm text-dd-saffron hover:underline"
                        >
                          Open
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination or Load More */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-dd-muted">Showing 6 of 248 logs</p>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Load More
            </button>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export Logs
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>

      {/* Modals */}
      {showJobDetails && (
        <IntegrationJobDetailsModal onClose={() => setShowJobDetails(false)} />
      )}
    </div>
  );
}
