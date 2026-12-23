import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Settings,
  AlertTriangle
} from 'lucide-react';

export default function TaxRules() {
  const [searchTerm, setSearchTerm] = useState('');

  const rules = [
    {
      id: '1',
      priority: 1,
      name: 'Standard Food Items - Dine-in',
      scope: 'All Outlets',
      appliesTo: 'Sales',
      condition: 'Food category + Dine-in',
      taxCode: 'VAT5',
      effectiveFrom: '2024-01-01',
      status: 'Active'
    },
    {
      id: '2',
      priority: 2,
      name: 'Delivery Fees - All Orders',
      scope: 'All Outlets',
      appliesTo: 'Sales',
      condition: 'Service type = Delivery Fee',
      taxCode: 'VAT5',
      effectiveFrom: '2024-01-01',
      status: 'Active'
    },
    {
      id: '3',
      priority: 3,
      name: 'Export Sales - Zero Rated',
      scope: 'All Outlets',
      appliesTo: 'Sales',
      condition: 'Customer type = B2B (Export)',
      taxCode: 'VAT0-EXPORT',
      effectiveFrom: '2024-01-01',
      status: 'Active'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="relative max-w-md flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search rules..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Settings className="w-4 h-4" />
              Priorities
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Plus className="w-4 h-4" />
              New Rule
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-4 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Marina Mall</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Transaction Types</option>
            <option>POS Sale</option>
            <option>Invoice</option>
            <option>Delivery</option>
            <option>Return</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Item Types</option>
            <option>Stock Item</option>
            <option>Service</option>
            <option>Fee</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Show conflicts only</span>
          </label>
        </div>
      </div>

      {/* Rules Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Priority</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Rule Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Scope</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Applies To</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Condition</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tax Code</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Effective From</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rules.map((rule) => (
              <tr key={rule.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded flex items-center justify-center text-xs font-bold">
                      {rule.priority}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-black">{rule.name}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{rule.scope}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{rule.appliesTo}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-600">{rule.condition}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded font-mono whitespace-nowrap">
                    {rule.taxCode}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{rule.effectiveFrom}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                    {rule.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Test Rule"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
