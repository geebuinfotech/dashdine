import { X, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface TestConnectionDrawerProps {
  onClose: () => void;
}

export default function TestConnectionDrawer({ onClose }: TestConnectionDrawerProps) {
  const [testStatus, setTestStatus] = useState<'idle' | 'running' | 'success' | 'failed'>('success');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right TestConnection */}
      <div className="relative bg-white h-full w-full max-w-3xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Test Connection</h2>
              <p className="text-sm text-dd-muted">
                Talabat • Outlet: Dubai Marina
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
          {/* Card/TestInputs */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Test Configuration</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Outlet</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Dubai Marina</option>
                  <option>Downtown Outlet</option>
                  <option>Mall Outlet</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Use Sandbox Mode</span>
                  <span className="text-xs text-dd-muted">Test with sandbox environment</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <div className="flex items-center gap-3 max-sm:flex-wrap">
                <button
                  onClick={() => setTestStatus('running')}
                  className="flex-1 px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
                >
                  Run Test
                </button>
                <button className="px-6 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Card/TestResults */}
          {(testStatus === 'success' || testStatus === 'failed') && (
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Results</h3>
              
              <div className="flex items-center gap-3 mb-4">
                {testStatus === 'success' ? (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle className="w-3 h-3" />
                      Success
                    </span>
                    <span className="text-sm text-dd-muted">Latency: 220ms</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                      <XCircle className="w-3 h-3" />
                      Failed
                    </span>
                    <span className="text-sm text-dd-muted">Latency: 1850ms</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <h4 className="text-sm text-dd-muted font-medium mb-2">Checks</h4>
                {testStatus === 'success' ? (
                  <>
                    <div className="flex items-center gap-2 p-3 bg-dd-success/5 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-dd-success" />
                      <span className="text-sm text-dd-text">Auth OK</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-dd-success/5 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-dd-success" />
                      <span className="text-sm text-dd-text">Webhook reachable</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-dd-success/5 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-dd-success" />
                      <span className="text-sm text-dd-text">Menu sync OK</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 p-3 bg-dd-danger/5 rounded-lg">
                      <XCircle className="w-4 h-4 text-dd-danger" />
                      <span className="text-sm text-dd-text">Auth failed</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-dd-muted">Webhook not tested</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-dd-muted">Menu sync not tested</span>
                    </div>
                  </>
                )}
              </div>

              {/* Card/ErrorDetails (conditional) */}
              {testStatus === 'failed' && (
                <div className="bg-dd-danger/5 border border-dd-danger/20 rounded-xl p-4">
                  <h4 className="text-dd-danger font-medium mb-2">401 Unauthorized</h4>
                  <p className="text-sm text-dd-muted mb-3">
                    Check API key / secret. The credentials provided are invalid or expired.
                  </p>
                  <div className="bg-gray-900 rounded-lg p-3 font-mono text-xs text-gray-300">
                    <div className="text-dd-danger">Error: Authentication failed</div>
                    <div className="text-gray-500">at TalabatAPI.authenticate (talabat.js:42)</div>
                    <div className="text-gray-500">Status code: 401</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Card/TestActions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Actions</h3>
            <div className="flex items-center gap-3 max-sm:flex-wrap">
              <button className="flex-1 px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap">
                View Logs
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <RefreshCw className="w-4 h-4" />
                Retry
              </button>
            </div>
          </div>

          {/* Test Information */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h4 className="text-sm text-dd-text font-medium mb-3">What this tests</h4>
            <ul className="space-y-2 text-sm text-dd-muted">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Authentication with provided credentials</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Webhook URL accessibility from integration servers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Menu sync capability (read/write permissions)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Network connectivity and firewall rules</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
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
