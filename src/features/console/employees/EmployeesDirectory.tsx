import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Upload,
  Download,
  Search,
  Eye,
  Edit,
  Users
} from 'lucide-react';
import AddEmployeeModal from './AddEmployeeModal';
import EmployeeProfileDrawer from './EmployeeProfileDrawer';
import ImportEmployeesModal from './ImportEmployeesModal';
import BulkActionConfirmModal from './BulkActionConfirmModal';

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

interface EmployeesDirectoryProps {
  onBack: () => void;
}

export default function EmployeesDirectory({ onBack }: EmployeesDirectoryProps) {
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const employees: Employee[] = [
    {
      id: '1',
      name: 'Ameen K.',
      email: 'ameen@dashdine.com',
      empId: 'EMP-001',
      role: 'Waiter',
      outlet: 'Dubai Marina',
      phone: '+971 50 123 4567',
      status: 'active',
      lastLogin: '2 hours ago'
    },
    {
      id: '2',
      name: 'Riya P.',
      email: 'riya@dashdine.com',
      empId: 'EMP-002',
      role: 'Cashier',
      outlet: 'Main Branch',
      phone: '+971 50 234 5678',
      status: 'active',
      lastLogin: '5 minutes ago'
    },
    {
      id: '3',
      name: 'Arun S.',
      empId: 'EMP-003',
      role: 'Kitchen Staff',
      outlet: 'Downtown',
      phone: '+971 50 345 6789',
      status: 'inactive',
      lastLogin: '2 days ago'
    },
    {
      id: '4',
      name: 'Sarah Khan',
      email: 'sarah@dashdine.com',
      empId: 'EMP-004',
      role: 'Supervisor',
      outlet: 'Mall Outlet',
      phone: '+971 50 456 7890',
      status: 'active',
      lastLogin: '30 minutes ago'
    },
    {
      id: '5',
      name: 'John Doe',
      empId: 'EMP-005',
      role: 'Manager',
      outlet: 'All Outlets',
      phone: '+971 50 567 8901',
      status: 'on-leave',
      lastLogin: '1 week ago'
    }
  ];

  const handleSelectEmployee = (id: string) => {
    setSelectedEmployees(prev =>
      prev.includes(id) ? prev.filter(empId => empId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(employees.map(emp => emp.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-dd-success/10 text-dd-success';
      case 'inactive': return 'bg-gray-100 text-gray-600';
      case 'on-leave': return 'bg-dd-warning/10 text-dd-warning';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'Manager': 'bg-dd-danger/10 text-dd-danger',
      'Supervisor': 'bg-dd-saffron/10 text-dd-saffron',
      'Waiter': 'bg-dd-info/10 text-dd-info',
      'Cashier': 'bg-dd-teal/10 text-dd-teal',
      'Kitchen Staff': 'bg-purple-500/10 text-purple-600'
    };
    return colors[role] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-dd-muted max-sm:hidden">ServePOS</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">Console</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">People & Access</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Employees</span>
            </div>
          </div>

          {/* Selector/Outlet + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
              <option>Dubai Marina</option>
            </select>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Employee
            </button>
            <button
              onClick={() => setShowImportModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Import
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Export
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Filters */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Search */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Name / Mobile / Emp ID"
                  className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>

            {/* Card/Status */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Status</h3>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium hover:bg-dd-success/20 transition-colors whitespace-nowrap">
                  Active
                </button>
                <button className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors whitespace-nowrap">
                  Inactive
                </button>
                <button className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium hover:bg-dd-warning/20 transition-colors whitespace-nowrap">
                  On Leave
                </button>
              </div>
            </div>

            {/* Card/Type */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Employment Type</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">Full Time</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">Part Time</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">Contractor</span>
                </label>
              </div>
            </div>

            {/* Card/Groups */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Group by</h3>
              
              {/* Department */}
              <div className="mb-4">
                <h4 className="text-xs text-dd-muted mb-2">Department</h4>
                <div className="space-y-1">
                  {['Kitchen', 'Service', 'Cashier', 'Admin'].map((dept) => (
                    <button key={dept} className="w-full text-left px-2 py-1.5 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors">
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-dd-border my-3" />

              {/* Role */}
              <div className="mb-4">
                <h4 className="text-xs text-dd-muted mb-2">Role</h4>
                <div className="space-y-1">
                  {['Waiter', 'Cashier', 'Supervisor', 'Manager'].map((role) => (
                    <button key={role} className="w-full text-left px-2 py-1.5 text-sm text-dd-text hover:bg-gray-50 rounded-lg transition-colors">
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-dd-border my-3" />

              {/* Shift Eligibility */}
              <div>
                <h4 className="text-xs text-dd-muted mb-2">Shift Eligibility</h4>
                <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                  <option>Morning Shift</option>
                  <option>Evening Shift</option>
                  <option>Split Shift</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/DirectoryList */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/DirectoryHeader */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <h2 className="text-lg text-dd-text font-semibold">Employees</h2>
                <span className="text-sm text-dd-muted">128 total</span>
              </div>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="name">Sort by Name</option>
                  <option value="recent">Recent</option>
                  <option value="role">Role</option>
                  <option value="outlet">Outlet</option>
                </select>
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Bulk Actions
                </button>
              </div>
            </div>

            {/* Bulk Bar */}
            {selectedEmployees.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl mb-3 max-2xl:flex-wrap">
                <span className="text-sm text-dd-text font-medium">
                  {selectedEmployees.length} selected
                </span>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Assign Role
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Assign Outlet
                </button>
                <button
                  onClick={() => setShowBulkConfirm(true)}
                  className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Deactivate
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Reset PIN
                </button>
                <button
                  onClick={() => setSelectedEmployees([])}
                  className="ml-auto px-3 py-1.5 text-xs text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Card/EmployeesTable */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="border-b border-dd-border bg-gray-50">
                    <th className="px-4 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedEmployees.length === employees.length}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Employee</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Emp ID</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Role</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Outlet</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Phone</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Status</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Last Login</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-dd-border last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedEmployees.includes(employee.id)}
                          onChange={() => handleSelectEmployee(employee.id)}
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center font-medium text-sm">
                            {employee.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm text-dd-text font-medium">{employee.name}</div>
                            {employee.email && (
                              <div className="text-xs text-dd-muted">{employee.email}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-dd-text font-mono">{employee.empId}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(employee.role)}`}>
                          {employee.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-dd-text">{employee.outlet}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-dd-text">{employee.phone}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(employee.status)}`}>
                          {employee.status.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-dd-muted">{employee.lastLogin}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedEmployee(employee)}
                            className="p-1.5 hover:bg-dd-info/10 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-dd-info" />
                          </button>
                          <button className="p-1.5 hover:bg-dd-saffron/10 rounded-lg transition-colors">
                            <Edit className="w-4 h-4 text-dd-saffron" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4 text-dd-muted" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RightPanel/QuickStats */}
        <aside className="w-full xl:w-80 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Stats */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-dd-success/5 rounded-lg">
                  <span className="text-sm text-dd-muted">Active</span>
                  <span className="text-lg text-dd-success font-semibold">112</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-info/5 rounded-lg">
                  <span className="text-sm text-dd-muted">New This Month</span>
                  <span className="text-lg text-dd-info font-semibold">8</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-saffron/5 rounded-lg">
                  <span className="text-sm text-dd-muted">Last Login Today</span>
                  <span className="text-lg text-dd-saffron font-semibold">45</span>
                </div>
              </div>
            </div>

            {/* Card/Notes */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Notes</h3>
              <p className="text-sm text-dd-muted">
                Select an employee to view details.
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddModal && (
        <AddEmployeeModal onClose={() => setShowAddModal(false)} />
      )}
      {showImportModal && (
        <ImportEmployeesModal onClose={() => setShowImportModal(false)} />
      )}
      {showBulkConfirm && (
        <BulkActionConfirmModal
          action="deactivate"
          selectedCount={selectedEmployees.length}
          onClose={() => setShowBulkConfirm(false)}
        />
      )}
      {selectedEmployee && (
        <EmployeeProfileDrawer
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
}
