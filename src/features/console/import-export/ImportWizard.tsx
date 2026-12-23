import { useState } from 'react';
import { X, Check, Upload, Download, AlertCircle, CheckCircle2, Loader } from 'lucide-react';
import ColumnMappingModal from './ColumnMappingModal';
import ValidationResultsDrawer from './ValidationResultsDrawer';
import JobDetailsModal from './JobDetailsModal';

interface ImportWizardProps {
  onClose: () => void;
}

export default function ImportWizard({ onClose }: ImportWizardProps) {
  const [currentStep, setCurrentStep] = useState(3); // Start at Upload File for demo
  const [showColumnMapping, setShowColumnMapping] = useState(false);
  const [showValidationResults, setShowValidationResults] = useState(false);
  const [showJobDetails, setShowJobDetails] = useState(false);
  const [importMode, setImportMode] = useState<'append' | 'replace'>('append');

  const steps = [
    { id: 1, label: 'Choose Dataset', completed: true },
    { id: 2, label: 'Download Template', completed: true },
    { id: 3, label: 'Upload File', completed: false },
    { id: 4, label: 'Map Columns', completed: false },
    { id: 5, label: 'Validate', completed: false },
    { id: 6, label: 'Import', completed: false }
  ];

  const requiredColumns = [
    { name: 'ItemCode', example: 'ITEM-001' },
    { name: 'ItemName', example: 'Margherita Pizza' },
    { name: 'Price', example: '12.99' },
    { name: 'Category', example: 'Main Course' },
    { name: 'Tax', example: '5' }
  ];

  const mappingPreview = [
    { systemField: 'Item Code', fileColumn: 'item_code', sampleValue: 'ITEM-001', status: 'ok' },
    { systemField: 'Item Name', fileColumn: 'name', sampleValue: 'Margherita Pizza', status: 'ok' },
    { systemField: 'Price', fileColumn: 'price', sampleValue: '12.99', status: 'ok' },
    { systemField: 'Category', fileColumn: 'Not mapped', sampleValue: '—', status: 'missing' }
  ];

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/WizardTopBar */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-lg text-dd-text font-semibold">Import Wizard — Menu Items</h1>
            <span className="px-3 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
              Scope: Outlet
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>
      </header>

      {/* Body/WizardContent */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Steps */}
        <aside className="w-full xl:w-64 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Steps</h3>
              <div className="space-y-3">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      currentStep === step.id
                        ? 'bg-dd-saffron/10 border-2 border-dd-saffron'
                        : step.completed
                        ? 'border-2 border-dd-success/30 bg-dd-success/5'
                        : 'border-2 border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        step.completed
                          ? 'bg-dd-success text-white'
                          : currentStep === step.id
                          ? 'bg-dd-saffron text-dd-navy'
                          : 'bg-gray-200 text-dd-muted'
                      }`}
                    >
                      {step.completed ? <Check className="w-4 h-4" /> : step.id}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        currentStep === step.id
                          ? 'text-dd-saffron'
                          : step.completed
                          ? 'text-dd-success'
                          : 'text-dd-text'
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center/StepContent */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6 space-y-4">
            {/* Step 01: Choose Dataset */}
            {currentStep === 1 && (
              <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                <h2 className="text-lg text-dd-text font-semibold mb-4">Choose Dataset</h2>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Search datasets..."
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div className="space-y-2">
                  {['Menu Items', 'Modifiers', 'Customers', 'Inventory', 'Vendors'].map((dataset) => (
                    <button
                      key={dataset}
                      className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
                    >
                      <span className="text-sm text-dd-text font-medium">{dataset}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 02: Download Template */}
            {currentStep === 2 && (
              <>
                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <h2 className="text-lg text-dd-text font-semibold mb-4">Download Template</h2>
                  <p className="text-dd-muted mb-4">
                    Download the template and fill required columns.
                  </p>
                  <div className="flex items-center gap-3 max-2xl:flex-wrap">
                    <button className="px-6 py-3 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium flex items-center gap-2 whitespace-nowrap">
                      <Download className="w-4 h-4" />
                      Download XLSX Template
                    </button>
                    <button className="px-6 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                      <Download className="w-4 h-4" />
                      Download CSV Template
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <h3 className="text-dd-text font-medium mb-3">Required Columns</h3>
                  <div className="space-y-2">
                    {requiredColumns.map((col) => (
                      <div
                        key={col.name}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-sm text-dd-text font-medium">{col.name}</span>
                        <span className="text-sm text-dd-muted">{col.example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Step 03: Upload File */}
            {currentStep === 3 && (
              <>
                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <h2 className="text-lg text-dd-text font-semibold mb-4">Upload File</h2>
                  
                  {/* Upload/Dropzone */}
                  <div className="border-2 border-dashed border-dd-border rounded-xl p-12 text-center mb-6 hover:border-dd-saffron transition-colors">
                    <Upload className="w-12 h-12 text-dd-muted mx-auto mb-3" />
                    <p className="text-dd-text mb-2">Drop CSV/XLSX here</p>
                    <button className="px-6 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap">
                      Browse File
                    </button>
                  </div>

                  {/* Row/Mode */}
                  <div className="mb-6">
                    <h3 className="text-dd-text font-medium mb-3">Import Mode</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          checked={importMode === 'append'}
                          onChange={() => setImportMode('append')}
                          className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <div>
                          <div className="text-sm text-dd-text font-medium">Append</div>
                          <div className="text-xs text-dd-muted">Add new records, skip duplicates</div>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 p-3 bg-dd-danger/5 border border-dd-danger/20 rounded-xl cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          checked={importMode === 'replace'}
                          onChange={() => setImportMode('replace')}
                          className="w-4 h-4 text-dd-danger focus:ring-2 focus:ring-dd-danger"
                        />
                        <div>
                          <div className="text-sm text-dd-text font-medium">Replace</div>
                          <div className="text-xs text-dd-muted">Update existing records (requires manager PIN)</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Row/Safety */}
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-dd-text">Allow partial import</span>
                      <input
                        type="checkbox"
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </label>
                    {importMode === 'replace' && (
                      <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-dd-text">Require manager PIN for replace</span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </label>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Step 04: Map Columns */}
            {currentStep === 4 && (
              <>
                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <div>
                      <h2 className="text-lg text-dd-text font-semibold">Column Mapping</h2>
                      <p className="text-sm text-dd-muted">Auto-mapped 18/20 columns</p>
                    </div>
                    <button
                      onClick={() => setShowColumnMapping(true)}
                      className="px-6 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                    >
                      Open Column Mapping
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-dd-border overflow-x-auto">
                  <table className="w-full min-w-[560px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">System Field</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">File Column</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Sample Value</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dd-border">
                      {mappingPreview.map((row, idx) => (
                        <tr key={idx} className={row.status === 'missing' ? 'bg-dd-danger/5' : ''}>
                          <td className="px-4 py-3 text-sm text-dd-text">{row.systemField}</td>
                          <td className="px-4 py-3 text-sm text-dd-text">{row.fileColumn}</td>
                          <td className="px-4 py-3 text-sm text-dd-muted">{row.sampleValue}</td>
                          <td className="px-4 py-3">
                            {row.status === 'ok' ? (
                              <span className="px-2 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                                OK
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium whitespace-nowrap">
                                Missing
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Step 05: Validate */}
            {currentStep === 5 && (
              <>
                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h2 className="text-lg text-dd-text font-semibold">Validation Summary</h2>
                    <button
                      onClick={() => setShowValidationResults(true)}
                      className="px-6 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                    >
                      Open Validation Results
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="p-4 bg-dd-success/5 border border-dd-success/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-success font-bold mb-1">1,842</div>
                      <div className="text-sm text-dd-muted">Valid</div>
                    </div>
                    <div className="p-4 bg-dd-danger/5 border border-dd-danger/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-danger font-bold mb-1">12</div>
                      <div className="text-sm text-dd-muted">Errors</div>
                    </div>
                    <div className="p-4 bg-dd-warning/5 border border-dd-warning/20 rounded-xl">
                      <div className="text-xl sm:text-2xl text-dd-warning font-bold mb-1">8</div>
                      <div className="text-sm text-dd-muted">Warnings</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
                  <div className="p-4 border-b border-dd-border">
                    <h3 className="text-dd-text font-medium">Error Preview</h3>
                  </div>
                  <div className="overflow-x-auto"><table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Row #</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Column</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Issue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dd-border">
                      <tr>
                        <td className="px-4 py-3 text-sm text-dd-text">Row 45</td>
                        <td className="px-4 py-3 text-sm text-dd-text">Price</td>
                        <td className="px-4 py-3 text-sm text-dd-danger">Invalid number format</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-dd-text">Row 102</td>
                        <td className="px-4 py-3 text-sm text-dd-text">ItemCode</td>
                        <td className="px-4 py-3 text-sm text-dd-danger">Duplicate code</td>
                      </tr>
                    </tbody>
                  </table></div>
                  <div className="p-4 border-t border-dd-border flex items-center gap-3">
                    <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                      Download Error File
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Step 06: Import */}
            {currentStep === 6 && (
              <>
                <div className="bg-white rounded-2xl border border-dd-border p-4 sm:p-6">
                  <div className="text-center py-8">
                    <Loader className="w-16 h-16 text-dd-saffron mx-auto mb-4 animate-spin" />
                    <h2 className="text-lg text-dd-text font-semibold mb-2">Importing…</h2>
                    <p className="text-dd-muted mb-4">Don't close this window.</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-dd-saffron h-2 rounded-full" style={{ width: '60%' }} />
                    </div>
                    <p className="text-sm text-dd-muted">Processing row 1,100 of 1,842</p>
                  </div>
                </div>

                {/* Success State (uncomment to show) */}
                {/* <div className="bg-white rounded-2xl border border-dd-border p-6">
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-16 h-16 text-dd-success mx-auto mb-4" />
                    <h2 className="text-lg text-dd-text font-semibold mb-2">Import Complete!</h2>
                    <p className="text-dd-muted mb-6">Imported 1,842 rows</p>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => setShowJobDetails(true)}
                        className="px-6 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium"
                      >
                        View Job Details
                      </button>
                      <button className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors">
                        Re-run Import
                      </button>
                    </div>
                  </div>
                </div> */}
              </>
            )}
          </div>
        </div>

        {/* RightPanel/StepSummary */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Dataset:</span>
                  <span className="text-dd-text">Menu Items</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Scope:</span>
                  <span className="text-dd-text">Dubai Marina</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">File:</span>
                  <span className="text-dd-text">menu_items.xlsx</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-muted">Mode:</span>
                  <span className={importMode === 'replace' ? 'text-dd-danger' : 'text-dd-text'}>
                    {importMode === 'append' ? 'Append' : 'Replace'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dd-border">
                  <span className="text-dd-muted">Total rows:</span>
                  <span className="text-dd-text font-medium">1,862</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  if (currentStep < 6) {
                    setCurrentStep(currentStep + 1);
                  }
                }}
                className="w-full px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium"
              >
                {currentStep === 4 ? 'Run Validation' : currentStep === 5 ? 'Start Import' : 'Next'}
              </button>
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="w-full px-6 py-3 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
              )}
            </div>
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showColumnMapping && (
        <ColumnMappingModal onClose={() => setShowColumnMapping(false)} />
      )}
      {showValidationResults && (
        <ValidationResultsDrawer onClose={() => setShowValidationResults(false)} />
      )}
      {showJobDetails && (
        <JobDetailsModal onClose={() => setShowJobDetails(false)} />
      )}
    </div>
  );
}
