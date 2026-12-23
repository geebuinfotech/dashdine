import { useState } from 'react';
import { X } from 'lucide-react';

interface Employee {
  id: string;
  name: string;
  email?: string;
  empId: string;
  role: string;
  outlet: string;
  phone: string;
  status: 'active' | 'inactive' | 'on-leave';
  lastLogin?: string;
  avatar?: string;
}

interface EmployeeProfileDrawerProps {
  employee: Employee;
  onClose: () => void;
}

export default function EmployeeProfileDrawer({ employee, onClose }: EmployeeProfileDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'work-access' | 'compensation' | 'activity'>('profile');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-dd-success/10 text-dd-success';
      case 'inactive': return 'bg-gray-100 text-gray-600';
      case 'on-leave': return 'bg-dd-warning/10 text-dd-warning';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const recentActivity = [
    { date: '28-Dec-2024 14:35', action: 'Discount Applied', value: '10% - AED 45', approvedBy: 'Manager' },
    { date: '28-Dec-2024 12:20', action: 'Order Void', value: 'Order #TA-28-015', approvedBy: 'Supervisor' },
    { date: '27-Dec-2024 19:45', action: 'Cash Declaration', value: 'AED 2,450', approvedBy: 'Self' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right EmployeeProfile */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center font-medium text-xl flex-shrink-0">
              {employee.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
                <h2 className="text-lg text-dd-text font-semibold min-w-0">{employee.name}</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-dd-muted" />
                </button>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(employee.status)}`}>
                  {employee.status.replace('-', ' ')}
                </span>
              </div>
              <p className="text-sm text-dd-muted">{employee.role} • {employee.outlet}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 max-sm:flex-wrap">
            <button className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Edit
            </button>
            <button className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Reset PIN
            </button>
            <button className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-danger hover:bg-dd-danger/5 transition-colors whitespace-nowrap">
              Deactivate
            </button>
          </div>

          {/* Drawer/Tabs */}
          <div className="flex items-center gap-1 border-b border-dd-border -mb-px overflow-x-auto">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'profile'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('work-access')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'work-access'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Work Access
            </button>
            <button
              onClick={() => setActiveTab('compensation')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'compensation'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Compensation
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'activity'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Activity
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1 overflow-y-auto">
          {/* Tab/Profile */}
          {activeTab === 'profile' && (
            <div>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Profile Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Employee ID</span>
                    <span className="text-sm text-dd-text font-mono">{employee.empId}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Full Name</span>
                    <span className="text-sm text-dd-text">{employee.name}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Mobile</span>
                    <span className="text-sm text-dd-text">{employee.phone}</span>
                  </div>
                  {employee.email && (
                    <div className="flex items-center justify-between py-2 border-b border-dd-border">
                      <span className="text-sm text-dd-muted">Email</span>
                      <span className="text-sm text-dd-text">{employee.email}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Join Date</span>
                    <span className="text-sm text-dd-text">15-Jan-2024</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Nationality</span>
                    <span className="text-sm text-dd-text">India</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab/WorkAccess */}
          {activeTab === 'work-access' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Job Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Department</span>
                    <span className="text-sm text-dd-text">Service</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Role</span>
                    <span className="text-sm text-dd-text">{employee.role}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Outlet Access</span>
                    <span className="text-sm text-dd-text">{employee.outlet}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Shift Eligibility</span>
                    <span className="text-sm text-dd-text">Morning, Evening</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">POS Access</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Allowed Terminals</span>
                    <span className="text-sm text-dd-text">All</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">PIN Status</span>
                    <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                      Set
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Permissions</span>
                    <button className="text-sm text-dd-info hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab/Compensation */}
          {activeTab === 'compensation' && (
            <div>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Compensation</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Salary Type</label>
                    <select className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Monthly</option>
                      <option>Hourly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Rate (AED)</label>
                    <input
                      type="number"
                      defaultValue="3500"
                      className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <label className="flex items-center justify-between pt-3 border-t border-dd-border">
                    <span className="text-sm text-dd-text">Tips Eligible</span>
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
            </div>
          )}

          {/* Tab/Activity */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Login Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Last Login</span>
                    <span className="text-sm text-dd-text">{employee.lastLogin}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Device</span>
                    <span className="text-sm text-dd-text">Terminal 1 - Main Branch</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">POS Actions</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[560px]">
                    <thead>
                      <tr className="border-b border-dd-border">
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Date</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Action</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Value</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Approved By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentActivity.map((activity, idx) => (
                        <tr key={idx} className="border-b border-dd-border last:border-0">
                          <td className="py-2 text-xs text-dd-muted">{activity.date}</td>
                          <td className="py-2 text-xs text-dd-text">{activity.action}</td>
                          <td className="py-2 text-xs text-dd-text">{activity.value}</td>
                          <td className="py-2 text-xs text-dd-muted">{activity.approvedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end flex-shrink-0">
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
