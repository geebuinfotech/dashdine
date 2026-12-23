import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Send,
  CheckCircle,
  Printer,
  MoreVertical,
  Plus,
  Trash2,
  Upload,
  Paperclip,
  AlertTriangle,
  Lock,
  FileText
} from 'lucide-react';

interface JVLine {
  id: string;
  ledger: string;
  subLedger?: string;
  outlet?: string;
  costCenter?: string;
  debit: string;
  credit: string;
  narration: string;
  reference?: string;
}

interface JournalVoucherFormEnhancedProps {
  onBack: () => void;
  editVoucher?: any;
}

export default function JournalVoucherFormEnhanced({ onBack, editVoucher }: JournalVoucherFormEnhancedProps) {
  const [formData, setFormData] = useState({
    voucherNo: editVoucher?.voucherNo || 'JV-MB-2025-AUTO',
    date: editVoucher?.date || '2025-01-07',
    outlet: editVoucher?.outlet || 'Main Branch',
    costCenter: editVoucher?.costCenter || '',
    reference: editVoucher?.reference || '',
    narration: editVoucher?.narration || '',
    tags: editVoucher?.tags || [],
    status: editVoucher?.status || 'draft'
  });

  const [lines, setLines] = useState<JVLine[]>([
    { id: '1', ledger: '', subLedger: '', outlet: '', costCenter: '', debit: '', credit: '', narration: '', reference: '' },
    { id: '2', ledger: '', subLedger: '', outlet: '', costCenter: '', debit: '', credit: '', narration: '', reference: '' }
  ]);

  const [attachments, setAttachments] = useState<any[]>([]);
  const [showTemplateModal, setShowTemplateModal] = useState(false);

  const addLine = () => {
    const newLine: JVLine = {
      id: Date.now().toString(),
      ledger: '',
      subLedger: '',
      outlet: '',
      costCenter: '',
      debit: '',
      credit: '',
      narration: '',
      reference: ''
    };
    setLines([...lines, newLine]);
  };

  const removeLine = (id: string) => {
    if (lines.length > 2) {
      setLines(lines.filter(line => line.id !== id));
    }
  };

  const updateLine = (id: string, field: keyof JVLine, value: string) => {
    setLines(lines.map(line => 
      line.id === id ? { ...line, [field]: value } : line
    ));
  };

  const calculateTotals = () => {
    const totalDebit = lines.reduce((sum, line) => sum + (parseFloat(line.debit) || 0), 0);
    const totalCredit = lines.reduce((sum, line) => sum + (parseFloat(line.credit) || 0), 0);
    const difference = totalDebit - totalCredit;
    return { totalDebit, totalCredit, difference, isBalanced: Math.abs(difference) < 0.01 };
  };

  const totals = calculateTotals();

  const getStatusBadge = () => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'pending-approval': 'bg-yellow-100 text-yellow-700',
      'approved': 'bg-blue-100 text-blue-700',
      'posted': 'bg-green-100 text-green-700'
    };
    return (
      <span className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium ${styles[formData.status as keyof typeof styles]}`}>
        {formData.status.toUpperCase().replace('-', ' ')}
      </span>
    );
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm flex-shrink-0">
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
                <h1 className="text-xl font-bold text-black">Journal Voucher</h1>
                <p className="text-sm text-gray-500">Create double-entry journal</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">JV No:</span>
                <span className="font-mono font-medium text-black">{formData.voucherNo}</span>
              </div>
              <div className="w-px h-6 bg-gray-300" />
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Date:</span>
                <span className="text-black">{formData.date}</span>
              </div>
              <div className="w-px h-6 bg-gray-300" />
              {getStatusBadge()}
            </div>

            {/* Right */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Send className="w-4 h-4" />
                Submit for Approval
              </button>
              <button 
                disabled={!totals.isBalanced || formData.status === 'posted'}
                className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <CheckCircle className="w-4 h-4" />
                Post
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Printer className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 1 - Meta Strip */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs text-gray-600 mb-1">Outlet</label>
              <select
                value={formData.outlet}
                onChange={(e) => setFormData({ ...formData, outlet: e.target.value })}
                className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Main Branch</option>
                <option>Marina Mall</option>
                <option>JBR</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs text-gray-600 mb-1">Cost Center</label>
              <select
                value={formData.costCenter}
                onChange={(e) => setFormData({ ...formData, costCenter: e.target.value })}
                className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">None</option>
                <option>CC-KIT</option>
                <option>CC-BAR</option>
                <option>CC-ADM</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs text-gray-600 mb-1">Reference</label>
              <input
                type="text"
                value={formData.reference}
                onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                placeholder="Optional"
                className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div className="lg:col-span-6">
              <label className="block text-xs text-gray-600 mb-1">Narration</label>
              <input
                type="text"
                value={formData.narration}
                onChange={(e) => setFormData({ ...formData, narration: e.target.value })}
                placeholder="Brief description of this voucher..."
                className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Main Workspace */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full">
          {/* Lines Grid - col-span-8 */}
          <div className="xl:col-span-8 bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden">
            <div className="flex-1 overflow-auto">
              <table className="w-full min-w-[805px]">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase w-[200px]">Ledger</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase w-[150px]">Sub-Ledger</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase w-[100px]">Cost Center</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase w-[120px]">Debit</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase w-[120px]">Credit</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Narration</th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-gray-600 uppercase w-[50px]"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {lines.map((line, idx) => (
                    <tr key={line.id} className="hover:bg-gray-50">
                      <td className="px-3 py-2">
                        <select
                          value={line.ledger}
                          onChange={(e) => updateLine(line.id, 'ledger', e.target.value)}
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select...</option>
                          <option>5100 - Rent Expense</option>
                          <option>5200 - Utilities</option>
                          <option>5300 - Depreciation</option>
                          <option>2100 - Accounts Payable</option>
                          <option>1100 - Cash</option>
                          <option>1200 - Bank - Emirates NBD</option>
                        </select>
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="text"
                          value={line.subLedger}
                          onChange={(e) => updateLine(line.id, 'subLedger', e.target.value)}
                          placeholder="Optional"
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <select
                          value={line.costCenter}
                          onChange={(e) => updateLine(line.id, 'costCenter', e.target.value)}
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">-</option>
                          <option>CC-KIT</option>
                          <option>CC-BAR</option>
                          <option>CC-ADM</option>
                        </select>
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          step="0.01"
                          value={line.debit}
                          onChange={(e) => updateLine(line.id, 'debit', e.target.value)}
                          placeholder="0.00"
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-right text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          step="0.01"
                          value={line.credit}
                          onChange={(e) => updateLine(line.id, 'credit', e.target.value)}
                          placeholder="0.00"
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-right text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="text"
                          value={line.narration}
                          onChange={(e) => updateLine(line.id, 'narration', e.target.value)}
                          placeholder="Line description"
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          onClick={() => removeLine(line.id)}
                          disabled={lines.length <= 2}
                          className="p-1 text-gray-400 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer - Totals & Add Line */}
            <div className="border-t border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={addLine}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Line
                </button>

                <div className="flex items-center gap-6 text-sm max-2xl:flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Total Dr:</span>
                    <span className="font-bold text-black">AED {totals.totalDebit.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Total Cr:</span>
                    <span className="font-bold text-black">AED {totals.totalCredit.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Difference:</span>
                    <span className={`font-bold ${totals.isBalanced ? 'text-green-600' : 'text-red-600'}`}>
                      {totals.isBalanced ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Balanced
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="w-4 h-4" />
                          AED {Math.abs(totals.difference).toFixed(2)}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {!totals.isBalanced && (
                <div className="p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  Voucher must be balanced before posting. Total Debit must equal Total Credit.
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - col-span-4 */}
          <div className="xl:col-span-4 space-y-4 overflow-y-auto">
            {/* Totals & Checks */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Totals & Validation</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-bold text-black">AED {totals.totalDebit.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-bold text-black">AED {totals.totalCredit.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Status:</span>
                  {totals.isBalanced ? (
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle className="w-3 h-3" />
                      Balanced
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded flex items-center gap-1 whitespace-nowrap">
                      <AlertTriangle className="w-3 h-3" />
                      Unbalanced
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Attachments */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Attachments</h3>
              
              <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-medium rounded hover:bg-gray-100 transition-colors">
                <Upload className="w-4 h-4" />
                Upload Files
              </button>

              {attachments.length > 0 && (
                <div className="mt-3 space-y-2">
                  {attachments.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded gap-y-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Paperclip className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-700">{file.name}</span>
                      </div>
                      <button className="text-gray-400 hover:text-red-600 flex-shrink-0">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 text-xs text-gray-500">
                Supported: PDF, JPG, PNG (max 5MB)
              </div>
            </div>

            {/* Template */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Template</h3>
              
              <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-black mb-2 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option value="">Apply template...</option>
                <option>Monthly Rent - Main Branch</option>
                <option>Depreciation - Equipment</option>
                <option>Accrued Expenses</option>
              </select>

              <button
                onClick={() => setShowTemplateModal(true)}
                className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded hover:bg-gray-50 transition-colors"
              >
                Save as Template
              </button>
            </div>

            {/* Approval */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Approval Workflow</h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Policy:</span>
                  <span className="text-black">Required</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Approver:</span>
                  <span className="text-black">Finance Manager</span>
                </div>
              </div>

              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                Maker-checker enabled. Voucher will be locked after posting.
              </div>
            </div>

            {/* Posting Info */}
            {formData.status === 'posted' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded">
                  <Lock className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-green-700">
                    <div className="font-medium mb-1">Voucher Posted & Locked</div>
                    <div>This voucher cannot be edited. Create a reversal JV to undo.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
