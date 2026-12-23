import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Printer,
  Upload,
  MoreVertical,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Repeat,
  ArrowRightLeft,
  DollarSign
} from 'lucide-react';

interface ContraVoucherFormEnhancedProps {
  onBack: () => void;
}

export default function ContraVoucherFormEnhanced({ onBack }: ContraVoucherFormEnhancedProps) {
  const [formData, setFormData] = useState({
    contraNo: 'CV-MB-2025-0005',
    date: '2025-01-07',
    outlet: 'Main Branch',
    transferType: 'cash_bank' as 'cash_bank' | 'bank_bank' | 'drawer_deposit',
    fromAccount: '',
    toAccount: '',
    amount: '',
    reference: '',
    effectiveDate: '2025-01-07',
    transferMode: 'cash_deposit',
    enableCharges: false,
    chargesAmount: '',
    chargesAccount: '',
    narration: '',
    
    // Drawer deposit fields
    shiftId: '',
    expectedCash: 0,
    countedCash: 0,
    variance: 0,
    depositAmount: '',
    depositTarget: '',
    varianceReason: ''
  });

  // Mock shift data for drawer deposit
  const shiftData = {
    shiftId: 'SHIFT-MB-070125-01',
    outlet: 'Main Branch',
    terminal: 'POS-001',
    startTime: '08:00',
    endTime: '20:00',
    expectedCash: 45000,
    countedCash: 44800,
    variance: -200,
    floatAmount: 5000
  };

  const amount = parseFloat(formData.amount) || 0;
  const chargesAmount = parseFloat(formData.chargesAmount) || 0;

  const getTransferTypeIcon = () => {
    switch (formData.transferType) {
      case 'cash_bank':
        return <TrendingUp className="w-5 h-5" />;
      case 'bank_bank':
        return <Repeat className="w-5 h-5" />;
      case 'drawer_deposit':
        return <ArrowRightLeft className="w-5 h-5" />;
    }
  };

  const handleShiftSelect = (shiftId: string) => {
    setFormData({
      ...formData,
      shiftId,
      expectedCash: shiftData.expectedCash,
      countedCash: shiftData.countedCash,
      variance: shiftData.variance,
      depositAmount: String(shiftData.countedCash - shiftData.floatAmount)
    });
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
                <h1 className="text-xl font-bold text-black">Contra Voucher</h1>
                <p className="text-sm text-gray-500">Cash & bank account transfers</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Contra:</span>
                <span className="text-sm font-mono font-medium text-black">{formData.contraNo}</span>
              </div>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap">
                DRAFT
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                Post
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Printer className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 1 - Transfer Type Strip */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Transfer Type *
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setFormData({ ...formData, transferType: 'cash_bank' })}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.transferType === 'cash_bank'
                      ? 'border-[#F59E0B] bg-orange-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className={`w-5 h-5 ${formData.transferType === 'cash_bank' ? 'text-[#F59E0B]' : 'text-gray-600'}`} />
                    <span className={`text-sm font-medium ${formData.transferType === 'cash_bank' ? 'text-[#F59E0B]' : 'text-gray-700'}`}>
                      Cash ↔ Bank
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">Deposits & withdrawals</div>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, transferType: 'bank_bank' })}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.transferType === 'bank_bank'
                      ? 'border-[#F59E0B] bg-orange-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Repeat className={`w-5 h-5 ${formData.transferType === 'bank_bank' ? 'text-[#F59E0B]' : 'text-gray-600'}`} />
                    <span className={`text-sm font-medium ${formData.transferType === 'bank_bank' ? 'text-[#F59E0B]' : 'text-gray-700'}`}>
                      Bank ↔ Bank
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">Inter-bank transfers</div>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, transferType: 'drawer_deposit' })}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.transferType === 'drawer_deposit'
                      ? 'border-[#F59E0B] bg-orange-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <ArrowRightLeft className={`w-5 h-5 ${formData.transferType === 'drawer_deposit' ? 'text-[#F59E0B]' : 'text-gray-600'}`} />
                    <span className={`text-sm font-medium ${formData.transferType === 'drawer_deposit' ? 'text-[#F59E0B]' : 'text-gray-700'}`}>
                      Drawer Deposit
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">Shift closing</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Main Workspace */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Regular Transfer Form */}
          {formData.transferType !== 'drawer_deposit' && (
            <>
              {/* A) Transfer Details Card */}
              <div className="lg:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Transfer Details</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          From Account *
                        </label>
                        <select
                          value={formData.fromAccount}
                          onChange={(e) => setFormData({ ...formData, fromAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select account...</option>
                          <option>CSH-001 - Main Cash Drawer</option>
                          <option>BNK-001 - Emirates NBD</option>
                          <option>BNK-002 - ADCB</option>
                          <option>CSH-003 - Petty Cash</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          To Account *
                        </label>
                        <select
                          value={formData.toAccount}
                          onChange={(e) => setFormData({ ...formData, toAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select account...</option>
                          <option>BNK-001 - Emirates NBD</option>
                          <option>BNK-002 - ADCB</option>
                          <option>CSH-001 - Main Cash Drawer</option>
                          <option>CSH-003 - Petty Cash</option>
                        </select>
                      </div>
                    </div>

                    {formData.fromAccount === formData.toAccount && formData.fromAccount && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-red-700">
                          From and To accounts must be different
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount *
                        </label>
                        <input
                          type="number"
                          value={formData.amount}
                          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                          placeholder="0.00"
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Reference
                        </label>
                        <input
                          type="text"
                          value={formData.reference}
                          onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                          placeholder="Bank ref / Slip no"
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Transfer Mode
                      </label>
                      <select
                        value={formData.transferMode}
                        onChange={(e) => setFormData({ ...formData, transferMode: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="cash_deposit">Cash Deposit</option>
                        <option value="bank_transfer">Bank Transfer</option>
                        <option value="internal_transfer">Internal Transfer</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.enableCharges}
                          onChange={(e) => setFormData({ ...formData, enableCharges: e.target.checked })}
                          className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                        />
                        <span className="text-sm font-medium text-gray-700">Include bank charges</span>
                      </label>
                    </div>

                    {formData.enableCharges && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Charges Amount
                          </label>
                          <input
                            type="number"
                            value={formData.chargesAmount}
                            onChange={(e) => setFormData({ ...formData, chargesAmount: e.target.value })}
                            placeholder="0.00"
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Charge Expense Account
                          </label>
                          <select
                            value={formData.chargesAccount}
                            onChange={(e) => setFormData({ ...formData, chargesAccount: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option>5300 - Bank Charges</option>
                            <option>5310 - Transaction Fees</option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Notes / Narration
                      </label>
                      <textarea
                        value={formData.narration}
                        onChange={(e) => setFormData({ ...formData, narration: e.target.value })}
                        rows={4}
                        placeholder="Transfer notes..."
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* B) Right Summary Card */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
                  <h3 className="text-sm font-bold text-black mb-4">Summary & Preview</h3>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-sm font-bold text-blue-900 mb-3">Transfer Amount</div>
                      <div className="text-xl sm:text-2xl font-bold text-blue-700">
                        {amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                      </div>
                      {formData.enableCharges && chargesAmount > 0 && (
                        <div className="text-xs text-blue-700 mt-1">
                          + {chargesAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })} charges
                        </div>
                      )}
                    </div>

                    {formData.fromAccount && formData.toAccount && (
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-xs text-green-700">
                          Will create BRS match candidate for bank reconciliation
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="text-sm font-bold text-black mb-3">Posting Preview</div>
                      <div className="space-y-2 text-xs">
                        <div className="p-2 bg-green-50 rounded">
                          <div className="text-green-700 font-medium mb-1">
                            Dr: {formData.toAccount || 'To Account'}
                          </div>
                          <div className="text-green-900">
                            {amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                          </div>
                        </div>
                        <div className="p-2 bg-red-50 rounded">
                          <div className="text-red-700 font-medium mb-1">
                            Cr: {formData.fromAccount || 'From Account'}
                          </div>
                          <div className="text-red-900">
                            {amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                          </div>
                        </div>
                        {formData.enableCharges && chargesAmount > 0 && (
                          <>
                            <div className="p-2 bg-orange-50 rounded">
                              <div className="text-orange-700 font-medium mb-1">
                                Dr: {formData.chargesAccount || 'Charges Account'}
                              </div>
                              <div className="text-orange-900">
                                {chargesAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      <div className="text-sm font-bold text-black mb-2">Status Checklist</div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-gray-700">Draft</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                          <span className="text-gray-500">Posted</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                          <span className="text-gray-500">Reconciled (Bank)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Drawer Deposit Wizard */}
          {formData.transferType === 'drawer_deposit' && (
            <>
              {/* A) Deposit Wizard Card */}
              <div className="lg:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-black mb-4">Shift Closing Deposit Wizard</h3>
                  
                  <div className="space-y-6">
                    {/* Step 1: Select Shift */}
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          1
                        </div>
                        <span className="text-sm font-bold text-purple-900">Select Shift / Session</span>
                      </div>
                      
                      <div>
                        <select
                          value={formData.shiftId}
                          onChange={(e) => handleShiftSelect(e.target.value)}
                          className="w-full px-4 py-2 bg-white border border-purple-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select shift...</option>
                          <option value={shiftData.shiftId}>
                            {shiftData.shiftId} - {shiftData.terminal} ({shiftData.startTime} - {shiftData.endTime})
                          </option>
                        </select>
                      </div>

                      {formData.shiftId && (
                        <div className="mt-3 p-3 bg-white rounded border border-purple-200">
                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <div className="text-gray-600 mb-1">Expected Cash:</div>
                              <div className="font-medium text-black">
                                {shiftData.expectedCash.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                              </div>
                            </div>
                            <div>
                              <div className="text-gray-600 mb-1">Counted Cash:</div>
                              <div className="font-medium text-black">
                                {shiftData.countedCash.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                              </div>
                            </div>
                            <div>
                              <div className="text-gray-600 mb-1">Variance:</div>
                              <div className={`font-medium ${shiftData.variance < 0 ? 'text-red-600' : shiftData.variance > 0 ? 'text-green-600' : 'text-gray-600'}`}>
                                {shiftData.variance.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step 2: Deposit Amount */}
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          2
                        </div>
                        <span className="text-sm font-bold text-blue-900">Deposit Amount</span>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-blue-900 mb-2">
                          Amount to Deposit *
                        </label>
                        <input
                          type="number"
                          value={formData.depositAmount}
                          onChange={(e) => setFormData({ ...formData, depositAmount: e.target.value })}
                          placeholder="0.00"
                          className="w-full px-4 py-2 bg-white border border-blue-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                        <div className="text-xs text-blue-700 mt-1">
                          Suggested: {(shiftData.countedCash - shiftData.floatAmount).toLocaleString('en-AE', { style: 'currency', currency: 'AED' })} (Counted - Float)
                        </div>
                      </div>
                    </div>

                    {/* Step 3: Deposit Target */}
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          3
                        </div>
                        <span className="text-sm font-bold text-green-900">Deposit Target</span>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-green-900 mb-2">
                          Deposit To Account *
                        </label>
                        <select
                          value={formData.depositTarget}
                          onChange={(e) => setFormData({ ...formData, depositTarget: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-green-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select account...</option>
                          <option>BNK-001 - Emirates NBD (Night Deposit)</option>
                          <option>CSH-002 - Main Safe</option>
                          <option>CSH-003 - Petty Cash</option>
                        </select>
                      </div>
                    </div>

                    {/* Step 4: Proof */}
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          4
                        </div>
                        <span className="text-sm font-bold text-orange-900">Proof of Deposit</span>
                      </div>
                      
                      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-orange-200 text-orange-900 text-sm font-medium rounded-lg hover:bg-orange-100 transition-colors">
                        <Upload className="w-4 h-4" />
                        Upload Deposit Slip / Photo
                      </button>
                    </div>

                    {/* Variance Handling */}
                    {shiftData.variance !== 0 && formData.shiftId && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start gap-3 mb-3">
                          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-red-900 mb-1">
                              Cash Variance Detected: {shiftData.variance.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                            </div>
                            <div className="text-xs text-red-700">
                              Please provide a reason for the variance
                            </div>
                          </div>
                        </div>
                        
                        <textarea
                          value={formData.varianceReason}
                          onChange={(e) => setFormData({ ...formData, varianceReason: e.target.value })}
                          rows={2}
                          placeholder="Reason for cash variance..."
                          className="w-full px-3 py-2 bg-white border border-red-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                        />

                        <button className="mt-2 text-xs text-red-700 hover:text-red-900 font-medium">
                          → Create cash variance JV automatically
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* B) Right Summary Card */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
                  <h3 className="text-sm font-bold text-black mb-4">Deposit Summary</h3>
                  
                  <div className="space-y-4">
                    {formData.shiftId && (
                      <>
                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <div className="text-xs text-purple-700 mb-2">Cash Drawer Status</div>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-purple-700">Before Deposit:</span>
                              <span className="font-medium text-purple-900">
                                {shiftData.countedCash.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-purple-700">Depositing:</span>
                              <span className="font-medium text-purple-900">
                                {(parseFloat(formData.depositAmount) || 0).toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                              </span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-purple-300">
                              <span className="text-purple-700">After Deposit:</span>
                              <span className="font-medium text-purple-900">
                                {(shiftData.countedCash - (parseFloat(formData.depositAmount) || 0)).toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {shiftData.variance !== 0 && (
                          <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                            <div className="text-xs text-orange-700 mb-1">Variance Handling</div>
                            <div className="text-xs text-orange-900">
                              {formData.varianceReason ? (
                                <div className="flex items-start gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-orange-600 flex-shrink-0 mt-0.5" />
                                  <span>Reason provided</span>
                                </div>
                              ) : (
                                <div className="flex items-start gap-2">
                                  <AlertCircle className="w-3 h-3 text-orange-600 flex-shrink-0 mt-0.5" />
                                  <span>Reason required</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    <div>
                      <div className="text-sm font-bold text-black mb-3">Posting Preview</div>
                      <div className="space-y-2 text-xs">
                        <div className="p-2 bg-green-50 rounded">
                          <div className="text-green-700 font-medium mb-1">
                            Dr: {formData.depositTarget || 'Deposit Account'}
                          </div>
                          <div className="text-green-900">
                            {(parseFloat(formData.depositAmount) || 0).toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                          </div>
                        </div>
                        <div className="p-2 bg-red-50 rounded">
                          <div className="text-red-700 font-medium mb-1">
                            Cr: Cash Drawer (Shift {formData.shiftId})
                          </div>
                          <div className="text-red-900">
                            {(parseFloat(formData.depositAmount) || 0).toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
