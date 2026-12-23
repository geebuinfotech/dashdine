import { X, Search } from 'lucide-react';

export default function AttributeLibraryDrawer({ onClose, onSelect }: any) {
  const libraryAttributes = [
    { id: '1', name: 'Size', type: 'dropdown', valuesCount: 3 },
    { id: '2', name: 'Color', type: 'color', valuesCount: 5 },
    { id: '3', name: 'Material', type: 'dropdown', valuesCount: 4 }
  ];

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl animate-slide-in-right overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Attribute Library</h2>
            <p className="text-sm text-dd-muted mt-1">Reusable attributes across items</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="relative mb-6">
            <Search className="w-4 h-4 text-dd-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search attributes..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-dd-border rounded-lg text-sm text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div className="space-y-3">
            {libraryAttributes.map((attr) => (
              <div key={attr.id} className="p-4 bg-gray-50 rounded-xl border border-dd-border hover:border-dd-saffron transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-dd-text font-semibold">{attr.name}</h4>
                    <p className="text-xs text-dd-muted mt-1">
                      {attr.type} • {attr.valuesCount} values
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-dd-saffron text-dd-navy text-sm rounded-lg hover:bg-dd-saffron-hover transition-colors font-medium whitespace-nowrap">
                    Use
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
