import { useState } from 'react';
import {
  Users,
  FileText,
  UserCircle,
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  ChevronDown,
  Eye,
  FileCheck,
  Edit,
  Phone,
  Mail,
  CreditCard,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Building2
} from 'lucide-react';
import LedgerForm from './LedgerForm';

interface LedgersProps {
  onNavigate: (screen: string) => void;
}

interface Ledger {
  id: string;
  code: string;
  name: string;
  company?: string;
  phone: string;
  email: string;
  trn?: string;
  controlAccount: string;
  creditLimit?: number;
  balanceDr: number;
  balanceCr: number;
  overdue: number;
  status: 'Active' | 'Inactive';
  type: 'Customer' | 'Vendor' | 'Staff';
  group?: string;
  department?: string;
}

export default function Ledgers({ onNavigate }: LedgersProps) {
  const [activeTab, setActiveTab] = useState<'customers' | 'vendors' | 'staff'>('customers');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLedger, setSelectedLedger] = useState<Ledger | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterBalance, setFilterBalance] = useState('All');
  const [quickFilter, setQuickFilter] = useState<string | null>(null);

  // Mock data
  const kpiData = {
    customers: {
      total: 156,
      active: 142,
      creditEnabled: 78,
      outstanding: 245680,
      creditBalance: 8450,
      overdue: 45280
    },
    vendors: {
      total: 89,
      active: 82,
      payables: 156340,
      advances: 12450,
      overduePayables: 18920,
      dueThisWeek: 34560
    },
    staff: {
      total: 124,
      active: 118,
      payrollPayable: 89340,
      advances: 5670,
      tipsPayable: 4230,
      duePayouts: 93570
    }
  };

  const customersData: Ledger[] = [
    {
      id: '1',
      code: 'CUS-001',
      name: 'Marriott Hotel',
      company: 'Marriott International',
      phone: '+971 4 123 4567',
      email: 'accounts@marriott.ae',
      trn: '100123456700003',
      controlAccount: '1200 - AR',
      creditLimit: 50000,
      balanceDr: 18450,
      balanceCr: 0,
      overdue: 8450,
      status: 'Active',
      type: 'Customer',
      group: 'Corporate'
    },
    {
      id: '2',
      code: 'CUS-002',
      name: 'Corporate Catering Co',
      company: 'Corporate Catering LLC',
      phone: '+971 4 234 5678',
      email: 'finance@corpcater.ae',
      trn: '100234567800003',
      controlAccount: '1200 - AR',
      creditLimit: 30000,
      balanceDr: 12340,
      balanceCr: 0,
      overdue: 5230,
      status: 'Active',
      type: 'Customer',
      group: 'Catering'
    },
    {
      id: '3',
      code: 'CUS-003',
      name: 'Events Plus LLC',
      company: 'Events Plus LLC',
      phone: '+971 4 345 6789',
      email: 'billing@eventsplus.ae',
      trn: '100345678900003',
      controlAccount: '1200 - AR',
      creditLimit: 25000,
      balanceDr: 8920,
      balanceCr: 0,
      overdue: 3140,
      status: 'Active',
      type: 'Customer',
      group: 'Events'
    }
  ];

  const vendorsData: Ledger[] = [
    {
      id: '1',
      code: 'VEN-001',
      name: 'Fresh Foods Supplier',
      company: 'Fresh Foods Trading LLC',
      phone: '+971 4 456 7890',
      email: 'sales@freshfoods.ae',
      trn: '100456789000003',
      controlAccount: '2101 - AP',
      balanceDr: 0,
      balanceCr: 24560,
      overdue: 0,
      status: 'Active',
      type: 'Vendor',
      group: 'Food Supplier'
    },
    {
      id: '2',
      code: 'VEN-002',
      name: 'Al Ain Dairy',
      company: 'Al Ain Farms LLC',
      phone: '+971 4 567 8901',
      email: 'orders@alain.ae',
      trn: '100567890100003',
      controlAccount: '2101 - AP',
      balanceDr: 0,
      balanceCr: 18340,
      overdue: 0,
      status: 'Active',
      type: 'Vendor',
      group: 'Dairy'
    }
  ];

  const staffData: Ledger[] = [
    {
      id: '1',
      code: 'STF-001',
      name: 'Ahmed Mohammed',
      phone: '+971 50 123 4567',
      email: 'ahmed.m@dashdine.com',
      controlAccount: '2110 - Payroll',
      balanceDr: 1200,
      balanceCr: 0,
      overdue: 0,
      status: 'Active',
      type: 'Staff',
      department: 'Kitchen'
    },
    {
      id: '2',
      code: 'STF-002',
      name: 'Sarah Johnson',
      phone: '+971 50 234 5678',
      email: 'sarah.j@dashdine.com',
      controlAccount: '2110 - Payroll',
      balanceDr: 0,
      balanceCr: 4500,
      overdue: 0,
      status: 'Active',
      type: 'Staff',
      department: 'Service'
    }
  ];

  const getCurrentData = () => {
    switch (activeTab) {
      case 'customers': return customersData;
      case 'vendors': return vendorsData;
      case 'staff': return staffData;
      default: return [];
    }
  };

  const getCurrentKPI = () => {
    switch (activeTab) {
      case 'customers': return kpiData.customers;
      case 'vendors': return kpiData.vendors;
      case 'staff': return kpiData.staff;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

  const getKPITiles = () => {
    const kpi = getCurrentKPI();

    switch (activeTab) {
      case 'customers':
        return [
          { label: 'Total Customers', value: kpi.total, color: 'blue' },
          { label: 'Active', value: kpi.active, color: 'green' },
          { label: 'Credit Enabled', value: kpi.creditEnabled, color: 'purple' },
          { label: 'Outstanding (Dr)', value: formatCurrency(kpi.outstanding), color: 'orange', trend: 'up' },
          { label: 'Credit Balance (Cr)', value: formatCurrency(kpi.creditBalance), color: 'indigo' },
          { label: 'Overdue Amount', value: formatCurrency(kpi.overdue), color: 'red', alert: true }
        ];
      case 'vendors':
        return [
          { label: 'Total Vendors', value: kpi.total, color: 'blue' },
          { label: 'Active', value: kpi.active, color: 'green' },
          { label: 'Payables (Cr)', value: formatCurrency(kpi.payables), color: 'purple' },
          { label: 'Vendor Advances (Dr)', value: formatCurrency(kpi.advances), color: 'orange' },
          { label: 'Overdue Payables', value: formatCurrency(kpi.overduePayables), color: 'red', alert: true },
          { label: 'Due This Week', value: formatCurrency(kpi.dueThisWeek), color: 'yellow' }
        ];
      case 'staff':
        return [
          { label: 'Total Staff', value: kpi.total, color: 'blue' },
          { label: 'Active', value: kpi.active, color: 'green' },
          { label: 'Payroll Payable (Cr)', value: formatCurrency(kpi.payrollPayable), color: 'purple' },
          { label: 'Staff Advances (Dr)', value: formatCurrency(kpi.advances), color: 'orange' },
          { label: 'Tips Payable (Cr)', value: formatCurrency(kpi.tipsPayable), color: 'indigo' },
          { label: 'Due Payouts', value: formatCurrency(kpi.duePayouts), color: 'yellow' }
        ];
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return { bg: 'bg-blue-50', icon: 'text-blue-600' };
      case 'green': return { bg: 'bg-green-50', icon: 'text-green-600' };
      case 'purple': return { bg: 'bg-purple-50', icon: 'text-purple-600' };
      case 'orange': return { bg: 'bg-orange-50', icon: 'text-orange-600' };
      case 'red': return { bg: 'bg-red-50', icon: 'text-red-600' };
      case 'yellow': return { bg: 'bg-yellow-50', icon: 'text-yellow-600' };
      case 'indigo': return { bg: 'bg-indigo-50', icon: 'text-indigo-600' };
      default: return { bg: 'bg-gray-50', icon: 'text-gray-600' };
    }
  };

  if (showCreateForm) {
    return (
      <LedgerForm
        type={activeTab}
        onBack={() => setShowCreateForm(false)}
        onSave={() => setShowCreateForm(false)}
      />
    );
  }

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Ledgers</h1>
              <p className="text-sm text-gray-500">Manage customers, vendors, and staff ledgers</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, code, phone, TRN..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>New Ledger</span>
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {[
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'vendors', label: 'Vendors', icon: FileText },
              { id: 'staff', label: 'Staff', icon: UserCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          {getKPITiles().map((tile, idx) => {
            const colors = getColorClasses(tile.color);
            return (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center`}>
                    {tile.trend ? (
                      tile.trend === 'up' ? (
                        <TrendingUp className={`w-5 h-5 ${colors.icon}`} />
                      ) : (
                        <TrendingDown className={`w-5 h-5 ${colors.icon}`} />
                      )
                    ) : tile.alert ? (
                      <AlertCircle className={`w-5 h-5 ${colors.icon}`} />
                    ) : (
                      <CheckCircle2 className={`w-5 h-5 ${colors.icon}`} />
                    )}
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-black mb-1">{tile.value}</div>
                <div className="text-xs text-gray-500">{tile.label}</div>
              </div>
            );
          })}
        </div>

        {/* Filters & Quick Toggles */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Filters Card */}
          <div className="xl:col-span-9 bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filters:</span>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option>All Balances</option>
                <option>Has Opening Balance</option>
                <option>No Opening Balance</option>
              </select>

              <select
                value={filterBalance}
                onChange={(e) => setFilterBalance(e.target.value)}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>All Types</option>
                <option>Dr Balance</option>
                <option>Cr Balance</option>
              </select>

              {activeTab === 'customers' && (
                <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Groups</option>
                  <option>Corporate</option>
                  <option>Catering</option>
                  <option>Events</option>
                  <option>Hotel</option>
                </select>
              )}

              {activeTab === 'vendors' && (
                <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Types</option>
                  <option>Food Supplier</option>
                  <option>Dairy</option>
                  <option>Packaging</option>
                  <option>Services</option>
                </select>
              )}

              {activeTab === 'staff' && (
                <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Departments</option>
                  <option>Kitchen</option>
                  <option>Service</option>
                  <option>Management</option>
                  <option>Admin</option>
                </select>
              )}
            </div>
          </div>

          {/* Quick Toggles Card */}
          <div className="xl:col-span-3 bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex flex-wrap gap-2">
              {activeTab === 'customers' && (
                <>
                  <button
                    onClick={() => setQuickFilter(quickFilter === 'overdue' ? null : 'overdue')}
                    className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      quickFilter === 'overdue'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Overdue Only
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    High Value
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Credit Hold
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Missing TRN
                  </button>
                </>
              )}
              {activeTab === 'vendors' && (
                <>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Due This Week
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Overdue
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Has Advances
                  </button>
                </>
              )}
              {activeTab === 'staff' && (
                <>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Has Advances
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Tips Pending
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                    Due Payouts
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Code</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Contact</th>
                  {activeTab !== 'staff' && (
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">TRN</th>
                  )}
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Control Account</th>
                  {activeTab === 'customers' && (
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Credit Limit</th>
                  )}
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Balance Dr</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Balance Cr</th>
                  {activeTab !== 'staff' && (
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Overdue</th>
                  )}
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {getCurrentData().map((ledger) => (
                  <tr key={ledger.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-gray-600">{ledger.code}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="text-sm font-medium text-black">{ledger.name}</div>
                        {ledger.company && (
                          <div className="text-xs text-gray-500">{ledger.company}</div>
                        )}
                        {ledger.department && (
                          <div className="text-xs text-gray-500">{ledger.department}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <div>
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <Phone className="w-3 h-3" />
                            {ledger.phone}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Mail className="w-3 h-3" />
                            {ledger.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    {activeTab !== 'staff' && (
                      <td className="px-4 py-3">
                        <span className="text-xs font-mono text-gray-600">{ledger.trn || '-'}</span>
                      </td>
                    )}
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{ledger.controlAccount}</span>
                    </td>
                    {activeTab === 'customers' && (
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-gray-700">
                          {ledger.creditLimit ? formatCurrency(ledger.creditLimit) : '-'}
                        </span>
                      </td>
                    )}
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-orange-600">
                        {ledger.balanceDr > 0 ? formatCurrency(ledger.balanceDr) : '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-green-600">
                        {ledger.balanceCr > 0 ? formatCurrency(ledger.balanceCr) : '-'}
                      </span>
                    </td>
                    {activeTab !== 'staff' && (
                      <td className="px-4 py-3 text-right">
                        <span className={`text-sm font-medium ${
                          ledger.overdue > 0 ? 'text-red-600' : 'text-gray-400'
                        }`}>
                          {ledger.overdue > 0 ? formatCurrency(ledger.overdue) : '-'}
                        </span>
                      </td>
                    )}
                    <td className="px-4 py-3">
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        ledger.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {ledger.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedLedger(ledger)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Statement"
                        >
                          <FileCheck className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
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
    </div>
  );
}
