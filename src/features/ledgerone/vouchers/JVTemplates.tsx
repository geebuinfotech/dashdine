import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Copy,
  Trash2,
  FileText,
  Repeat
} from 'lucide-react';

interface JVTemplate {
  id: string;
  name: string;
  category: string;
  linesCount: number;
  defaultNarration: string;
  defaultCostCenter?: string;
  recurringEnabled: boolean;
  usageCount: number;
}

export default function JVTemplates() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const templates: JVTemplate[] = [
    {
      id: '1',
      name: 'Monthly Rent - Main Branch',
      category: 'Rent',
      linesCount: 2,
      defaultNarration: 'Monthly rent expense - Main Branch',
      defaultCostCenter: 'CC-ADM',
      recurringEnabled: true,
      usageCount: 12
    },
    {
      id: '2',
      name: 'Depreciation - Kitchen Equipment',
      category: 'Depreciation',
      linesCount: 2,
      defaultNarration: 'Monthly depreciation - Kitchen equipment',
      defaultCostCenter: 'CC-KIT',
      recurringEnabled: true,
      usageCount: 8
    },
    {
      id: '3',
      name: 'Utility Bills - All Outlets',
      category: 'Utilities',
      linesCount: 3,
      defaultNarration: 'Utility bills accrual',
      recurringEnabled: false,
      usageCount: 5
    },
    {
      id: '4',
      name: 'Salary Accrual',
      category: 'Accruals',
      linesCount: 4,
      defaultNarration: 'Monthly salary accrual',
      defaultCostCenter: 'CC-ADM',
      recurringEnabled: true,
      usageCount: 15
    }
  ];

  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">JV Templates</h1>
            <p className="text-sm text-gray-500 mt-1">Reusable journal voucher templates</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search templates..."
                className="pl-10 pr-4 py-2 w-full sm:w-80 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Plus className="w-4 h-4" />
              New Template
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Category:</span>
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Categories</option>
            <option>Rent</option>
            <option>Depreciation</option>
            <option>Accruals</option>
            <option>Utilities</option>
            <option>Adjustment</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Recurring only</span>
          </label>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div key={template.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <h3 className="text-sm font-bold text-black">{template.name}</h3>
                  </div>
                  <div className="text-xs text-gray-500">{template.category}</div>
                </div>

                {template.recurringEnabled && (
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded flex items-center gap-1 whitespace-nowrap">
                    <Repeat className="w-3 h-3" />
                    Recurring
                  </span>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div className="text-xs text-gray-600">
                  <span className="font-medium text-black">{template.linesCount}</span> lines • 
                  Used <span className="font-medium text-black">{template.usageCount}</span> times
                </div>

                <div className="text-xs text-gray-700 bg-gray-50 p-2 rounded">
                  "{template.defaultNarration}"
                </div>

                {template.defaultCostCenter && (
                  <div className="text-xs text-gray-600">
                    Cost Center: <span className="font-mono text-black">{template.defaultCostCenter}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-gray-200 max-sm:flex-wrap">
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-[#F59E0B] text-dd-navy text-xs font-medium rounded hover:bg-[#D97706] transition-colors whitespace-nowrap">
                  <Copy className="w-3 h-3" />
                  Use Template
                </button>
                <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-gray-600 hover:bg-gray-100 hover:text-red-600 rounded transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
