import { X, Check } from 'lucide-react';

interface TipsDistributionPreviewDrawerProps {
  onClose: () => void;
}

export default function TipsDistributionPreviewDrawer({ onClose }: TipsDistributionPreviewDrawerProps) {
  const staffDistribution = [
    { name: 'John Doe', role: 'Waiter', hoursPoints: '8h', share: '95.00' },
    { name: 'Sarah Khan', role: 'Waiter', hoursPoints: '8h', share: '95.00' },
    { name: 'Ahmed Ali', role: 'Runner', hoursPoints: '6h', share: '71.25' },
    { name: 'Maria Garcia', role: 'Waiter', hoursPoints: '7h', share: '83.13' },
    { name: 'David Lee', role: 'Kitchen', hoursPoints: '8h', share: '95.00' },
    { name: 'Emma Wilson', role: 'Kitchen', hoursPoints: '6h', share: '71.25' }
  ];

  const totalShare = staffDistribution.reduce((sum, staff) => sum + parseFloat(staff.share), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right TipsPreview */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Tips Distribution Preview</h2>
              <p className="text-sm text-dd-muted">Based on current policy settings (sample data).</p>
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
        <div className="p-4 sm:p-6 space-y-6">
          {/* Card/Summary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Total tips</span>
                <span className="text-lg text-dd-text font-semibold">500 AED</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Eligible staff</span>
                <span className="text-lg text-dd-text font-semibold">6</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Method</span>
                <span className="text-sm text-dd-text">Pooling — Hours</span>
              </div>
            </div>
          </div>

          {/* Card/Inputs */}
          <div className="bg-gray-50 rounded-2xl border border-dd-border p-4">
            <h3 className="text-sm text-dd-text font-medium mb-3">Quick Adjustments</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Sample Total Tips (AED)</label>
                <input
                  type="number"
                  defaultValue="500"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Sample Shift</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Morning Shift</option>
                  <option>Evening Shift</option>
                  <option>Split Shift</option>
                </select>
              </div>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Include Kitchen</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/DistributionTable */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Split Preview</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr className="border-b border-dd-border">
                    <th className="text-left py-3 text-xs text-dd-muted font-medium">Name</th>
                    <th className="text-left py-3 text-xs text-dd-muted font-medium">Role</th>
                    <th className="text-center py-3 text-xs text-dd-muted font-medium">Hours</th>
                    <th className="text-right py-3 text-xs text-dd-muted font-medium">Share (AED)</th>
                  </tr>
                </thead>
                <tbody>
                  {staffDistribution.map((staff, idx) => (
                    <tr key={idx} className="border-b border-dd-border last:border-0">
                      <td className="py-3 text-sm text-dd-text">{staff.name}</td>
                      <td className="py-3 text-sm text-dd-muted">{staff.role}</td>
                      <td className="py-3 text-sm text-dd-text text-center">{staff.hoursPoints}</td>
                      <td className="py-3 text-sm text-dd-text text-right font-medium">{staff.share}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-semibold">
                    <td colSpan={3} className="py-3 text-sm text-dd-text">Total Distributed</td>
                    <td className="py-3 text-sm text-dd-text text-right">{totalShare.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Card/Notes */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
              <p className="text-xs text-dd-text">
                Final values may differ after manager adjustments. This preview uses sample hours and assumes equal hourly rates.
              </p>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Back to Policy
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Looks Good
          </button>
        </div>
      </div>
    </div>
  );
}
