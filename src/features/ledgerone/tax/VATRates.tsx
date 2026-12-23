import { useState } from 'react';
import {
  Plus,
  Download,
  Filter,
  Edit,
  Power,
  CheckCircle2
} from 'lucide-react';

interface VATRate {
  id: string;
  name: string;
  rate: number;
  type: 'Standard' | 'Zero' | 'Exempt' | 'Out-of-scope';
  effectiveFrom: string;
  effectiveTo?: string;
  status: 'Active' | 'Inactive';
}

export default function VATRates() {
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  const rates: VATRate[] = [
    {
      id: '1',
      name: 'Standard VAT',
      rate: 5.00,
      type: 'Standard',
      effectiveFrom: '2018-01-01',
      status: 'Active'
    },
    {
      id: '2',
      name: 'Zero-Rated',
      rate: 0.00,
      type: 'Zero',
      effectiveFrom: '2018-01-01',
      status: 'Active'
    },
    {
      id: '3',
      name: 'Exempt',
      rate: 0.00,
      type: 'Exempt',
      effectiveFrom: '2018-01-01',
      status: 'Active'
    },
    {
      id: '4',
      name: 'Out of Scope',
      rate: 0.00,
      type: 'Out-of-scope',
      effectiveFrom: '2018-01-01',
      status: 'Active'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All Regions</option>
              <option>UAE</option>
              <option>Saudi Arabia</option>
            </select>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Rate
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Rates Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full min-w-[805px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Rate Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Rate %</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Effective From</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Effective To</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rates.map((rate) => (
              <tr key={rate.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-black">{rate.name}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-bold text-black">{rate.rate.toFixed(2)}%</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                    rate.type === 'Standard' ? 'bg-blue-100 text-blue-700' :
                    rate.type === 'Zero' ? 'bg-purple-100 text-purple-700' :
                    rate.type === 'Exempt' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {rate.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{rate.effectiveFrom}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-700">{rate.effectiveTo || '-'}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                    rate.status === 'Active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {rate.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setShowModal(true)}
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Deactivate"
                    >
                      <Power className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md p-4 sm:p-6 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <h3 className="text-lg font-bold text-black mb-4">New VAT Rate</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rate Name *
                </label>
                <input
                  type="text"
                  placeholder="Standard VAT"
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rate % *
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="5.00"
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type *
                </label>
                <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Standard</option>
                  <option>Zero</option>
                  <option>Exempt</option>
                  <option>Out-of-scope</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Effective From *
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Effective To
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Additional notes..."
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6 max-sm:flex-wrap">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                Save Rate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
