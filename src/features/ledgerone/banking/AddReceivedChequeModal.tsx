import { useState } from 'react';
import { X, Save, AlertCircle, CreditCard, User, Calendar, Building2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function AddReceivedChequeModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    chequeNo: '',
    chequeDate: '',
    customerType: 'Customer',
    customerId: '',
    amount: '',
    currency: 'AED',
    bankName: '',
    bankBranch: '',
    receivedDate: new Date().toISOString().split('T')[0],
    receivedVia: 'Invoice Payment',
    invoiceNo: '',
    isPDC: false,
    maturityDate: '',
    remarks: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.chequeNo) newErrors.chequeNo = 'Cheque number is required';
    if (!formData.chequeDate) newErrors.chequeDate = 'Cheque date is required';
    if (!formData.customerId) newErrors.customerId = 'Customer is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }
    if (!formData.bankName) newErrors.bankName = 'Bank name is required';
    if (!formData.receivedDate) newErrors.receivedDate = 'Received date is required';

    if (formData.isPDC && !formData.maturityDate) {
      newErrors.maturityDate = 'Maturity date is required for PDC';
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
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Add Received Cheque
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Record a new cheque received from customer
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
            {/* Cheque Details */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="size-4" />
                Cheque Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="chequeNo">
                    Cheque Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="chequeNo"
                    placeholder="e.g., 543210"
                    value={formData.chequeNo}
                    onChange={(e) =>
                      setFormData({ ...formData, chequeNo: e.target.value })
                    }
                    className={errors.chequeNo ? 'border-red-500' : ''}
                  />
                  {errors.chequeNo && (
                    <p className="text-xs text-red-500 mt-1">{errors.chequeNo}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="chequeDate">
                    Cheque Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="chequeDate"
                    type="date"
                    value={formData.chequeDate}
                    onChange={(e) =>
                      setFormData({ ...formData, chequeDate: e.target.value })
                    }
                    className={errors.chequeDate ? 'border-red-500' : ''}
                  />
                  {errors.chequeDate && (
                    <p className="text-xs text-red-500 mt-1">{errors.chequeDate}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="receivedDate">
                    Received Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="receivedDate"
                    type="date"
                    value={formData.receivedDate}
                    onChange={(e) =>
                      setFormData({ ...formData, receivedDate: e.target.value })
                    }
                    className={errors.receivedDate ? 'border-red-500' : ''}
                  />
                  {errors.receivedDate && (
                    <p className="text-xs text-red-500 mt-1">{errors.receivedDate}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Customer Details */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="size-4" />
                Customer Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="customerType">Customer Type</Label>
                  <select
                    id="customerType"
                    value={formData.customerType}
                    onChange={(e) =>
                      setFormData({ ...formData, customerType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="Customer">Customer</option>
                    <option value="Vendor">Vendor</option>
                    <option value="Employee">Employee</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="customerId">
                    Select Customer <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="customerId"
                    value={formData.customerId}
                    onChange={(e) =>
                      setFormData({ ...formData, customerId: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                      errors.customerId ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">-- Select Customer --</option>
                    <option value="CUST-001">Al Majid Trading LLC</option>
                    <option value="CUST-002">Gulf Food Industries</option>
                    <option value="CUST-003">Marina Restaurants Group</option>
                    <option value="CUST-004">Royal Hospitality LLC</option>
                    <option value="CUST-005">Downtown Cafes</option>
                  </select>
                  {errors.customerId && (
                    <p className="text-xs text-red-500 mt-1">{errors.customerId}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Amount */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="size-4" />
                Amount & Payment Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="amount">
                    Amount <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className={errors.amount ? 'border-red-500' : ''}
                  />
                  {errors.amount && (
                    <p className="text-xs text-red-500 mt-1">{errors.amount}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="currency">Currency</Label>
                  <select
                    id="currency"
                    value={formData.currency}
                    onChange={(e) =>
                      setFormData({ ...formData, currency: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="AED">AED</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="receivedVia">Received Via</Label>
                  <select
                    id="receivedVia"
                    value={formData.receivedVia}
                    onChange={(e) =>
                      setFormData({ ...formData, receivedVia: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="Cash Sale">Cash Sale</option>
                    <option value="Invoice Payment">Invoice Payment</option>
                    <option value="Advance">Advance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {formData.receivedVia === 'Invoice Payment' && (
                <div className="mt-4">
                  <Label htmlFor="invoiceNo">Invoice Number</Label>
                  <Input
                    id="invoiceNo"
                    placeholder="e.g., INV-2024-1234"
                    value={formData.invoiceNo}
                    onChange={(e) =>
                      setFormData({ ...formData, invoiceNo: e.target.value })
                    }
                  />
                </div>
              )}
            </div>

            {/* Bank Details */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="size-4" />
                Bank Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bankName">
                    Bank Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="bankName"
                    placeholder="e.g., Emirates NBD"
                    value={formData.bankName}
                    onChange={(e) =>
                      setFormData({ ...formData, bankName: e.target.value })
                    }
                    className={errors.bankName ? 'border-red-500' : ''}
                  />
                  {errors.bankName && (
                    <p className="text-xs text-red-500 mt-1">{errors.bankName}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="bankBranch">Bank Branch (Optional)</Label>
                  <Input
                    id="bankBranch"
                    placeholder="e.g., Dubai Mall Branch"
                    value={formData.bankBranch}
                    onChange={(e) =>
                      setFormData({ ...formData, bankBranch: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* PDC Details */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="size-4" />
                Post-Dated Cheque (PDC)
              </h3>
              
              <div className="flex items-center gap-3 mb-4">
                <input
                  type="checkbox"
                  id="isPDC"
                  checked={formData.isPDC}
                  onChange={(e) =>
                    setFormData({ ...formData, isPDC: e.target.checked })
                  }
                  className="rounded border-gray-300"
                />
                <Label htmlFor="isPDC" className="cursor-pointer">
                  This is a Post-Dated Cheque (PDC)
                </Label>
              </div>

              {formData.isPDC && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="maturityDate">
                        Maturity Date <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="maturityDate"
                        type="date"
                        value={formData.maturityDate}
                        onChange={(e) =>
                          setFormData({ ...formData, maturityDate: e.target.value })
                        }
                        className={errors.maturityDate ? 'border-red-500' : ''}
                      />
                      {errors.maturityDate && (
                        <p className="text-xs text-red-500 mt-1">{errors.maturityDate}</p>
                      )}
                      <p className="text-xs text-indigo-600 mt-1">
                        Date when the cheque can be deposited
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Remarks */}
            <div>
              <Label htmlFor="remarks">Remarks (Optional)</Label>
              <Textarea
                id="remarks"
                placeholder="Add any additional notes about this cheque..."
                value={formData.remarks}
                onChange={(e) =>
                  setFormData({ ...formData, remarks: e.target.value })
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
            Save Received Cheque
          </Button>
        </div>
      </div>
    </div>
  );
}
