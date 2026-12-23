import { useState, useEffect } from 'react';
import { X, RefreshCw, Loader } from 'lucide-react';

interface PairDeviceModalProps {
  onClose: () => void;
}

export default function PairDeviceModal({ onClose }: PairDeviceModalProps) {
  const [pairingCode] = useState('7 4 2 9 1 0');
  const [timeRemaining, setTimeRemaining] = useState(118); // 01:58
  const [isWaiting, setIsWaiting] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal PairDevice */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Pair Device</h2>
              <p className="text-sm text-dd-muted">
                Open DashDine ServePOS on the terminal and enter the code or scan QR.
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
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {/* Panel/PairCode (left) */}
            <div className="space-y-4">
              {/* Card/Code */}
              <div className="bg-white rounded-2xl border-2 border-dd-border p-4 sm:p-6 text-center">
                <h3 className="text-sm text-dd-muted mb-4">Pairing Code</h3>
                <div className="text-5xl font-bold text-dd-navy tracking-[0.5em] mb-4 font-mono">
                  {pairingCode}
                </div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-sm text-dd-muted">Expires in</span>
                  <span className={`text-lg font-bold ${
                    timeRemaining < 30 ? 'text-dd-danger' : 'text-dd-saffron'
                  }`}>
                    {formatTime(timeRemaining)}
                  </span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors mx-auto whitespace-nowrap">
                  <RefreshCw className="w-4 h-4" />
                  Refresh Code
                </button>
              </div>

              {/* Card/SelectOutletTerminal */}
              <div className="bg-white rounded-xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Optional</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Pre-assign to Outlet</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Select after pairing</option>
                      <option>Dubai Marina</option>
                      <option>Downtown Outlet</option>
                      <option>Mall Outlet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Terminal Slot</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Auto-assign</option>
                      <option>T-001 Front POS</option>
                      <option>T-002 Cash POS</option>
                      <option>T-003 Kiosk</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel/QRCode (right) */}
            <div>
              {/* Card/QR */}
              <div className="bg-white rounded-2xl border-2 border-dd-border p-4 sm:p-6 text-center h-full flex flex-col items-center justify-center">
                <h3 className="text-sm text-dd-muted mb-4">Scan QR</h3>
                
                {/* QR/Image - Simulated with grid pattern */}
                <div className="w-64 h-64 bg-white border-4 border-dd-navy p-4 mb-4">
                  <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`${
                          Math.random() > 0.5 ? 'bg-dd-navy' : 'bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-dd-muted">
                  Scan from the device to pair automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Card/WaitingState */}
          {isWaiting && (
            <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4 sm:p-6 text-center">
              <Loader className="w-8 h-8 text-dd-info mx-auto mb-3 animate-spin" />
              <h3 className="text-lg text-dd-text font-medium mb-1">Waiting for device…</h3>
              <p className="text-sm text-dd-muted">
                Make sure the device is on the same network.
              </p>
            </div>
          )}

          {/* Success State (when paired) */}
          {!isWaiting && (
            <div className="bg-dd-success/5 border border-dd-success/20 rounded-xl p-4 sm:p-6 text-center">
              <div className="w-12 h-12 bg-dd-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-6 h-6 bg-dd-success rounded-full" />
              </div>
              <h3 className="text-lg text-dd-text font-medium mb-1">Device Paired Successfully!</h3>
              <p className="text-sm text-dd-muted mb-4">
                iPad Pro • iOS 18.1 • 192.168.1.25
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
              >
                Complete Setup
              </button>
            </div>
          )}
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
