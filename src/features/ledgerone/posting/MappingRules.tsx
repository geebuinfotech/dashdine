import { useState } from 'react';
import {
  Search,
  Plus,
  Settings,
  Edit,
  Trash2,
  Copy,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Layers,
  ArrowRight,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddMappingRuleModal } from './AddMappingRuleModal';
import { AccountMappingModal } from './AccountMappingModal';
import { TaxMappingModal } from '../tax/TaxMappingModal';

interface MappingRule {
  id: string;
  name: string;
  ruleType: 'Transaction' | 'Account' | 'Tax' | 'Category' | 'Outlet';
  sourceSystem: 'ServePOS' | 'BillPro' | 'WaiterGo' | 'StockIQ' | 'All';
  sourceField: string;
  sourceValue?: string;
  targetAccount: string;
  targetAccountCode: string;
  conditions?: string;
  priority: number;
  enabled: boolean;
  createdDate: string;
  lastUsed?: string;
  usageCount: number;
}

const mockMappingRules: MappingRule[] = [
  {
    id: 'MAP-001',
    name: 'POS Cash Sales',
    ruleType: 'Transaction',
    sourceSystem: 'ServePOS',
    sourceField: 'transaction_type',
    sourceValue: 'CASH_SALE',
    targetAccount: 'Sales Revenue',
    targetAccountCode: '4000',
    priority: 1,
    enabled: true,
    createdDate: '2024-12-01',
    lastUsed: '2025-01-25',
    usageCount: 1250
  },
  {
    id: 'MAP-002',
    name: 'POS Card Payments',
    ruleType: 'Transaction',
    sourceSystem: 'ServePOS',
    sourceField: 'payment_method',
    sourceValue: 'CARD',
    targetAccount: 'Card Sales',
    targetAccountCode: '1020',
    priority: 1,
    enabled: true,
    createdDate: '2024-12-01',
    lastUsed: '2025-01-25',
    usageCount: 890
  },
  {
    id: 'MAP-003',
    name: 'Food Category Sales',
    ruleType: 'Category',
    sourceSystem: 'ServePOS',
    sourceField: 'product_category',
    sourceValue: 'FOOD',
    targetAccount: 'Food Sales',
    targetAccountCode: '4100',
    priority: 2,
    enabled: true,
    createdDate: '2024-12-05',
    lastUsed: '2025-01-25',
    usageCount: 2340
  },
  {
    id: 'MAP-004',
    name: 'Beverage Category Sales',
    ruleType: 'Category',
    sourceSystem: 'ServePOS',
    sourceField: 'product_category',
    sourceValue: 'BEVERAGE',
    targetAccount: 'Beverage Sales',
    targetAccountCode: '4200',
    priority: 2,
    enabled: true,
    createdDate: '2024-12-05',
    lastUsed: '2025-01-24',
    usageCount: 1560
  },
  {
    id: 'MAP-005',
    name: 'VAT Standard Rate',
    ruleType: 'Tax',
    sourceSystem: 'All',
    sourceField: 'tax_code',
    sourceValue: 'VAT_STD',
    targetAccount: 'VAT Payable',
    targetAccountCode: '2310',
    conditions: 'VAT Rate: 5%',
    priority: 1,
    enabled: true,
    createdDate: '2024-11-15',
    lastUsed: '2025-01-25',
    usageCount: 5670
  },
  {
    id: 'MAP-006',
    name: 'Sales Returns',
    ruleType: 'Transaction',
    sourceSystem: 'ServePOS',
    sourceField: 'transaction_type',
    sourceValue: 'RETURN',
    targetAccount: 'Sales Returns',
    targetAccountCode: '4050',
    priority: 1,
    enabled: true,
    createdDate: '2024-12-10',
    lastUsed: '2025-01-23',
    usageCount: 45
  },
  {
    id: 'MAP-007',
    name: 'Supplier Payments',
    ruleType: 'Transaction',
    sourceSystem: 'BillPro',
    sourceField: 'transaction_type',
    sourceValue: 'SUPPLIER_PAYMENT',
    targetAccount: 'Accounts Payable',
    targetAccountCode: '2010',
    priority: 1,
    enabled: true,
    createdDate: '2024-12-01',
    lastUsed: '2025-01-25',
    usageCount: 234
  },
  {
    id: 'MAP-008',
    name: 'Raw Material Purchases',
    ruleType: 'Category',
    sourceSystem: 'StockIQ',
    sourceField: 'item_category',
    sourceValue: 'RAW_MATERIAL',
    targetAccount: 'Raw Material Inventory',
    targetAccountCode: '1300',
    priority: 2,
    enabled: true,
    createdDate: '2024-12-15',
    lastUsed: '2025-01-24',
    usageCount: 678
  },
  {
    id: 'MAP-009',
    name: 'Downtown Branch Sales',
    ruleType: 'Outlet',
    sourceSystem: 'All',
    sourceField: 'outlet_id',
    sourceValue: 'OUTLET_001',
    targetAccount: 'Sales - Downtown',
    targetAccountCode: '4000-01',
    priority: 3,
    enabled: false,
    createdDate: '2025-01-10',
    usageCount: 0
  },
  {
    id: 'MAP-010',
    name: 'Customer Deposits',
    ruleType: 'Account',
    sourceSystem: 'BillPro',
    sourceField: 'account_type',
    sourceValue: 'DEPOSIT',
    targetAccount: 'Customer Deposits',
    targetAccountCode: '2050',
    priority: 1,
    enabled: true,
    createdDate: '2024-12-20',
    lastUsed: '2025-01-22',
    usageCount: 89
  }
];

