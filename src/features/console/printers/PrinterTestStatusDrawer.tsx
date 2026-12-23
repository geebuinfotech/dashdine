import { X, Circle, RefreshCw } from 'lucide-react';

interface PrinterTestStatusDrawerProps {
  onClose: () => void;
}

export default function PrinterTestStatusDrawer({ onClose }: PrinterTestStatusDrawerProps) {
  const queueJobs = [
    { id: 'job-1', name: 'KOT #1203', status: 'Pending', time: '2s ago' },
    { id: 'job-2', name: 'Receipt #889', status: 'Printed', time: '5s ago' },
    { id: 'job-3', name: 'KOT #1202', status: 'Printed', time: '12s ago' }
  ];

  const logs = [
    { id: 'log-1', message: 'Connected via LAN 192.168.1.25', time: 'Now' },
    { id: 'log-2', message: 'Test print successful', time: '30s ago' },
    { id: 'log-3', message: 'Last error: Paper out', time: '2m ago' },
    { id: 'log-4', message: 'Reconnected automatically', time: '2m ago' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right TestStatus */}
      <div className="relative bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold mb-1">Printer Test & Status</h2>
              <p className="text-sm text-dd-muted">Live diagnostics for selected printer/station.</p>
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
        <div className="p-4 sm:p-6 space-y-6 flex-1 overflow-y-auto">
          {/* Card/SelectTarget */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Select Target</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Printer or Station</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Receipt Front Desk</option>
                  <option>Kitchen Main</option>
                  <option>Bar Printer</option>
                  <option>--- Stations ---</option>
                  <option>Kitchen Station</option>
                  <option>Bar Station</option>
                </select>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Circle className="w-3 h-3 fill-dd-success text-dd-success" />
                    <span className="text-sm text-dd-text font-medium">Online</span>
                  </div>
                  <span className="text-xs text-dd-muted">Last seen: Now</span>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                    <RefreshCw className="w-4 h-4" />
                    Reconnect
                  </button>
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Restart Spool
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card/TestPrint */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Test Print</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Test Receipt
                </button>
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Test KOT
                </button>
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Test X Report
                </button>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Notes (Optional)</label>
                <textarea
                  placeholder="Add any notes about this test print..."
                  rows={3}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Include Logo</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Include QR Code</span>
                </label>
              </div>
            </div>
          </div>

          {/* Card/JobQueue */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-dd-border">
              <h3 className="text-dd-text font-medium">Queue</h3>
            </div>
            <div className="divide-y divide-dd-border">
              {queueJobs.map((job) => (
                <div key={job.id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50">
                  <div>
                    <div className="text-sm text-dd-text font-medium">{job.name}</div>
                    <div className="text-xs text-dd-muted">{job.time}</div>
                  </div>
                  <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                    job.status === 'Printed'
                      ? 'bg-dd-success/10 text-dd-success'
                      : 'bg-dd-warning/10 text-dd-warning'
                  }`}>
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 bg-gray-50 border-t border-dd-border flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                Clear Failed
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                Retry All
              </button>
            </div>
          </div>

          {/* Card/Logs */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-dd-border">
              <h3 className="text-dd-text font-medium">Logs</h3>
            </div>
            <div className="p-4">
              <div className="space-y-2 font-mono text-xs">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-2 bg-gray-50 rounded">
                    <span className="text-dd-muted whitespace-nowrap">{log.time}</span>
                    <span className={`min-w-0 flex-1 ${
                      log.message.includes('error') ? 'text-dd-danger' : 'text-dd-text'
                    }`}>
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
