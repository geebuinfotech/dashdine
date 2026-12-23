import { X, Download, Search, Copy } from 'lucide-react';

interface ValidationResultsDrawerProps {
  onClose: () => void;
}

export default function ValidationResultsDrawer({ onClose }: ValidationResultsDrawerProps) {
  const issues = [
    {
      row: 45,
      column: 'Price',
      issue: 'Invalid number format',
      suggestedFix: 'Use decimal format (e.g., 12.99)',
      severity: 'error'
    },
    {
      row: 102,
      column: 'ItemCode',
      issue: 'Duplicate code',
      suggestedFix: 'Ensure unique item codes',
      severity: 'error'
    },
    {
      row: 156,
      column: 'Category',
      issue: 'Category not found',
      suggestedFix: 'Create category or use existing one',
      severity: 'error'
    },
    {
      row: 203,
      column: 'TaxRate',
      issue: 'Tax rate out of range',
      suggestedFix: 'Use value between 0 and 100',
      severity: 'error'
    },
    {
      row: 89,
      column: 'Description',
      issue: 'Description exceeds 500 characters',
      suggestedFix: 'Shorten description',
      severity: 'warning'
    },
    {
      row: 134,
      column: 'ImageURL',
      issue: 'Invalid URL format',
      suggestedFix: 'Use valid HTTP/HTTPS URL',
      severity: 'warning'
    },
    {
      row: 267,
      column: 'ItemName',
      issue: 'Special characters detected',
      suggestedFix: 'Remove special characters',
      severity: 'warning'
    },
    {
      row: 412,
      column: 'Price',
      issue: 'Unusually high price',
      suggestedFix: 'Verify price is correct',
      severity: 'warning'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right ValidationResults */}
      <div className="relative bg-white h-full w-full max-w-3xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Validation Results</h2>
              <p className="text-sm text-dd-muted">
                Menu Items • 2,010 rows
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1">
          {/* Card/Summary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Summary</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="p-3 bg-dd-success/5 border border-dd-success/20 rounded-xl">
                <div className="text-xl sm:text-2xl text-dd-success font-bold mb-1">1,990</div>
                <div className="text-sm text-dd-muted">Valid</div>
              </div>
              <div className="p-3 bg-dd-danger/5 border border-dd-danger/20 rounded-xl">
                <div className="text-xl sm:text-2xl text-dd-danger font-bold mb-1">12</div>
                <div className="text-sm text-dd-muted">Errors</div>
              </div>
              <div className="p-3 bg-dd-warning/5 border border-dd-warning/20 rounded-xl">
                <div className="text-xl sm:text-2xl text-dd-warning font-bold mb-1">8</div>
                <div className="text-sm text-dd-muted">Warnings</div>
              </div>
            </div>
            <div className="flex items-center gap-3 max-sm:flex-wrap">
              <button className="flex-1 px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium flex items-center justify-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Download Error File
              </button>
              <button className="flex-1 px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Download Clean Rows
              </button>
            </div>
          </div>

          {/* Card/Filters */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Severity</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All</option>
                  <option>Errors only</option>
                  <option>Warnings only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Search Issues</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card/IssuesTable */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="p-4 border-b border-dd-border">
              <h3 className="text-dd-text font-medium">Issues ({issues.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-24">Row #</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-32">Column</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Issue</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Suggested Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dd-border">
                  {issues.map((issue, idx) => (
                    <tr key={idx} className={issue.severity === 'error' ? 'bg-dd-danger/5' : 'bg-dd-warning/5'}>
                      <td className="px-4 py-3 text-sm text-dd-text font-medium">
                        Row {issue.row}
                      </td>
                      <td className="px-4 py-3 text-sm text-dd-text">
                        {issue.column}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${
                            issue.severity === 'error'
                              ? 'bg-dd-danger/10 text-dd-danger'
                              : 'bg-dd-warning/10 text-dd-warning'
                          }`}>
                            {issue.severity === 'error' ? 'Error' : 'Warning'}
                          </span>
                          <span className="text-sm text-dd-text">{issue.issue}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-dd-muted">
                        {issue.suggestedFix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-dd-border flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Copy className="w-4 h-4" />
                Copy Issues
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                Retry Validation
              </button>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