export default function MappingRules() {
  const [searchQuery, setSearchQuery] = useState('');
  const [ruleTypeFilter, setRuleTypeFilter] = useState<string>('all');
  const [sourceSystemFilter, setSourceSystemFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAccountMappingModal, setShowAccountMappingModal] = useState(false);
  const [showTaxMappingModal, setShowTaxMappingModal] = useState(false);

  // Filter rules
  const filteredRules = mockMappingRules.filter(rule => {
    const matchesSearch = 
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.sourceField.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.targetAccount.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = ruleTypeFilter === 'all' || rule.ruleType === ruleTypeFilter;
    const matchesSource = sourceSystemFilter === 'all' || rule.sourceSystem === sourceSystemFilter;

    return matchesSearch && matchesType && matchesSource;
  });

  // Calculate stats
  const stats = {
    total: mockMappingRules.length,
    enabled: mockMappingRules.filter(r => r.enabled).length,
    disabled: mockMappingRules.filter(r => !r.enabled).length,
    transaction: mockMappingRules.filter(r => r.ruleType === 'Transaction').length,
    category: mockMappingRules.filter(r => r.ruleType === 'Category').length,
    tax: mockMappingRules.filter(r => r.ruleType === 'Tax').length,
    totalUsage: mockMappingRules.reduce((sum, r) => sum + r.usageCount, 0)
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Mapping & Rules</h1>
            <p className="text-sm text-gray-500 mt-1">
              Configure account mapping rules for automated posting
            </p>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAccountMappingModal(true)}
            >
              <Layers className="size-4 mr-2" />
              Account Mapping
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTaxMappingModal(true)}
            >
              <FileText className="size-4 mr-2" />
              Tax Mapping
            </Button>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
            >
              <Plus className="size-4 mr-2" />
              Add Mapping Rule
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Settings className="size-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-900">{stats.total}</div>
            <div className="text-xs text-blue-700">Total Rules</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900">{stats.enabled}</div>
            <div className="text-xs text-emerald-700">Enabled</div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="size-5 text-gray-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">{stats.disabled}</div>
            <div className="text-xs text-gray-700">Disabled</div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <FileText className="size-5 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-900">{stats.transaction}</div>
            <div className="text-xs text-purple-700">Transaction</div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
            <div className="flex items-center justify-between mb-2">
              <Layers className="size-5 text-orange-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-900">{stats.category}</div>
            <div className="text-xs text-orange-700">Category</div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <FileText className="size-5 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-900">{stats.tax}</div>
            <div className="text-xs text-amber-700">Tax Rules</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by rule name, source field, or target account..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <select
            value={sourceSystemFilter}
            onChange={(e) => setSourceSystemFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Sources</option>
            <option value="ServePOS">ServePOS</option>
            <option value="BillPro">BillPro</option>
            <option value="WaiterGo">WaiterGo</option>
            <option value="StockIQ">StockIQ</option>
            <option value="All">All Systems</option>
          </select>

          <select
            value={ruleTypeFilter}
            onChange={(e) => setRuleTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Types</option>
            <option value="Transaction">Transaction</option>
            <option value="Category">Category</option>
            <option value="Tax">Tax</option>
            <option value="Account">Account</option>
            <option value="Outlet">Outlet</option>
          </select>

          <Button variant="outline" size="sm">
            <Upload className="size-4 mr-2" />
            Import
          </Button>

          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Rules Table */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="bg-white rounded-xl border">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-4 w-12">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Rule Name
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Type
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Source System
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Mapping
                </th>
                <th className="text-center p-4 text-xs font-semibold text-gray-600 uppercase">
                  Priority
                </th>
                <th className="text-center p-4 text-xs font-semibold text-gray-600 uppercase">
                  Usage
                </th>
                <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredRules.map((rule) => (
                <MappingRuleRow key={rule.id} rule={rule} />
              ))}
            </tbody>
          </table>

          {filteredRules.length === 0 && (
            <div className="text-center py-12">
              <Settings className="size-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No mapping rules found</p>
              <p className="text-sm text-gray-400 mt-1">
                Create your first mapping rule to get started
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddMappingRuleModal onClose={() => setShowAddModal(false)} />
      )}

      {showAccountMappingModal && (
        <AccountMappingModal onClose={() => setShowAccountMappingModal(false)} />
      )}

      {showTaxMappingModal && (
        <TaxMappingModal onClose={() => setShowTaxMappingModal(false)} />
      )}
    </div>
  );
}

