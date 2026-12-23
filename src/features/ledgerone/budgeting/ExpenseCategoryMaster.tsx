import { useState } from 'react';
import { 
  X, 
  Plus, 
  Search,
  Edit2,
  Trash2,
  Filter,
  Download,
  Upload,
  Link2,
  CheckCircle,
  XCircle,
  Calendar,
  Percent,
  DollarSign,
  TrendingUp,
  FileText
} from 'lucide-react';

interface ExpenseCategoryMasterProps {
  onNavigate: (screen: string) => void;
}

interface ExpenseCategory {
  id: string;
  name: string;
  costCenter: string;
  budgetMethod: 'Fixed' | '% Sales' | 'Per Order' | 'Manual';
  linkedAccounts: number;
  benchmark: string;
  status: 'Active' | 'Inactive';
  notes?: string;
}

export default function ExpenseCategoryMaster({ onNavigate }: ExpenseCategoryMasterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewDrawer, setShowNewDrawer] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | null>(null);
  const [filterCostCenter, setFilterCostCenter] = useState('all');
  const [filterBudgetMethod, setFilterBudgetMethod] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data
  const categories: ExpenseCategory[] = [
    { id: '1', name: 'Rent & Lease', costCenter: 'Admin', budgetMethod: 'Fixed', linkedAccounts: 2, benchmark: 'AED 45,000/month', status: 'Active', notes: 'Annual contract renewal in March' },
    { id: '2', name: 'Utilities (DEWA)', costCenter: 'Admin', budgetMethod: 'Fixed', linkedAccounts: 3, benchmark: 'AED 8,500/month', status: 'Active' },
    { id: '3', name: 'Platform Commissions', costCenter: 'Delivery', budgetMethod: '% Sales', linkedAccounts: 4, benchmark: '18% of delivery sales', status: 'Active' },
    { id: '4', name: 'Marketing & Ads', costCenter: 'Marketing', budgetMethod: '% Sales', linkedAccounts: 5, benchmark: '3-5% of net sales', status: 'Active' },
    { id: '5', name: 'Staff Salaries', costCenter: 'Kitchen', budgetMethod: 'Fixed', linkedAccounts: 8, benchmark: 'AED 125,000/month', status: 'Active' },
    { id: '6', name: 'Cleaning Supplies', costCenter: 'Operations', budgetMethod: 'Per Order', linkedAccounts: 3, benchmark: 'AED 2.5 per order', status: 'Active' },
    { id: '7', name: 'Licenses & Permits', costCenter: 'Admin', budgetMethod: 'Fixed', linkedAccounts: 2, benchmark: 'AED 12,000/year', status: 'Active' },
    { id: '8', name: 'Bank Charges', costCenter: 'Finance', budgetMethod: 'Fixed', linkedAccounts: 4, benchmark: 'AED 1,500/month', status: 'Active' },
    { id: '9', name: 'Equipment Repairs', costCenter: 'Kitchen', budgetMethod: 'Manual', linkedAccounts: 3, benchmark: 'Variable', status: 'Active' },
    { id: '10', name: 'Software Subscriptions', costCenter: 'Admin', budgetMethod: 'Fixed', linkedAccounts: 6, benchmark: 'AED 4,200/month', status: 'Active' },
  ];

  const getBudgetMethodColor = (method: string) => {
    switch (method) {
      case 'Fixed': return 'bg-blue-100 text-blue-700';
      case '% Sales': return 'bg-green-100 text-green-700';
      case 'Per Order': return 'bg-purple-100 text-purple-700';
      case 'Manual': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getBudgetMethodIcon = (method: string) => {
    switch (method) {
      case 'Fixed': return DollarSign;
      case '% Sales': return Percent;
      case 'Per Order': return TrendingUp;
      case 'Manual': return FileText;
      default: return FileText;
    }
  };

  const filteredCategories = categories.filter(cat => {
    const matchesSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cat.costCenter.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCostCenter = filterCostCenter === 'all' || cat.costCenter === filterCostCenter;
    const matchesBudgetMethod = filterBudgetMethod === 'all' || cat.budgetMethod === filterBudgetMethod;
    const matchesStatus = filterStatus === 'all' || cat.status === filterStatus;
    
    return matchesSearch && matchesCostCenter && matchesBudgetMethod && matchesStatus;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Expense Category Master</h1>
          <p className="text-xs text-gray-500 mt-0.5">Define categories, GL mapping & budget methods</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => setShowNewDrawer(true)}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Category
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
          </div>
          <div className="lg:col-span-2">
            <select 
              value={filterCostCenter}
              onChange={(e) => setFilterCostCenter(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            >
              <option value="all">All Cost Centers</option>
              <option value="Admin">Admin</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Delivery">Delivery</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
              <option value="Finance">Finance</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <select 
              value={filterBudgetMethod}
              onChange={(e) => setFilterBudgetMethod(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            >
              <option value="all">All Budget Methods</option>
              <option value="Fixed">Fixed Amount</option>
              <option value="% Sales">% of Sales</option>
              <option value="Per Order">Per Order</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <div className="text-sm text-gray-500 py-2">
              {filteredCategories.length} of {categories.length} categories
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Table */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full min-w-[805px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Cost Center
                  </th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Linked GL Accounts
                  </th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Budget Method
                  </th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Benchmark
                  </th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCategories.map((category) => {
                  const MethodIcon = getBudgetMethodIcon(category.budgetMethod);
                  return (
                    <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 sm:px-6 py-4">
                        <div className="font-medium text-sm text-[#0B1220]">{category.name}</div>
                        {category.notes && (
                          <div className="text-xs text-gray-500 mt-1">{category.notes}</div>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="text-sm text-gray-700">{category.costCenter}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link2 className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{category.linkedAccounts} accounts</span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className={`whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getBudgetMethodColor(category.budgetMethod)}`}>
                          <MethodIcon className="w-3.5 h-3.5" />
                          {category.budgetMethod}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="text-sm text-gray-700">{category.benchmark}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        {category.status === 'Active' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 whitespace-nowrap">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 whitespace-nowrap">
                            <XCircle className="w-3.5 h-3.5" />
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => setSelectedCategory(category)}
                            className="p-1.5 text-gray-400 hover:text-[#F59E0B] hover:bg-amber-50 rounded transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table></div>

            {filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No categories found matching your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New/Edit Category Drawer */}
      {(showNewDrawer || selectedCategory) && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowNewDrawer(false); setSelectedCategory(null); }} />
          
          <div className="absolute right-0 top-0 h-full w-[520px] bg-white shadow-2xl flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 gap-x-4 gap-y-2 py-2">
              <h2 className="text-lg font-bold text-[#0B1220] min-w-0">
                {selectedCategory ? 'Edit Category' : 'New Expense Category'}
              </h2>
              <button 
                onClick={() => { setShowNewDrawer(false); setSelectedCategory(null); }}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Category Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedCategory?.name}
                    placeholder="e.g., Utilities, Rent, Marketing"
                    className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                  />
                </div>

                {/* Default Cost Center */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Cost Center *
                  </label>
                  <select 
                    defaultValue={selectedCategory?.costCenter}
                    className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                  >
                    <option value="">Select cost center</option>
                    <option value="Admin">Admin</option>
                    <option value="Kitchen">Kitchen</option>
                    <option value="Bar">Bar</option>
                    <option value="Service">Service</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Catering">Catering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>

                {/* Budget Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Calculation Method *
                  </label>
                  <select 
                    defaultValue={selectedCategory?.budgetMethod}
                    className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                  >
                    <option value="Fixed">Fixed Amount</option>
                    <option value="% Sales">% of Sales</option>
                    <option value="Per Order">Per Order / Per Cover</option>
                    <option value="Manual">Manual Entry</option>
                  </select>
                  <p className="mt-2 text-xs text-gray-500">
                    Choose how budgets for this category should be calculated
                  </p>
                </div>

                {/* GL Account Mapping */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Linked GL Accounts
                  </label>
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">
                        {selectedCategory?.linkedAccounts || 0} accounts linked
                      </span>
                      <button className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium">
                        + Add Account
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                        <span className="text-sm text-gray-700">6210 - Electricity (DEWA)</span>
                        <button className="text-gray-400 hover:text-red-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                        <span className="text-sm text-gray-700">6211 - Water Charges</span>
                        <button className="text-gray-400 hover:text-red-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Map expense GL accounts to auto-calculate actuals
                  </p>
                </div>

                {/* Benchmark */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Suggested Benchmark
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedCategory?.benchmark}
                    placeholder="e.g., AED 8,500/month or 3-5% of sales"
                    className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Optional reference for budget planning
                  </p>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes & Attachments
                  </label>
                  <textarea
                    defaultValue={selectedCategory?.notes}
                    rows={4}
                    placeholder="Contract details, renewal dates, vendor info..."
                    className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent resize-none"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <div className="flex items-center gap-4 max-2xl:flex-wrap">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        value="Active"
                        defaultChecked={selectedCategory?.status === 'Active' || !selectedCategory}
                        className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        value="Inactive"
                        defaultChecked={selectedCategory?.status === 'Inactive'}
                        className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Inactive</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-end gap-3 bg-white flex-shrink-0 max-2xl:flex-wrap py-2">
              <button 
                onClick={() => { setShowNewDrawer(false); setSelectedCategory(null); }}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                {selectedCategory ? 'Update Category' : 'Create Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
