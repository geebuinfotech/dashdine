import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Upload,
  Plus,
  Trash2,
  Play
} from 'lucide-react';

interface BankAccountFormProps {
  onBack: () => void;
  accountData?: any;
}

interface Signatory {
  id: string;
  name: string;
  role: string;
  signatureSample?: string;
  active: boolean;
  limit?: number;
}

interface ChequeBook {
  id: string;
  bookName: string;
  startNo: string;
  endNo: string;
  nextNo: string;
  validFrom: string;
  validTo: string;
  status: 'Active' | 'Closed';
}

export default function BankAccountForm({ onBack, accountData }: BankAccountFormProps) {
  const [activeTab, setActiveTab] = useState<'gl' | 'signatories' | 'cheques' | 'brs' | 'clearing' | 'audit'>('gl');
  
  const [formData, setFormData] = useState({
    accountCode: accountData?.accountCode || 'BNK-003',
    bankName: accountData?.bankName || '',
    accountName: accountData?.accountName || '',
    accountNumber: accountData?.accountNumber || '',
    iban: accountData?.iban || '',
    currency: accountData?.currency || 'AED',
    outletScope: accountData?.outlet || 'All',
    openingBalance: '',
    
    // GL Mapping
    linkedGL: accountData?.linkedGL || '',
    chargesAccount: '',
    interestAccount: '',
    suspenseAccount: '',
    
    // BRS Settings
    brsEnabled: accountData?.brsEnabled || false,
    statementTemplate: '',
    matchingWindow: '3',
    matchingStrategy: 'exact',
    closeLockEnabled: true,
    
    // Clearing
    clearingType: '',
    gateways: [] as string[],
    settlementCycle: 'T+1'
  });

  const [signatories, setSignatories] = useState<Signatory[]>([
    {
      id: '1',
      name: 'Ahmed Al Mansoori',
      role: 'Finance Manager',
      active: true,
      limit: 100000
    },
    {
      id: '2',
      name: 'Sarah Khan',
      role: 'CFO',
      active: true
    }
  ]);

  const [chequeBooks, setChequeBooks] = useState<ChequeBook[]>([
    {
      id: '1',
      bookName: 'Emirates NBD - Book 1',
      startNo: 'CHQ-001001',
      endNo: 'CHQ-001100',
      nextNo: 'CHQ-001235',
      validFrom: '2025-01-01',
      validTo: '2025-12-31',
      status: 'Active'
    }
  ]);

  const mappingHealth = {
    linkedGL: !!formData.linkedGL,
    chargesAccount: !!formData.chargesAccount,
    overall: !!formData.linkedGL
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Row 0 - Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Bank Account</h1>
                <p className="text-sm text-gray-500">Manage account details and settings</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Account:</span>
                <span className="text-sm font-mono font-medium text-black">{formData.accountCode}</span>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
                ACTIVE
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Save className="w-4 h-4" />
                Save
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                Save & Setup BRS
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Play className="w-4 h-4" />
                Test Import
              </button>
            </div>
          </div>
        </div>

        {/* Row 1 - Meta Strip */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Bank Name *</label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                placeholder="Emirates NBD"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Account Name *</label>
              <input
                type="text"
                value={formData.accountName}
                onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                placeholder="Main Operating Account"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Account Number *</label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                placeholder="123456789"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">IBAN</label>
              <input
                type="text"
                value={formData.iban}
                onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                placeholder="AE07 0331 ..."
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Currency *</label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>AED</option>
                <option>USD</option>
                <option>EUR</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Outlet Scope *</label>
              <select
                value={formData.outletScope}
                onChange={(e) => setFormData({ ...formData, outletScope: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>All Outlets</option>
                <option>Main Branch</option>
                <option>Marina Mall</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - 3-Panel Layout */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* A) Left Panel - Identity */}
          <div className="xl:col-span-3 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Bank Identity</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
                  <input
                    type="text"
                    placeholder="Dubai Main Branch"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SWIFT Code</label>
                  <input
                    type="text"
                    placeholder="EBILAEAD"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <textarea
                    rows={3}
                    placeholder="Bank address..."
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Internal notes..."
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* B) Center Panel - Tabs */}
          <div className="xl:col-span-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden h-full flex flex-col max-lg:block max-lg:overflow-y-auto">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex items-center px-4 overflow-x-auto">
                  {[
                    { id: 'gl', label: 'GL Mapping' },
                    { id: 'signatories', label: 'Signatories' },
                    { id: 'cheques', label: 'Cheque Books' },
                    { id: 'brs', label: 'BRS Settings' },
                    { id: 'clearing', label: 'Settlement & Clearing' },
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

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {activeTab === 'gl' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
                      <strong>Required:</strong> Link this bank account to a General Ledger account for posting.
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Linked GL Account *
                      </label>
                      <select
                        value={formData.linkedGL}
                        onChange={(e) => setFormData({ ...formData, linkedGL: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select GL account...</option>
                        <option value="1010">1010 - Emirates NBD Current</option>
                        <option value="1020">1020 - ADCB Payroll</option>
                        <option value="1030">1030 - ENBD Savings</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Default Bank Charges Expense Account
                      </label>
                      <select
                        value={formData.chargesAccount}
                        onChange={(e) => setFormData({ ...formData, chargesAccount: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="5300">5300 - Bank Charges</option>
                        <option value="5310">5310 - Transaction Fees</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Default Interest Income Account
                      </label>
                      <select
                        value={formData.interestAccount}
                        onChange={(e) => setFormData({ ...formData, interestAccount: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="6100">6100 - Interest Income</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Default Suspense/Rounding Account
                      </label>
                      <select
                        value={formData.suspenseAccount}
                        onChange={(e) => setFormData({ ...formData, suspenseAccount: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select account...</option>
                        <option value="1099">1099 - Suspense Account</option>
                      </select>
                    </div>
                  </div>
                )}

                {activeTab === 'signatories' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-sm font-bold text-black">Authorized Signatories</h3>
                      <button className="flex items-center gap-2 px-3 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                        <Plus className="w-4 h-4" />
                        Add Signatory
                      </button>
                    </div>

                    <div className="border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[575px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Name</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Role</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Limit</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {signatories.map((signatory) => (
                            <tr key={signatory.id}>
                              <td className="px-4 py-3 text-sm text-black">{signatory.name}</td>
                              <td className="px-4 py-3 text-sm text-gray-700">{signatory.role}</td>
                              <td className="px-4 py-3 text-sm text-right text-gray-700">
                                {signatory.limit ? `AED ${signatory.limit.toLocaleString()}` : 'Unlimited'}
                              </td>
                              <td className="px-4 py-3">
                                <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                                  signatory.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                }`}>
                                  {signatory.active ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Require signatory verification for cheque printing</span>
                    </label>
                  </div>
                )}

                {activeTab === 'cheques' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-sm font-bold text-black">Cheque Books & Series</h3>
                      <button className="flex items-center gap-2 px-3 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                        <Plus className="w-4 h-4" />
                        Add Cheque Book
                      </button>
                    </div>

                    <div className="space-y-3">
                      {chequeBooks.map((book) => (
                        <div key={book.id} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <div className="text-sm font-medium text-black">{book.bookName}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{book.startNo} - {book.endNo}</div>
                            </div>
                            <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                              book.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                            }`}>
                              {book.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <div className="text-gray-600 mb-1">Next Cheque No:</div>
                              <div className="font-mono text-black">{book.nextNo}</div>
                            </div>
                            <div>
                              <div className="text-gray-600 mb-1">Valid From:</div>
                              <div className="text-black">{book.validFrom}</div>
                            </div>
                            <div>
                              <div className="text-gray-600 mb-1">Valid To:</div>
                              <div className="text-black">{book.validTo}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'brs' && (
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-[#F59E0B] transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.brsEnabled}
                        onChange={(e) => setFormData({ ...formData, brsEnabled: e.target.checked })}
                        className="w-5 h-5 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <div>
                        <div className="text-sm font-medium text-black">Enable Bank Reconciliation (BRS)</div>
                        <div className="text-xs text-gray-500 mt-0.5">Allow statement import and matching</div>
                      </div>
                    </label>

                    {formData.brsEnabled && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Statement Import Template
                          </label>
                          <select
                            value={formData.statementTemplate}
                            onChange={(e) => setFormData({ ...formData, statementTemplate: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select template...</option>
                            <option>Emirates NBD CSV</option>
                            <option>ADCB Excel</option>
                            <option>Standard CSV (Custom Mapping)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Matching Window (± days)
                          </label>
                          <input
                            type="number"
                            value={formData.matchingWindow}
                            onChange={(e) => setFormData({ ...formData, matchingWindow: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Default Matching Strategy
                          </label>
                          <select
                            value={formData.matchingStrategy}
                            onChange={(e) => setFormData({ ...formData, matchingStrategy: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="exact">Exact → Ref contains doc no → Batch match</option>
                            <option value="ref_first">Reference first → Exact amount</option>
                            <option value="amount_first">Amount first → Reference</option>
                          </select>
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.closeLockEnabled}
                            onChange={(e) => setFormData({ ...formData, closeLockEnabled: e.target.checked })}
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">Lock period after BRS close (recommended)</span>
                        </label>
                      </>
                    )}
                  </div>
                )}

                {activeTab === 'clearing' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-sm text-purple-700">
                      Link this bank account to settlement flows from payment gateways.
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        This bank receives settlements from
                      </label>
                      <div className="space-y-2">
                        {['Network International', 'Telr', 'PayTabs'].map((gateway) => (
                          <label key={gateway} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                            />
                            <span className="text-sm text-gray-700">{gateway}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expected Settlement Cycle
                      </label>
                      <select
                        value={formData.settlementCycle}
                        onChange={(e) => setFormData({ ...formData, settlementCycle: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="T+1">T+1 (Next day)</option>
                        <option value="T+2">T+2 (2 days)</option>
                        <option value="T+3">T+3 (3 days)</option>
                      </select>
                    </div>
                  </div>
                )}

                {activeTab === 'audit' && (
                  <div className="text-center py-8 text-sm text-gray-500">
                    Audit log will show all changes to this account
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* C) Right Panel - Health */}
          <div className="xl:col-span-3 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
              <h3 className="text-sm font-bold text-black mb-4">Account Health</h3>
              
              <div className="space-y-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-600">GL Mapping:</span>
                    {mappingHealth.linkedGL ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                    )}
                  </div>
                  <div className="text-xs text-gray-700">
                    {mappingHealth.linkedGL ? 'Configured' : 'Missing - Required'}
                  </div>
                </div>

                {formData.brsEnabled && (
                  <>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="text-xs text-blue-700 mb-1">Last BRS Close:</div>
                      <div className="text-sm font-medium text-blue-900">2025-01-06</div>
                    </div>

                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="text-xs text-orange-700 mb-1">Unreconciled:</div>
                      <div className="text-sm font-medium text-orange-900">3 items (8 days)</div>
                    </div>
                  </>
                )}

                <div className="pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-700 mb-2">Quick Links</div>
                  <div className="space-y-2">
                    {formData.brsEnabled && (
                      <button className="w-full text-left px-3 py-2 bg-blue-50 text-blue-700 text-xs rounded hover:bg-blue-100 transition-colors">
                        → Open BRS
                      </button>
                    )}
                    {chequeBooks.length > 0 && (
                      <button className="w-full text-left px-3 py-2 bg-purple-50 text-purple-700 text-xs rounded hover:bg-purple-100 transition-colors">
                        → Cheque Register
                      </button>
                    )}
                    <button className="w-full text-left px-3 py-2 bg-green-50 text-green-700 text-xs rounded hover:bg-green-100 transition-colors">
                      → View GL Ledger
                    </button>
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
