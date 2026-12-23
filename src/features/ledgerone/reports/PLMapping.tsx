import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  X,
  Save,
  Search,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Info,
  Upload,
  Download,
  RotateCcw,
  Tag,
  Filter,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Settings
} from 'lucide-react';

interface PLMappingProps {
  onBack: () => void;
}

interface AccountMapping {
  id: string;
  code: string;
  name: string;
  type: 'Income' | 'Expense';
  section: string;
  lineItem: string;
  outlet?: string;
  mappingRule: 'Direct' | 'Tag-based' | 'Pattern';
  tags?: string[];
}

interface PLSection {
  id: string;
  name: string;
  lineItems: PLLineItem[];
  order: number;
  collapsible: boolean;
}

interface PLLineItem {
  id: string;
  name: string;
  description?: string;
}

export default function PLMapping({ onBack }: PLMappingProps) {
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [effectiveFrom, setEffectiveFrom] = useState('2025-01-01');
  
  // Left pane - Structure tree
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'revenue', 'cogs', 'opex'
  ]);
  const [selectedSection, setSelectedSection] = useState('revenue');
  const [selectedLineItem, setSelectedLineItem] = useState('food-sales');
  
  // Center pane
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals/Drawers
  const [showAddAccountDrawer, setShowAddAccountDrawer] = useState(false);
  const [showTagPicker, setShowTagPicker] = useState(false);
  const [showPatternBuilder, setShowPatternBuilder] = useState(false);

  // Mock data - Mapping Health KPIs
  const mappingHealthKPIs = [
    { label: 'Accounts Mapped', value: 87, total: 120, status: 'warning' as const },
    { label: 'Unmapped Accounts', value: 33, total: 120, status: 'error' as const },
    { label: 'Conflicts', value: 2, total: 0, status: 'error' as const },
    { label: 'New Accounts', value: 5, total: 0, status: 'info' as const },
    { label: 'Missing Groups', value: 0, total: 0, status: 'success' as const },
    { label: 'Draft Changes', value: 3, total: 0, status: 'info' as const }
  ];

  // Mock data - P&L Structure
  const plSections: PLSection[] = [
    {
      id: 'revenue',
      name: 'REVENUE',
      order: 1,
      collapsible: true,
      lineItems: [
        { id: 'food-sales', name: 'Food Sales' },
        { id: 'beverage-sales', name: 'Beverage Sales' },
        { id: 'service-charges', name: 'Service Charges' },
        { id: 'delivery-fees', name: 'Delivery Fees' },
        { id: 'other-income', name: 'Other Income' },
        { id: 'discounts', name: 'Discounts/Promos (contra)' }
      ]
    },
    {
      id: 'cogs',
      name: 'COST OF GOODS SOLD',
      order: 2,
      collapsible: true,
      lineItems: [
        { id: 'food-cogs', name: 'Food COGS' },
        { id: 'beverage-cogs', name: 'Beverage COGS' },
        { id: 'packaging-cogs', name: 'Packaging COGS' },
        { id: 'wastage', name: 'Wastage/Spoilage' },
        { id: 'inventory-adj', name: 'Inventory Adjustments' }
      ]
    },
    {
      id: 'opex',
      name: 'OPERATING EXPENSES',
      order: 3,
      collapsible: true,
      lineItems: [
        { id: 'payroll', name: 'Payroll' },
        { id: 'rent', name: 'Rent' },
        { id: 'utilities', name: 'Utilities' },
        { id: 'marketing', name: 'Marketing' },
        { id: 'repairs', name: 'Repairs & Maintenance' },
        { id: 'gateway-charges', name: 'Bank/Gateway Charges' },
        { id: 'depreciation', name: 'Depreciation' },
        { id: 'other-expenses', name: 'Other Expenses' }
      ]
    },
    {
      id: 'other',
      name: 'OTHER INCOME/EXPENSE',
      order: 4,
      collapsible: true,
      lineItems: [
        { id: 'interest-income', name: 'Interest Income' },
        { id: 'interest-expense', name: 'Interest Expense' },
        { id: 'fx-gain-loss', name: 'FX Gain/Loss' }
      ]
    }
  ];

  // Mock data - Account mappings for selected line item
  const mockMappings: AccountMapping[] = [
    {
      id: '1',
      code: '4010',
      name: 'Dine-in Food Revenue',
      type: 'Income',
      section: 'revenue',
      lineItem: 'food-sales',
      outlet: 'Outlet 1',
      mappingRule: 'Direct',
      tags: ['REV_FOOD']
    },
    {
      id: '2',
      code: '4015',
      name: 'Takeaway Food Revenue',
      type: 'Income',
      section: 'revenue',
      lineItem: 'food-sales',
      outlet: 'All Outlets',
      mappingRule: 'Tag-based',
      tags: ['REV_FOOD']
    },
    {
      id: '3',
      code: '4020',
      name: 'Delivery Food Revenue',
      type: 'Income',
      section: 'revenue',
      lineItem: 'food-sales',
      mappingRule: 'Pattern',
      tags: ['REV_FOOD']
    }
  ];

  // Mock data - Available accounts for picker
  const availableAccounts = [
    { code: '4025', name: 'Catering Food Revenue', type: 'Income', tags: ['REV_FOOD'] },
    { code: '4030', name: 'Buffet Food Revenue', type: 'Income', tags: ['REV_FOOD'] },
    { code: '4110', name: 'Draft Beer Sales', type: 'Income', tags: ['REV_BEV'] },
    { code: '4120', name: 'Bottled Drinks Sales', type: 'Income', tags: ['REV_BEV'] },
    { code: '5010', name: 'Raw Materials - Meat', type: 'Expense', tags: ['COGS_FOOD'] },
    { code: '5015', name: 'Raw Materials - Vegetables', type: 'Expense', tags: ['COGS_FOOD'] }
  ];

  // Mock data - COA tags
  const coaTags = [
    'REV_FOOD',
    'REV_BEV',
    'DISC_CONTRA',
    'COGS_FOOD',
    'COGS_BEV',
    'WASTAGE',
    'OPEX_PAYROLL',
    'OPEX_RENT',
    'OPEX_GATEWAY',
    'DEPR'
  ];

  // Mock data - Unmapped accounts
  const unmappedAccounts = [
    { code: '4999', name: 'Miscellaneous Income', type: 'Income' },
    { code: '6999', name: 'Other Operating Expenses', type: 'Expense' },
    { code: '7500', name: 'Consulting Fees', type: 'Expense' }
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleSelectLineItem = (sectionId: string, lineItemId: string) => {
    setSelectedSection(sectionId);
    setSelectedLineItem(lineItemId);
  };

  const getKPIColor = (status: 'success' | 'warning' | 'error' | 'info') => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'info':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getMappingsForSelectedLine = () => {
    return mockMappings.filter(
      m => m.section === selectedSection && m.lineItem === selectedLineItem
    );
  };

  const selectedSectionData = plSections.find(s => s.id === selectedSection);
  const selectedLineItemData = selectedSectionData?.lineItems.find(
    li => li.id === selectedLineItem
  );

  return (
    <div className="h-full bg-white flex flex-col max-lg:block max-lg:overflow-y-auto">
      {/* Row 0: Sticky Top Bar */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">P&L Mapping</h1>
            <p className="text-xs text-gray-500 mt-0.5">Configure statement structure & account assignments</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Outlet Scope */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-600">Outlet:</label>
            <select
              value={selectedOutlet}
              onChange={(e) => setSelectedOutlet(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Outlets</option>
              <option value="outlet-1">Outlet 1</option>
              <option value="outlet-2">Outlet 2</option>
            </select>
          </div>

          {/* Effective From */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-600">Effective from:</label>
            <input
              type="date"
              value={effectiveFrom}
              onChange={(e) => setEffectiveFrom(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          {/* Save Changes (CTA) */}
          <button className="px-4 py-1.5 bg-[#F59E0B] text-dd-navy rounded text-sm font-medium hover:bg-[#D97706] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Save className="w-4 h-4" />
            Save Changes
          </button>

          {/* Reset */}
          <button className="px-4 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 flex items-center gap-2 whitespace-nowrap">
            <RotateCcw className="w-4 h-4 text-gray-600" />
            Reset
          </button>

          {/* Import/Export */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="p-1.5 hover:bg-gray-100 rounded" title="Import mapping">
              <Upload className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded" title="Export mapping">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 1: Mapping Health KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        {mappingHealthKPIs.map((kpi, idx) => (
          <div key={idx} className={`bg-white border rounded-lg p-3 ${getKPIColor(kpi.status)}`}>
            <p className="text-xs font-medium mb-1">{kpi.label}</p>
            <p className="text-xl sm:text-2xl font-bold">{kpi.value}</p>
            {kpi.total > 0 && (
              <p className="text-xs mt-1">of {kpi.total}</p>
            )}
          </div>
        ))}
      </div>

      {/* Row 2: 3-pane mapping workspace */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* A) Left Pane: P&L Structure Tree (col-span-3) */}
          <div className="lg:col-span-3 border-r border-gray-200 bg-white overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 z-10">
              <h3 className="text-sm font-bold text-black">P&L Structure</h3>
              <p className="text-xs text-gray-500 mt-0.5">Select line to configure</p>
            </div>

            <div className="p-3 space-y-2">
              {plSections.map(section => (
                <div key={section.id} className="bg-white border border-gray-200 rounded">
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full px-3 py-2 flex items-center gap-2 hover:bg-gray-50 transition-colors"
                  >
                    {expandedSections.includes(section.id) ? (
                      <ChevronDown className="w-4 h-4 text-gray-600 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0" />
                    )}
                    <span className="text-xs font-bold text-gray-900">{section.name}</span>
                  </button>

                  {/* Line Items */}
                  {expandedSections.includes(section.id) && (
                    <div className="border-t border-gray-200">
                      {section.lineItems.map(lineItem => {
                        const isSelected =
                          selectedSection === section.id && selectedLineItem === lineItem.id;
                        const mappedCount = mockMappings.filter(
                          m => m.section === section.id && m.lineItem === lineItem.id
                        ).length;

                        return (
                          <button
                            key={lineItem.id}
                            onClick={() => handleSelectLineItem(section.id, lineItem.id)}
                            className={`w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors flex items-center justify-between ${
                              isSelected ? 'bg-[#FFF7ED] border-l-2 border-[#F59E0B]' : ''
                            }`}
                          >
                            <span className="text-xs text-gray-700">{lineItem.name}</span>
                            {mappedCount > 0 && (
                              <span className="text-xs px-1.5 py-0.5 bg-green-100 text-green-700 rounded font-medium whitespace-nowrap">
                                {mappedCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* B) Center Pane: Account Assignment Table (col-span-6) */}
          <div className="lg:col-span-6 bg-white overflow-hidden flex flex-col">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 z-10">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-sm font-bold text-black">{selectedLineItemData?.name || 'Select a line item'}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {selectedSectionData?.name} • {getMappingsForSelectedLine().length} accounts mapped
                  </p>
                </div>

                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button
                    onClick={() => setShowAddAccountDrawer(true)}
                    className="px-3 py-1.5 bg-[#F59E0B] text-dd-navy rounded text-xs font-medium hover:bg-[#D97706] transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <Plus className="w-3 h-3" />
                    Add Accounts
                  </button>
                  <button
                    onClick={() => setShowTagPicker(true)}
                    className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 flex items-center gap-1 whitespace-nowrap"
                  >
                    <Tag className="w-3 h-3" />
                    Add by Tag
                  </button>
                  <button
                    onClick={() => setShowPatternBuilder(true)}
                    className="px-3 py-1.5 border border-gray-300 rounded text-xs font-medium hover:bg-gray-50 flex items-center gap-1 whitespace-nowrap"
                  >
                    <Filter className="w-3 h-3" />
                    Add by Pattern
                  </button>
                </div>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search accounts in this line..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Account Table */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6">
              {getMappingsForSelectedLine().length > 0 ? (
                <div className="py-4 overflow-x-auto">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 gap-3 pb-2 border-b border-gray-200 text-xs font-semibold text-gray-600 min-w-[860px]">
                    <div className="col-span-2">Code</div>
                    <div className="col-span-4">Account Name</div>
                    <div className="col-span-2">Type</div>
                    <div className="col-span-2">Mapping Rule</div>
                    <div className="col-span-1">Outlet</div>
                    <div className="col-span-1 text-right">Actions</div>
                  </div>

                  {/* Table Rows */}
                  <div className="space-y-2 mt-3 min-w-[860px]">
                    {getMappingsForSelectedLine().map(mapping => (
                      <div
                        key={mapping.id}
                        className="grid grid-cols-12 gap-3 py-3 px-3 bg-gray-50 border border-gray-200 rounded hover:shadow-sm transition-shadow"
                      >
                        <div className="col-span-2 text-sm font-mono text-gray-900">{mapping.code}</div>
                        <div className="col-span-4 text-sm text-gray-900">{mapping.name}</div>
                        <div className="col-span-2">
                          <span className={`whitespace-nowrap text-xs px-2 py-1 rounded font-medium ${
                            mapping.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {mapping.type}
                          </span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium whitespace-nowrap">
                            {mapping.mappingRule}
                          </span>
                        </div>
                        <div className="col-span-1 text-xs text-gray-600">
                          {mapping.outlet || 'All'}
                        </div>
                        <div className="col-span-1 flex justify-end">
                          <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 font-medium">No accounts mapped</p>
                    <p className="text-xs text-gray-500 mt-1">Add accounts to map them to this P&L line</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* C) Right Pane: Rules & Preview (col-span-3) */}
          <div className="lg:col-span-3 border-l border-gray-200 bg-gray-50 overflow-y-auto">
            <div className="p-4 space-y-4">
              {/* Card 1: Rules */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-bold text-black">Mapping Rules</h4>
                </div>
                <div className="space-y-3 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Direct Mapping</p>
                      <p className="text-gray-600 mt-0.5">Manually assign specific accounts</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Tag Mapping</p>
                      <p className="text-gray-600 mt-0.5">Auto-assign based on COA tags</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Pattern Mapping</p>
                      <p className="text-gray-600 mt-0.5">Match by name/code patterns</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    <p className="font-semibold text-gray-900 mb-1">Fallback Bucket</p>
                    <p className="text-gray-600">Unmapped → "Other Expenses"</p>
                  </div>
                </div>
              </div>

              {/* Card 2: Preview */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-4 h-4 text-[#F59E0B]" />
                  <h4 className="text-sm font-bold text-black">Mini P&L Preview</h4>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Food Sales</span>
                    <span className="font-mono text-gray-900 font-semibold">$245,600</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Beverage Sales</span>
                    <span className="font-mono text-gray-900 font-semibold">$89,400</span>
                  </div>
                  <div className="flex items-center justify-between py-2 bg-green-50 px-2 rounded">
                    <span className="text-gray-900 font-semibold">Total Revenue</span>
                    <span className="font-mono text-green-600 font-bold">$335,000</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">Based on current month (Jan 2025)</p>
              </div>

              {/* Card 3: Validation */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <h4 className="text-sm font-bold text-black">Validation</h4>
                </div>

                {/* Conflicts */}
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-900 mb-2">Conflicts (2)</p>
                  <div className="space-y-2">
                    <div className="p-2 bg-red-50 border border-red-200 rounded text-xs">
                      <p className="font-medium text-red-900">4999 - Misc Income</p>
                      <p className="text-red-700 text-[11px] mt-0.5">Mapped to 2 sections</p>
                    </div>
                    <div className="p-2 bg-red-50 border border-red-200 rounded text-xs">
                      <p className="font-medium text-red-900">6150 - Marketing Exp.</p>
                      <p className="text-red-700 text-[11px] mt-0.5">Mapped to 2 sections</p>
                    </div>
                  </div>
                </div>

                {/* Unmapped Accounts */}
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-900 mb-2">Unmapped ({unmappedAccounts.length})</p>
                  <div className="space-y-2">
                    {unmappedAccounts.slice(0, 3).map((acc, idx) => (
                      <div key={idx} className="p-2 bg-yellow-50 border border-yellow-200 rounded flex items-center justify-between">
                        <div className="text-xs">
                          <p className="font-medium text-yellow-900">{acc.code}</p>
                          <p className="text-yellow-700 text-[11px]">{acc.name}</p>
                        </div>
                        <button className="text-xs text-[#F59E0B] hover:underline">
                          Assign
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 4: Governance */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <h4 className="text-sm font-bold text-black">Governance</h4>
                </div>
                <div className="space-y-3 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-900">Version control enabled</p>
                      <p className="text-gray-500 text-[11px] mt-0.5">All changes are tracked</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-900">Approval workflow</p>
                      <p className="text-gray-500 text-[11px] mt-0.5">Changes require approval</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    <p className="text-gray-600 text-[11px]">
                      Last published: Jan 5, 2025<br />
                      By: admin@dashdine.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Accounts Drawer */}
      {showAddAccountDrawer && (
        <div className="fixed inset-0 z-40 pointer-events-none">
          <div className="absolute inset-0 flex items-stretch justify-end pointer-events-auto">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/20"
              onClick={() => setShowAddAccountDrawer(false)}
            />

            {/* Drawer */}
            <div className="relative w-[520px] bg-white shadow-2xl flex flex-col max-w-[calc(100vw-2rem)]">
              {/* Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-[#0B1220]">
                <div className="flex items-start justify-between gap-x-4 gap-y-2">
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white">Add Accounts</h3>
                    <p className="text-xs text-gray-400 mt-1">Select accounts to map to {selectedLineItemData?.name}</p>
                  </div>
                  <button
                    onClick={() => setShowAddAccountDrawer(false)}
                    className="p-1 hover:bg-white/10 rounded flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Search */}
              <div className="px-4 sm:px-6 py-3 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search accounts..."
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="px-4 sm:px-6 py-3 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3 text-xs max-2xl:flex-wrap">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-3 h-3 text-[#F59E0B] focus:ring-[#F59E0B] rounded" />
                    <span className="text-gray-700">Income only</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-3 h-3 text-[#F59E0B] focus:ring-[#F59E0B] rounded" />
                    <span className="text-gray-700">Expense only</span>
                  </label>
                  <select className="ml-auto px-2 py-1 border border-gray-300 rounded text-xs">
                    <option>All Tags</option>
                    <option>REV_FOOD</option>
                    <option>REV_BEV</option>
                    <option>COGS_FOOD</option>
                  </select>
                </div>
              </div>

              {/* Account List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="space-y-2">
                  {availableAccounts.map((acc, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded hover:bg-gray-100 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-mono font-semibold text-gray-900">{acc.code}</span>
                          <span className={`whitespace-nowrap text-xs px-2 py-0.5 rounded ${
                            acc.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {acc.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mt-0.5">{acc.name}</p>
                        {acc.tags && acc.tags.length > 0 && (
                          <div className="flex gap-1 mt-1">
                            {acc.tags.map((tag, tagIdx) => (
                              <span key={tagIdx} className="text-xs px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded whitespace-nowrap">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <p className="text-xs text-gray-600">0 accounts selected</p>
                  <div className="flex gap-2 max-2xl:flex-wrap">
                    <button
                      onClick={() => setShowAddAccountDrawer(false)}
                      className="px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-100 whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy rounded text-sm font-medium hover:bg-[#D97706] whitespace-nowrap">
                      Add Selected
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tag Picker Modal */}
      {showTagPicker && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-base font-bold text-black min-w-0">Add by COA Tag</h3>
                <button className="flex-shrink-0" onClick={() => setShowTagPicker(false)}>
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <p className="text-sm text-gray-600 mb-4">Select a tag to automatically map all accounts with that tag:</p>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {coaTags.map((tag, idx) => (
                  <button
                    key={idx}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900">{tag}</span>
                      <span className="text-xs text-gray-500">12 accounts</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => setShowTagPicker(false)}
                className="px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pattern Builder Modal */}
      {showPatternBuilder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-base font-bold text-black min-w-0">Add by Pattern</h3>
                <button className="flex-shrink-0" onClick={() => setShowPatternBuilder(false)}>
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Pattern Type</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Name contains...</option>
                  <option>Code range...</option>
                  <option>Code starts with...</option>
                  <option>Regex pattern...</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Pattern Value</label>
                <input
                  type="text"
                  placeholder="e.g., 'Gateway', '40*', '^4[0-9]{3}$'"
                  className="w-full px-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-xs text-blue-700">
                  <strong>Preview:</strong> 8 accounts will be mapped based on this pattern
                </p>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex justify-end gap-2 max-2xl:flex-wrap">
              <button
                onClick={() => setShowPatternBuilder(false)}
                className="px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy rounded text-sm font-medium hover:bg-[#D97706] whitespace-nowrap">
                Apply Pattern
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
