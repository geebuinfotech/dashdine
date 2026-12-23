import { useState } from 'react';
import {
  ChevronRight,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  DollarSign,
  FileText,
  Calendar,
  TrendingUp,
  Settings,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Edit,
  Eye,
  Mail,
  Phone,
  MapPin,
  Building2,
  Briefcase,
  CreditCard,
  FileCheck,
  UserCheck,
  UserX,
  AlertTriangle,
  ChevronLeft,
  ChevronDown,
  MoreVertical,
  Save,
  X,
  Bell,
  ClipboardList,
  Activity,
  BarChart3,
  TrendingDown,
  Timer,
  Shield,
  Target,
  Send,
  Printer,
  LayoutGrid,
  Home,
  Wallet,
  CalendarClock,
  CalendarDays,
  Plane,
  ClipboardCheck,
  ShoppingBag,
  TrendingDownIcon,
  GitBranch,
  Award,
  BookOpen,
  Lock,
  History,
  Receipt,
  Banknote,
  PiggyBank,
  Ticket,
  BadgeCheck,
  Building,
  Utensils,
  ChefHat,
  Wine,
  Bike,
  ShieldAlert,
  Copy,
  ArrowRight,
  RefreshCw,
  HandCoins,
  Calculator,
  CircleDollarSign
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface StaffSuiteProps {
  onBack: () => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // People
  | 'employees' | 'employee-profile' | 'roles-permissions' | 'departments' | 'documents'
  // Time & Attendance
  | 'shifts-rosters' | 'attendance' | 'leave-holidays' | 'overtime-approvals'
  // Payroll
  | 'payroll-runs' | 'salary-structure' | 'tips-service-charge' | 'advances-loans' | 'payslips'
  // Operations
  | 'outlet-staffing' | 'tasks-checklists' | 'disciplinary'
  // Reports
  | 'reports-attendance' | 'reports-ot' | 'reports-payroll' | 'reports-tips' | 'reports-turnover'
  // Controls
  | 'approvals' | 'audit-log' | 'settings';

interface Employee {
  id: string;
  name: string;
  empId: string;
  photo?: string;
  outlet: string;
  outlets?: string[];
  department: string;
  designation: string;
  jobRole: string;
  employeeType: 'Full-time' | 'Part-time' | 'Daily Wage' | 'Contractor';
  payType: 'Monthly Salary' | 'Hourly Wage' | 'Mixed';
  basicSalary?: number;
  hourlyRate?: number;
  status: 'Active' | 'Probation' | 'On Leave' | 'Inactive';
  phone: string;
  email: string;
  joinDate: string;
  docsExpiring?: boolean;
  lastAttendance?: string;
  skills?: string[];
  bankAccount?: string;
  emergencyContact?: string;
}

interface Shift {
  id: string;
  employeeName: string;
  role: string;
  time: string;
  station: string;
  status: 'On Time' | 'Late' | 'Absent' | 'Scheduled' | 'On Duty';
  clockIn?: string;
  clockOut?: string;
}

interface LeaveRequest {
  id: string;
  employeeName: string;
  leaveType: 'Annual' | 'Sick' | 'Unpaid' | 'Emergency';
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface OvertimeRequest {
  id: string;
  employeeName: string;
  date: string;
  hours: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  approvedBy?: string;
}

const statusColors = {
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'Probation': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'On Leave': 'bg-blue-100 text-blue-700 border-blue-300',
  'Inactive': 'bg-gray-100 text-gray-700 border-gray-300'
};

const departmentIcons = {
  'Kitchen': ChefHat,
  'Service': Utensils,
  'Bar': Wine,
  'Delivery': Bike,
  'Admin': Briefcase
};

export default function StaffSuite({ onBack }: StaffSuiteProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [activeTab, setActiveTab] = useState<'overview' | 'job' | 'attendance' | 'payroll' | 'tips' | 'documents' | 'loans' | 'audit'>('overview');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);

  // Mock data
  const employees: Employee[] = [
    {
      id: '1',
      name: 'Ahmed Hassan',
      empId: 'EMP-001',
      outlet: 'Downtown Branch',
      outlets: ['Downtown Branch'],
      department: 'Service',
      designation: 'Senior Waiter',
      jobRole: 'POS Waiter',
      employeeType: 'Full-time',
      payType: 'Hourly Wage',
      hourlyRate: 35,
      status: 'Active',
      phone: '+971-50-123-4567',
      email: 'ahmed.h@restaurant.com',
      joinDate: '2024-01-15',
      docsExpiring: false,
      skills: ['POS', 'Fine Dining', 'Wine Service'],
      bankAccount: 'AE070331234567890123456'
    },
    {
      id: '2',
      name: 'Sarah Mohammed',
      empId: 'EMP-012',
      outlet: 'Mall Branch',
      outlets: ['Mall Branch', 'Downtown Branch'],
      department: 'Kitchen',
      designation: 'Chef de Partie',
      jobRole: 'Hot Kitchen Station',
      employeeType: 'Full-time',
      payType: 'Monthly Salary',
      basicSalary: 6500,
      status: 'Active',
      phone: '+971-50-234-5678',
      email: 'sarah.m@restaurant.com',
      joinDate: '2023-06-01',
      docsExpiring: true,
      skills: ['Grill', 'Pasta', 'Food Safety Certified'],
      bankAccount: 'AE070331234567890123457'
    },
    {
      id: '3',
      name: 'Omar Ali',
      empId: 'EMP-024',
      outlet: 'Downtown Branch',
      outlets: ['Downtown Branch'],
      department: 'Service',
      designation: 'Cashier',
      jobRole: 'POS Cashier',
      employeeType: 'Probation',
      payType: 'Hourly Wage',
      hourlyRate: 28,
      status: 'Probation',
      phone: '+971-50-345-6789',
      email: 'omar.a@restaurant.com',
      joinDate: '2025-11-01',
      docsExpiring: false,
      skills: ['POS', 'Cash Handling'],
      bankAccount: 'AE070331234567890123458'
    },
    {
      id: '4',
      name: 'Fatima Ahmed',
      empId: 'EMP-035',
      outlet: 'Airport Branch',
      outlets: ['Airport Branch'],
      department: 'Service',
      designation: 'Hostess',
      jobRole: 'Front Desk',
      employeeType: 'Part-time',
      payType: 'Hourly Wage',
      hourlyRate: 30,
      status: 'On Leave',
      phone: '+971-50-456-7890',
      email: 'fatima.a@restaurant.com',
      joinDate: '2024-08-12',
      docsExpiring: false,
      skills: ['Customer Service', 'Reservations'],
      bankAccount: 'AE070331234567890123459'
    },
    {
      id: '5',
      name: 'Khalid Rahman',
      empId: 'EMP-008',
      outlet: 'Downtown Branch',
      outlets: ['Downtown Branch', 'Mall Branch'],
      department: 'Kitchen',
      designation: 'Head Chef',
      jobRole: 'Kitchen Manager',
      employeeType: 'Full-time',
      payType: 'Monthly Salary',
      basicSalary: 9500,
      status: 'Active',
      phone: '+971-50-567-8901',
      email: 'khalid.r@restaurant.com',
      joinDate: '2022-03-10',
      docsExpiring: false,
      skills: ['Leadership', 'Menu Planning', 'HACCP Certified'],
      bankAccount: 'AE070331234567890123460'
    }
  ];

  const todayShifts: Shift[] = [
    { id: '1', employeeName: 'Ahmed Hassan', role: 'Sr. Waiter', time: '09:00 - 17:00', station: 'Section A', status: 'On Duty', clockIn: '09:02' },
    { id: '2', employeeName: 'Sarah Mohammed', role: 'Chef', time: '08:00 - 16:00', station: 'Hot Kitchen', status: 'On Duty', clockIn: '08:00' },
    { id: '3', employeeName: 'Omar Ali', role: 'Cashier', time: '10:00 - 18:00', station: 'POS 1', status: 'Late', clockIn: '10:18' },
    { id: '4', employeeName: 'Khalid Rahman', role: 'Head Chef', time: '07:00 - 15:00', station: 'Kitchen', status: 'On Duty', clockIn: '06:55' },
    { id: '5', employeeName: 'Mariam Salem', role: 'Waiter', time: '11:00 - 19:00', station: 'Section B', status: 'Scheduled' }
  ];

  const leaveRequests: LeaveRequest[] = [
    { id: '1', employeeName: 'Fatima Ahmed', leaveType: 'Annual', fromDate: '2026-01-20', toDate: '2026-01-22', days: 3, reason: 'Family visit', status: 'Pending' },
    { id: '2', employeeName: 'Mohammed Ali', leaveType: 'Sick', fromDate: '2026-01-18', toDate: '2026-01-18', days: 1, reason: 'Medical appointment', status: 'Pending' }
  ];

  const overtimeRequests: OvertimeRequest[] = [
    { id: '1', employeeName: 'Ahmed Hassan', date: '2026-01-16', hours: 3, reason: 'Rush hour - wedding party', status: 'Pending' },
    { id: '2', employeeName: 'Sarah Mohammed', date: '2026-01-15', hours: 2, reason: 'Staff shortage', status: 'Approved', approvedBy: 'Manager' }
  ];

  const handleViewEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setCurrentScreen('employee-profile');
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedEmployee(null);
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="StaffSuite" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* StaffSuite Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#A855F7] rounded-xl">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">StaffSuite</h2>
            <p className="text-xs text-gray-600">HR & Payroll</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Dashboard Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Dashboard</div>
          <button
            onClick={() => navigateToScreen('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'overview' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">12</span>
          </button>
        </div>

        {/* People Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">People</div>
          <button
            onClick={() => navigateToScreen('employees')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'employees' || currentScreen === 'employee-profile' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Employees</span>
          </button>
          <button
            onClick={() => navigateToScreen('roles-permissions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'roles-permissions' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Roles & Permissions</span>
          </button>
          <button
            onClick={() => navigateToScreen('departments')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'departments' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span className="text-sm font-medium">Departments</span>
          </button>
          <button
            onClick={() => navigateToScreen('documents')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'documents' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Documents</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-orange-100 text-orange-700 rounded-full whitespace-nowrap">8</span>
          </button>
        </div>

        {/* Time & Attendance Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Time & Attendance</div>
          <button
            onClick={() => navigateToScreen('shifts-rosters')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'shifts-rosters' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span className="text-sm font-medium">Shifts & Rosters</span>
          </button>
          <button
            onClick={() => navigateToScreen('attendance')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'attendance' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Attendance</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">7</span>
          </button>
          <button
            onClick={() => navigateToScreen('leave-holidays')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'leave-holidays' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Plane className="w-4 h-4" />
            <span className="text-sm font-medium">Leave & Holidays</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">2</span>
          </button>
          <button
            onClick={() => navigateToScreen('overtime-approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'overtime-approvals' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Timer className="w-4 h-4" />
            <span className="text-sm font-medium">Overtime Approvals</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-purple-100 text-purple-700 rounded-full whitespace-nowrap">5</span>
          </button>
        </div>

        {/* Payroll Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Payroll</div>
          <button
            onClick={() => navigateToScreen('payroll-runs')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'payroll-runs' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span className="text-sm font-medium">Payroll Runs</span>
          </button>
          <button
            onClick={() => navigateToScreen('salary-structure')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'salary-structure' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-medium">Salary Structure</span>
          </button>
          <button
            onClick={() => navigateToScreen('tips-service-charge')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'tips-service-charge' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <HandCoins className="w-4 h-4" />
            <span className="text-sm font-medium">Tips & Service Charge</span>
          </button>
          <button
            onClick={() => navigateToScreen('advances-loans')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'advances-loans' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <PiggyBank className="w-4 h-4" />
            <span className="text-sm font-medium">Advances / Loans</span>
          </button>
          <button
            onClick={() => navigateToScreen('payslips')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'payslips' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span className="text-sm font-medium">Payslips</span>
          </button>
        </div>

        {/* Operations Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Operations</div>
          <button
            onClick={() => navigateToScreen('outlet-staffing')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'outlet-staffing' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Building className="w-4 h-4" />
            <span className="text-sm font-medium">Outlet Staffing Plan</span>
          </button>
          <button
            onClick={() => navigateToScreen('tasks-checklists')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'tasks-checklists' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Tasks & Checklists</span>
          </button>
          <button
            onClick={() => navigateToScreen('disciplinary')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'disciplinary' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="text-sm font-medium">Disciplinary</span>
          </button>
        </div>

        {/* Reports Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Reports</div>
          <button
            onClick={() => navigateToScreen('reports-attendance')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-attendance' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Attendance Report</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-ot')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-ot' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-sm font-medium">OT Report</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-payroll')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-payroll' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <CircleDollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Payroll Summary</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-tips')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-tips' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span className="text-sm font-medium">Tips Report</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-turnover')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-turnover' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm font-medium">Turnover Report</span>
          </button>
        </div>

        {/* Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Controls</div>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded-full whitespace-nowrap">3</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#A855F7] text-white shadow-md' : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </AppSidebar>
  );

  // OVERVIEW DASHBOARD SCREEN
  if (currentScreen === 'overview') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">StaffSuite Overview</h1>
                <p className="text-xs text-gray-600">Today - Saturday, Jan 17, 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <select 
                value={selectedOutlet}
                onChange={(e) => setSelectedOutlet(e.target.value)}
                className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] bg-white"
              >
                <option value="all">All Outlets</option>
                <option value="downtown">Downtown Branch</option>
                <option value="mall">Mall Branch</option>
                <option value="airport">Airport Branch</option>
              </select>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Run Payroll
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Calendar className="w-4 h-4 inline mr-1" />
                Publish Roster
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* KPI Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">24</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">On-duty now</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">High</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">3</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Late arrivals</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">7</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Missing punches</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Timer className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">5</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">OT pending</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <HandCoins className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">AED 2.4K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Tips pending</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <FileCheck className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">12</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Docs expiring</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Today's Roster */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-700" />
                    Today's Roster
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('shifts-rosters')}
                    className="text-sm font-bold text-[#A855F7] hover:text-[#9333EA]"
                  >
                    View Full Roster →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '340px' }}>
                  <table className="w-full min-w-[575px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Employee</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Role</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Shift Time</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Clock In</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {todayShifts.map((shift) => (
                        <tr key={shift.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-semibold text-black">{shift.employeeName}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{shift.role}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{shift.time}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{shift.clockIn || '-'}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full ${
                              shift.status === 'On Duty' ? 'bg-green-100 text-green-700' :
                              shift.status === 'On Time' ? 'bg-green-100 text-green-700' :
                              shift.status === 'Late' ? 'bg-red-100 text-red-700' :
                              shift.status === 'Absent' ? 'bg-gray-100 text-gray-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {shift.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Attendance Exceptions Queue */}
              <div className="xl:col-span-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    Exceptions Queue
                  </h3>
                  <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">
                    15 pending
                  </span>
                </div>
                <div className="p-5 space-y-3" style={{ height: '340px', overflowY: 'auto' }}>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black">Ahmed Hassan</div>
                        <div className="text-xs text-gray-600">Missing punch OUT - Jan 16</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded whitespace-nowrap">Critical</span>
                    </div>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg whitespace-nowrap">
                        Approve
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        View
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black">Omar Ali</div>
                        <div className="text-xs text-gray-600">Late arrival - 18 minutes</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded whitespace-nowrap">Review</span>
                    </div>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg whitespace-nowrap">
                        Approve
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        View
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black">Sarah Mohammed</div>
                        <div className="text-xs text-gray-600">OT request - 3 hours</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded whitespace-nowrap">Pending</span>
                    </div>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg whitespace-nowrap">
                        Approve
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payroll Status + Outlet Staffing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-[#A855F7]" />
                  Payroll Status
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Last Run</span>
                    <span className="text-sm font-bold text-black">Dec 31, 2025</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Next Run</span>
                    <span className="text-sm font-bold text-[#A855F7]">Jan 31, 2026</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Draft Changes</span>
                    <span className="px-2.5 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">8 pending</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Approvals Required</span>
                    <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">3 items</span>
                  </div>
                  <button 
                    onClick={() => navigateToScreen('payroll-runs')}
                    className="w-full mt-4 px-4 py-2.5 text-sm font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg transition-colors"
                  >
                    Start Payroll Run
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Outlet Staffing Plan
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Planned</span>
                      <span className="text-sm font-bold text-black">32 staff</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Scheduled</span>
                      <span className="text-sm font-bold text-black">28 staff</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#A855F7]" style={{ width: '87.5%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Present</span>
                      <span className="text-sm font-bold text-green-600">24 staff</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Variance</span>
                      <span className="text-sm font-bold text-red-600">-4 understaffed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPLOYEES LIST SCREEN
  if (currentScreen === 'employees') {
    const filteredEmployees = employees.filter(emp => 
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.empId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.phone.includes(searchQuery) ||
      emp.designation.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Employees</h1>
                <p className="text-xs text-gray-600">{employees.length} total staff members</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, ID, role..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] w-full sm:w-80"
                />
              </div>
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New Employee
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Import
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* KPI Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
              <div className="px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-700">{employees.filter(e => e.status === 'Active').length}</div>
                <div className="text-xs font-semibold text-green-600 uppercase">Active</div>
              </div>
              <div className="px-4 py-3 bg-yellow-50 border-2 border-yellow-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-yellow-700">{employees.filter(e => e.status === 'Probation').length}</div>
                <div className="text-xs font-semibold text-yellow-600 uppercase">Probation</div>
              </div>
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-700">{employees.filter(e => e.status === 'On Leave').length}</div>
                <div className="text-xs font-semibold text-blue-600 uppercase">On Leave</div>
              </div>
              <div className="px-4 py-3 bg-orange-50 border-2 border-orange-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-orange-700">{employees.filter(e => e.docsExpiring).length}</div>
                <div className="text-xs font-semibold text-orange-600 uppercase">Visa Expiring</div>
              </div>
              <div className="px-4 py-3 bg-red-50 border-2 border-red-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-700">0</div>
                <div className="text-xs font-semibold text-red-600 uppercase">Missing Docs</div>
              </div>
              <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-gray-700">{employees.filter(e => e.status === 'Inactive').length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase">Inactive</div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] bg-white">
                  <option>All Outlets</option>
                  <option>Downtown Branch</option>
                  <option>Mall Branch</option>
                  <option>Airport Branch</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] bg-white">
                  <option>All Departments</option>
                  <option>Kitchen</option>
                  <option>Service</option>
                  <option>Bar</option>
                  <option>Delivery</option>
                  <option>Admin</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] bg-white">
                  <option>All Employee Types</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Daily Wage</option>
                  <option>Contractor</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A855F7] bg-white">
                  <option>All Pay Types</option>
                  <option>Monthly Salary</option>
                  <option>Hourly Wage</option>
                  <option>Mixed</option>
                </select>
              </div>
            </div>

            {/* Employees Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Employee</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Emp ID</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Outlet</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Department</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Designation</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Type</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Pay</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredEmployees.map((emp) => {
                      const DeptIcon = departmentIcons[emp.department as keyof typeof departmentIcons] || Briefcase;
                      return (
                        <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-[#A855F7]">
                                  {emp.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-bold text-black">{emp.name}</div>
                                <div className="text-xs text-gray-600">{emp.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm font-semibold text-gray-700">{emp.empId}</td>
                          <td className="px-4 py-4 text-sm text-gray-700">{emp.outlet}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <DeptIcon className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-700">{emp.department}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm font-semibold text-black">{emp.designation}</td>
                          <td className="px-4 py-4 text-xs text-gray-600">{emp.employeeType}</td>
                          <td className="px-4 py-4">
                            <div className="text-xs">
                              <div className="font-semibold text-black">{emp.payType}</div>
                              <div className="text-gray-600">
                                {emp.hourlyRate && `AED ${emp.hourlyRate}/hr`}
                                {emp.basicSalary && `AED ${emp.basicSalary}/mo`}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[emp.status]}`}>
                              {emp.status}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button 
                                onClick={() => handleViewEmployee(emp)}
                                className="p-1.5 hover:bg-purple-50 rounded-lg transition-colors group"
                                title="View Profile"
                              >
                                <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#A855F7]" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Edit">
                                <Edit className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPLOYEE PROFILE SCREEN
  if (currentScreen === 'employee-profile' && selectedEmployee) {

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('employees')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-[#A855F7]">
                    {selectedEmployee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedEmployee.name}</h1>
                  <p className="text-xs text-gray-600">{selectedEmployee.empId} • {selectedEmployee.designation}</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedEmployee.status]}`}>
                  {selectedEmployee.status}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Save className="w-4 h-4 inline mr-1" />
                Save
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg whitespace-nowrap">
                <Edit className="w-4 h-4 inline mr-1" />
                Edit
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Profile Header Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* Identity Card */}
              <div className="xl:col-span-8 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Employee Type</div>
                    <div className="text-sm font-bold text-black">{selectedEmployee.employeeType}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Pay Type</div>
                    <div className="text-sm font-bold text-black">{selectedEmployee.payType}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Department</div>
                    <div className="text-sm font-bold text-black">{selectedEmployee.department}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Job Role</div>
                    <div className="text-sm font-bold text-black">{selectedEmployee.jobRole}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Email</div>
                    <div className="text-sm text-blue-600">{selectedEmployee.email}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Phone</div>
                    <div className="text-sm text-black">{selectedEmployee.phone}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Join Date</div>
                    <div className="text-sm text-gray-700">{selectedEmployee.joinDate}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Bank Account</div>
                    <div className="text-sm text-gray-700 font-mono text-xs">{selectedEmployee.bankAccount || 'Not set'}</div>
                  </div>
                </div>
              </div>

              {/* Quick Summary */}
              <div className="xl:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-sm font-bold text-black mb-4">Pay Details</h3>
                <div className="space-y-3">
                  {selectedEmployee.basicSalary && (
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Basic Salary</span>
                      <span className="text-sm font-bold text-black">AED {selectedEmployee.basicSalary}</span>
                    </div>
                  )}
                  {selectedEmployee.hourlyRate && (
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Hourly Rate</span>
                      <span className="text-sm font-bold text-black">AED {selectedEmployee.hourlyRate}/hr</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Outlets</span>
                    <span className="text-xs font-semibold text-black">{selectedEmployee.outlets?.length || 1}</span>
                  </div>
                  {selectedEmployee.skills && (
                    <div className="pt-3 border-t border-gray-200">
                      <div className="text-xs font-semibold text-gray-600 mb-2">Skills</div>
                      <div className="flex flex-wrap gap-1">
                        {selectedEmployee.skills.map((skill, i) => (
                          <span key={i} className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded whitespace-nowrap">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Tab Headers */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200 bg-white overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'overview' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('job')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'job' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Job & Outlets
                </button>
                <button
                  onClick={() => setActiveTab('attendance')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'attendance' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Attendance
                </button>
                <button
                  onClick={() => setActiveTab('payroll')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'payroll' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Payroll
                </button>
                <button
                  onClick={() => setActiveTab('tips')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'tips' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Tips
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'documents' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Documents
                </button>
                <button
                  onClick={() => setActiveTab('loans')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'loans' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Loans/Advances
                </button>
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'audit' ? 'bg-[#A855F7] text-white' : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  Audit
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6 bg-white min-h-[500px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-black mb-4">Personal Information</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                          <div className="text-sm font-semibold text-black mt-1">{selectedEmployee.name}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Nationality</label>
                          <div className="text-sm text-gray-700 mt-1">United Arab Emirates</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Date of Birth</label>
                          <div className="text-sm text-gray-700 mt-1">15 March 1995</div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t-2 border-gray-100">
                      <h3 className="text-base font-bold text-black mb-4">Employment Details</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Join Date</label>
                          <div className="text-sm text-gray-700 mt-1">{selectedEmployee.joinDate}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Employment Type</label>
                          <div className="text-sm font-semibold text-black mt-1">{selectedEmployee.employeeType}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Manager</label>
                          <div className="text-sm text-gray-700 mt-1">Khalid Rahman</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'job' && (
                  <div>
                    <h3 className="text-base font-bold text-black mb-4">Job Assignment</h3>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Assigned Outlets</label>
                        <div className="space-y-2">
                          {selectedEmployee.outlets?.map((outlet, i) => (
                            <div key={i} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                              <Building className="w-4 h-4 text-gray-600" />
                              <span className="text-sm font-semibold text-black">{outlet}</span>
                              {i === 0 && (
                                <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-purple-100 text-purple-700 rounded whitespace-nowrap">Primary</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Role Details</label>
                        <div className="space-y-3">
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                            <div className="text-xs text-gray-600 mb-1">Department</div>
                            <div className="text-sm font-bold text-black">{selectedEmployee.department}</div>
                          </div>
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                            <div className="text-xs text-gray-600 mb-1">Designation</div>
                            <div className="text-sm font-bold text-black">{selectedEmployee.designation}</div>
                          </div>
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                            <div className="text-xs text-gray-600 mb-1">Job Role (POS Mapping)</div>
                            <div className="text-sm font-bold text-black">{selectedEmployee.jobRole}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'documents' && (
                  <div>
                    <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-base font-bold text-black">Employee Documents</h3>
                      <button className="px-4 py-2 text-sm font-bold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-lg whitespace-nowrap">
                        <Upload className="w-4 h-4 inline mr-1" />
                        Upload Document
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="px-2 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded-full whitespace-nowrap">Valid</span>
                        </div>
                        <h4 className="text-sm font-bold text-black mb-1">Emirates ID</h4>
                        <div className="text-xs text-gray-600 mb-3">Expires: Dec 15, 2026</div>
                        <button className="w-full px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50">
                          View Document
                        </button>
                      </div>

                      <div className="bg-white border-2 border-orange-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 bg-orange-100 rounded-lg">
                            <FileText className="w-5 h-5 text-orange-600" />
                          </div>
                          <span className="px-2 py-0.5 text-xs font-bold bg-orange-100 text-orange-700 rounded-full whitespace-nowrap">Expiring</span>
                        </div>
                        <h4 className="text-sm font-bold text-black mb-1">Work Visa</h4>
                        <div className="text-xs text-orange-600 font-semibold mb-3">Expires: Feb 10, 2026</div>
                        <button className="w-full px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50">
                          View Document
                        </button>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <FileText className="w-5 h-5 text-green-600" />
                          </div>
                          <span className="px-2 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded-full whitespace-nowrap">Valid</span>
                        </div>
                        <h4 className="text-sm font-bold text-black mb-1">Food Safety Certificate</h4>
                        <div className="text-xs text-gray-600 mb-3">Expires: Aug 20, 2027</div>
                        <button className="w-full px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50">
                          View Document
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {(activeTab === 'attendance' || activeTab === 'payroll' || activeTab === 'tips' || activeTab === 'loans' || activeTab === 'audit') && (
                  <div className="text-center py-12">
                    <LayoutGrid className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-700 mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Tab</h3>
                    <p className="text-gray-500">Content for this tab will be implemented</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PLACEHOLDER FOR OTHER SCREENS
  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-white">
      {renderLeftNav()}
      
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
        <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center shadow-sm py-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-[#A855F7]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                {currentScreen.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h1>
              <p className="text-xs text-gray-600">Module under development</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-12 text-center">
            <LayoutGrid className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Screen Under Development</h3>
            <p className="text-gray-500">This screen will be implemented next</p>
          </div>
        </div>
      </div>
    </div>
  );
}
