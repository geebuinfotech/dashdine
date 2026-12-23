import { useState } from 'react';
import { X, Upload } from 'lucide-react';

interface AddEmployeeModalProps {
  onClose: () => void;
}

export default function AddEmployeeModal({ onClose }: AddEmployeeModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState('');
  const [pin, setPin] = useState('');
  const [activeStatus, setActiveStatus] = useState(true);
  const [tipsEligible, setTipsEligible] = useState(false);

  const handleCreate = () => {
    console.log('Creating employee:', {
      firstName,
      lastName,
      employeeId,
      mobile,
      email,
      department,
      role,
      pin,
      activeStatus,
      tipsEligible
    });
    onClose();
  };

  const generatePin = () => {
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
    setPin(randomPin);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddEmployee */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border flex-shrink-0 gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Employee</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Card/BasicInfo */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">Basic Info</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter first name"
                    className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Enter last name"
                    className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Employee ID</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    placeholder="Auto-generate or enter manually"
                    className="flex-1 px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0"
                  />
                  <button
                    onClick={() => setEmployeeId(`EMP-${Math.floor(1000 + Math.random() * 9000)}`)}
                    className="px-4 py-3 bg-dd-info text-white rounded-xl hover:bg-dd-info/90 transition-colors whitespace-nowrap"
                  >
                    Auto
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Mobile</label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+971 50 123 4567"
                    className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Email (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Photo (Optional)</label>
                <div className="border-2 border-dashed border-dd-border rounded-xl p-4 sm:p-6 text-center hover:border-dd-saffron transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-dd-muted mx-auto mb-2" />
                  <p className="text-sm text-dd-muted">Click to upload or drag and drop</p>
                  <p className="text-xs text-dd-muted mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card/WorkAccess */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">Work & Access</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select department</option>
                  <option>Kitchen</option>
                  <option>Service</option>
                  <option>Cashier</option>
                  <option>Admin</option>
                  <option>Management</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select role</option>
                  <option>Waiter</option>
                  <option>Cashier</option>
                  <option>Kitchen Staff</option>
                  <option>Runner</option>
                  <option>Supervisor</option>
                  <option>Manager</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Outlet Access</label>
                <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                  <option>Main Branch</option>
                  <option>Downtown Outlet</option>
                  <option>Mall Outlet</option>
                  <option>Dubai Marina</option>
                </select>
                <p className="text-xs text-dd-muted mt-1">Hold Ctrl/Cmd to select multiple</p>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Shift Eligibility (Optional)</label>
                <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                  <option>Morning Shift</option>
                  <option>Evening Shift</option>
                  <option>Split Shift</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">POS PIN (4-6 digits)</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter PIN"
                    maxLength={6}
                    className="flex-1 px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0"
                  />
                  <button
                    onClick={generatePin}
                    className="px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    Generate
                  </button>
                </div>
              </div>

              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Tips Eligible</span>
                <input
                  type="checkbox"
                  checked={tipsEligible}
                  onChange={(e) => setTipsEligible(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Status */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <label className="flex items-center justify-between">
              <div>
                <span className="text-dd-text font-medium block mb-1">Active Status</span>
                <span className="text-sm text-dd-muted">Employee can login and access POS</span>
              </div>
              <input
                type="checkbox"
                checked={activeStatus}
                onChange={(e) => setActiveStatus(e.target.checked)}
                className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                  before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                  checked:before:translate-x-4"
              />
            </label>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Create Employee
          </button>
        </div>
      </div>
    </div>
  );
}
