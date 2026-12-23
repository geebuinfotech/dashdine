import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  Building2,
  DollarSign,
  CreditCard,
  Wallet,
  AlertCircle,
  CheckCircle2,
  Eye,
  FileCheck,
  Printer,
  Settings as SettingsIcon,
  TrendingUp,
  PiggyBank,
  BookOpen,
  Save,
  ChevronDown,
  MoreVertical,
  History
} from 'lucide-react';
import BankAccountForm from './BankAccountForm';
import CashAccountForm from './CashAccountForm';

interface BankCashAccountsProps {
  onNavigate: (screen: string) => void;
}

interface FinanceAccount {
  id: string;
  type: 'Bank' | 'Cash' | 'Clearing';
  name: string;
  ledgerCode: string;
  coaAccount: string;
  outletScope: string;
  currency: string;
  bookBalance: number;
  status: 'Active' | 'Inactive';
  brsStatus?: 'Reconciled' | 'Pending' | 'Disabled';
  unreconciledCount?: number;
  lastReconciliation?: string;
  hasChequeBook?: boolean;
  bankName?: string;
  iban?: string;
  accountNumber?: string;
  cashType?: 'Drawer' | 'Petty Cash' | 'Safe';
  clearingType?: 'Card' | 'Gateway';
  processor?: string;
}

