import { LayoutDashboard } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="h-full flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <LayoutDashboard className="w-8 h-8 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-black mb-2">LedgerOne Dashboard</h2>
        <p className="text-sm text-gray-500">Finance Dashboard coming soon...</p>
      </div>
    </div>
  );
}