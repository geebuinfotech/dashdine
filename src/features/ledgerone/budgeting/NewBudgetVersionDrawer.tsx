import { useState } from 'react';
import { X, Calendar, Copy, FileText, Building2, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface NewBudgetVersionDrawerProps {
  onClose: () => void;
  onCreate: (data: any) => void;
}

export function NewBudgetVersionDrawer({ onClose, onCreate }: NewBudgetVersionDrawerProps) {
  const [formData, setFormData] = useState({
    name: '',
    fiscalYear: '2025-26',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    budgetType: 'annual',
    copyFrom: '',
    outlets: [] as string[],
    description: ''
  });

  const [step, setStep] = useState(1);

  const handleSubmit = () => {
    onCreate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[600px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <FileText className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">New Budget Version</h2>
                <p className="text-sm text-gray-600 mt-1">Create a new budget for planning</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>

          {/* Steps Indicator */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1 min-w-0">
                <div className={`min-w-0 flex-1 h-1 rounded-full ${
                  step >= s ? 'bg-blue-600' : 'bg-blue-200'
                }`} />
                {s < 3 && <div className="w-1" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-900">Basic Information</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., FY 2025-26 Annual Budget"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Type *
                </label>
                <select
                  value={formData.budgetType}
                  onChange={(e) => setFormData({ ...formData, budgetType: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="annual">Annual Budget</option>
                  <option value="quarterly">Quarterly Budget</option>
                  <option value="monthly">Monthly Budget</option>
                  <option value="revision">Budget Revision</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fiscal Year *
                  </label>
                  <select
                    value={formData.fiscalYear}
                    onChange={(e) => setFormData({ ...formData, fiscalYear: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="2025-26">FY 2025-26</option>
                    <option value="2026-27">FY 2026-27</option>
                    <option value="2024-25">FY 2024-25</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Copy From
                  </label>
                  <select
                    value={formData.copyFrom}
                    onChange={(e) => setFormData({ ...formData, copyFrom: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Start from scratch</option>
                    <option value="BV-2024-01">FY 2024-25 Budget</option>
                    <option value="BV-2025-Q1">Q1 2025 Budget</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  placeholder="Brief description of this budget version..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-900">Select Outlets</h3>
              <p className="text-sm text-gray-600">
                Choose which outlets this budget applies to
              </p>

              <div className="space-y-3">
                {[
                  { id: 'OUT-001', name: 'Downtown Branch', location: 'Dubai Downtown' },
                  { id: 'OUT-002', name: 'Marina Mall', location: 'Dubai Marina' },
                  { id: 'OUT-003', name: 'Airport Terminal', location: 'Dubai Airport' },
                  { id: 'OUT-004', name: 'Mall of Emirates', location: 'Al Barsha' },
                  { id: 'OUT-005', name: 'Business Bay', location: 'Business Bay' }
                ].map((outlet) => (
                  <label
                    key={outlet.id}
                    className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.outlets.includes(outlet.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            outlets: [...formData.outlets, outlet.id]
                          });
                        } else {
                          setFormData({
                            ...formData,
                            outlets: formData.outlets.filter(id => id !== outlet.id)
                          });
                        }
                      }}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <Building2 className="size-5 text-gray-400" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{outlet.name}</div>
                      <div className="text-sm text-gray-500">{outlet.location}</div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Target className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-blue-900">Selected: {formData.outlets.length} outlets</div>
                    <div className="text-sm text-blue-700 mt-1">
                      You can modify outlet selection later
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-gray-900">Review & Create</h3>
              <p className="text-sm text-gray-600">
                Please review your budget configuration before creating
              </p>

              <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h4 className="font-medium text-gray-900">Budget Summary</h4>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Budget Name</span>
                    <span className="text-sm font-medium text-gray-900">{formData.name || 'Not set'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Type</span>
                    <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
                      {formData.budgetType}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Fiscal Year</span>
                    <span className="text-sm font-medium text-gray-900">{formData.fiscalYear}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Period</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formData.startDate} to {formData.endDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Outlets</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formData.outlets.length} selected
                    </span>
                  </div>
                  {formData.copyFrom && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Copy From</span>
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                        <Copy className="size-3" />
                        {formData.copyFrom}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {formData.description && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="font-medium text-amber-900 mb-1">Description</div>
                  <div className="text-sm text-amber-800">{formData.description}</div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="text-sm text-gray-500">
            Step {step} of 3
          </div>
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && !formData.name}
              >
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                Create Budget
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
