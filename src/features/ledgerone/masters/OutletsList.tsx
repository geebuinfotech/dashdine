import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  Building2,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Edit,
  Settings,
  TrendingUp
} from 'lucide-react';
import OutletForm from './OutletForm';

interface OutletsListProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface Outlet {
  id: string;
  code: string;
  name: string;
  city: string;
  region: string;
  currency: string;
  vatEnabled: boolean;
  defaultCostCenter?: string;
  mappingStatus: 'OK' | 'Missing' | 'Partial';
  status: 'Active' | 'Inactive';
  trn?: string;
}

export default function OutletsList({ onBack, onNavigate }: OutletsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const kpiData = {
    total: 12,
    active: 11,
    mapped: 9,
    needsMapping: 3
  };

  const outlets: Outlet[] = [
    {
      id: '1',
      code: 'OUT-001',
      name: 'Main Branch - Downtown',
      city: 'Dubai',
      region: 'Dubai',
      currency: 'AED',
      vatEnabled: true,
      defaultCostCenter: 'CC-KIT',
      mappingStatus: 'OK',
      status: 'Active',
      trn: '100123456700003'
    },
    {
      id: '2',
      code: 'OUT-002',
      name: 'Marina Mall',
      city: 'Dubai',
      region: 'Dubai',
      currency: 'AED',
      vatEnabled: true,
      defaultCostCenter: 'CC-KIT',
      mappingStatus: 'OK',
      status: 'Active',
      trn: '100123456700003'
    },
    {
      id: '3',
      code: 'OUT-003',
      name: 'JBR Beach Walk',
      city: 'Dubai',
      region: 'Dubai',
      currency: 'AED',
      vatEnabled: true,
      mappingStatus: 'Missing',
      status: 'Active',
      trn: '100123456700003'
    },
    {
      id: '4',
      code: 'OUT-004',
      name: 'City Walk',
      city: 'Dubai',
      region: 'Dubai',
      currency: 'AED',
      vatEnabled: true,
      defaultCostCenter: 'CC-KIT',
      mappingStatus: 'OK',
      status: 'Active'
    },
    {
      id: '5',
      code: 'OUT-005',
      name: 'Mall of Emirates',
      city: 'Dubai',
      region: 'Dubai',
      currency: 'AED',
      vatEnabled: true,
      defaultCostCenter: 'CC-KIT',
      mappingStatus: 'Partial',
      status: 'Active'
    }
  ];

  if (showCreateForm) {
    return <OutletForm onBack={() => setShowCreateForm(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="h-full bg-gray-50 overflow-hidden flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Outlets</h1>
              <p className="text-sm text-gray-500">Manage outlet branches and locations</p>
            </div>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search outlets..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Outlet</span>
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Outlets', value: kpiData.total, color: 'blue' },
            { label: 'Active', value: kpiData.active, color: 'green' },
            { label: 'Mapped for Posting', value: kpiData.mapped, color: 'purple' },
            { label: 'Needs Mapping', value: kpiData.needsMapping, color: 'red' }
          ].map((kpi, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-${kpi.color}-50 rounded-lg flex items-center justify-center`}>
                <Building2 className={`w-5 h-5 text-${kpi.color}-600`} />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-black">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-4 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select
            value={filterRegion}
            onChange={(e) => setFilterRegion(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Regions</option>
            <option>Dubai</option>
            <option>Abu Dhabi</option>
            <option>Sharjah</option>
          </select>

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
            <option>VAT: All</option>
            <option>VAT Enabled</option>
            <option>VAT Disabled</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Mapping: All</option>
            <option>Has Mapping</option>
            <option>Missing Mapping</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[920px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet Code</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">City / Region</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Currency</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">VAT Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Default Cost Center</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Mapping Status</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {outlets.map((outlet) => (
                  <tr
                    key={outlet.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedOutlet(outlet)}
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-gray-600">{outlet.code}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-black">{outlet.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-gray-700">{outlet.city}</div>
                      <div className="text-xs text-gray-500">{outlet.region}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{outlet.currency}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        outlet.vatEnabled
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {outlet.vatEnabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{outlet.defaultCostCenter || '-'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {outlet.mappingStatus === 'OK' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                        )}
                        <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                          outlet.mappingStatus === 'OK' ? 'bg-green-100 text-green-700' :
                          outlet.mappingStatus === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {outlet.mappingStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowCreateForm(true);
                          }}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View Mappings"
                        >
                          <Settings className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View P&L"
                        >
                          <TrendingUp className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer (when outlet selected) */}
      {selectedOutlet && (
        <div className="fixed right-0 top-0 bottom-0 w-96 bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Outlet Snapshot</h3>
              <button
                onClick={() => setSelectedOutlet(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Outlet Name</div>
                <div className="text-sm font-medium text-black">{selectedOutlet.name}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Code</div>
                <div className="text-sm font-mono text-black">{selectedOutlet.code}</div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Finance Mappings</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Cash Account:</span>
                    <span className="font-medium text-green-600">Mapped</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Bank Account:</span>
                    <span className="font-medium text-green-600">Mapped</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Sales Revenue:</span>
                    <span className="font-medium text-green-600">Mapped</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">VAT Output:</span>
                    <span className="font-medium text-green-600">Mapped</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Last Posting</div>
                <div className="text-xs text-gray-600">2025-01-07 14:32</div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                >
                  Edit Outlet
                </button>
                <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  View Mappings
                </button>
                <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  View P&L Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
