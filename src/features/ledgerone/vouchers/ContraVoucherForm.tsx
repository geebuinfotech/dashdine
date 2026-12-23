import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  CheckCircle,
  Printer,
  Upload,
  ArrowRight,
  FileText,
  Trash2
} from 'lucide-react';

interface ContraVoucherFormProps {
  onBack: () => void;
}

export default function ContraVoucherForm({ onBack }: ContraVoucherFormProps) {
  const [contraNo, setContraNo] = useState('CNT-MB-2025-0012');
  const [contraDate, setContraDate] = useState('2025-01-07');
  const [fromAccount, setFromAccount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [narration, setNarration] = useState('');
  const [hasFees, setHasFees] = useState(false);
  const [feeAmount, setFeeAmount] = useState('');
  const [feeAccount, setFeeAccount] = useState('');

  const netAmount = parseFloat(amount || '0') - (hasFees ? parseFloat(feeAmount || '0') : 0);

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
              <h1 className="text-xl font-bold text-black">Contra Voucher</h1>
              <div className="flex items-center gap-3 mt-1 max-2xl:flex-wrap">
                <span className="text-sm text-gray-500">{contraNo}</span>
                <span className="text-sm text-gray-300">•</span>
                <span className="text-sm text-gray-500">{contraDate}</span>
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
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap">
              <CheckCircle className="w-4 h-4" />
              Post
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        </div>
      </div>

      {/* Row 1 - Transfer Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-6 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">From Account *</label>
            <select
              value={fromAccount}
              onChange={(e) => setFromAccount(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="">Select Account...</option>
              <optgroup label="Cash Accounts">
                <option value="CASH-MB">Cash - Main Branch</option>
                <option value="CASH-B2">Cash - Branch 2</option>
                <option value="PETTY">Petty Cash</option>
              </optgroup>
              <optgroup label="Bank Accounts">
                <option value="ENBD-001">Emirates NBD - Current A/c</option>
                <option value="ADCB-002">ADCB - Savings A/c</option>
                <option value="FAB-003">FAB - Business A/c</option>
              </optgroup>
            </select>
          </div>

          <div className="col-span-1 flex items-end justify-center pb-2">
            <ArrowRight className="w-6 h-6 text-[#F59E0B]" />
          </div>

          <div className="lg:col-span-3">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">To Account *</label>
            <select
              value={toAccount}
              onChange={(e) => setToAccount(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="">Select Account...</option>
              <optgroup label="Cash Accounts">
                <option value="CASH-MB">Cash - Main Branch</option>
                <option value="CASH-B2">Cash - Branch 2</option>
                <option value="PETTY">Petty Cash</option>
              </optgroup>
              <optgroup label="Bank Accounts">
                <option value="ENBD-001">Emirates NBD - Current A/c</option>
                <option value="ADCB-002">ADCB - Savings A/c</option>
                <option value="FAB-003">FAB - Business A/c</option>
              </optgroup>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Amount *</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-3">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Reference</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Deposit slip / Transfer ref..."
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-12">
            <label className="text-xs text-gray-600 mb-1.5 block font-medium">Narration</label>
            <input
              type="text"
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              placeholder="Brief description of transfer..."
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Row 2 - Split Workspace */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Transfer Details Card */}
          <div className="xl:col-span-8">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
              <h3 className="text-sm font-semibold text-black mb-4">Transfer Details</h3>

              {/* Transfer Summary */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">From</div>
                      <div className="px-3 py-1.5 bg-white border border-gray-200 rounded text-sm font-medium text-black">
                        {fromAccount || 'Not Selected'}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">To</div>
                      <div className="px-3 py-1.5 bg-white border border-gray-200 rounded text-sm font-medium text-black">
                        {toAccount || 'Not Selected'}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">Transfer Amount</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">
                      AED {parseFloat(amount || '0').toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank Fees Section */}
              <div className="mb-4">
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasFees}
                    onChange={(e) => setHasFees(e.target.checked)}
                    className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                  />
                  Deduct bank charges / transfer fees
                </label>

                {hasFees && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-6">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block font-medium">Fee Amount</label>
                      <input
                        type="number"
                        value={feeAmount}
                        onChange={(e) => setFeeAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block font-medium">Fee Account</label>
                      <select
                        value={feeAccount}
                        onChange={(e) => setFeeAccount(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select Account...</option>
                        <option value="5300">5300 - Bank Charges</option>
                        <option value="5310">5310 - Transfer Fees</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Effective Date */}
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block font-medium">Effective Date (for BRS matching)</label>
                <input
                  type="date"
                  value={contraDate}
                  onChange={(e) => setContraDate(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
                <div className="text-xs text-gray-500 mt-1">
                  This date will be used for bank reconciliation matching
                </div>
              </div>
            </div>

            {/* Attachments Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mt-6">
              <h3 className="text-sm font-semibold text-black mb-4">Attachments</h3>
              
              <button className="w-full px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-gray-400 transition-colors flex items-center justify-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Deposit Slip / Transfer Proof
              </button>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-black">deposit-slip-20250107.pdf</div>
                    <div className="text-xs text-gray-500">245 KB</div>
                  </div>
                  <button className="p-1.5 hover:bg-red-50 rounded transition-colors">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Posting Preview Card */}
          <div className="xl:col-span-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 sticky top-6">
              <h3 className="text-sm font-semibold text-black mb-4">Posting Preview</h3>

              <div className="space-y-3">
                {/* Main Transfer Entry */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-2">Transfer Entry</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Dr: {toAccount || '—'}</span>
                      <span className="font-medium text-green-600">
                        +{hasFees ? netAmount.toLocaleString() : parseFloat(amount || '0').toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Cr: {fromAccount || '—'}</span>
                      <span className="font-medium text-red-600">
                        -{parseFloat(amount || '0').toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Fee Entry */}
                {hasFees && parseFloat(feeAmount || '0') > 0 && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-2">Fee Entry</div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Dr: {feeAccount || '—'}</span>
                        <span className="font-medium text-green-600">
                          +{parseFloat(feeAmount || '0').toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Cr: {toAccount || '—'}</span>
                        <span className="font-medium text-red-600">
                          -{parseFloat(feeAmount || '0').toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Summary */}
                <div className="pt-3 border-t border-gray-200">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Gross Amount</span>
                      <span className="font-medium text-black">AED {parseFloat(amount || '0').toLocaleString()}</span>
                    </div>
                    {hasFees && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Less: Fees</span>
                          <span className="font-medium text-red-600">AED {parseFloat(feeAmount || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                          <span className="text-gray-600 font-semibold">Net Amount</span>
                          <span className="font-bold text-black">AED {netAmount.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Posting Info */}
                {fromAccount && toAccount && amount && (
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-700">
                    <CheckCircle className="w-4 h-4 inline mr-2" />
                    Will create Contra ID: {contraNo}
                  </div>
                )}
              </div>

              {/* Audit Info */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="text-xs font-semibold text-gray-700 uppercase mb-3">Audit Info</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Created By</span>
                    <span className="text-black">Finance User</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Created</span>
                    <span className="text-black">2025-01-07 15:20</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[10px] font-medium whitespace-nowrap">
                      DRAFT
                    </span>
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
