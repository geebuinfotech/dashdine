import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  CheckCircle,
  Printer,
  Paperclip,
  Plus,
  Trash2,
  AlertTriangle,
  Upload,
  FileText
} from 'lucide-react';

interface JournalVoucherFormProps {
  onBack: () => void;
}

interface JournalLine {
  id: string;
  account: string;
  costCenter: string;
  debit: number;
  credit: number;
  narration: string;
  reference: string;
}

export default function JournalVoucherForm({ onBack }: JournalVoucherFormProps) {
  const [voucherNo, setVoucherNo] = useState('JV-MB-2025-0005');
  const [voucherDate, setVoucherDate] = useState('2025-01-07');
  const [outlet, setOutlet] = useState('main');
  const [reference, setReference] = useState('');
  const [narration, setNarration] = useState('');
  const [lines, setLines] = useState<JournalLine[]>([
    { id: '1', account: '', costCenter: '', debit: 0, credit: 0, narration: '', reference: '' },
    { id: '2', account: '', costCenter: '', debit: 0, credit: 0, narration: '', reference: '' }
  ]);

  const addLine = () => {
    setLines([
      ...lines,
      { id: Date.now().toString(), account: '', costCenter: '', debit: 0, credit: 0, narration: '', reference: '' }
    ]);
  };

  const removeLine = (id: string) => {
    if (lines.length > 2) {
      setLines(lines.filter(line => line.id !== id));
    }
  };

  const updateLine = (id: string, field: keyof JournalLine, value: any) => {
    setLines(lines.map(line => 
      line.id === id ? { ...line, [field]: value } : line
    ));
  };

  const totalDebit = lines.reduce((sum, line) => sum + (line.debit || 0), 0);
  const totalCredit = lines.reduce((sum, line) => sum + (line.credit || 0), 0);
  const isBalanced = totalDebit === totalCredit && totalDebit > 0;

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Journal Voucher</h1>
              <div className="flex items-center gap-3 mt-1 max-2xl:flex-wrap">
                <span className="text-sm text-gray-500">{voucherNo}</span>
                <span className="text-sm text-gray-300">•</span>
                <span className="text-sm text-gray-500">{voucherDate}</span>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap">
                  DRAFT
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button
              disabled={!isBalanced}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                isBalanced
                  ? 'bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              Post
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors whitespace-nowrap">
              Submit for Approval
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Paperclip className="w-4 h-4" />
              Attach
            </button>
          </div>
        </div>
      </div>

      {/* Row 1 - Meta Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-2">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Voucher Date</label>
            <input
              type="date"
              value={voucherDate}
              onChange={(e) => setVoucherDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Outlet / Cost Center</label>
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="main">Main Branch</option>
              <option value="branch2">Branch 2</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Reference</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="External ref..."
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-6">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Narration</label>
            <input
              type="text"
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              placeholder="Brief description of journal entry..."
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Row 2 - Main Workspace */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Lines Table */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          <div className="flex-1 overflow-auto p-4 sm:p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full min-w-[920px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-8">#</th>
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-3">Ledger Account</th>
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-40">Cost Center</th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Debit</th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Credit</th>
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-3">Line Narration</th>
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Reference</th>
                    <th className="text-center text-xs font-semibold text-gray-600 uppercase tracking-wider p-3 w-12">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line, index) => (
                    <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 text-sm text-gray-500">{index + 1}</td>
                      <td className="p-3">
                        <select
                          value={line.account}
                          onChange={(e) => updateLine(line.id, 'account', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select Account...</option>
                          <option value="1100">1100 - Cash on Hand</option>
                          <option value="1200">1200 - Bank Account - Emirates NBD</option>
                          <option value="2100">2100 - Accounts Payable</option>
                          <option value="4100">4100 - Food Sales</option>
                          <option value="5100">5100 - Rent Expense</option>
                          <option value="5200">5200 - Utilities Expense</option>
                          <option value="6100">6100 - Depreciation Expense</option>
                        </select>
                      </td>
                      <td className="p-3">
                        <select
                          value={line.costCenter}
                          onChange={(e) => updateLine(line.id, 'costCenter', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">None</option>
                          <option value="main">Main Branch</option>
                          <option value="branch2">Branch 2</option>
                        </select>
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={line.debit || ''}
                          onChange={(e) => updateLine(line.id, 'debit', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={line.credit || ''}
                          onChange={(e) => updateLine(line.id, 'credit', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={line.narration}
                          onChange={(e) => updateLine(line.id, 'narration', e.target.value)}
                          placeholder="Optional..."
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={line.reference}
                          onChange={(e) => updateLine(line.id, 'reference', e.target.value)}
                          placeholder="Ref..."
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => removeLine(line.id)}
                          disabled={lines.length <= 2}
                          className={`p-1.5 rounded transition-colors ${
                            lines.length > 2
                              ? 'hover:bg-red-50 text-red-600'
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50 border-t-2 border-gray-300">
                  <tr>
                    <td colSpan={3} className="p-3">
                      <button
                        onClick={addLine}
                        className="px-3 py-1.5 bg-white border border-gray-200 rounded text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4" />
                        Add Line
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <div className="text-xs text-gray-600 mb-1">Total Debit</div>
                      <div className="text-sm font-bold text-black">AED {totalDebit.toLocaleString()}</div>
                    </td>
                    <td className="p-3 text-right">
                      <div className="text-xs text-gray-600 mb-1">Total Credit</div>
                      <div className="text-sm font-bold text-black">AED {totalCredit.toLocaleString()}</div>
                    </td>
                    <td colSpan={3} className="p-3">
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${
                        isBalanced
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {isBalanced ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Balanced
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4" />
                            Unbalanced (Diff: AED {Math.abs(totalDebit - totalCredit).toLocaleString()})
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Right Panel - Side Cards */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto p-4 space-y-4">
          {/* Totals & Validation */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Totals & Validation</h3>
            
            <div className="space-y-2 text-xs mb-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Debit</span>
                <span className="font-medium text-black">AED {totalDebit.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Credit</span>
                <span className="font-medium text-black">AED {totalCredit.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-600">Difference</span>
                <span className={`font-bold ${
                  totalDebit === totalCredit ? 'text-green-600' : 'text-red-600'
                }`}>
                  AED {Math.abs(totalDebit - totalCredit).toLocaleString()}
                </span>
              </div>
            </div>

            <div className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
              isBalanced ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              {isBalanced ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Voucher is balanced</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4" />
                  <span>Debit and credit must match</span>
                </>
              )}
            </div>
          </div>

          {/* Attachments */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Attachments</h3>
            
            <button className="w-full px-3 py-2 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-gray-400 transition-colors flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              Upload PDF/Image
            </button>

            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 p-2 bg-gray-50 rounded text-xs">
                <FileText className="w-4 h-4 text-gray-400" />
                <span className="flex-1 text-gray-700 min-w-0">invoice-12345.pdf</span>
                <button className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Approvals */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Approvals</h3>
            
            <div className="text-xs text-gray-600 mb-2">
              <div className="flex items-center justify-between mb-1">
                <span>Approval Required</span>
                <span className="font-medium text-black">No</span>
              </div>
              <div className="text-[10px] text-gray-500">
                Amount {'<'} AED 10,000 and not backdated
              </div>
            </div>
          </div>

          {/* Posting Preview */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Posting Preview</h3>
            
            <div className="space-y-2 text-xs">
              {lines.filter(l => l.account).map((line, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-gray-600">{line.account}</span>
                  <span className="font-medium text-black">
                    {line.debit > 0 ? `Dr ${line.debit}` : `Cr ${line.credit}`}
                  </span>
                </div>
              ))}
            </div>

            {isBalanced && (
              <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
                Will create Journal ID: JV-MB-2025-0005
              </div>
            )}
          </div>

          {/* Audit */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Audit</h3>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Created By</span>
                <span className="text-black">Finance User</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Created</span>
                <span className="text-black">2025-01-07 14:30</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Last Edit</span>
                <span className="text-black">2025-01-07 14:35</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
