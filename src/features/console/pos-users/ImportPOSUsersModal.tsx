import { useState } from 'react';
import { X, Upload, Download, CheckCircle, AlertCircle } from 'lucide-react';

interface ImportPOSUsersModalProps {
  onClose: () => void;
}

export default function ImportPOSUsersModal({ onClose }: ImportPOSUsersModalProps) {
  const [fileName, setFileName] = useState<string>('');
  const [validated, setValidated] = useState(false);
  const [autoLink, setAutoLink] = useState(false);

  const validationErrors = [
    { row: 7, message: 'Duplicate username "john.d"' },
    { row: 12, message: 'Unknown role "Chef"' },
    { row: 18, message: 'Invalid terminal code "T99"' },
    { row: 22, message: 'Missing required field: username' }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleValidate = () => {
    setValidated(true);
  };

  const handleImport = () => {
    console.log('Importing POS users...');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal ImportUsers */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border flex-shrink-0 gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Import POS Users</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Card/Step1Template */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center text-xs font-semibold">
                1
              </span>
              Download Template
            </h3>
            <button className="w-full px-4 py-3 bg-dd-info text-white rounded-xl hover:bg-dd-info/90 transition-colors flex items-center justify-center gap-2 mb-2">
              <Download className="w-4 h-4" />
              Download CSV Template
            </button>
            <p className="text-xs text-dd-muted">
              Columns: name, username, role, outlets, terminals, login method. Use exact values for role and outlet names.
            </p>
          </div>

          {/* Card/Step2Upload */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-dd-saffron/10 text-dd-saffron flex items-center justify-center text-xs font-semibold">
                2
              </span>
              Upload File
            </h3>
            
            <label className="block border-2 border-dashed border-dd-border rounded-xl p-4 sm:p-6 lg:p-8 text-center hover:border-dd-saffron transition-colors cursor-pointer mb-3">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload className="w-10 h-10 text-dd-muted mx-auto mb-2" />
              {fileName ? (
                <p className="text-sm text-dd-text font-medium">{fileName}</p>
              ) : (
                <>
                  <p className="text-sm text-dd-muted">Click to upload or drag and drop</p>
                  <p className="text-xs text-dd-muted mt-1">CSV files only</p>
                </>
              )}
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={autoLink}
                onChange={(e) => setAutoLink(e.target.checked)}
                className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
              />
              <span className="text-sm text-dd-text">Auto-link to employees by matching name</span>
            </label>
          </div>

          {/* Card/Step3Mapping */}
          {fileName && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-dd-teal/10 text-dd-teal flex items-center justify-center text-xs font-semibold">
                  3
                </span>
                Map Columns
              </h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <span className="text-sm text-dd-muted">CSV Column</span>
                  <span className="text-sm text-dd-muted">Maps to</span>
                </div>
                {[
                  { csv: 'Full Name', field: 'Display Name' },
                  { csv: 'Login ID', field: 'Username' },
                  { csv: 'Position', field: 'Role' },
                  { csv: 'Branches', field: 'Outlets' },
                  { csv: 'Terminal IDs', field: 'Terminals' },
                  { csv: 'Auth Method', field: 'Login Method' },
                  { csv: 'Access Code', field: 'PIN (Optional)' }
                ].map((mapping, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={mapping.csv}
                      readOnly
                      className="px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text"
                    />
                    <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>{mapping.field}</option>
                      <option>Skip</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Card/Validation */}
          {validated && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Validation</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between p-3 bg-dd-success/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-dd-success" />
                    <span className="text-sm text-dd-text">Valid Records</span>
                  </div>
                  <span className="text-lg text-dd-success font-semibold">38</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-danger/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-dd-danger" />
                    <span className="text-sm text-dd-text">Errors</span>
                  </div>
                  <span className="text-lg text-dd-danger font-semibold">4</span>
                </div>
              </div>

              {validationErrors.length > 0 && (
                <div>
                  <h4 className="text-sm text-dd-muted mb-2">Error Details</h4>
                  <div className="space-y-2">
                    {validationErrors.map((error, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-2 bg-dd-danger/5 rounded-lg">
                        <AlertCircle className="w-4 h-4 text-dd-danger flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-dd-text">Row {error.row}: {error.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          {!validated ? (
            <button
              onClick={handleValidate}
              disabled={!fileName}
              className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
                fileName
                  ? 'bg-white border border-dd-border text-dd-text hover:bg-gray-50'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Validate
            </button>
          ) : null}
          <button
            onClick={handleImport}
            disabled={!validated || validationErrors.length > 0}
            className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
              validated && validationErrors.length === 0
                ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Import Now
          </button>
        </div>
      </div>
    </div>
  );
}