export default function BankCashAccounts({ onNavigate }: BankCashAccountsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeListTab, setActiveListTab] = useState<'bank' | 'cash' | 'clearing'>('bank');
  const [selectedAccount, setSelectedAccount] = useState<FinanceAccount | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createType, setCreateType] = useState<'bank' | 'cash' | 'clearing'>('bank');
  const [activeDetailTab, setActiveDetailTab] = useState<'settings' | 'brs' | 'cheques' | 'pos' | 'audit'>('settings');
  const [filterType, setFilterType] = useState('All');
  const [filterOutlet, setFilterOutlet] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Mock data
  const kpiData = {
    totalAccounts: 18,
    activeBanks: 8,
    activeCash: 6,
    cardClearing: 3,
    unreconciledTxns: 42,
    offlineDevices: 2
  };

  const bankAccounts: FinanceAccount[] = [
    {
      id: 'bank-1',
      type: 'Bank',
      name: 'Emirates NBD - Current Account',
      ledgerCode: 'BNK-001',
      coaAccount: '1101 - Emirates NBD',
      outletScope: 'All Outlets',
      currency: 'AED',
      bookBalance: 456780,
      status: 'Active',
      brsStatus: 'Reconciled',
      unreconciledCount: 0,
      lastReconciliation: '2025-01-06',
      hasChequeBook: true,
      bankName: 'Emirates NBD',
      iban: 'AE070331234567890123456',
      accountNumber: '1234567890'
    },
    {
      id: 'bank-2',
      type: 'Bank',
      name: 'ADCB - Business Account',
      ledgerCode: 'BNK-002',
      coaAccount: '1102 - ADCB',
      outletScope: 'Main Branch',
      currency: 'AED',
      bookBalance: 234560,
      status: 'Active',
      brsStatus: 'Pending',
      unreconciledCount: 12,
      lastReconciliation: '2024-12-28',
      hasChequeBook: true,
      bankName: 'Abu Dhabi Commercial Bank',
      iban: 'AE070461234567890123456',
      accountNumber: '9876543210'
    },
    {
      id: 'bank-3',
      type: 'Bank',
      name: 'Mashreq - Payroll Account',
      ledgerCode: 'BNK-003',
      coaAccount: '1103 - Mashreq Payroll',
      outletScope: 'All Outlets',
      currency: 'AED',
      bookBalance: 89340,
      status: 'Active',
      brsStatus: 'Reconciled',
      unreconciledCount: 0,
      lastReconciliation: '2025-01-05',
      hasChequeBook: false,
      bankName: 'Mashreq Bank',
      iban: 'AE070331122334455667788',
      accountNumber: '4455667788'
    }
  ];

  const cashAccounts: FinanceAccount[] = [
    {
      id: 'cash-1',
      type: 'Cash',
      name: 'Main Branch - Cash Drawer 1',
      ledgerCode: 'CSH-001',
      coaAccount: '1110 - Cash in Hand',
      outletScope: 'Main Branch',
      currency: 'AED',
      bookBalance: 8450,
      status: 'Active',
      cashType: 'Drawer'
    },
    {
      id: 'cash-2',
      type: 'Cash',
      name: 'Marina Mall - Cash Drawer',
      ledgerCode: 'CSH-002',
      coaAccount: '1110 - Cash in Hand',
      outletScope: 'Marina Mall',
      currency: 'AED',
      bookBalance: 6230,
      status: 'Active',
      cashType: 'Drawer'
    },
    {
      id: 'cash-3',
      type: 'Cash',
      name: 'Petty Cash - Admin',
      ledgerCode: 'CSH-003',
      coaAccount: '1111 - Petty Cash',
      outletScope: 'Main Branch',
      currency: 'AED',
      bookBalance: 2000,
      status: 'Active',
      cashType: 'Petty Cash'
    }
  ];

  const clearingAccounts: FinanceAccount[] = [
    {
      id: 'clear-1',
      type: 'Clearing',
      name: 'Card Clearing - Network',
      ledgerCode: 'CLR-001',
      coaAccount: '1120 - Card Clearing',
      outletScope: 'All Outlets',
      currency: 'AED',
      bookBalance: 18450,
      status: 'Active',
      clearingType: 'Card',
      processor: 'Network International'
    },
    {
      id: 'clear-2',
      type: 'Clearing',
      name: 'Gateway Clearing - Stripe',
      ledgerCode: 'CLR-002',
      coaAccount: '1121 - Gateway Clearing',
      outletScope: 'All Outlets',
      currency: 'AED',
      bookBalance: 4230,
      status: 'Active',
      clearingType: 'Gateway',
      processor: 'Stripe'
    }
  ];

  const getCurrentAccounts = () => {
    switch (activeListTab) {
      case 'bank': return bankAccounts;
      case 'cash': return cashAccounts;
      case 'clearing': return clearingAccounts;
      default: return [];
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

  if (showCreateForm) {
    if (createType === 'bank') {
      return <BankAccountForm onBack={() => setShowCreateForm(false)} />;
    } else {
      return <CashAccountForm onBack={() => setShowCreateForm(false)} />;
    }
  }

  return (
    <div className="h-full bg-gray-50 overflow-hidden flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-black">Bank & Cash Accounts</h1>
            <p className="text-sm text-gray-500">Manage bank accounts, cash drawers, and clearing accounts</p>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search account, bank, IBAN, ledger code..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                <Plus className="w-4 h-4" />
                <span>New Account</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {/* Dropdown would go here */}
            </div>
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
              <Building2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.activeBanks}</div>
              <div className="text-xs text-gray-500">Active Banks</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.activeCash}</div>
              <div className="text-xs text-gray-500">Active Cash</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.cardClearing}</div>
              <div className="text-xs text-gray-500">Card Clearing</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.unreconciledTxns}</div>
              <div className="text-xs text-gray-500">Unreconciled BRS</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.offlineDevices}</div>
              <div className="text-xs text-gray-500">Missing Mapping</div>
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
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Types</option>
            <option>Bank</option>
            <option>Cash</option>
            <option>Card Clearing</option>
            <option>Gateway Clearing</option>
            <option>Petty Cash</option>
          </select>

          <select
            value={filterOutlet}
            onChange={(e) => setFilterOutlet(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Marina Mall</option>
            <option>JBR</option>
            <option>City Walk</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Currencies</option>
            <option>AED</option>
            <option>USD</option>
            <option>EUR</option>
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

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>BRS: All</option>
            <option>BRS: Enabled</option>
            <option>BRS: Disabled</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Cheque Book: All</option>
            <option>Has Cheque Book</option>
            <option>No Cheque Book</option>
          </select>
        </div>
      </div>

      {/* Split View: List + Details */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* Left: Accounts List */}
        <div className="w-full xl:w-96 bg-white border-b xl:border-b-0 xl:border-r border-gray-200 flex-shrink-0 flex flex-col max-h-[50vh] xl:max-h-none">
          {/* Tabs */}
          <div className="border-b border-gray-200 flex items-center px-4 overflow-x-auto">
            {[
              { id: 'bank', label: 'Bank', icon: Building2 },
              { id: 'cash', label: 'Cash', icon: Wallet },
              { id: 'clearing', label: 'Clearing', icon: CreditCard }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveListTab(tab.id as any)}
                  className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeListTab === tab.id
                      ? 'border-[#F59E0B] text-[#F59E0B]'
                      : 'border-transparent text-gray-600 hover:text-black'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {getCurrentAccounts().map((account) => (
              <div
                key={account.id}
                onClick={() => setSelectedAccount(account)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedAccount?.id === account.id
                    ? 'border-[#F59E0B] bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-black mb-1">{account.name}</div>
                    <div className="text-xs text-gray-500">{account.outletScope}</div>
                  </div>
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                    account.type === 'Bank' ? 'bg-blue-100 text-blue-700' :
                    account.type === 'Cash' ? 'bg-purple-100 text-purple-700' :
                    'bg-indigo-100 text-indigo-700'
                  }`}>
                    {account.type}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500">Balance:</span>
                  <span className="text-sm font-bold text-black">{formatCurrency(account.bookBalance)}</span>
                </div>

                {account.brsStatus && (
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                    <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${
                      account.brsStatus === 'Reconciled' ? 'bg-green-100 text-green-700' :
                      account.brsStatus === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {account.brsStatus}
                    </span>
                    {account.unreconciledCount !== undefined && account.unreconciledCount > 0 && (
                      <span className="text-xs text-orange-600 font-medium">
                        {account.unreconciledCount} unreconciled
                      </span>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2 mt-3 max-sm:flex-wrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="flex-1 px-2 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded hover:bg-gray-100 transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-3 h-3 inline mr-1" />
                    Ledger
                  </button>
                  {account.type === 'Bank' && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('brs');
                        }}
                        className="flex-1 px-2 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded hover:bg-gray-100 transition-colors whitespace-nowrap"
                      >
                        <FileCheck className="w-3 h-3 inline mr-1" />
                        BRS
                      </button>
                      {account.hasChequeBook && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="px-2 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded hover:bg-gray-100 transition-colors whitespace-nowrap"
                        >
                          <Printer className="w-3 h-3" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Account Details */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto bg-gray-50 min-w-0">
          {selectedAccount ? (
            <div className="p-4 sm:p-6 space-y-4">
              {/* Detail Card */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-start justify-between gap-x-4 gap-y-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 max-2xl:flex-wrap">
                        <span className="text-sm font-mono text-gray-500">{selectedAccount.ledgerCode}</span>
                        <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                          selectedAccount.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {selectedAccount.status}
                        </span>
                        {selectedAccount.type === 'Bank' && selectedAccount.hasChequeBook && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">
                            Has Cheque Book
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-black mb-1">{selectedAccount.name}</h2>
                      <div className="text-sm text-gray-600">
                        {selectedAccount.type} • {selectedAccount.currency} • {selectedAccount.outletScope}
                      </div>
                      {selectedAccount.bankName && (
                        <div className="text-sm text-gray-600 mt-1">
                          {selectedAccount.bankName}
                          {selectedAccount.iban && ` • IBAN: ${selectedAccount.iban.substring(0, 10)}...`}
                        </div>
                      )}
                    </div>
                    <button className="p-2 hover:bg-gray-50 rounded transition-colors flex-shrink-0">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Linked COA Account</div>
                    <div className="text-sm font-medium text-black">{selectedAccount.coaAccount}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Book Balance</div>
                    <div className="text-sm font-bold text-green-600">{formatCurrency(selectedAccount.bookBalance)}</div>
                  </div>
                  {selectedAccount.lastReconciliation && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Last Reconciliation</div>
                      <div className="text-sm font-medium text-black">{selectedAccount.lastReconciliation}</div>
                    </div>
                  )}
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
                  {selectedAccount.type === 'Bank' && (
                    <button
                      onClick={() => onNavigate('brs')}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors ml-auto whitespace-nowrap"
                    >
                      <FileCheck className="w-4 h-4" />
                      Open BRS
                    </button>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="border-b border-gray-200">
                  <div className="flex items-center px-4 overflow-x-auto">
                    {[
                      { id: 'settings', label: 'Settings' },
                      ...(selectedAccount.type === 'Bank' ? [
                        { id: 'brs', label: 'Reconciliation (BRS)' },
                        { id: 'cheques', label: 'Cheque Setup' }
                      ] : []),
                      { id: 'pos', label: 'POS & Settlement Mapping' },
                      { id: 'audit', label: 'Audit' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveDetailTab(tab.id as any)}
                        className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                          activeDetailTab === tab.id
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
                  {activeDetailTab === 'settings' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Name
                        </label>
                        <input
                          type="text"
                          value={selectedAccount.name}
                          readOnly
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ledger Code
                          </label>
                          <input
                            type="text"
                            value={selectedAccount.ledgerCode}
                            readOnly
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Currency
                          </label>
                          <input
                            type="text"
                            value={selectedAccount.currency}
                            readOnly
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>
                      </div>

                      {selectedAccount.type === 'Bank' && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Bank Name
                            </label>
                            <input
                              type="text"
                              value={selectedAccount.bankName || ''}
                              readOnly
                              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Account Number
                              </label>
                              <input
                                type="text"
                                value={selectedAccount.accountNumber || ''}
                                readOnly
                                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                IBAN
                              </label>
                              <input
                                type="text"
                                value={selectedAccount.iban || ''}
                                readOnly
                                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                              />
                            </div>
                          </div>
                        </>
                      )}

                      {selectedAccount.type === 'Cash' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Cash Type
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option>{selectedAccount.cashType}</option>
                            <option>Drawer</option>
                            <option>Petty Cash</option>
                            <option>Safe</option>
                          </select>
                        </div>
                      )}

                      {selectedAccount.type === 'Clearing' && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Clearing Type
                            </label>
                            <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option>{selectedAccount.clearingType}</option>
                              <option>Card</option>
                              <option>Gateway</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Processor / Gateway Name
                            </label>
                            <input
                              type="text"
                              value={selectedAccount.processor || ''}
                              readOnly
                              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {activeDetailTab === 'brs' && selectedAccount.type === 'Bank' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-blue-900 mb-1">
                              Bank Reconciliation Settings
                            </div>
                            <div className="text-sm text-blue-700">
                              Configure BRS settings, statement import templates, and auto-match rules for this bank account.
                            </div>
                          </div>
                        </div>
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={selectedAccount.brsStatus !== 'Disabled'}
                          className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                        />
                        <span className="text-sm text-gray-700 font-medium">Enable BRS for this account</span>
                      </label>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Statement Import Template
                        </label>
                        <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                          <option>Emirates NBD - Standard CSV</option>
                          <option>ADCB - Extended Format</option>
                          <option>Custom Template</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Default Matching Window (± Days)
                        </label>
                        <input
                          type="number"
                          defaultValue={3}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-bold text-black mb-3">Auto-Match Rules</h4>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <span className="text-sm text-gray-700">Match on exact amount + date window</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <span className="text-sm text-gray-700">Match if reference contains voucher/doc number</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <span className="text-sm text-gray-700">Allow many-to-one matching</span>
                          </label>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-bold text-black mb-3">Adjustment JV Accounts</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1.5">
                              Bank Charges Expense
                            </label>
                            <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option>5310 - Bank Charges</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1.5">
                              Interest Income
                            </label>
                            <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option>4300 - Interest Income</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDetailTab === 'cheques' && selectedAccount.type === 'Bank' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <Printer className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-purple-900 mb-1">
                              Cheque Books & Printing
                            </div>
                            <div className="text-sm text-purple-700">
                              Manage cheque books, configure printing templates, and track issued cheques.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-black">Cheque Books</h4>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                          <Plus className="w-4 h-4" />
                          Add Cheque Book
                        </button>
                      </div>

                      <div className="border border-gray-200 rounded-lg overflow-x-auto">
                        <table className="w-full min-w-[575px]">
                          <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Series</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Start - End</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Next Number</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Valid Period</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="px-4 py-3 text-sm text-gray-700">CHQ-2025-01</td>
                              <td className="px-4 py-3 text-sm text-gray-700">001001 - 001100</td>
                              <td className="px-4 py-3 text-sm font-medium text-black">001024</td>
                              <td className="px-4 py-3 text-sm text-gray-700">2025-01-01 to 2025-12-31</td>
                              <td className="px-4 py-3">
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                                  Active
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-bold text-black mb-3">Printing Settings</h4>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Cheque Designer Template
                            </label>
                            <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option>Emirates NBD - Standard</option>
                              <option>ADCB - Business</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Default Printer
                            </label>
                            <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                              <option>HP LaserJet - Finance Office</option>
                              <option>Canon Printer - Main Branch</option>
                            </select>
                          </div>

                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <span className="text-sm text-gray-700">Require manager PIN for reprint</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDetailTab === 'pos' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <DollarSign className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-green-900 mb-1">
                              POS & Settlement Mapping
                            </div>
                            <div className="text-sm text-green-700">
                              Connect this account to BillPro/ServePOS for automatic posting of cash sales, card sales, and settlements.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-black mb-3">Transaction Mapping</h4>
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                                Cash Sales →
                              </label>
                              <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                                <option>This Account</option>
                                <option>Other Cash Account</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                                Cash Receipts →
                              </label>
                              <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                                <option>This Account</option>
                                <option>Other Cash Account</option>
                              </select>
                            </div>
                          </div>

                          {selectedAccount.type === 'Clearing' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                                  Card Sales →
                                </label>
                                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                                  <option>This Account</option>
                                  <option>Other Clearing Account</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                                  Card Refunds →
                                </label>
                                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                                  <option>This Account</option>
                                  <option>Other Clearing Account</option>
                                </select>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-bold text-black mb-3">Outlet Mapping</h4>
                        <div className="text-sm text-gray-600 mb-3">
                          Assign this account to specific outlets or terminals for auto-posting.
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                          <Plus className="w-4 h-4" />
                          Add Outlet Mapping
                        </button>
                      </div>
                    </div>
                  )}

                  {activeDetailTab === 'audit' && (
                    <div className="space-y-3">
                      {[
                        { action: 'Account Created', user: 'Admin', date: '2025-01-01', details: 'Initial setup' },
                        { action: 'BRS Enabled', user: 'Finance Manager', date: '2025-01-02', details: 'Enabled reconciliation' },
                        { action: 'Cheque Book Added', user: 'Sarah K.', date: '2025-01-03', details: 'CHQ-2025-01 series' }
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
                <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <div className="text-sm font-medium text-gray-700">Select an account</div>
                <div className="text-sm text-gray-500">Choose an account from the list to view details</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
