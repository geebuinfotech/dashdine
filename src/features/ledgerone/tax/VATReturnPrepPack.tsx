import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Building2,
  FileText,
  Download,
  Settings,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Mail,
  FolderArchive,
  Eye,
  Trash2
} from 'lucide-react';

interface VATReturnPrepPackProps {
  onNavigate?: (screen: string) => void;
}

interface PackComponent {
  id: string;
  label: string;
  description: string;
  formats: string[];
  enabled: boolean;
}

interface GenerationHistory {
  id: string;
  generatedAt: string;
  period: string;
  outlet: string;
  generatedBy: string;
  status: 'Success' | 'Warning' | 'Failed';
  warnings: string[];
  downloadUrl: string;
}

export default function VATReturnPrepPack({ onNavigate }: VATReturnPrepPackProps) {
  const [period, setPeriod] = useState('2026-01');
  const [outlet, setOutlet] = useState('All Outlets');
  const [postedOnly, setPostedOnly] = useState(true);
  const [splitByOutlet, setSplitByOutlet] = useState(false);
  const [passwordProtect, setPasswordProtect] = useState(true);
  const [includeParameters, setIncludeParameters] = useState(true);
  const [emailRecipients, setEmailRecipients] = useState('finance@dashdine.com');
  const [storeInVault, setStoreInVault] = useState(true);

  const [components, setComponents] = useState<PackComponent[]>([
    {
      id: 'vat-summary',
      label: 'VAT Summary',
      description: 'Executive summary with totals and breakdown',
      formats: ['PDF'],
      enabled: true
    },
    {
      id: 'sales-register',
      label: 'VAT Register – Sales',
      description: 'Complete sales VAT register with line items',
      formats: ['Excel', 'CSV'],
      enabled: true
    },
    {
      id: 'purchase-register',
      label: 'VAT Register – Purchase',
      description: 'Complete purchase VAT register (if enabled)',
      formats: ['Excel', 'CSV'],
      enabled: true
    },
    {
      id: 'reversals',
      label: 'Returns/Credit Notes Reversal List',
      description: 'All VAT reversals with original invoice references',
      formats: ['Excel'],
      enabled: true
    },
    {
      id: 'b2b-trn',
      label: 'B2B TRN List',
      description: 'Customer TRN list for B2B transactions',
      formats: ['Excel'],
      enabled: true
    },
    {
      id: 'overrides',
      label: 'Tax Overrides / Manual Adjustments Log',
      description: 'Audit trail of manual tax adjustments',
      formats: ['Excel'],
      enabled: false
    },
    {
      id: 'journal-entries',
      label: 'VAT-related Journal Entries Export',
      description: 'All journal entries affecting VAT accounts',
      formats: ['CSV'],
      enabled: false
    },
    {
      id: 'reconciliation',
      label: 'Reconciliation Notes',
      description: 'Optional notes and variance explanations',
      formats: ['PDF'],
      enabled: false
    }
  ]);

  const generationHistory: GenerationHistory[] = [
    {
      id: 'gen-1',
      generatedAt: '2026-01-09 14:30',
      period: 'Jan 2026',
      outlet: 'All Outlets',
      generatedBy: 'Finance Manager',
      status: 'Warning',
      warnings: ['12 B2B invoices missing TRN', '3 backdated documents'],
      downloadUrl: '#'
    },
    {
      id: 'gen-2',
      generatedAt: '2025-12-31 16:45',
      period: 'Dec 2025',
      outlet: 'All Outlets',
      generatedBy: 'Admin',
      status: 'Success',
      warnings: [],
      downloadUrl: '#'
    },
    {
      id: 'gen-3',
      generatedAt: '2025-11-30 15:20',
      period: 'Nov 2025',
      outlet: 'Main Kitchen',
      generatedBy: 'Finance Manager',
      status: 'Success',
      warnings: [],
      downloadUrl: '#'
    }
  ];

  const toggleComponent = (id: string) => {
    setComponents((prev) =>
      prev.map((comp) => (comp.id === id ? { ...comp, enabled: !comp.enabled } : comp))
    );
  };

  const handleGeneratePack = () => {
    alert('VAT Return Prep Pack generation started!\n\nComponents: ' + components.filter(c => c.enabled).length + ' selected\nThis would generate the export package.');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Success':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
            <CheckCircle2 className="w-3 h-3" />
            Success
          </span>
        );
      case 'Warning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded whitespace-nowrap">
            <AlertTriangle className="w-3 h-3" />
            Warning
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
            <AlertTriangle className="w-3 h-3" />
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('vat-summary')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">VAT Return Prep Pack</h1>
            <p className="text-xs text-gray-500">Export Generator • Compliance Package</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Period Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <input
              type="month"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>

          {/* Outlet Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Building2 className="w-4 h-4 text-gray-600" />
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
              <option value="Airport Branch">Airport Branch</option>
            </select>
          </div>

          {/* Posted Only Toggle */}
          <label className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-[#F59E0B]">
            <input
              type="checkbox"
              checked={postedOnly}
              onChange={(e) => setPostedOnly(e.target.checked)}
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Posted only</span>
          </label>

          {/* Generate Pack CTA */}
          <button
            onClick={handleGeneratePack}
            className="flex items-center gap-2 px-6 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Generate Pack</span>
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Clock className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Pack Components Card - Row 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6">
            <h2 className="text-sm font-bold text-black mb-4">Pack Components</h2>
            <p className="text-xs text-gray-600 mb-5">
              Select the reports and data exports to include in your VAT Return Prep Pack
            </p>

            <div className="grid grid-cols-2 gap-4">
              {components.map((component) => (
                <label
                  key={component.id}
                  className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    component.enabled
                      ? 'border-[#F59E0B] bg-orange-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={component.enabled}
                    onChange={() => toggleComponent(component.id)}
                    className="mt-0.5 w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 mb-1">{component.label}</div>
                    <div className="text-xs text-gray-600 mb-2">{component.description}</div>
                    <div className="flex gap-1">
                      {component.formats.map((format) => (
                        <span
                          key={format}
                          className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap"
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-4 px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700">
              <strong>Selected:</strong> {components.filter((c) => c.enabled).length} of {components.length}{' '}
              components
            </div>
          </div>

          {/* Output Settings + Delivery - Row 2 */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
            {/* Output Settings */}
            <div className="xl:col-span-8 bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
              <h2 className="text-sm font-bold text-black mb-4">Output Settings</h2>

              <div className="space-y-4">
                {/* Split by Outlet */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">File Organization</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="split"
                        checked={!splitByOutlet}
                        onChange={() => setSplitByOutlet(false)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Single ZIP file (all outlets combined)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="split"
                        checked={splitByOutlet}
                        onChange={() => setSplitByOutlet(true)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Separate ZIP per outlet</span>
                    </label>
                  </div>
                </div>

                {/* File Naming */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">File Naming Pattern</label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
                    {period}_VATPack_{outlet !== 'All Outlets' ? outlet.replace(/\s+/g, '') : 'AllOutlets'}.zip
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Example: 2026-01_VATPack_AllOutlets.zip
                  </div>
                </div>

                {/* Security Options */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Security & Metadata</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={passwordProtect}
                        onChange={(e) => setPasswordProtect(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Password protect ZIP file</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeParameters}
                        onChange={(e) => setIncludeParameters(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">
                        Include "Parameters Used" metadata sheet
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery */}
            <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
              <h2 className="text-sm font-bold text-black mb-4">Delivery Options</h2>

              <div className="space-y-4">
                {/* Download Now */}
                <div>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 border-2 border-gray-300 rounded-lg hover:border-[#F59E0B] hover:bg-orange-50 transition-all">
                    <Download className="w-5 h-5 text-gray-700" />
                    <span className="text-sm font-medium text-gray-900">Download Now</span>
                  </button>
                </div>

                {/* Email Recipients */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Email Recipients</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={emailRecipients}
                      onChange={(e) => setEmailRecipients(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Separate multiple emails with commas</div>
                </div>

                {/* Store in Vault */}
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={storeInVault}
                      onChange={(e) => setStoreInVault(e.target.checked)}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700 flex items-center gap-2">
                      <FolderArchive className="w-4 h-4" />
                      Store in Documents Vault
                    </span>
                  </label>
                  <div className="text-xs text-gray-500 mt-1 ml-6">
                    Auto-archive for compliance records
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Generation History - Row 3 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
            <h2 className="text-sm font-bold text-black mb-4">Generation History</h2>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[805px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Generated At
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Period
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Outlet
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Generated By
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Notes/Warnings
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {generationHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-900">{item.generatedAt}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.period}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.outlet}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.generatedBy}</td>
                      <td className="px-4 py-3">{getStatusBadge(item.status)}</td>
                      <td className="px-4 py-3">
                        {item.warnings.length > 0 ? (
                          <div className="space-y-1">
                            {item.warnings.map((warning, idx) => (
                              <div key={idx} className="text-xs text-yellow-700">
                                • {warning}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">No warnings</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-1.5 hover:bg-green-100 rounded transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4 text-green-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-red-100 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-6 text-xs text-gray-500 text-center">
            <p>
              VAT Return Prep Pack • Period: {period} • {outlet} •{' '}
              {postedOnly ? 'Posted transactions only' : 'All transactions'}
            </p>
            <p className="mt-1">
              {components.filter((c) => c.enabled).length} components selected • Password protection:{' '}
              {passwordProtect ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
