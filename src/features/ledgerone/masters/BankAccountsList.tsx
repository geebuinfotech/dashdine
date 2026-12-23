import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Upload,
  Filter,
  Eye,
  Edit,
  Building2,
  CheckCircle2,
  AlertCircle,
  FileText,
  CreditCard,
  ChevronRight
} from 'lucide-react';

interface BankAccountsListProps {
  onNavigate: (screen: string, data?: any) => void;
}

interface BankAccount {
  id: string;
  accountCode: string;
  accountName: string;
  bankName: string;
  iban: string;
  accountNumber: string;
  outlet: string;
  currency: string;
  linkedGL: string;
  brsEnabled: boolean;
  brsStatus: 'OK' | 'Pending' | 'Overdue';
  unreconciledCount: number;
  lastReconDate?: string;
  nextChequeNo?: string;
  signatoriesCount: number;
  type: 'Bank' | 'Cash' | 'Clearing';
}

export default function BankAccountsList({ onNavigate }: BankAccountsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null);
  const [filterType, setFilterType] = useState('All');

  const mockAccounts: BankAccount[] = [
    {
      id: '1',
      accountCode: 'BNK-001',
      accountName: 'Main Operating Account',
      bankName: 'Emirates NBD',
      iban: 'AE07 0331 2345 6789 0123 456',
      accountNumber: '123456789',
      outlet: 'All Outlets',
      currency: 'AED',
      linkedGL: '1010 - Emirates NBD Current',
      brsEnabled: true,
      brsStatus: 'OK',
      unreconciledCount: 3,
      lastReconDate: '2025-01-06',
      nextChequeNo: 'CHQ-001235',
      signatoriesCount: 3,
      type: 'Bank'
    },
    {
      id: '2',
      accountCode: 'BNK-002',
      accountName: 'Payroll Account',
      bankName: 'ADCB',
      iban: 'AE05 0030 0012 3456 7890 123',
      accountNumber: '987654321',
      outlet: 'Main Branch',
      currency: 'AED',
      linkedGL: '1020 - ADCB Payroll',
      brsEnabled: true,
      brsStatus: 'Pending',
      unreconciledCount: 12,
      lastReconDate: '2024-12-31',
      signatoriesCount: 2,
      type: 'Bank'
    },
    {
      id: '3',
      accountCode: 'CLR-001',
      accountName: 'Card Clearing - Network',
      bankName: 'Network International',
      iban: '-',
      accountNumber: 'MID-123456',
      outlet: 'All Outlets',
      currency: 'AED',
      linkedGL: '1090 - Card Clearing',
      brsEnabled: true,
      brsStatus: 'OK',
      unreconciledCount: 8,
      signatoriesCount: 0,
      type: 'Clearing'
    },
    {
      id: '4',
      accountCode: 'CSH-001',
      accountName: 'Main Cash Drawer',
      bankName: '-',
      iban: '-',
      accountNumber: '-',
      outlet: 'Main Branch',
      currency: 'AED',
      linkedGL: '1001 - Cash on Hand',
      brsEnabled: false,
      brsStatus: 'OK',
      unreconciledCount: 0,
      signatoriesCount: 0,
      type: 'Cash'
    }
  ];

  const getBRSStatusBadge = (status: BankAccount['brsStatus']) => {
    const styles = {
      'OK': 'bg-green-100 text-green-700',
      'Pending': 'bg-yellow-100 text-yellow-700',
      'Overdue': 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getTypeBadge = (type: BankAccount['type']) => {
    const styles = {
      'Bank': 'bg-blue-100 text-blue-700',
      'Cash': 'bg-green-100 text-green-700',
      'Clearing': 'bg-purple-100 text-purple-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[type]}`}>
        {type}
      </span>
    );
  };

  const maskIBAN = (iban: string) => {
    if (iban === '-') return '-';
    const parts = iban.split(' ');
    if (parts.length < 4) return iban;
    return `${parts[0]} ${parts[1]} •••• •••• ${parts[parts.length - 1]}`;
  };

  const stats = {
    active: mockAccounts.filter(a => a.type === 'Bank' || a.type === 'Cash').length,
    brsEnabled: mockAccounts.filter(a => a.brsEnabled).length,
    unreconciled: mockAccounts.reduce((sum, a) => sum + a.unreconciledCount, 0),
    chequeBooks: mockAccounts.filter(a => a.nextChequeNo).length,
    clearing: mockAccounts.filter(a => a.type === 'Clearing').length,
    failed: 0
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Bank Accounts</h1>
              <p className="text-sm text-gray-500">Manage bank accounts, clearing, and reconciliation</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Bank / IBAN / Account Name / GL..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => onNavigate('bank-account-create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New Bank Account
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
      </div>

      {/* Row 1 - KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{stats.active}</div>
              <div className="text-xs text-gray-500">Active Accounts</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.brsEnabled}</div>
              <div className="text-xs text-gray-500">BRS Enabled</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.unreconciled}</div>
              <div className="text-xs text-gray-500">Unreconciled Items</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-purple-600">{stats.chequeBooks}</div>
              <div className="text-xs text-gray-500">Cheque Books Active</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-indigo-600">{stats.clearing}</div>
              <div className="text-xs text-gray-500">Clearing Accounts</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.failed}</div>
              <div className="text-xs text-gray-500">Failed Matches</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Filters Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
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
            <option>Clearing</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Marina Mall</option>
            <option>All Outlets</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Currencies</option>
            <option>AED</option>
            <option>USD</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>BRS: All</option>
            <option>BRS: Enabled</option>
            <option>BRS: Disabled</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has Cheque Series</span>
          </label>
        </div>
      </div>

      {/* Row 3 - Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Account Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Bank</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">IBAN</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet Scope</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Currency</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Linked GL</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">BRS Status</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Unreconciled</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockAccounts.map((account) => (
                  <tr
                    key={account.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAccount(account)}
                  >
                    <td className="px-4 py-3">
                      <div>
                        <div className="text-sm font-medium text-black">{account.accountName}</div>
                        <div className="text-xs text-gray-500">{account.accountCode}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getTypeBadge(account.type)}
                        <span className="text-sm text-gray-700">{account.bankName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-gray-700">{maskIBAN(account.iban)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{account.outlet}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{account.currency}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{account.linkedGL}</span>
                    </td>
                    <td className="px-4 py-3">
                      {account.brsEnabled ? (
                        <div className="space-y-1">
                          {getBRSStatusBadge(account.brsStatus)}
                          {account.lastReconDate && (
                            <div className="text-xs text-gray-500">Last: {account.lastReconDate}</div>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">Disabled</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {account.unreconciledCount > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
                          <AlertCircle className="w-3 h-3" />
                          {account.unreconciledCount}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedAccount(account)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {account.brsEnabled && (
                          <button
                            onClick={() => onNavigate('brs', account)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Open BRS"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {account.nextChequeNo && (
                          <button
                            className="p-1.5 text-purple-600 hover:bg-purple-50 rounded transition-colors"
                            title="Cheques"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onNavigate('bank-account-edit', account)}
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

      {/* Right Drawer - Account Quick View */}
      {selectedAccount && (
        <div className="fixed right-0 top-0 bottom-0 w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Account Quick View</h3>
              <button
                onClick={() => setSelectedAccount(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-medium text-black">{selectedAccount.accountName}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedAccount.accountCode}</div>
                  </div>
                  {getTypeBadge(selectedAccount.type)}
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank:</span>
                    <span className="text-black">{selectedAccount.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IBAN:</span>
                    <span className="text-black font-mono">{maskIBAN(selectedAccount.iban)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Currency:</span>
                    <span className="text-black">{selectedAccount.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Linked GL:</span>
                    <span className="text-black">{selectedAccount.linkedGL}</span>
                  </div>
                </div>
              </div>

              {selectedAccount.brsEnabled && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-sm font-bold text-blue-900 mb-3">BRS Status</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-blue-700">Status:</span>
                      {getBRSStatusBadge(selectedAccount.brsStatus)}
                    </div>
                    {selectedAccount.lastReconDate && (
                      <div className="flex justify-between">
                        <span className="text-blue-700">Last Reconciled:</span>
                        <span className="text-blue-900">{selectedAccount.lastReconDate}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-blue-700">Unreconciled:</span>
                      <span className={`font-medium ${selectedAccount.unreconciledCount > 0 ? 'text-orange-700' : 'text-green-700'}`}>
                        {selectedAccount.unreconciledCount} items
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {selectedAccount.nextChequeNo && (
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="text-sm font-bold text-purple-900 mb-3">Cheque Information</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-purple-700">Next Cheque No:</span>
                      <span className="font-mono text-purple-900">{selectedAccount.nextChequeNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-700">Signatories:</span>
                      <span className="text-purple-900">{selectedAccount.signatoriesCount} active</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <button
                  onClick={() => onNavigate('bank-account-edit', selectedAccount)}
                  className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                >
                  Edit Account
                </button>
                {selectedAccount.brsEnabled && (
                  <button
                    onClick={() => onNavigate('brs', selectedAccount)}
                    className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Open BRS
                  </button>
                )}
                {selectedAccount.type === 'Clearing' && (
                  <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    View Clearing Ledger
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
