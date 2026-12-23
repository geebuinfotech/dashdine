import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  FileText,
  Package,
  Users,
  UserCircle,
  Truck,
  DollarSign,
  Database,
  BarChart3,
  FileBarChart,
  CheckCircle,
  XCircle,
  Loader,
  Download
} from 'lucide-react';
import ImportWizard from './ImportWizard';
import JobDetailsModal from './JobDetailsModal';

interface ImportExportWorkspaceProps {
  onBack: () => void;
}

export default function ImportExportWorkspace({ onBack }: ImportExportWorkspaceProps) {
  const [scope, setScope] = useState<'org-wide' | 'outlet'>('outlet');
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);
  const [showImportWizard, setShowImportWizard] = useState(false);
  const [showJobDetails, setShowJobDetails] = useState(false);

  const importCategories = [
    {
      id: 'menu',
      icon: FileText,
      label: 'Menu (Items, Categories, Modifiers)',
      format: 'CSV/XLSX'
    },
    {
      id: 'inventory',
      icon: Package,
      label: 'Inventory',
      format: 'CSV/XLSX'
    },
    {
      id: 'people',
      icon: Users,
      label: 'People',
      format: 'CSV/XLSX'
    },
    {
      id: 'crm-customers',
      icon: UserCircle,
      label: 'CRM Customers',
      format: 'CSV/XLSX'
    },
    {
      id: 'vendors',
      icon: Truck,
      label: 'Vendors',
      format: 'CSV/XLSX'
    },
    {
      id: 'finance',
      icon: DollarSign,
      label: 'Finance',
      format: 'CSV/XLSX'
    }
  ];

  const exportCategories = [
    {
      id: 'masters',
      icon: Database,
      label: 'Masters',
      format: 'CSV/XLSX'
    },
    {
      id: 'transactions',
      icon: BarChart3,
      label: 'Transactions',
      format: 'CSV/XLSX'
    },
    {
      id: 'reports',
      icon: FileBarChart,
      label: 'Reports',
      format: 'PDF/XLSX'
    },
    {
      id: 'audit-logs',
      icon: FileText,
      label: 'Audit Logs',
      format: 'CSV'
    }
  ];

  const recentJobs = [
    {
      id: 'job-1',
      name: 'Import Menu Items',
      time: '2m ago',
      status: 'success'
    },
    {
      id: 'job-2',
      name: 'Export Sales Transactions',
      time: '15m ago',
      status: 'success'
    },
    {
      id: 'job-3',
      name: 'Import Inventory',
      time: '1h ago',
      status: 'running'
    },
    {
      id: 'job-4',
      name: 'Import Customers',
      time: '2h ago',
      status: 'failed'
    }
  ];

  if (showImportWizard) {
    return <ImportWizard onClose={() => setShowImportWizard(false)} />;
  }

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                ServePOS
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Console
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Data & Control
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Import / Export</span>
            </div>
          </div>

          {/* Selector/Scope + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Scope */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setScope('org-wide')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  scope === 'org-wide'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                Org-wide
              </button>
              <button
                onClick={() => setScope('outlet')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  scope === 'outlet'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                Outlet
              </button>
            </div>

            {/* C/Select Outlet (visible when Outlet scope) */}
            {scope === 'outlet' && (
              <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                <option>Dubai Marina</option>
                <option>Downtown Outlet</option>
                <option>Mall Outlet</option>
              </select>
            )}

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Download Templates
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              View History
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Categories */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/ImportGroup */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Import</h3>
              <div className="space-y-2">
                {importCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedDataset(category.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                        selectedDataset === category.id
                          ? 'border-dd-saffron bg-dd-saffron/5'
                          : 'border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-dd-muted flex-shrink-0" />
                      <span className="flex-1 text-left text-sm text-dd-text">{category.label}</span>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {category.format}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/ExportGroup */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Export</h3>
              <div className="space-y-2">
                {exportCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedDataset(category.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                        selectedDataset === category.id
                          ? 'border-dd-saffron bg-dd-saffron/5'
                          : 'border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-dd-muted flex-shrink-0" />
                      <span className="flex-1 text-left text-sm text-dd-text">{category.label}</span>
                      <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        {category.format}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card/QuickLinks */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <div className="space-y-2">
                <button className="w-full text-left text-sm text-dd-saffron hover:underline">
                  Sample files →
                </button>
                <button className="w-full text-left text-sm text-dd-saffron hover:underline">
                  Limits & rules →
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/WorkArea */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6">
            {!selectedDataset ? (
              /* State/Welcome */
              <div className="flex flex-col items-center justify-center py-20">
                <FileText className="w-16 h-16 text-dd-muted mb-4" />
                <h2 className="text-2xl text-dd-text font-semibold mb-2">Start an Import or Export</h2>
                <p className="text-dd-muted mb-6">Choose a dataset from the left.</p>
                <div className="flex items-center gap-3 max-2xl:flex-wrap">
                  <button
                    onClick={() => {
                      setSelectedDataset('menu');
                      setTimeout(() => setShowImportWizard(true), 100);
                    }}
                    className="px-6 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    Import Menu Items
                  </button>
                  <button
                    onClick={() => setSelectedDataset('transactions')}
                    className="px-6 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    Export Sales Transactions
                  </button>
                </div>
              </div>
            ) : (
              /* Card/WorkHeader + Actions */
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h2 className="text-lg text-dd-text font-semibold">
                      {selectedDataset.includes('menu') || selectedDataset.includes('inventory') || selectedDataset.includes('people') || selectedDataset.includes('crm') || selectedDataset.includes('vendors') || selectedDataset.includes('finance') ? 'Import' : 'Export'} — {selectedDataset === 'menu' ? 'Menu Items' : selectedDataset === 'inventory' ? 'Inventory' : selectedDataset === 'people' ? 'People' : selectedDataset === 'crm-customers' ? 'CRM Customers' : selectedDataset === 'vendors' ? 'Vendors' : selectedDataset === 'finance' ? 'Finance' : selectedDataset === 'masters' ? 'Masters' : selectedDataset === 'transactions' ? 'Transactions' : selectedDataset === 'reports' ? 'Reports' : 'Audit Logs'}
                    </h2>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                        CSV/XLSX
                      </span>
                      <button
                        onClick={() => setShowImportWizard(true)}
                        className="px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                      >
                        Open Import Wizard
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-dd-muted">
                    Scope: {scope === 'org-wide' ? 'Organization-wide' : 'Outlet • Dubai Marina'}
                  </p>
                </div>

                {/* Card/QuickActions */}
                <div className="bg-white rounded-2xl border border-dd-border p-4">
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                      <Download className="w-4 h-4" />
                      Download Template
                    </button>
                    <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                      View Required Columns
                    </button>
                    <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                      Recent Jobs
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RightPanel/SummaryHistoryHelp */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/JobSummary */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Job Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Dataset:</span>
                  <span className="text-dd-text">{selectedDataset ? (selectedDataset === 'menu' ? 'Menu Items' : selectedDataset) : '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Scope:</span>
                  <span className="text-dd-text">{scope === 'org-wide' ? 'Org-wide' : 'Dubai Marina'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">File:</span>
                  <span className="text-dd-text">—</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                  <span className="text-dd-muted">Valid:</span>
                  <span className="text-dd-success font-medium">—</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Errors:</span>
                  <span className="text-dd-danger font-medium">—</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Warnings:</span>
                  <span className="text-dd-warning font-medium">—</span>
                </div>
              </div>
              <button
                disabled
                className="w-full mt-4 px-4 py-2 bg-gray-300 text-gray-500 rounded-xl text-sm font-medium cursor-not-allowed"
              >
                Run Import
              </button>
            </div>

            {/* Card/RecentJobs */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Recent Jobs</h3>
              <div className="space-y-2 mb-3">
                {recentJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                  >
                    {job.status === 'success' && (
                      <CheckCircle className="w-4 h-4 text-dd-success flex-shrink-0" />
                    )}
                    {job.status === 'failed' && (
                      <XCircle className="w-4 h-4 text-dd-danger flex-shrink-0" />
                    )}
                    {job.status === 'running' && (
                      <Loader className="w-4 h-4 text-dd-info flex-shrink-0 animate-spin" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-dd-text font-medium">{job.name}</div>
                      <div className="text-xs text-dd-muted">{job.time}</div>
                    </div>
                    <button
                      onClick={() => setShowJobDetails(true)}
                      className="text-xs text-dd-saffron hover:underline"
                    >
                      Details
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                View all history
              </button>
            </div>

            {/* Card/TipsRules */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Tips & Rules</h3>
              <ul className="space-y-2 text-sm text-dd-muted">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                  <span>Max rows: 25,000</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                  <span>Replace mode requires manager PIN</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                  <span>Use unique codes for updates</span>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showJobDetails && (
        <JobDetailsModal onClose={() => setShowJobDetails(false)} />
      )}
    </div>
  );
}
