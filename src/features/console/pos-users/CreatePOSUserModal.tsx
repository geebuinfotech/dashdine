import { useState } from 'react';
import { X, QrCode } from 'lucide-react';

interface CreatePOSUserModalProps {
  onClose: () => void;
}

export default function CreatePOSUserModal({ onClose }: CreatePOSUserModalProps) {
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [linkedEmployee, setLinkedEmployee] = useState('');
  const [role, setRole] = useState('');
  const [pin, setPin] = useState('');
  const [enablePIN, setEnablePIN] = useState(true);
  const [enableQR, setEnableQR] = useState(false);
  const [enableBio, setEnableBio] = useState(false);
  const [activeStatus, setActiveStatus] = useState(true);
  const [forceChange, setForceChange] = useState(false);

  const handleCreate = () => {
    console.log('Creating POS user:', {
      displayName,
      username,
      mobile,
      linkedEmployee,
      role,
      pin,
      enablePIN,
      enableQR,
      enableBio,
      activeStatus,
      forceChange
    });
    onClose();
  };

  const generatePin = () => {
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
    setPin(randomPin);
  };

  const generateUsername = () => {
    if (displayName) {
      const suggested = displayName.toLowerCase().replace(/\s+/g, '.');
      setUsername(suggested);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal CreateUser */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border flex-shrink-0 gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Create POS User</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Card/Basic */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">User Profile</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  onBlur={generateUsername}
                  placeholder="Enter full name"
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Unique username for login"
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
                <p className="text-xs text-dd-success mt-1">✓ Available</p>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Mobile (Optional)</label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Link to Employee (Optional)</label>
                <select
                  value={linkedEmployee}
                  onChange={(e) => setLinkedEmployee(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select employee</option>
                  <option>Ameen K.</option>
                  <option>Riya P.</option>
                  <option>Arun S.</option>
                  <option>Sarah Khan</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/RoleAccess */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">Role & Access</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select role</option>
                  <option>Cashier</option>
                  <option>Waiter</option>
                  <option>Supervisor</option>
                  <option>Manager</option>
                  <option>Admin</option>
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
                <label className="block text-sm text-dd-muted mb-2">Terminal Access</label>
                <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                  <option>Terminal T1</option>
                  <option>Terminal T2</option>
                  <option>Terminal T3</option>
                  <option>All Terminals</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Service Modes Allowed (Optional)</label>
                <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-16">
                  <option>Dine-In</option>
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Online</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/LoginMethods */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">Login Method</h3>
            <div className="space-y-4">
              {/* Row/PIN */}
              <div className="p-3 bg-white border border-dd-border rounded-xl">
                <label className="flex items-center justify-between mb-3">
                  <span className="text-sm text-dd-text font-medium">Enable PIN Login</span>
                  <input
                    type="checkbox"
                    checked={enablePIN}
                    onChange={(e) => setEnablePIN(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                {enablePIN && (
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="4-6 digit PIN"
                      maxLength={6}
                      className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0"
                    />
                    <button
                      onClick={generatePin}
                      className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Generate
                    </button>
                  </div>
                )}
              </div>

              {/* Row/QR */}
              <div className="p-3 bg-white border border-dd-border rounded-xl">
                <label className="flex items-center justify-between mb-3">
                  <span className="text-sm text-dd-text font-medium">Enable QR Badge Login</span>
                  <input
                    type="checkbox"
                    checked={enableQR}
                    onChange={(e) => setEnableQR(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                {enableQR && (
                  <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    <QrCode className="w-4 h-4" />
                    Generate QR Badge
                  </button>
                )}
              </div>

              {/* Row/Biometric */}
              <div className="p-3 bg-white border border-dd-border rounded-xl">
                <label className="flex items-center justify-between mb-3">
                  <span className="text-sm text-dd-text font-medium">Enable Biometric Login</span>
                  <input
                    type="checkbox"
                    checked={enableBio}
                    onChange={(e) => setEnableBio(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                {enableBio && (
                  <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                    Pair Device
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Card/SecurityDefaults */}
          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-4">Security Defaults</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-dd-text font-medium block mb-1">Active Status</span>
                  <span className="text-xs text-dd-muted">User can login and access POS</span>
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
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-dd-text font-medium block mb-1">Force PIN change on next login</span>
                  <span className="text-xs text-dd-muted">User must set new PIN on first login</span>
                </div>
                <input
                  type="checkbox"
                  checked={forceChange}
                  onChange={(e) => setForceChange(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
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
            Create User
          </button>
        </div>
      </div>
    </div>
  );
}
