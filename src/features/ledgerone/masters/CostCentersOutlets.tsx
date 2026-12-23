import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  Building2,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  MapPin,
  DollarSign,
  ChevronDown
} from 'lucide-react';
import OutletsList from './OutletsList';
import CostCentersList from './CostCentersList';

interface CostCentersOutletsProps {
  onNavigate: (screen: string) => void;
}

export default function CostCentersOutlets({ onNavigate }: CostCentersOutletsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showOutlets, setShowOutlets] = useState(false);
  const [showCostCenters, setShowCostCenters] = useState(false);

  // Mock data
  const kpiData = {
    activeOutlets: 12,
    activeCostCenters: 18,
    missingTags: 234,
    pendingAllocations: 6,
    postingFailures: 8,
    lastSync: '2025-01-07 14:32'
  };

  const outlets = [
    { id: '1', code: 'OUT-001', name: 'Main Branch', city: 'Dubai', status: 'Active', mappingStatus: 'OK' },
    { id: '2', code: 'OUT-002', name: 'Marina Mall', city: 'Dubai', status: 'Active', mappingStatus: 'OK' },
    { id: '3', code: 'OUT-003', name: 'JBR Beach', city: 'Dubai', status: 'Active', mappingStatus: 'Missing' },
    { id: '4', code: 'OUT-004', name: 'City Walk', city: 'Dubai', status: 'Active', mappingStatus: 'OK' },
    { id: '5', code: 'OUT-005', name: 'Mall of Emirates', city: 'Dubai', status: 'Active', mappingStatus: 'OK' }
  ];

  const costCenters = [
    { id: '1', code: 'CC-KIT', name: 'Kitchen Operations', type: 'Operational', outlets: 'All Outlets', status: 'Active' },
    { id: '2', code: 'CC-BAR', name: 'Bar & Beverages', type: 'Operational', outlets: 'All Outlets', status: 'Active' },
    { id: '3', code: 'CC-DEL', name: 'Delivery', type: 'Department', outlets: 'All Outlets', status: 'Active' },
    { id: '4', code: 'CC-CAT', name: 'Catering Services', type: 'Department', outlets: 'Selected', status: 'Active' },
    { id: '5', code: 'CC-ADM', name: 'Administration', type: 'Department', outlets: 'All Outlets', status: 'Active' }
  ];

  if (showOutlets) {
    return <OutletsList onBack={() => setShowOutlets(false)} onNavigate={onNavigate} />;
  }

  if (showCostCenters) {
    return <CostCentersList onBack={() => setShowCostCenters(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Cost Centers & Outlets</h1>
              <p className="text-sm text-gray-500">Manage outlets, cost centers, and expense allocations</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search outlet, code, cost center..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative">
                <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                  <Plus className="w-4 h-4" />
                  <span>New</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpiData.activeOutlets}</div>
            <div className="text-xs text-gray-500">Active Outlets</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpiData.activeCostCenters}</div>
            <div className="text-xs text-gray-500">Active Cost Centers</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpiData.missingTags}</div>
            <div className="text-xs text-gray-500">Missing Center Tag</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpiData.pendingAllocations}</div>
            <div className="text-xs text-gray-500">Allocations Pending</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpiData.postingFailures}</div>
            <div className="text-xs text-gray-500">Posting Failures</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <div className="text-sm font-bold text-black mb-1">{kpiData.lastSync}</div>
            <div className="text-xs text-gray-500">Last POS Sync</div>
          </div>
        </div>

        {/* Split Navigation Cards */}
        <div className="grid grid-cols-2 gap-6">
          {/* Outlets Card */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 sm:px-6 py-4">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Outlets</h2>
                    <p className="text-sm text-blue-100">Manage branches and locations</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowOutlets(true)}
                  className="px-4 py-2 bg-white text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
                >
                  View All
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="space-y-2">
                {outlets.slice(0, 5).map((outlet) => (
                  <div
                    key={outlet.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer max-sm:flex-wrap gap-y-2"
                    onClick={() => setShowOutlets(true)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-black">{outlet.name}</div>
                        <div className="text-xs text-gray-500">{outlet.code} • {outlet.city}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        outlet.mappingStatus === 'OK'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {outlet.mappingStatus}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowOutlets(true)}
                className="w-full mt-4 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors"
              >
                View All {kpiData.activeOutlets} Outlets
              </button>
            </div>
          </div>

          {/* Cost Centers Card */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-4 sm:px-6 py-4">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Cost Centers</h2>
                    <p className="text-sm text-purple-100">Track expenses by department</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCostCenters(true)}
                  className="px-4 py-2 bg-white text-purple-600 text-sm font-medium rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap"
                >
                  View All
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="space-y-2">
                {costCenters.slice(0, 5).map((center) => (
                  <div
                    key={center.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer max-sm:flex-wrap gap-y-2"
                    onClick={() => setShowCostCenters(true)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                        <Target className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-black">{center.name}</div>
                        <div className="text-xs text-gray-500">{center.code} • {center.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                        {center.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowCostCenters(true)}
                className="w-full mt-4 px-4 py-2 bg-purple-50 text-purple-700 text-sm font-medium rounded-lg hover:bg-purple-100 transition-colors"
              >
                View All {kpiData.activeCostCenters} Cost Centers
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4">
          <button className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-sm font-bold text-black">Allocation Rules</div>
            </div>
            <div className="text-xs text-gray-500">Configure shared expense allocations</div>
          </button>

          <button className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-sm font-bold text-black">Missing Tags Report</div>
            </div>
            <div className="text-xs text-gray-500">Review transactions without cost center tags</div>
          </button>

          <button className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-sm font-bold text-black">Outlet-wise P&L</div>
            </div>
            <div className="text-xs text-gray-500">View profitability by outlet</div>
          </button>
        </div>
      </div>
    </div>
  );
}
