import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Building2,
  DollarSign,
  TrendingUp,
  Briefcase,
  Save,
  Eye,
  Edit,
  Trash2,
  Copy,
  History
} from 'lucide-react';

interface ChartOfAccountsProps {
  onNavigate: (screen: string) => void;
}

interface Account {
  id: string;
  code: string;
  name: string;
  group: 'Assets' | 'Liabilities' | 'Income' | 'Expense' | 'Equity';
  type: string;
  parent?: string;
  postingAllowed: boolean;
  active: boolean;
  mapped: boolean;
  children?: Account[];
}

export default function ChartOfAccounts({ onNavigate }: ChartOfAccountsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['Assets', 'Liabilities', 'Income', 'Expense']);
  const [activeTab, setActiveTab] = useState<'settings' | 'mapping' | 'rules' | 'audit'>('settings');
  const [showNewAccountModal, setShowNewAccountModal] = useState(false);
  const [filterGroup, setFilterGroup] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  
  // Edit state for account details
  const [editedAccount, setEditedAccount] = useState<Partial<Account>>({});

  // Mock data
  const kpiData = {
    totalAccounts: 248,
    active: 232,
    needsMapping: 12,
    bankCash: 8,
    revenue: 24,
    suspense: 3
  };

  const accountsTree: Account[] = [
    {
      id: 'assets',
      code: '1000',
      name: 'Assets',
      group: 'Assets',
      type: 'Group',
      postingAllowed: false,
      active: true,
      mapped: false,
      children: [
        {
          id: 'current-assets',
          code: '1100',
          name: 'Current Assets',
          group: 'Assets',
          type: 'Group',
          parent: 'assets',
          postingAllowed: false,
          active: true,
          mapped: false,
          children: [
            {
              id: 'bank-enbd',
              code: '1101',
              name: 'Emirates NBD - Current Account',
              group: 'Assets',
              type: 'Bank',
              parent: 'current-assets',
              postingAllowed: true,
              active: true,
              mapped: true
            },
            {
              id: 'cash-hand',
              code: '1102',
              name: 'Cash in Hand',
              group: 'Assets',
              type: 'Cash',
              parent: 'current-assets',
              postingAllowed: true,
              active: true,
              mapped: true
            },
            {
              id: 'card-clearing',
              code: '1103',
              name: 'Card Clearing Account',
              group: 'Assets',
              type: 'Bank',
              parent: 'current-assets',
              postingAllowed: true,
              active: true,
              mapped: true
            }
          ]
        },
        {
          id: 'ar-control',
          code: '1200',
          name: 'Accounts Receivable',
          group: 'Assets',
          type: 'AR',
          parent: 'assets',
          postingAllowed: true,
          active: true,
          mapped: true
        }
      ]
    },
    {
      id: 'liabilities',
      code: '2000',
      name: 'Liabilities',
      group: 'Liabilities',
      type: 'Group',
      postingAllowed: false,
      active: true,
      mapped: false,
      children: [
        {
          id: 'current-liabilities',
          code: '2100',
          name: 'Current Liabilities',
          group: 'Liabilities',
          type: 'Group',
          parent: 'liabilities',
          postingAllowed: false,
          active: true,
          mapped: false,
          children: [
            {
              id: 'ap-control',
              code: '2101',
              name: 'Accounts Payable',
              group: 'Liabilities',
              type: 'AP',
              parent: 'current-liabilities',
              postingAllowed: true,
              active: true,
              mapped: true
            },
            {
              id: 'vat-output',
              code: '2102',
              name: 'VAT Output (Payable)',
              group: 'Liabilities',
              type: 'Tax',
              parent: 'current-liabilities',
              postingAllowed: true,
              active: true,
              mapped: true
            }
          ]
        }
      ]
    },
    {
      id: 'income',
      code: '4000',
      name: 'Income',
      group: 'Income',
      type: 'Group',
      postingAllowed: false,
      active: true,
      mapped: false,
      children: [
        {
          id: 'sales-revenue',
          code: '4100',
          name: 'Sales Revenue',
          group: 'Income',
          type: 'Revenue',
          parent: 'income',
          postingAllowed: true,
          active: true,
          mapped: true
        },
        {
          id: 'service-revenue',
          code: '4200',
          name: 'Service Revenue',
          group: 'Income',
          type: 'Revenue',
          parent: 'income',
          postingAllowed: true,
          active: true,
          mapped: true
        }
      ]
    },
    {
      id: 'expense',
      code: '5000',
      name: 'Expenses',
      group: 'Expense',
      type: 'Group',
      postingAllowed: false,
      active: true,
      mapped: false,
      children: [
        {
          id: 'cogs',
          code: '5100',
          name: 'Cost of Goods Sold',
          group: 'Expense',
          type: 'COGS',
          parent: 'expense',
          postingAllowed: true,
          active: true,
          mapped: true
        },
        {
          id: 'staff-salaries',
          code: '5200',
          name: 'Staff Salaries',
          group: 'Expense',
          type: 'Expense',
          parent: 'expense',
          postingAllowed: true,
          active: true,
          mapped: false
        },
        {
          id: 'rent',
          code: '5300',
          name: 'Rent Expense',
          group: 'Expense',
          type: 'Expense',
          parent: 'expense',
          postingAllowed: true,
          active: true,
          mapped: false
        }
      ]
    }
  ];

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const renderAccountTree = (accounts: Account[], level: number = 0) => {
    return accounts.map((account) => {
      const hasChildren = account.children && account.children.length > 0;
      const isExpanded = expandedGroups.includes(account.id);
      const isSelected = selectedAccount?.id === account.id;

      return (
        <div key={account.id}>
          <div
            onClick={() => setSelectedAccount(account)}
            className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer transition-colors ${
              isSelected
                ? 'bg-[#F59E0B] text-dd-navy'
                : 'hover:bg-gray-50 text-black'
            }`}
            style={{ paddingLeft: `${12 + level * 20}px` }}
          >
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleGroup(account.id);
                }}
                className="p-0.5"
              >
                {isExpanded ? (
                  <ChevronDown className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                ) : (
                  <ChevronRight className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                )}
              </button>
            )}
            
            {!hasChildren && <div className="w-4" />}

            <div className="flex-1 flex items-center justify-between min-w-0 max-sm:flex-wrap gap-y-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                  {account.code}
                </span>
                <span className="text-sm font-medium">{account.name}</span>
              </div>

              <div className="flex items-center gap-2">
                {account.mapped && !isSelected && (
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                )}
                {!account.postingAllowed && (
                  <span className={`whitespace-nowrap text-xs px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-white/20 text-inherit' : 'bg-gray-100 text-gray-600'
                  }`}>
                    Group
                  </span>
                )}
              </div>
            </div>
          </div>

          {hasChildren && isExpanded && (
            <div>
              {renderAccountTree(account.children, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="h-full bg-gray-50 overflow-hidden flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-black">Chart of Accounts</h1>
            <p className="text-sm text-gray-500">General ledger account structure</p>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search account name or code..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={() => setShowNewAccountModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Account</span>
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.totalAccounts}</div>
              <div className="text-xs text-gray-500">Total Accounts</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.active}</div>
              <div className="text-xs text-gray-500">Active</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.needsMapping}</div>
              <div className="text-xs text-gray-500">Needs Mapping</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.bankCash}</div>
              <div className="text-xs text-gray-500">Bank/Cash</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.revenue}</div>
              <div className="text-xs text-gray-500">Revenue Accounts</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.suspense}</div>
              <div className="text-xs text-gray-500">Suspense/Clearing</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-4 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Groups</option>
            <option>Assets</option>
            <option>Liabilities</option>
            <option>Income</option>
            <option>Expense</option>
            <option>Equity</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Types</option>
            <option>Bank</option>
            <option>Cash</option>
            <option>AR</option>
            <option>AP</option>
            <option>Tax</option>
            <option>COGS</option>
            <option>Revenue</option>
            <option>Expense</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-500">Mapped to sub-ledger:</span>
            <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>
      </div>

      {/* Split View: Tree + Detail */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* Left: COA Tree */}
        <div className="w-full xl:w-80 bg-white border-b xl:border-b-0 xl:border-r border-gray-200 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-3 space-y-1">
            {renderAccountTree(accountsTree)}
          </div>
        </div>

        {/* Right: Account Detail Panel */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto bg-gray-50 min-w-0">
          {selectedAccount ? (
            <div className="p-4 sm:p-6 space-y-4">
              {/* Detail Card */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-start justify-between gap-x-4 gap-y-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 max-2xl:flex-wrap">
                        <span className="text-sm font-mono text-gray-500">{selectedAccount.code}</span>
                        {selectedAccount.active && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                            Active
                          </span>
                        )}
                        {selectedAccount.mapped && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">
                            Mapped
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-black mb-1">{selectedAccount.name}</h2>
                      <div className="text-sm text-gray-600">
                        {selectedAccount.group} • {selectedAccount.type}
                        {selectedAccount.parent && ` • Parent: ${selectedAccount.parent}`}
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-50 rounded transition-colors flex-shrink-0">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Account Type</div>
                    <div className="text-sm font-medium text-black">{selectedAccount.type}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Posting Allowed</div>
                    <div className={`text-sm font-medium ${
                      selectedAccount.postingAllowed ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {selectedAccount.postingAllowed ? 'Yes' : 'No'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Status</div>
                    <div className={`text-sm font-medium ${
                      selectedAccount.active ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedAccount.active ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Sub-ledger Mapped</div>
                    <div className={`text-sm font-medium ${
                      selectedAccount.mapped ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {selectedAccount.mapped ? 'Yes' : 'No'}
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-200 flex items-center gap-3 max-2xl:flex-wrap">
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                    <Eye className="w-4 h-4" />
                    View Ledger
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors ml-auto whitespace-nowrap">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="border-b border-gray-200">
                  <div className="flex items-center gap-4 px-4 overflow-x-auto">
                    {[
                      { id: 'settings', label: 'Settings' },
                      { id: 'mapping', label: 'Sub-ledger Mapping' },
                      { id: 'rules', label: 'Rules & Auto-posting' },
                      { id: 'audit', label: 'Audit' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                          activeTab === tab.id
                            ? 'border-[#F59E0B] text-[#F59E0B]'
                            : 'border-transparent text-gray-600 hover:text-black'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  {activeTab === 'settings' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Code
                        </label>
                        <input
                          type="text"
                          value={selectedAccount.code}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          readOnly
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Name
                        </label>
                        <input
                          type="text"
                          value={selectedAccount.name}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Group
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option>Assets</option>
                            <option>Liabilities</option>
                            <option>Income</option>
                            <option>Expense</option>
                            <option>Equity</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Type
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option>Bank</option>
                            <option>Cash</option>
                            <option>AR</option>
                            <option>AP</option>
                            <option>Tax</option>
                            <option>Revenue</option>
                            <option>Expense</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 max-2xl:flex-wrap">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedAccount.postingAllowed}
                            readOnly
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">Posting Allowed</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedAccount.active}
                            readOnly
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">Active</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {activeTab === 'mapping' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-blue-900 mb-1">
                              Sub-ledger Mapping Active
                            </div>
                            <div className="text-sm text-blue-700">
                              This account is mapped as a control account for sub-ledgers.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Control Account Type
                        </label>
                        <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                          <option>Not a Control Account</option>
                          <option>Customers (AR)</option>
                          <option>Vendors (AP)</option>
                          <option>Staff Advances</option>
                        </select>
                      </div>

                      <div className="text-sm text-gray-600">
                        When this account is used as a control account, all transactions will automatically create sub-ledger entries for the associated customers, vendors, or staff members.
                      </div>
                    </div>
                  )}

                  {activeTab === 'rules' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Auto-posting Tags
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {['Cash Sales', 'Card Sales', 'Card Clearing', 'VAT Output'].map((tag) => (
                            <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">
                              {tag}
                            </span>
                          ))}
                          <button className="px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-sm rounded-full hover:bg-[#D97706] transition-colors whitespace-nowrap">
                            + Add Tag
                          </button>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        Tags help automatically map transactions from BillPro, ServePOS, and StockIQ to the correct GL accounts.
                      </div>
                    </div>
                  )}

                  {activeTab === 'audit' && (
                    <div className="space-y-3">
                      {[
                        { action: 'Account Created', user: 'Admin', date: '2025-01-01', details: 'Initial setup' },
                        { action: 'Mapping Updated', user: 'Sarah K.', date: '2025-01-05', details: 'Added as AR control' },
                        { action: 'Status Changed', user: 'Admin', date: '2025-01-06', details: 'Activated account' }
                      ].map((log, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <History className="w-4 h-4 text-gray-400 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-black">{log.action}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {log.user} • {log.date} • {log.details}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <div className="text-sm font-medium text-gray-700">Select an account</div>
                <div className="text-sm text-gray-500">Choose an account from the tree to view details</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}