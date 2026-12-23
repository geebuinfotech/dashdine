import { useState } from 'react';
import { X, Save, AlertCircle, Building2, Hash, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function AddChequeBookModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    bookNumber: '',
    bankAccountId: '',
    startChequeNo: '',
    endChequeNo: '',
    totalLeaves: '',
    issueDate: '',
    seriesPrefix: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculateTotalLeaves = () => {
    const start = parseInt(formData.startChequeNo);
    const end = parseInt(formData.endChequeNo);
    
    if (!isNaN(start) && !isNaN(end) && end >= start) {
      const total = end - start + 1;
      setFormData({ ...formData, totalLeaves: total.toString() });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.bookNumber) newErrors.bookNumber = 'Book number is required';
    if (!formData.bankAccountId) newErrors.bankAccountId = 'Bank account is required';
    if (!formData.startChequeNo) newErrors.startChequeNo = 'Start cheque number is required';
    if (!formData.endChequeNo) newErrors.endChequeNo = 'End cheque number is required';
    if (!formData.issueDate) newErrors.issueDate = 'Issue date is required';

    const start = parseInt(formData.startChequeNo);
    const end = parseInt(formData.endChequeNo);
    
    if (!isNaN(start) && !isNaN(end) && end < start) {
      newErrors.endChequeNo = 'End number must be greater than start number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Handle form submission
      console.log('Form submitted:', formData);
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
              Add New Cheque Book
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Register a new physical cheque book for tracking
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
            {/* Basic Information */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="size-4" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bookNumber">
                    Cheque Book Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="bookNumber"
                    placeholder="e.g., CB-2024-001"
                    value={formData.bookNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, bookNumber: e.target.value })
                    }
                    className={errors.bookNumber ? 'border-red-500' : ''}
                  />
                  {errors.bookNumber && (
                    <p className="text-xs text-red-500 mt-1">{errors.bookNumber}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="seriesPrefix">Series Prefix (Optional)</Label>
                  <Input
                    id="seriesPrefix"
                    placeholder="e.g., ENBD, ADCB"
                    value={formData.seriesPrefix}
                    onChange={(e) =>
                      setFormData({ ...formData, seriesPrefix: e.target.value })
                    }
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Prefix identifier for the cheque series
                  </p>
                </div>
              </div>
            </div>

            {/* Bank Account */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="size-4" />
                Bank Account
              </h3>
              <div>
                <Label htmlFor="bankAccountId">
                  Select Bank Account <span className="text-red-500">*</span>
                </Label>
                <select
                  id="bankAccountId"
                  value={formData.bankAccountId}
                  onChange={(e) =>
                    setFormData({ ...formData, bankAccountId: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                    errors.bankAccountId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- Select Bank Account --</option>
                  <option value="BA-001">
                    Emirates NBD - Operating Account (1234567890)
                  </option>
                  <option value="BA-002">
                    ADCB - Payroll Account (9876543210)
                  </option>
                  <option value="BA-003">
                    Mashreq Bank - Vendor Payments (5551234567)
                  </option>
                </select>
                {errors.bankAccountId && (
                  <p className="text-xs text-red-500 mt-1">{errors.bankAccountId}</p>
                )}
              </div>
            </div>

            {/* Cheque Range */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Hash className="size-4" />
                Cheque Number Range
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="startChequeNo">
                    Start Cheque No. <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="startChequeNo"
                    type="number"
                    placeholder="100001"
                    value={formData.startChequeNo}
                    onChange={(e) => {
                      setFormData({ ...formData, startChequeNo: e.target.value });
                    }}
                    onBlur={calculateTotalLeaves}
                    className={errors.startChequeNo ? 'border-red-500' : ''}
                  />
                  {errors.startChequeNo && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.startChequeNo}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="endChequeNo">
                    End Cheque No. <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="endChequeNo"
                    type="number"
                    placeholder="100050"
                    value={formData.endChequeNo}
                    onChange={(e) => {
                      setFormData({ ...formData, endChequeNo: e.target.value });
                    }}
                    onBlur={calculateTotalLeaves}
                    className={errors.endChequeNo ? 'border-red-500' : ''}
                  />
                  {errors.endChequeNo && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.endChequeNo}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="totalLeaves">Total Leaves</Label>
                  <Input
                    id="totalLeaves"
                    type="number"
                    value={formData.totalLeaves}
                    readOnly
                    className="bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Auto-calculated from range
                  </p>
                </div>
              </div>

              {formData.totalLeaves && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3">
                  <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    This cheque book contains <strong>{formData.totalLeaves} leaves</strong>{' '}
                    from cheque #{formData.startChequeNo} to #{formData.endChequeNo}
                  </div>
                </div>
              )}
            </div>

            {/* Issue Date */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="size-4" />
                Issue Date
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="issueDate">
                    Issue Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) =>
                      setFormData({ ...formData, issueDate: e.target.value })
                    }
                    className={errors.issueDate ? 'border-red-500' : ''}
                  />
                  {errors.issueDate && (
                    <p className="text-xs text-red-500 mt-1">{errors.issueDate}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Date when the cheque book was issued by the bank
                  </p>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes about this cheque book..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={3}
              />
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
            className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
          >
            <Save className="size-4 mr-2" />
            Register Cheque Book
          </Button>
        </div>
      </div>
    </div>
  );
}
