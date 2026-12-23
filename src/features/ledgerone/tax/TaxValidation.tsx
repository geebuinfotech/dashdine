import { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Settings,
  ArrowRight
} from 'lucide-react';

interface TaxValidationProps {
  onNavigate: (screen: string) => void;
}

export default function TaxValidation({ onNavigate }: TaxValidationProps) {
  const unmappedItems = [
    { id: '1', name: 'Grilled Chicken Burger', category: 'Food', outlet: 'Main Branch', issue: 'No tax code assigned' },
    { id: '2', name: 'Caesar Salad', category: 'Food', outlet: 'Marina Mall', issue: 'No tax code assigned' },
    { id: '3', name: 'Delivery Fee - Zone 1', category: 'Service', outlet: 'All', issue: 'No tax rule matched' }
  ];

  const conflictingRules = [
    { id: '1', rule1: 'Food - Standard VAT', rule2: 'Dine-in Override', item: 'Pasta Carbonara', priority: 'Conflict' },
    { id: '2', rule1: 'Beverages - Standard', rule2: 'Happy Hour Zero', item: 'Beer - Draft', priority: 'Overlap' }
  ];

  const postingFailures = [
    { id: '1', doc: 'INV-2025-001234', date: '2025-01-07', issue: 'Tax code VAT5 not found', outlet: 'Main Branch' },
    { id: '2', doc: 'INV-2025-001235', date: '2025-01-07', issue: 'Missing TRN for B2B customer', outlet: 'JBR' },
    { id: '3', doc: 'RET-2025-000045', date: '2025-01-06', issue: 'Original invoice tax code mismatch', outlet: 'Marina Mall' }
  ];

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-sm font-bold text-black">Tax Mapping Health</h3>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Settings className="w-4 h-4" />
              Fix Wizard
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export Issues
            </button>
          </div>
        </div>
      </div>

      {/* Issue Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Unmapped Items */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-orange-50 px-4 py-3 border-b border-orange-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h4 className="text-sm font-bold text-orange-900">Unmapped Items/Services</h4>
              </div>
              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded whitespace-nowrap">
                {unmappedItems.length}
              </span>
            </div>
          </div>

          <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
            {unmappedItems.map((item) => (
              <div key={item.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="text-sm font-medium text-black mb-1">{item.name}</div>
                <div className="text-xs text-gray-500 mb-1">{item.category} • {item.outlet}</div>
                <div className="text-xs text-orange-600 font-medium">{item.issue}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 p-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
              View All {unmappedItems.length} Items
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Conflicting Rules */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-yellow-50 px-4 py-3 border-b border-yellow-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <h4 className="text-sm font-bold text-yellow-900">Conflicting Rules</h4>
              </div>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded whitespace-nowrap">
                {conflictingRules.length}
              </span>
            </div>
          </div>

          <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
            {conflictingRules.map((conflict) => (
              <div key={conflict.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="text-sm font-medium text-black mb-1">{conflict.item}</div>
                <div className="text-xs text-gray-600 mb-1">
                  Rule 1: {conflict.rule1}
                </div>
                <div className="text-xs text-gray-600 mb-1">
                  Rule 2: {conflict.rule2}
                </div>
                <div className="text-xs text-yellow-600 font-medium">{conflict.priority}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 p-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
              View All {conflictingRules.length} Conflicts
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Posting Failures */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-red-50 px-4 py-3 border-b border-red-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h4 className="text-sm font-bold text-red-900">Posting Failures (Tax)</h4>
              </div>
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded whitespace-nowrap">
                {postingFailures.length}
              </span>
            </div>
          </div>

          <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
            {postingFailures.map((failure) => (
              <div key={failure.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="text-sm font-medium text-black mb-1">{failure.doc}</div>
                <div className="text-xs text-gray-500 mb-1">{failure.date} • {failure.outlet}</div>
                <div className="text-xs text-red-600 font-medium">{failure.issue}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 p-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
              View All {postingFailures.length} Failures
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
        <h4 className="text-sm font-bold text-black mb-4">Validation Summary</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1">{unmappedItems.length}</div>
            <div className="text-xs text-gray-600">Items Need Mapping</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-yellow-600 mb-1">{conflictingRules.length}</div>
            <div className="text-xs text-gray-600">Rule Conflicts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-1">{postingFailures.length}</div>
            <div className="text-xs text-gray-600">Posting Errors</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">95%</div>
            <div className="text-xs text-gray-600">Health Score</div>
          </div>
        </div>
      </div>
    </div>
  );
}
