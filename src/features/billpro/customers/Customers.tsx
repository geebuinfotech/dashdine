import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Upload,
  Filter,
  Eye,
  Edit,
  FileText,
  FilePlus,
  FileOutput,
  CreditCard,
  X,
  Users,
  UserCheck,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  Building2,
  Phone,
  Mail,
  Hash,
  Lock,
  Bookmark,
  MoreVertical
} from 'lucide-react';

interface CustomersProps {
  onNavigate: (screen: string) => void;
}

interface Customer {
  code: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  trn: string;
  group: string;
  creditLimit: number;
  outstanding: number;
  creditBalance: number;
  overdueAmount: number;
  lastTransaction: string;
  status: 'active' | 'inactive';
  creditEnabled: boolean;
  creditHold: boolean;
  hasOpeningBalance: boolean;
}

export default function Customers({ onNavigate }: CustomersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filterOutlet, setFilterOutlet] = useState('all');
  const [filterGroup, setFilterGroup] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCreditEnabled, setFilterCreditEnabled] = useState('all');
  const [filterOverdueOnly, setFilterOverdueOnly] = useState(false);
  const [filterHasTRN, setFilterHasTRN] = useState(false);
  const [quickFilters, setQuickFilters] = useState<string[]>([]);

  const mockCustomers: Customer[] = [
    {
      code: 'CUST-00125',
      name: 'Mohammed Al-Rahman',
      company: 'Al Reef Corporate Events',
      phone: '+971-50-123-4567',
      email: 'events@alreef.ae',
      trn: 'TRN12345678',
      group: 'Corporate',
      creditLimit: 50000.00,
      outstanding: 12500.50,
      creditBalance: 0,
      overdueAmount: 3200.00,
      lastTransaction: '2025-01-07',
      status: 'active',
      creditEnabled: true,
      creditHold: false,
      hasOpeningBalance: true
    },
    {
      code: 'CUST-00124',
      name: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      phone: '+971-50-234-5678',
      email: 'procurement@marinahotels.ae',
      trn: 'TRN87654321',
      group: 'Hotel',
      creditLimit: 100000.00,
      outstanding: 45250.00,
      creditBalance: 0,
      overdueAmount: 0,
      lastTransaction: '2025-01-06',
      status: 'active',
      creditEnabled: true,
      creditHold: false,
      hasOpeningBalance: false
    },
    {
      code: 'CUST-00123',
      name: 'Ahmed Hassan',
      company: 'Dubai Catering Co',
      phone: '+971-50-345-6789',
      email: 'info@dubcatering.ae',
      trn: '',
      group: 'Catering',
      creditLimit: 30000.00,
      outstanding: 8500.00,
      creditBalance: 0,
      overdueAmount: 8500.00,
      lastTransaction: '2024-12-28',
      status: 'active',
      creditEnabled: true,
      creditHold: true,
      hasOpeningBalance: true
    },
    {
      code: 'CUST-00122',
      name: 'Fatima Ali',
      company: 'Sharjah Foods LLC',
      phone: '+971-50-456-7890',
      email: 'orders@sharjahfoods.ae',
      trn: 'TRN45678912',
      group: 'Retail',
      creditLimit: 0,
      outstanding: 0,
      creditBalance: 2500.00,
      overdueAmount: 0,
      lastTransaction: '2025-01-05',
      status: 'active',
      creditEnabled: false,
      creditHold: false,
      hasOpeningBalance: false
    },
    {
      code: 'CUST-00121',
      name: 'Omar Khalid',
      company: 'Abu Dhabi Events',
      phone: '+971-50-567-8901',
      email: 'contact@adevents.ae',
      trn: 'TRN78945612',
      group: 'Corporate',
      creditLimit: 75000.00,
      outstanding: 32100.00,
      creditBalance: 0,
      overdueAmount: 0,
      lastTransaction: '2025-01-04',
      status: 'active',
      creditEnabled: true,
      creditHold: false,
      hasOpeningBalance: true
    }
  ];

  // Calculate KPIs
  const totalCustomers = mockCustomers.length;
  const activeCustomers = mockCustomers.filter(c => c.status === 'active').length;
  const creditCustomers = mockCustomers.filter(c => c.creditEnabled).length;
  const overdueCustomers = mockCustomers.filter(c => c.overdueAmount > 0).length;
  const totalOutstanding = mockCustomers.reduce((sum, c) => sum + c.outstanding, 0);
  const totalCreditBalance = mockCustomers.reduce((sum, c) => sum + c.creditBalance, 0);

  const handleToggleQuickFilter = (filter: string) => {
    setQuickFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const getStatusBadge = (customer: Customer) => {
    if (customer.creditHold) {
      return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 flex items-center gap-1 whitespace-nowrap">
        <Lock className="w-3 h-3" />
        CREDIT HOLD
      </span>;
    }
    if (customer.status === 'inactive') {
      return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 whitespace-nowrap">INACTIVE</span>;
    }
    return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 whitespace-nowrap">ACTIVE</span>;
  };

  const filteredCustomers = mockCustomers.filter(customer => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        customer.name.toLowerCase().includes(query) ||
        customer.company.toLowerCase().includes(query) ||
        customer.phone.includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.code.toLowerCase().includes(query) ||
        customer.trn.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Basic filters
    if (filterGroup !== 'all' && customer.group !== filterGroup) return false;
    if (filterStatus !== 'all' && customer.status !== filterStatus) return false;
    if (filterCreditEnabled !== 'all') {
      if (filterCreditEnabled === 'yes' && !customer.creditEnabled) return false;
      if (filterCreditEnabled === 'no' && customer.creditEnabled) return false;
    }
    if (filterOverdueOnly && customer.overdueAmount === 0) return false;
    if (filterHasTRN && !customer.trn) return false;

    // Quick filters
    if (quickFilters.includes('high-value') && customer.outstanding < 30000) return false;
    if (quickFilters.includes('overdue') && customer.overdueAmount === 0) return false;
    if (quickFilters.includes('credit-hold') && !customer.creditHold) return false;
    if (quickFilters.includes('opening-balance') && !customer.hasOpeningBalance) return false;

    return true;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Customers</h1>
            <p className="text-sm text-gray-500 mt-1">Customer master & accounts receivable</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search name, phone, TRN, email, code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <button
              onClick={() => onNavigate('new-customer')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Customer
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Upload className="w-4 h-4" />
              Import
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            <div className="relative group">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Saved Views">
                <Bookmark className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black">{totalCustomers}</div>
            <div className="text-xs text-gray-500 mt-1">Total Customers</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-green-600">{activeCustomers}</div>
            <div className="text-xs text-gray-500 mt-1">Active Customers</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{creditCustomers}</div>
            <div className="text-xs text-gray-500 mt-1">Credit Customers</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-600">{overdueCustomers}</div>
            <div className="text-xs text-gray-500 mt-1">Overdue Customers</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">₹{(totalOutstanding / 1000).toFixed(1)}K</div>
            <div className="text-xs text-gray-500 mt-1">Total Outstanding (AR)</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-green-600">₹{(totalCreditBalance / 1000).toFixed(1)}K</div>
            <div className="text-xs text-gray-500 mt-1">Total Credit Balance</div>
          </div>
        </div>
      </div>

      {/* Filters Bar + Quick Toggles */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Filters Card */}
          <div className="xl:col-span-9">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-xs font-semibold text-gray-700 uppercase">Filters</h3>
                <button
                  onClick={() => {
                    setFilterOutlet('all');
                    setFilterGroup('all');
                    setFilterStatus('all');
                    setFilterCreditEnabled('all');
                    setFilterOverdueOnly(false);
                    setFilterHasTRN(false);
                  }}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                >
                  Clear All
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Outlet/Branch</label>
                  <select
                    value={filterOutlet}
                    onChange={(e) => setFilterOutlet(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="all">All Outlets</option>
                    <option value="main">Main Branch</option>
                    <option value="branch2">Branch 2</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Customer Group</label>
                  <select
                    value={filterGroup}
                    onChange={(e) => setFilterGroup(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="all">All Groups</option>
                    <option value="Retail">Retail</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Catering">Catering</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Franchise">Franchise</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Status</label>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Credit Enabled</label>
                  <select
                    value={filterCreditEnabled}
                    onChange={(e) => setFilterCreditEnabled(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="all">All</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Overdue Only</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterOverdueOnly}
                      onChange={(e) => setFilterOverdueOnly(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                  </label>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Has TRN</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterHasTRN}
                      onChange={(e) => setFilterHasTRN(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Toggles Card */}
          <div className="xl:col-span-3">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Quick Toggles</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'high-value', label: 'High Value', color: 'blue' },
                  { id: 'overdue', label: 'Overdue', color: 'red' },
                  { id: 'credit-hold', label: 'Credit Hold', color: 'orange' },
                  { id: 'opening-balance', label: 'Has Opening', color: 'purple' }
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => handleToggleQuickFilter(filter.id)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      quickFilters.includes(filter.id)
                        ? filter.color === 'blue' ? 'bg-blue-600 text-white' :
                          filter.color === 'red' ? 'bg-red-600 text-white' :
                          filter.color === 'orange' ? 'bg-orange-600 text-white' :
                          'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1200px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Code</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Customer / Company</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Phone / Email</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">TRN</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Group</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Credit Limit</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Outstanding</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Credit Bal</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Overdue</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Last Txn</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Status</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr
                key={customer.code}
                onClick={() => setSelectedCustomer(customer)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-medium text-black">{customer.code}</span>
                    {customer.hasOpeningBalance && (
                      <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded whitespace-nowrap">OB</span>
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs font-medium text-black">{customer.name}</div>
                    <div className="text-xs text-gray-500">{customer.company}</div>
                  </div>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs text-gray-600 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {customer.phone}
                    </div>
                    <div className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" />
                      {customer.email}
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  {customer.trn ? (
                    <span className="text-xs text-gray-600">{customer.trn}</span>
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap">{customer.group}</span>
                </td>
                <td className="p-3">
                  {customer.creditEnabled ? (
                    <span className="text-xs text-black text-right block">₹{customer.creditLimit.toLocaleString()}</span>
                  ) : (
                    <span className="text-xs text-gray-400 text-right block">-</span>
                  )}
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-[#F59E0B] text-right block">₹{customer.outstanding.toLocaleString()}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-green-600 text-right block">₹{customer.creditBalance.toLocaleString()}</span>
                </td>
                <td className="p-3">
                  {customer.overdueAmount > 0 ? (
                    <span className="text-xs font-medium text-red-600 text-right block">₹{customer.overdueAmount.toLocaleString()}</span>
                  ) : (
                    <span className="text-xs text-gray-400 text-right block">-</span>
                  )}
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{customer.lastTransaction}</span>
                </td>
                <td className="p-3">{getStatusBadge(customer)}</td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCustomer(customer);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('new-customer');
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Statement', customer.code);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Statement"
                    >
                      <FileText className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <div className="relative group">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      >
                        <MoreVertical className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                      <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <FileOutput className="w-3 h-3" />
                          New Quote
                        </button>
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <FilePlus className="w-3 h-3" />
                          New SO
                        </button>
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <FileOutput className="w-3 h-3" />
                          New Pro-forma
                        </button>
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <FileText className="w-3 h-3" />
                          New Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <div className="text-gray-400 mb-2">No customers found</div>
            <button
              onClick={() => onNavigate('new-customer')}
              className="text-sm text-[#F59E0B] hover:text-[#D97706] transition-colors"
            >
              Create your first customer
            </button>
          </div>
        )}
      </div>

      {/* Right Drawer */}
      {selectedCustomer && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Customer Details</h3>
            <button onClick={() => setSelectedCustomer(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Customer Info */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-black">{selectedCustomer.code}</div>
                {getStatusBadge(selectedCustomer)}
              </div>
              <div className="text-lg font-bold text-black mb-1">{selectedCustomer.name}</div>
              <div className="text-sm text-gray-600 mb-3">{selectedCustomer.company}</div>
              
              <div className="space-y-1 text-xs pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-3 h-3" />
                  {selectedCustomer.phone}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-3 h-3" />
                  {selectedCustomer.email}
                </div>
                {selectedCustomer.trn && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Hash className="w-3 h-3" />
                    TRN: {selectedCustomer.trn}
                  </div>
                )}
              </div>
            </div>

            {/* Financial Snapshot */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Financial Snapshot</h4>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Outstanding (Dr)</div>
                  <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">₹{selectedCustomer.outstanding.toLocaleString()}</div>
                </div>
                {selectedCustomer.creditBalance > 0 && (
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Credit Balance</div>
                    <div className="text-lg font-medium text-green-600">₹{selectedCustomer.creditBalance.toLocaleString()}</div>
                  </div>
                )}
                {selectedCustomer.overdueAmount > 0 && (
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Overdue Amount</div>
                    <div className="text-lg font-medium text-red-600">₹{selectedCustomer.overdueAmount.toLocaleString()}</div>
                  </div>
                )}

                {selectedCustomer.creditEnabled && (
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Credit Limit</span>
                      <span className="text-xs font-medium text-black">₹{selectedCustomer.creditLimit.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Utilized</span>
                      <span className="text-xs font-medium text-black">
                        {((selectedCustomer.outstanding / selectedCustomer.creditLimit) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          (selectedCustomer.outstanding / selectedCustomer.creditLimit) > 0.9 ? 'bg-red-600' : 'bg-[#F59E0B]'
                        }`}
                        style={{ width: `${Math.min((selectedCustomer.outstanding / selectedCustomer.creditLimit) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('new-customer')}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
              >
                Edit Customer
              </button>
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Create Pro-forma
              </button>
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Receive Payment
              </button>
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                View Statement
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Recent Activity</h4>
              <div className="text-xs text-gray-500">
                Last transaction: {selectedCustomer.lastTransaction}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}