import { useState } from 'react';
import { X, Upload, AlertCircle, Building2, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ReceivedCheque {
  id: string;
  chequeNo: string;
  customerName: string;
  amount: number;
  currency: string;
  bankName: string;
}

export function DepositChequesModal({
  selectedChequeIds,
  cheques,
  onClose
}: {
  selectedChequeIds: string[];
  cheques: ReceivedCheque[];
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    depositBankId: '',
    depositDate: new Date().toISOString().split('T')[0],
    depositReferenceNo: '',
    remarks: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedCheques = cheques.filter(c => selectedChequeIds.includes(c.id));
  const totalAmount = selectedCheques.reduce((sum, c) => sum + c.amount, 0);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.depositBankId) newErrors.depositBankId = 'Bank account is required';
    if (!formData.depositDate) newErrors.depositDate = 'Deposit date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Handle form submission
      console.log('Depositing cheques:', { selectedChequeIds, ...formData });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Deposit Cheques to Bank
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Deposit {selectedCheques.length} cheque(s) to your bank account
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-6">
            {/* Selected Cheques Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-blue-900 mb-3">
                Selected Cheques ({selectedCheques.length})
              </h3>
              <div className="space-y-2 max-h-40 overflow-auto">
                {selectedCheques.map((cheque) => (
                  <div
                    key={cheque.id}
                    className="flex items-center justify-between bg-white rounded-lg p-3 text-sm"
                  >
                    <div className="flex items-center gap-3 max-sm:flex-wrap">
                      <div className="font-mono font-medium text-gray-900">
                        #{cheque.chequeNo}
                      </div>
                      <div className="text-gray-600">{cheque.customerName}</div>
                      <div className="text-xs text-gray-400">• {cheque.bankName}</div>
                    </div>
                    <div className="font-semibold text-gray-900">
                      {cheque.currency} {cheque.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-blue-200 flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-900">Total Deposit Amount</span>
                <span className="text-lg font-bold text-blue-900">
                  AED {totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Deposit Information */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="size-4" />
                Deposit Information
              </h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="depositBankId">
                    Deposit To Bank Account <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="depositBankId"
                    value={formData.depositBankId}
                    onChange={(e) =>
                      setFormData({ ...formData, depositBankId: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                      errors.depositBankId ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">-- Select Bank Account --</option>
                    <option value="BA-001">Emirates NBD - Operating Account (1234567890)</option>
                    <option value="BA-002">ADCB - Payroll Account (9876543210)</option>
                    <option value="BA-003">Mashreq Bank - Vendor Payments (5551234567)</option>
                  </select>
                  {errors.depositBankId && (
                    <p className="text-xs text-red-500 mt-1">{errors.depositBankId}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="depositDate">
                      Deposit Date <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="depositDate"
                      type="date"
                      value={formData.depositDate}
                      onChange={(e) =>
                        setFormData({ ...formData, depositDate: e.target.value })
                      }
                      className={errors.depositDate ? 'border-red-500' : ''}
                    />
                    {errors.depositDate && (
                      <p className="text-xs text-red-500 mt-1">{errors.depositDate}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="depositReferenceNo">Deposit Reference (Optional)</Label>
                    <Input
                      id="depositReferenceNo"
                      placeholder="e.g., DEP-2025-001"
                      value={formData.depositReferenceNo}
                      onChange={(e) =>
                        setFormData({ ...formData, depositReferenceNo: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="remarks">Remarks (Optional)</Label>
                  <Textarea
                    id="remarks"
                    placeholder="Add any notes about this deposit..."
                    value={formData.remarks}
                    onChange={(e) =>
                      setFormData({ ...formData, remarks: e.target.value })
                    }
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Information Alert */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important Notes:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>All selected cheques will be marked as "Deposited"</li>
                  <li>Cheque status can be updated to "Cleared" or "Bounced" after bank confirmation</li>
                  <li>Ensure all cheques are physically deposited to the selected bank account</li>
                </ul>
              </div>
            </div>

            {/* Validation Summary */}
            {Object.keys(errors).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-red-900 mb-2">
                      Please fix the following errors:
                    </h4>
                    <ul className="text-sm text-red-800 space-y-1 list-disc list-inside">
                      {Object.values(errors).map((error, idx) => (
                        <li key={idx}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Upload className="size-4 mr-2" />
            Deposit {selectedCheques.length} Cheque(s)
          </Button>
        </div>
      </div>
    </div>
  );
}
