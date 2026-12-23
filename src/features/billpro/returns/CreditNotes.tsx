import { Plus, FileCheck } from 'lucide-react';

export default function CreditNotes({ onNavigate }: { onNavigate: (screen: string) => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Credit Notes</h1>
            <p className="text-sm text-gray-500 mt-1">Manage customer credits and AR adjustments</p>
          </div>
          <button
            onClick={() => onNavigate('new-credit-note')}
            className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Credit Note
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileCheck className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-black mb-2">No Credit Notes Yet</h3>
          <p className="text-sm text-gray-500 mb-4">Create your first credit note to get started</p>
          <button
            onClick={() => onNavigate('new-credit-note')}
            className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Credit Note
          </button>
        </div>
      </div>
    </div>
  );
}