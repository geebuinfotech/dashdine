import {
  BookOpen,
  Users,
  Percent,
  DollarSign,
  Search,
  Plus,
  FileText,
  Upload,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface MastersHomeProps {
  onNavigate: (screen: string) => void;
}

export default function MastersHome({ onNavigate }: MastersHomeProps) {
  const masterTiles = [
    {
      id: 'coa',
      title: 'Chart of Accounts',
      icon: BookOpen,
      description: 'Manage GL accounts & structure',
      count: 248,
      status: 'Active',
      color: 'blue'
    },
    {
      id: 'ledgers',
      title: 'Ledgers',
      icon: Users,
      description: 'Customers / Vendors / Staff',
      count: 156,
      status: 'Active',
      color: 'purple'
    },
    {
      id: 'tax-codes',
      title: 'Tax Codes',
      icon: Percent,
      description: 'VAT setup & tax mapping',
      count: 8,
      status: 'Active',
      color: 'green'
    },
    {
      id: 'opening-balances',
      title: 'Opening Balances',
      icon: DollarSign,
      description: 'Set initial GL balances',
      count: 182,
      status: 'Complete',
      color: 'orange'
    }
  ];

  const recentChanges = [
    {
      type: 'Account Created',
      description: 'Card Processing Fees - Expense Account',
      user: 'Sarah K.',
      time: '2 hours ago',
      status: 'approved'
    },
    {
      type: 'Mapping Updated',
      description: 'AR Control Account mapped to Customers',
      user: 'Admin',
      time: '5 hours ago',
      status: 'approved'
    },
    {
      type: 'Tax Code Added',
      description: 'VAT Standard 5% - Output',
      user: 'Finance Team',
      time: '1 day ago',
      status: 'pending'
    },
    {
      type: 'Opening Balance',
      description: 'Bank - Emirates NBD Opening Balance',
      user: 'Sarah K.',
      time: '2 days ago',
      status: 'approved'
    }
  ];

  const pendingApprovals = [
    {
      type: 'Account Change',
      description: 'Deactivate "Old Inventory Account"',
      requestedBy: 'John D.',
      time: '3 hours ago'
    },
    {
      type: 'Control Account',
      description: 'Change AP Control Account',
      requestedBy: 'Sarah K.',
      time: '1 day ago'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-50', icon: 'text-blue-600', badge: 'bg-blue-100 text-blue-700' };
      case 'purple':
        return { bg: 'bg-purple-50', icon: 'text-purple-600', badge: 'bg-purple-100 text-purple-700' };
      case 'green':
        return { bg: 'bg-green-50', icon: 'text-green-600', badge: 'bg-green-100 text-green-700' };
      case 'orange':
        return { bg: 'bg-orange-50', icon: 'text-orange-600', badge: 'bg-orange-100 text-orange-700' };
      default:
        return { bg: 'bg-gray-50', icon: 'text-gray-600', badge: 'bg-gray-100 text-gray-700' };
    }
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-black">Masters</h1>
            <p className="text-sm text-gray-500">Accounting configuration & setup</p>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search accounts, ledgers, codes..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Plus className="w-4 h-4" />
              <span>New</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Row 1 - Master Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-4">
          {masterTiles.map((tile) => {
            const Icon = tile.icon;
            const colors = getColorClasses(tile.color);

            return (
              <div
                key={tile.id}
                onClick={() => onNavigate(tile.id)}
                className="xl:col-span-3 bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>
                  <div className={`px-2 py-1 ${colors.badge} text-xs font-medium rounded`}>
                    {tile.status}
                  </div>
                </div>

                <h3 className="text-base font-bold text-black mb-1">{tile.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{tile.description}</p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Total</span>
                  <span className="text-lg font-bold text-black">{tile.count}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2 - Recent Changes & Approvals */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Recent Changes */}
          <div className="xl:col-span-7 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <h3 className="text-sm font-bold text-black">Recent Changes</h3>
                </div>
                <button className="text-xs text-[#F59E0B] hover:text-[#D97706] font-medium">
                  View All
                </button>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {recentChanges.map((change, idx) => (
                <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-gray-500">{change.type}</span>
                        {change.status === 'approved' && (
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                        )}
                        {change.status === 'pending' && (
                          <Clock className="w-3 h-3 text-yellow-500" />
                        )}
                      </div>
                      <div className="text-sm text-black font-medium mb-1">
                        {change.description}
                      </div>
                      <div className="text-xs text-gray-500">
                        {change.user} • {change.time}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Approvals & Quick Actions */}
          <div className="xl:col-span-5 space-y-4">
            {/* Pending Approvals */}
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    <h3 className="text-sm font-bold text-black">Pending Approvals</h3>
                  </div>
                  {pendingApprovals.length > 0 && (
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
                      {pendingApprovals.length}
                    </span>
                  )}
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {pendingApprovals.map((approval, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-orange-600 mb-1">
                          {approval.type}
                        </div>
                        <div className="text-sm text-black font-medium mb-1">
                          {approval.description}
                        </div>
                        <div className="text-xs text-gray-500">
                          {approval.requestedBy} • {approval.time}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 bg-green-50 text-green-700 text-xs font-medium rounded hover:bg-green-100 transition-colors whitespace-nowrap">
                        Approve
                      </button>
                      <button className="flex-1 px-3 py-1.5 bg-red-50 text-red-700 text-xs font-medium rounded hover:bg-red-100 transition-colors whitespace-nowrap">
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left">
                  <Upload className="w-4 h-4 text-gray-600" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black">Import COA</div>
                    <div className="text-xs text-gray-500">Excel template</div>
                  </div>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left">
                  <Download className="w-4 h-4 text-gray-600" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black">Export Mapping</div>
                    <div className="text-xs text-gray-500">AR/AP/Staff controls</div>
                  </div>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left">
                  <FileText className="w-4 h-4 text-gray-600" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black">Audit Log</div>
                    <div className="text-xs text-gray-500">View all changes</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
