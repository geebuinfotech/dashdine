import { useState } from 'react';
import {
  Search,
  Plus,
  Download,
  Filter,
  Tag,
  Edit,
  Settings
} from 'lucide-react';
import TaxCodeForm from './TaxCodeForm';

interface TaxCodesProps {
  onNavigate: (screen: string) => void;
}

interface TaxCode {
  id: string;
  code: string;
  name: string;
  salesRate: string;
  purchaseRate: string;
  category: 'Standard' | 'Zero' | 'Exempt' | 'Out-of-scope';
  reportingTag: string;
  status: 'Active' | 'Inactive';
}

export default function TaxCodes({ onNavigate }: TaxCodesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');

  const kpiData = {
    active: 8,
    standard: 3,
    zeroRated: 3,
    outOfScope: 2
  };

  const taxCodes: TaxCode[] = [
    {
      id: '1',
      code: 'VAT5',
      name: 'Standard VAT 5%',
      salesRate: 'Standard VAT (5%)',
      purchaseRate: 'Standard VAT (5%)',
      category: 'Standard',
      reportingTag: 'Box 1 - Standard Rated Sales',
      status: 'Active'
    },
    {
      id: '2',
      code: 'VAT0-EXPORT',
      name: 'Zero-Rated (Export)',
      salesRate: 'Zero-Rated (0%)',
      purchaseRate: 'Zero-Rated (0%)',
      category: 'Zero',
      reportingTag: 'Box 2 - Zero Rated Sales',
      status: 'Active'
    },
    {
      id: '3',
      code: 'VAT0-INTL',
      name: 'Zero-Rated (International)',
      salesRate: 'Zero-Rated (0%)',
      purchaseRate: 'Zero-Rated (0%)',
      category: 'Zero',
      reportingTag: 'Box 2 - Zero Rated Sales',
      status: 'Active'
    },
    {
      id: '4',
      code: 'EXEMPT-FIN',
      name: 'Exempt (Financial Services)',
      salesRate: 'Exempt (0%)',
      purchaseRate: 'Exempt (0%)',
      category: 'Exempt',
      reportingTag: 'Box 5 - Exempt Sales',
      status: 'Active'
    },
    {
      id: '5',
      code: 'OOS',
      name: 'Out of Scope',
      salesRate: 'Out of Scope (0%)',
      purchaseRate: 'Out of Scope (0%)',
      category: 'Out-of-scope',
      reportingTag: 'Not in Return',
      status: 'Active'
    }
  ];

  if (showForm) {
    return <TaxCodeForm onBack={() => setShowForm(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="space-y-4">
      {/* Search & Actions */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-md min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tax codes..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Tax Code
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Codes', value: kpiData.active, color: 'blue' },
          { label: 'Standard', value: kpiData.standard, color: 'green' },
          { label: 'Zero-Rated', value: kpiData.zeroRated, color: 'purple' },
          { label: 'Out-of-Scope', value: kpiData.outOfScope, color: 'gray' }
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-${kpi.color}-50 rounded-lg flex items-center justify-center`}>
                <Tag className={`w-5 h-5 text-${kpi.color}-600`} />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-black">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-4 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Types</option>
            <option>Standard</option>
            <option>Zero</option>
            <option>Exempt</option>
            <option>Out-of-scope</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Applies to: All</option>
            <option>Sales</option>
            <option>Purchase</option>
            <option>Both</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Marina Mall</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      {/* Tax Codes Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full min-w-[920px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tax Code</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Sales Rate</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Purchase Rate</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Reporting Tag</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {taxCodes.map((code) => (
              <tr key={code.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-sm font-mono font-medium text-black">{code.code}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-black">{code.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{code.salesRate}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{code.purchaseRate}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                    code.category === 'Standard' ? 'bg-blue-100 text-blue-700' :
                    code.category === 'Zero' ? 'bg-purple-100 text-purple-700' :
                    code.category === 'Exempt' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {code.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{code.reportingTag}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                    code.status === 'Active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {code.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setShowForm(true)}
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Configure"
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