function MappingRuleRow({ rule }: { rule: MappingRule }) {
  const ruleTypeColors = {
    'Transaction': 'bg-blue-50 text-blue-700',
    'Category': 'bg-purple-50 text-purple-700',
    'Tax': 'bg-emerald-50 text-emerald-700',
    'Account': 'bg-orange-50 text-orange-700',
    'Outlet': 'bg-indigo-50 text-indigo-700'
  };

  const sourceColors = {
    'ServePOS': 'bg-blue-50 text-blue-700',
    'BillPro': 'bg-purple-50 text-purple-700',
    'WaiterGo': 'bg-emerald-50 text-emerald-700',
    'StockIQ': 'bg-orange-50 text-orange-700',
    'All': 'bg-gray-50 text-gray-700'
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <input type="checkbox" className="rounded border-gray-300" />
      </td>

      <td className="p-4">
        <button
          className={`w-10 h-6 rounded-full transition-colors ${
            rule.enabled ? 'bg-emerald-500' : 'bg-gray-300'
          }`}
        >
          <div
            className={`w-4 h-4 bg-white rounded-full transition-transform ${
              rule.enabled ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </td>

      <td className="p-4">
        <div>
          <div className="font-semibold text-sm text-gray-900">{rule.name}</div>
          <div className="text-xs text-gray-500 mt-0.5">
            {rule.sourceField} = {rule.sourceValue}
          </div>
        </div>
      </td>

      <td className="p-4">
        <Badge className={`${ruleTypeColors[rule.ruleType]} text-xs`}>
          {rule.ruleType}
        </Badge>
      </td>

      <td className="p-4">
        <Badge className={`${sourceColors[rule.sourceSystem]} text-xs`}>
          {rule.sourceSystem}
        </Badge>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2 text-sm">
          <div className="text-gray-600">{rule.sourceField}</div>
          <ArrowRight className="size-3 text-gray-400" />
          <div className="font-medium text-gray-900">
            {rule.targetAccountCode} - {rule.targetAccount}
          </div>
        </div>
      </td>

      <td className="p-4 text-center">
        <Badge className="bg-gray-50 text-gray-700 text-xs">
          P{rule.priority}
        </Badge>
      </td>

      <td className="p-4 text-center">
        <div className="font-semibold text-sm text-gray-900">{rule.usageCount.toLocaleString()}</div>
        {rule.lastUsed && (
          <div className="text-xs text-gray-500">{rule.lastUsed}</div>
        )}
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Eye className="size-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Settings className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Edit className="size-4 mr-2" />
                Edit Rule
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="size-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FileText className="size-4 mr-2" />
                Test Rule
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="size-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
