import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AccountMappingModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">Account Mapping</h2>
            <p className="text-sm text-gray-500 mt-1">Map source accounts to GL accounts</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="text-center py-12 text-gray-500">
            Account mapping interface - Coming soon
          </div>
        </div>

        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
