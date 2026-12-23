import { X, Package } from 'lucide-react';

export default function GenerateVariantsModal({ attributes, existingVariants, itemCode, onClose, onGenerate }: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl animate-scale-up max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text font-bold">Generate Variants</h2>
            <p className="text-sm text-dd-muted mt-1">Auto-create all possible combinations</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-3 p-4 bg-dd-success/5 rounded-lg border border-dd-success/20">
            <Package className="w-5 h-5 text-dd-success flex-shrink-0" />
            <p className="text-sm text-dd-muted">
              Will generate {attributes.reduce((acc: number, attr: any) => acc * attr.values.length, 1)} variants from {attributes.length} attributes
            </p>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-dd-border flex justify-end gap-3 bg-gray-50 max-2xl:flex-wrap">
          <button onClick={onClose} className="px-5 py-2.5 text-dd-text hover:bg-white border border-dd-border rounded-lg transition-colors font-medium whitespace-nowrap">
            Cancel
          </button>
          <button onClick={() => onGenerate({})} className="px-5 py-2.5 bg-dd-saffron text-dd-navy hover:bg-dd-saffron-hover rounded-lg transition-colors font-medium whitespace-nowrap">
            Generate Variants
          </button>
        </div>
      </div>
    </div>
  );
}
