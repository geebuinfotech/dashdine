import { X, Search, CheckCircle, AlertCircle } from 'lucide-react';

interface ColumnMappingModalProps {
  onClose: () => void;
}

export default function ColumnMappingModal({ onClose }: ColumnMappingModalProps) {
  const mappings = [
    {
      systemField: 'Item Code',
      fileColumn: 'item_code',
      sampleValue: 'ITEM-001',
      required: true,
      status: 'ok'
    },
    {
      systemField: 'Item Name',
      fileColumn: 'name',
      sampleValue: 'Margherita Pizza',
      required: true,
      status: 'ok'
    },
    {
      systemField: 'Price',
      fileColumn: 'price',
      sampleValue: '12.99',
      required: true,
      status: 'ok'
    },
    {
      systemField: 'Category',
      fileColumn: 'Not mapped',
      sampleValue: '—',
      required: true,
      status: 'missing'
    },
    {
      systemField: 'Description',
      fileColumn: 'description',
      sampleValue: 'Classic Italian pizza...',
      required: false,
      status: 'ok'
    },
    {
      systemField: 'Tax Rate',
      fileColumn: 'tax',
      sampleValue: '5',
      required: false,
      status: 'ok'
    },
    {
      systemField: 'Image URL',
      fileColumn: 'image_url',
      sampleValue: 'https://...',
      required: false,
      status: 'ok'
    },
    {
      systemField: 'Active',
      fileColumn: 'is_active',
      sampleValue: 'true',
      required: false,
      status: 'ok'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal ColumnMapping */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between mb-3 gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Map Columns</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
            <input
              type="text"
              placeholder="Search columns..."
              className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>
        </div>

        {/* Modal/Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Card/MappingTable */}
          <div className="overflow-hidden">
            <table className="w-full min-w-[575px]">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-20">Required</th>
                  <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-48">System Field</th>
                  <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium flex-1">File Column</th>
                  <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-64">Sample Value</th>
                  <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-24">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dd-border">
                {mappings.map((mapping, idx) => (
                  <tr
                    key={idx}
                    className={mapping.status === 'missing' ? 'bg-dd-danger/5' : ''}
                  >
                    <td className="px-4 py-3">
                      {mapping.required && (
                        <span className="px-2 py-1 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium whitespace-nowrap">
                          *
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-dd-text font-medium">
                      {mapping.systemField}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        defaultValue={mapping.fileColumn}
                        className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value="Not mapped">— Not mapped —</option>
                        <option value="item_code">item_code</option>
                        <option value="name">name</option>
                        <option value="price">price</option>
                        <option value="category">category</option>
                        <option value="description">description</option>
                        <option value="tax">tax</option>
                        <option value="image_url">image_url</option>
                        <option value="is_active">is_active</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-sm text-dd-muted">
                      {mapping.sampleValue}
                    </td>
                    <td className="px-4 py-3">
                      {mapping.status === 'ok' ? (
                        <div className="flex items-center gap-1 text-dd-success">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-xs font-medium">OK</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-dd-danger">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-xs font-medium">Missing</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card/Rules */}
          <div className="p-4 sm:p-6 border-t border-dd-border">
            <h3 className="text-dd-text font-medium mb-3">Rules</h3>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Trim Whitespace</span>
                  <span className="text-xs text-dd-muted">Remove leading/trailing spaces</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Convert Empty to Null</span>
                  <span className="text-xs text-dd-muted">Treat empty cells as null values</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Validate Unique Codes</span>
                  <span className="text-xs text-dd-muted">Ensure all item codes are unique</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Auto Map
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Save Mapping
          </button>
        </div>
      </div>
    </div>
  );
}
