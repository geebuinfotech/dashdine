import { useState } from 'react';
import { X, Save, Calculator, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BudgetLine {
  id: string;
  costCenter: string;
  outlet: string;
  category: string;
  budgetMethod: string;
  annual: number;
  months: number[];
}

interface BudgetLineEditorDrawerProps {
  line: BudgetLine;
  onClose: () => void;
  onSave: (line: BudgetLine) => void;
}

export function BudgetLineEditorDrawer({ line, onClose, onSave }: BudgetLineEditorDrawerProps) {
  const [editedLine, setEditedLine] = useState<BudgetLine>(line);
  const [distributeMethod, setDistributeMethod] = useState<'equal' | 'custom'>('custom');

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const handleDistributeEqually = () => {
    const monthlyAmount = editedLine.annual / 12;
    setEditedLine({
      ...editedLine,
      months: Array(12).fill(Math.round(monthlyAmount))
    });
    setDistributeMethod('equal');
  };

  const handleMonthChange = (index: number, value: number) => {
    const newMonths = [...editedLine.months];
    newMonths[index] = value;
    setEditedLine({
      ...editedLine,
      months: newMonths,
      annual: newMonths.reduce((sum, m) => sum + m, 0)
    });
    setDistributeMethod('custom');
  };

  const handleAnnualChange = (value: number) => {
    setEditedLine({
      ...editedLine,
      annual: value
    });
  };

  const totalMonthly = editedLine.months.reduce((sum, m) => sum + m, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[800px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl font-semibold text-gray-900">Edit Budget Line</h2>
              <p className="text-sm text-gray-600 mt-1">{editedLine.category}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
              {editedLine.outlet}
            </Badge>
            <Badge className="bg-purple-50 text-purple-700 border border-purple-200">
              {editedLine.costCenter}
            </Badge>
            <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200">
              {editedLine.budgetMethod}
            </Badge>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6">
          {/* Annual Budget */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Annual Budget</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Annual Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">AED</span>
                  <input
                    type="number"
                    value={editedLine.annual}
                    onChange={(e) => handleAnnualChange(Number(e.target.value))}
                    className="w-full pl-14 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Totals
                </label>
                <div className={`px-4 py-2.5 border rounded-lg ${
                  totalMonthly === editedLine.annual 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}>
                  AED {totalMonthly.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 max-2xl:flex-wrap">
              <Button variant="outline" size="sm" onClick={handleDistributeEqually}>
                <Calculator className="size-4 mr-2" />
                Distribute Equally
              </Button>
              <Button variant="outline" size="sm">
                <Copy className="size-4 mr-2" />
                Copy Previous Year
              </Button>
            </div>
          </div>

          {/* Monthly Breakdown */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Monthly Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {months.map((month, index) => (
                <div key={month}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {month}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">AED</span>
                    <input
                      type="number"
                      value={editedLine.months[index]}
                      onChange={(e) => handleMonthChange(index, Number(e.target.value))}
                      className="w-full pl-14 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          {totalMonthly !== editedLine.annual && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Calculator className="size-5 text-amber-600 mt-0.5" />
                <div>
                  <div className="font-medium text-amber-900">Budget Mismatch</div>
                  <div className="text-sm text-amber-800 mt-1">
                    Monthly totals (AED {totalMonthly.toLocaleString()}) do not match annual budget 
                    (AED {editedLine.annual.toLocaleString()}). 
                    Difference: AED {Math.abs(totalMonthly - editedLine.annual).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50 flex items-center justify-end gap-2 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => onSave(editedLine)}>
            <Save className="size-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
