import { useState } from 'react';
import { X, Plus, Edit, Trash2, Save, Settings, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PostingRule {
  id: string;
  name: string;
  source: 'ServePOS' | 'BillPro' | 'WaiterGo' | 'Manual' | 'All';
  transactionType: 'Sale' | 'Return' | 'Payment' | 'Expense' | 'All';
  outlet?: string;
  debitAccount: string;
  creditAccount: string;
  enabled: boolean;
  priority: number;
}

const mockRules: PostingRule[] = [
  {
    id: 'RULE-001',
    name: 'POS Sales - Cash',
    source: 'ServePOS',
    transactionType: 'Sale',
    debitAccount: '1010 - Cash',
    creditAccount: '4000 - Sales Revenue',
    enabled: true,
    priority: 1
  },
  {
    id: 'RULE-002',
    name: 'POS Sales Returns',
    source: 'ServePOS',
    transactionType: 'Return',
    debitAccount: '4050 - Sales Returns',
    creditAccount: '1010 - Cash',
    enabled: true,
    priority: 2
  },
  {
    id: 'RULE-003',
    name: 'WaiterGo Sales',
    source: 'WaiterGo',
    transactionType: 'Sale',
    debitAccount: '1010 - Cash',
    creditAccount: '4000 - Sales Revenue',
    enabled: true,
    priority: 1
  },
  {
    id: 'RULE-004',
    name: 'BillPro Payments',
    source: 'BillPro',
    transactionType: 'Payment',
    debitAccount: '1010 - Cash',
    creditAccount: '2010 - Accounts Payable',
    enabled: true,
    priority: 1
  },
  {
    id: 'RULE-005',
    name: 'POS Expenses',
    source: 'ServePOS',
    transactionType: 'Expense',
    debitAccount: '5000 - Operating Expenses',
    creditAccount: '1010 - Cash',
    enabled: false,
    priority: 3
  }
];

export function AutoPostingRulesModal({ onClose }: { onClose: () => void }) {
  const [rules, setRules] = useState<PostingRule[]>(mockRules);
  const [showAddRule, setShowAddRule] = useState(false);

  const handleToggleRule = (ruleId: string) => {
    setRules(rules.map(rule =>
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ));
  };

  const handleDeleteRule = (ruleId: string) => {
    if (confirm('Are you sure you want to delete this posting rule?')) {
      setRules(rules.filter(rule => rule.id !== ruleId));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Auto-Posting Rules Configuration
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Configure rules for automatic posting of transactions to General Ledger
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-4">
            {/* Action Buttons */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-gray-600">
                {rules.length} rule(s) configured • {rules.filter(r => r.enabled).length} active
              </div>
              <Button
                onClick={() => setShowAddRule(true)}
                className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
              >
                <Plus className="size-4 mr-2" />
                Add New Rule
              </Button>
            </div>

            {/* Global Settings */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
              <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <Settings className="size-5 text-blue-600" />
                Global Posting Settings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-blue-900">Auto-process pending transactions</span>
                  </label>
                </div>
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-blue-900">Auto-retry failed transactions</span>
                  </label>
                </div>
                <div>
                  <label className="block text-xs text-blue-700 mb-2">Processing Interval</label>
                  <select className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm text-blue-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option>Every 5 minutes</option>
                    <option>Every 15 minutes</option>
                    <option>Every 30 minutes</option>
                    <option>Every 1 hour</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-blue-700 mb-2">Max Retry Attempts</label>
                  <select className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm text-blue-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                    <option>3 attempts</option>
                    <option>5 attempts</option>
                    <option>10 attempts</option>
                    <option>Unlimited</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Rules Table */}
            <div className="bg-white border rounded-xl overflow-hidden">
              <div className="overflow-x-auto"><table className="w-full min-w-[920px]">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase w-12">
                      Status
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Rule Name
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Source
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Transaction Type
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Debit Account
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Credit Account
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Priority
                    </th>
                    <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rules.map((rule) => (
                    <PostingRuleRow
                      key={rule.id}
                      rule={rule}
                      onToggle={() => handleToggleRule(rule.id)}
                      onDelete={() => handleDeleteRule(rule.id)}
                    />
                  ))}
                </tbody>
              </table></div>

              {rules.length === 0 && (
                <div className="text-center py-12">
                  <Settings className="size-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No posting rules configured</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Add your first posting rule to get started
                  </p>
                </div>
              )}
            </div>

            {/* Information Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important Notes:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Rules are evaluated in priority order (lowest number = highest priority)</li>
                  <li>The first matching rule will be applied to each transaction</li>
                  <li>Ensure GL accounts exist before creating rules</li>
                  <li>Disabled rules will not process transactions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Save className="size-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function PostingRuleRow({
  rule,
  onToggle,
  onDelete
}: {
  rule: PostingRule;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const sourceColors = {
    'ServePOS': 'bg-blue-50 text-blue-700',
    'BillPro': 'bg-purple-50 text-purple-700',
    'WaiterGo': 'bg-emerald-50 text-emerald-700',
    'Manual': 'bg-gray-50 text-gray-700',
    'All': 'bg-indigo-50 text-indigo-700'
  };

  const typeColors = {
    'Sale': 'bg-emerald-50 text-emerald-700',
    'Return': 'bg-red-50 text-red-700',
    'Payment': 'bg-blue-50 text-blue-700',
    'Expense': 'bg-orange-50 text-orange-700',
    'All': 'bg-gray-50 text-gray-700'
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4">
        <button
          onClick={onToggle}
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
        <div className="font-semibold text-sm text-gray-900">{rule.name}</div>
      </td>

      <td className="p-4">
        <Badge className={`${sourceColors[rule.source]} text-xs`}>
          {rule.source}
        </Badge>
      </td>

      <td className="p-4">
        <Badge className={`${typeColors[rule.transactionType]} text-xs`}>
          {rule.transactionType}
        </Badge>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{rule.debitAccount}</div>
      </td>

      <td className="p-4">
        <div className="text-sm text-gray-900">{rule.creditAccount}</div>
      </td>

      <td className="p-4">
        <div className="text-sm font-medium text-gray-900">{rule.priority}</div>
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Edit className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
}
