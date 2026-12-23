import { X, AlertTriangle, Download, Calendar, User, FileText, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface WastageEntry {
  id: string;
  date: string;
  outlet: string;
  category: string;
  itemName: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  totalCost: number;
  reason: string;
  reportedBy: string;
  notes?: string;
}

export function WastageDetailsDrawer({
  entry,
  onClose
}: {
  entry: WastageEntry;
  onClose: () => void;
}) {
  const reasonColors = {
    'Spoilage': 'bg-orange-50 text-orange-700 border-orange-200',
    'Expired': 'bg-red-50 text-red-700 border-red-200',
    'Over-Production': 'bg-amber-50 text-amber-700 border-amber-200',
    'Damaged': 'bg-purple-50 text-purple-700 border-purple-200',
    'Staff Error': 'bg-blue-50 text-blue-700 border-blue-200',
    'Other': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[700px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col">
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-red-50 to-red-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center">
                <AlertTriangle className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Wastage Entry</h2>
                <p className="text-sm text-gray-600 mt-1">{entry.id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg flex-shrink-0">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Badge className="bg-red-50 text-red-700 border border-red-200">
              <Calendar className="size-3 mr-1" />
              {entry.date}
            </Badge>
            <Badge className={`border ${reasonColors[entry.reason as keyof typeof reasonColors]}`}>
              {entry.reason}
            </Badge>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6">
          {/* Cost Summary */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <h3 className="font-semibold text-red-900 mb-3">Wastage Cost</h3>
            <div className="text-2xl sm:text-3xl font-bold text-red-700">
              AED {entry.totalCost.toFixed(2)}
            </div>
            <div className="text-sm text-red-700 mt-2">
              {entry.quantity} {entry.unit} × AED {entry.costPerUnit.toFixed(2)}
            </div>
          </div>

          {/* Item Details */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="size-5 text-blue-600" />
              Item Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Item Name</div>
                <div className="font-semibold text-gray-900">{entry.itemName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Category</div>
                <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
                  {entry.category}
                </Badge>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Quantity</div>
                <div className="font-medium text-gray-900">{entry.quantity} {entry.unit}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Cost Per Unit</div>
                <div className="font-medium text-gray-900">AED {entry.costPerUnit.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Outlet & Reporter */}
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Location & Reporter</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Store className="size-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Outlet</div>
                  <div className="font-medium text-gray-900">{entry.outlet}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="size-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Reported By</div>
                  <div className="font-medium text-gray-900">{entry.reportedBy}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {entry.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h3 className="font-semibold text-amber-900 mb-3">Notes</h3>
              <p className="text-sm text-amber-800">{entry.notes}</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
