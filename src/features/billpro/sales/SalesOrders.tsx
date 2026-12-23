import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  X,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Building2,
  Truck,
  DollarSign
} from 'lucide-react';

interface SalesOrdersProps {
  onNavigate: (screen: string) => void;
}

interface SalesOrder {
  soNo: string;
  date: string;
  customer: string;
  company: string;
  deliveryDate: string;
  deliveryTime: string;
  total: number;
  deposit: number;
  balance: number;
  status: 'draft' | 'pending-approval' | 'confirmed' | 'partial' | 'closed' | 'cancelled';
  convertedTo: string;
  depositStatus: 'not-requested' | 'requested' | 'received' | 'partial';
}

export default function SalesOrders({ onNavigate }: SalesOrdersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'draft' | 'pending-approval' | 'confirmed' | 'partial' | 'closed'>('all');

  const mockOrders: SalesOrder[] = [
    {
      soNo: 'SO-2025-0045',
      date: '2025-01-07',
      customer: 'Mohammed Al-Rahman',
      company: 'Al Reef Corporate Events',
      deliveryDate: '2025-01-15',
      deliveryTime: '14:00',
      total: 13125.00,
      deposit: 3937.50,
      balance: 9187.50,
      status: 'confirmed',
      convertedTo: '',
      depositStatus: 'received'
    },
    {
      soNo: 'SO-2025-0044',
      date: '2025-01-06',
      customer: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      deliveryDate: '2025-01-10',
      deliveryTime: '10:00',
      total: 9345.00,
      deposit: 2803.50,
      balance: 6541.50,
      status: 'partial',
      convertedTo: 'INV-2025-0540',
      depositStatus: 'partial'
    },
    {
      soNo: 'SO-2025-0043',
      date: '2025-01-05',
      customer: 'Ahmed Hassan',
      company: 'Dubai Catering Co',
      deliveryDate: '2025-01-12',
      deliveryTime: '09:00',
      total: 5880.00,
      deposit: 0,
      balance: 5880.00,
      status: 'draft',
      convertedTo: '',
      depositStatus: 'not-requested'
    }
  ];

  const getStatusBadge = (status: SalesOrder['status']) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      'pending-approval': 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-green-100 text-green-700',
      partial: 'bg-blue-100 text-blue-700',
      closed: 'bg-gray-100 text-gray-600',
      cancelled: 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase().replace(/-/g, ' ')}
      </span>
    );
  };

  const getDepositBadge = (status: SalesOrder['depositStatus']) => {
    const styles = {
      'not-requested': 'bg-gray-100 text-gray-600',
      'requested': 'bg-yellow-100 text-yellow-700',
      'partial': 'bg-blue-100 text-blue-700',
      'received': 'bg-green-100 text-green-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status === 'not-requested' ? 'No Deposit' : status === 'partial' ? 'Partial Deposit' : status.toUpperCase()}
      </span>
    );
  };

  const filteredOrders = mockOrders.filter(order => {
    if (activeTab === 'all') return true;
    return order.status === activeTab;
  });

  const tabCounts = {
    all: mockOrders.length,
    draft: mockOrders.filter(o => o.status === 'draft').length,
    'pending-approval': mockOrders.filter(o => o.status === 'pending-approval').length,
    confirmed: mockOrders.filter(o => o.status === 'confirmed').length,
    partial: mockOrders.filter(o => o.status === 'partial').length,
    closed: mockOrders.filter(o => o.status === 'closed').length
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Sales Orders</h1>
            <p className="text-sm text-gray-500 mt-1">Manage confirmed orders and deliveries</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders, customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`whitespace-nowrap px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                showFilters ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              Filters
            </button>
            <button
              onClick={() => onNavigate('new-sales-order')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Sales Order
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 px-4 sm:px-6 bg-gray-50">
        <div className="flex items-center gap-1 overflow-x-auto">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'draft', label: 'Draft' },
            { id: 'pending-approval', label: 'Pending Approval' },
            { id: 'confirmed', label: 'Confirmed' },
            { id: 'partial', label: 'Partially Invoiced' },
            { id: 'closed', label: 'Closed' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-[#F59E0B]'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              {tab.label}
              <span className={`whitespace-nowrap ml-2 px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id
                  ? 'bg-[#F59E0B]/10 text-[#F59E0B]'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {tabCounts[tab.id as keyof typeof tabCounts]}
              </span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      {showFilters && (
        <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Delivery Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Outlet</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All Outlets</option>
                  <option value="main">Main Branch</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Deposit Status</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="all">All</option>
                  <option value="received">Received</option>
                  <option value="partial">Partial</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1000px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">SO No</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Date</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Customer / Company</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Delivery Date</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Total</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Deposit</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Balance</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Status</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Converted To</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order.soNo}
                onClick={() => setSelectedOrder(order)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <span className="text-xs font-medium text-black">{order.soNo}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{order.date}</span>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs font-medium text-black">{order.customer}</div>
                    <div className="text-xs text-gray-500">{order.company}</div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <div>
                      <div className="text-xs text-black">{order.deliveryDate}</div>
                      <div className="text-xs text-gray-500">{order.deliveryTime}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-black text-right block">₹{order.total.toFixed(2)}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-green-600 text-right block">₹{order.deposit.toFixed(2)}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-[#F59E0B] font-medium text-right block">₹{order.balance.toFixed(2)}</span>
                </td>
                <td className="p-3">
                  <div className="space-y-1">
                    {getStatusBadge(order.status)}
                    {getDepositBadge(order.depositStatus)}
                  </div>
                </td>
                <td className="p-3">
                  {order.convertedTo ? (
                    <div className="flex items-center gap-1 text-xs text-green-700">
                      <FileText className="w-3 h-3" />
                      {order.convertedTo}
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('new-sales-order');
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View/Edit"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Print', order.soNo);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Print"
                    >
                      <Printer className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Drawer */}
      {selectedOrder && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Order Details</h3>
            <button onClick={() => setSelectedOrder(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="text-sm font-medium text-black mb-1">{selectedOrder.soNo}</div>
              <div className="text-xs text-gray-500 mb-3">{selectedOrder.date}</div>
              <div className="text-xl sm:text-2xl font-bold text-[#F59E0B] mb-2">₹{selectedOrder.total.toFixed(2)}</div>
              <div className="flex items-center gap-2 mb-3">
                {getStatusBadge(selectedOrder.status)}
                {getDepositBadge(selectedOrder.depositStatus)}
              </div>
              <div className="space-y-1 text-xs pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Deposit Received</span>
                  <span className="font-medium text-green-600">₹{selectedOrder.deposit.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Balance Due</span>
                  <span className="font-medium text-[#F59E0B]">₹{selectedOrder.balance.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Delivery</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium text-black">{selectedOrder.deliveryDate} at {selectedOrder.deliveryTime}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => onNavigate('new-sales-order')}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
              >
                Edit Order
              </button>
              {selectedOrder.status === 'confirmed' && !selectedOrder.convertedTo && (
                <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                  Convert to Invoice
                </button>
              )}
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Print Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}