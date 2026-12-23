import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit3,
  Copy,
  Trash2,
  Check,
  X,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Clock,
  Building2,
  Eye,
  MoreVertical
} from 'lucide-react';

interface PriceListsProps {
  onNavigate: (screen: string) => void;
}

export default function PriceLists({ onNavigate }: PriceListsProps) {
  const [activeTab, setActiveTab] = useState('active');
  const [showNewModal, setShowNewModal] = useState(false);
  const [selectedList, setSelectedList] = useState<string | null>(null);
  const [showPriceEditor, setShowPriceEditor] = useState(false);

  const tabs = [
    { id: 'active', label: 'Active', count: 8 },
    { id: 'scheduled', label: 'Scheduled', count: 3 },
    { id: 'expired', label: 'Expired', count: 12 },
    { id: 'draft', label: 'Draft', count: 2 }
  ];

  const priceLists = [
    {
      id: '1',
      name: 'Standard Pricing',
      type: 'Dine-in',
      validFrom: '2024-01-01',
      validTo: 'Ongoing',
      status: 'Active',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      itemCount: 245,
      outlets: ['Main Branch', 'Branch 2', 'Branch 3'],
      lastModified: '2024-01-06',
      modifiedBy: 'Admin'
    },
    {
      id: '2',
      name: 'B2B Corporate Pricing',
      type: 'Corporate',
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      status: 'Active',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      itemCount: 189,
      outlets: ['Main Branch'],
      lastModified: '2024-01-05',
      modifiedBy: 'John Doe'
    },
    {
      id: '3',
      name: 'Takeaway Pricing',
      type: 'Takeaway',
      validFrom: '2024-01-01',
      validTo: 'Ongoing',
      status: 'Active',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      itemCount: 245,
      outlets: ['All Outlets'],
      lastModified: '2024-01-04',
      modifiedBy: 'Sarah Smith'
    },
    {
      id: '4',
      name: 'Catering Pricing',
      type: 'Catering',
      validFrom: '2024-01-01',
      validTo: 'Ongoing',
      status: 'Active',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      itemCount: 156,
      outlets: ['Main Branch'],
      lastModified: '2024-01-03',
      modifiedBy: 'Mike Johnson'
    },
    {
      id: '5',
      name: 'Happy Hour Pricing',
      type: 'Time-based',
      validFrom: '2024-01-01',
      validTo: 'Ongoing',
      status: 'Active',
      statusColor: 'bg-[#10B981]/10 text-[#10B981]',
      itemCount: 78,
      outlets: ['Main Branch', 'Branch 2'],
      lastModified: '2024-01-02',
      modifiedBy: 'Admin'
    },
    {
      id: '6',
      name: 'Ramadan Special Pricing',
      type: 'Seasonal',
      validFrom: '2024-03-11',
      validTo: '2024-04-10',
      status: 'Scheduled',
      statusColor: 'bg-[#F59E0B]/10 text-[#F59E0B]',
      itemCount: 125,
      outlets: ['All Outlets'],
      lastModified: '2024-01-01',
      modifiedBy: 'Admin'
    }
  ];

  const priceRules = [
    {
      id: '1',
      item: 'Grilled Chicken Platter',
      category: 'Main Course',
      standardPrice: 45.00,
      rules: [
        { list: 'Standard', price: 45.00, discount: 0 },
        { list: 'B2B', price: 40.00, discount: 11 },
        { list: 'Takeaway', price: 42.00, discount: 7 },
        { list: 'Catering', price: 38.00, discount: 16 }
      ]
    },
    {
      id: '2',
      item: 'Beef Biryani',
      category: 'Main Course',
      standardPrice: 38.00,
      rules: [
        { list: 'Standard', price: 38.00, discount: 0 },
        { list: 'B2B', price: 35.00, discount: 8 },
        { list: 'Takeaway', price: 36.00, discount: 5 },
        { list: 'Catering', price: 32.00, discount: 16 }
      ]
    },
    {
      id: '3',
      item: 'Margherita Pizza',
      category: 'Pizza',
      standardPrice: 42.00,
      rules: [
        { list: 'Standard', price: 42.00, discount: 0 },
        { list: 'B2B', price: 38.00, discount: 10 },
        { list: 'Takeaway', price: 40.00, discount: 5 },
        { list: 'Happy Hour', price: 35.00, discount: 17 }
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Price Lists</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Manage pricing strategies across outlets and customer types
            </p>
          </div>
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            <button
              onClick={() => setShowNewModal(true)}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Price List
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'bg-gray-100 text-gray-600 hover:text-black hover:bg-gray-200'
              }`}
            >
              {tab.label}
              <span className="ml-2 opacity-60">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search price lists..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
          
          <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Price Lists Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {priceLists
            .filter(list => {
              if (activeTab === 'active') return list.status === 'Active';
              if (activeTab === 'scheduled') return list.status === 'Scheduled';
              if (activeTab === 'expired') return list.status === 'Expired';
              if (activeTab === 'draft') return list.status === 'Draft';
              return true;
            })
            .map((list) => (
              <div
                key={list.id}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#F59E0B]/50 transition-colors cursor-pointer group"
                onClick={() => {
                  setSelectedList(list.id);
                  setShowPriceEditor(true);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-black mb-1">{list.name}</h3>
                    <div className="text-xs text-gray-600">{list.type}</div>
                  </div>
                  <span className={`whitespace-nowrap text-[10px] px-2 py-1 rounded-full font-medium ${list.statusColor}`}>
                    {list.status}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3.5 h-3.5" />
                    {list.validFrom} → {list.validTo}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <DollarSign className="w-3.5 h-3.5" />
                    {list.itemCount} items
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Building2 className="w-3.5 h-3.5" />
                    {list.outlets.join(', ')}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <div className="text-[10px] text-gray-500">
                    Modified {list.lastModified}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity max-2xl:flex-wrap">
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                      <Edit3 className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                      <Copy className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-[#EF4444]/10 rounded transition-colors">
                      <Trash2 className="w-3.5 h-3.5 text-[#EF4444]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Price Rules Comparison */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h2 className="text-sm font-semibold text-black">Price Rules Comparison</h2>
            <button className="text-xs text-[#F59E0B] hover:text-[#F59E0B]/80 transition-colors">
              View All Items
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[805px]">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Item
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Category
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Standard
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    B2B
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Takeaway
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Catering
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider pb-3 px-3">
                    Happy Hour
                  </th>
                </tr>
              </thead>
              <tbody>
                {priceRules.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-3">
                      <span className="text-xs font-medium text-black">{item.item}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs text-gray-600">{item.category}</span>
                    </td>
                    {item.rules.map((rule, idx) => (
                      <td key={idx} className="py-3 px-3 text-right">
                        <div className="text-xs font-medium text-black">₹{rule.price.toFixed(2)}</div>
                        {rule.discount > 0 && (
                          <div className="text-[10px] text-[#10B981]">-{rule.discount}%</div>
                        )}
                      </td>
                    ))}
                    {item.rules.length < 5 && (
                      <td className="py-3 px-3 text-right">
                        <span className="text-xs text-gray-400">-</span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* New Price List Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Create New Price List</h3>
              <button
                onClick={() => setShowNewModal(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Price List Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Weekend Special Pricing"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Type</label>
                    <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option>Dine-in</option>
                      <option>Takeaway</option>
                      <option>Delivery</option>
                      <option>Corporate</option>
                      <option>Catering</option>
                      <option>Time-based</option>
                      <option>Seasonal</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Apply To</label>
                    <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option>All Outlets</option>
                      <option>Main Branch</option>
                      <option>Branch 2</option>
                      <option>Branch 3</option>
                      <option>Select Outlets...</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Valid From</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Valid To</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Base Price List</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option>Start from scratch</option>
                    <option>Copy from Standard Pricing</option>
                    <option>Copy from B2B Pricing</option>
                    <option>Copy from Takeaway Pricing</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Default Discount %</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <div className="text-[10px] text-gray-500 mt-1">
                    Applied to all items unless overridden
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 bg-white text-[#F59E0B] focus:ring-[#F59E0B] focus:ring-offset-0"
                  />
                  <label className="text-xs text-gray-600">
                    Require approval for prices below minimum
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-200 max-sm:flex-wrap">
                <button
                  onClick={() => setShowNewModal(false)}
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2.5 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
                  Create & Set Prices
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}