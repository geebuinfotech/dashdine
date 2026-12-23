import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  ChevronDown,
  Building2,
  Tag,
  Shield,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Settings
} from 'lucide-react';
import VATRates from './VATRates';
import TaxCodes from './TaxCodes';
import TaxRules from './TaxRules';
import TaxValidation from './TaxValidation';

interface TaxSetupProps {
  onNavigate: (screen: string) => void;
}

export default function TaxSetup({ onNavigate }: TaxSetupProps) {
  const [activeTab, setActiveTab] = useState<'rates' | 'codes' | 'exemptions' | 'rules' | 'validation' | 'audit'>('codes');
  const [selectedOutlet, setSelectedOutlet] = useState('All');
  const [effectiveDate, setEffectiveDate] = useState('2025-01-07');

  // Mock data
  const kpiData = {
    vatEnabledOutlets: 12,
    activeTaxCodes: 8,
    zeroRatedCodes: 3,
    outOfScopeCodes: 2,
    unmappedItems: 45,
    postingFailures: 3
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Tax Setup (VAT)</h1>
              <p className="text-sm text-gray-500">Configure VAT rates, codes, and rules for UAE compliance</p>
            </div>

            {/* Center */}
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <select
                value={selectedOutlet}
                onChange={(e) => setSelectedOutlet(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>All Outlets</option>
                <option>Main Branch</option>
                <option>Marina Mall</option>
                <option>JBR</option>
                <option>City Walk</option>
              </select>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Effective:</span>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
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

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
            {[
              { id: 'rates', label: 'VAT Rates' },
              { id: 'codes', label: 'Tax Codes' },
              { id: 'exemptions', label: 'Exemptions & Out-of-Scope' },
              { id: 'rules', label: 'Tax Rules' },
              { id: 'validation', label: 'Validation & Mapping' },
              { id: 'audit', label: 'Audit' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#F59E0B] text-[#F59E0B]'
                    : 'border-transparent text-gray-600 hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.vatEnabledOutlets}</div>
              <div className="text-xs text-gray-500">VAT Enabled Outlets</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Tag className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.activeTaxCodes}</div>
              <div className="text-xs text-gray-500">Active Tax Codes</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.zeroRatedCodes}</div>
              <div className="text-xs text-gray-500">0% Codes</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.outOfScopeCodes}</div>
              <div className="text-xs text-gray-500">Out-of-Scope</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.unmappedItems}</div>
              <div className="text-xs text-gray-500">Unmapped Items</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{kpiData.postingFailures}</div>
              <div className="text-xs text-gray-500">Posting Failures</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-6">
        {activeTab === 'rates' && <VATRates />}
        {activeTab === 'codes' && <TaxCodes onNavigate={onNavigate} />}
        {activeTab === 'exemptions' && (
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-sm font-bold text-black mb-4">Exemptions & Out-of-Scope</h3>
            <div className="text-sm text-gray-600">Coming soon...</div>
          </div>
        )}
        {activeTab === 'rules' && <TaxRules />}
        {activeTab === 'validation' && <TaxValidation onNavigate={onNavigate} />}
        {activeTab === 'audit' && (
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-sm font-bold text-black mb-4">Tax Audit Log</h3>
            <div className="text-sm text-gray-600">Coming soon...</div>
          </div>
        )}
      </div>
    </div>
  );
}
