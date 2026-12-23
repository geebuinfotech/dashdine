import { useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Receipt,
  CreditCard,
  Repeat,
  RotateCcw,
  FileX,
  DollarSign,
  Package,
  Search
} from 'lucide-react';
import RegisterView from './RegisterView';

interface RegistersHubProps {
  onNavigate?: (screen: string) => void;
}

interface RegisterCard {
  id: string;
  type:
    | 'sales'
    | 'receipts'
    | 'payments'
    | 'journal'
    | 'contra'
    | 'returns'
    | 'credit-notes'
    | 'bank-charges';
  title: string;
  description: string;
  icon: any;
  color: string;
  count: number;
  amount?: string;
}

export default function RegistersHub({ onNavigate }: RegistersHubProps) {
  const [selectedRegister, setSelectedRegister] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const registers: RegisterCard[] = [
    {
      id: 'sales',
      type: 'sales',
      title: 'Sales Register',
      description: 'Sales invoices from BillPro & POS',
      icon: FileText,
      color: 'text-blue-600',
      count: 156,
      amount: '₹6,78,090'
    },
    {
      id: 'receipts',
      type: 'receipts',
      title: 'Receipts Register',
      description: 'All receipt vouchers',
      icon: Receipt,
      color: 'text-green-600',
      count: 89,
      amount: '₹8,45,600'
    },
    {
      id: 'payments',
      type: 'payments',
      title: 'Payments Register',
      description: 'All payment vouchers',
      icon: CreditCard,
      color: 'text-red-600',
      count: 67,
      amount: '₹4,56,800'
    },
    {
      id: 'journal',
      type: 'journal',
      title: 'Journal Register (JV)',
      description: 'All journal vouchers',
      icon: FileText,
      color: 'text-purple-600',
      count: 34,
      amount: '₹2,45,000'
    },
    {
      id: 'contra',
      type: 'contra',
      title: 'Contra Register',
      description: 'Cash ↔ Bank transfers',
      icon: Repeat,
      color: 'text-orange-600',
      count: 23,
      amount: '₹5,60,000'
    },
    {
      id: 'returns',
      type: 'returns',
      title: 'Returns Register',
      description: 'Product returns & refunds',
      icon: RotateCcw,
      color: 'text-pink-600',
      count: 12,
      amount: '₹45,600'
    },
    {
      id: 'credit-notes',
      type: 'credit-notes',
      title: 'Credit Notes Register',
      description: 'Customer credit notes',
      icon: FileX,
      color: 'text-indigo-600',
      count: 8,
      amount: '₹28,500'
    },
    {
      id: 'bank-charges',
      type: 'bank-charges',
      title: 'Bank Charges / Adjustments',
      description: 'Bank fees, charges & adjustments',
      icon: DollarSign,
      color: 'text-gray-600',
      count: 15,
      amount: '₹12,340'
    }
  ];

  const filteredRegisters = registers.filter(
    (reg) =>
      reg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedRegister) {
    const register = registers.find((r) => r.id === selectedRegister);
    if (register) {
      return (
        <RegisterView
          registerType={register.type}
          onNavigate={onNavigate}
          onBack={() => setSelectedRegister(null)}
        />
      );
    }
  }

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">Day Book / Registers</h1>
            <p className="text-xs text-gray-500">Books of Entry • Transaction Registers</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative max-sm:w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search registers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-2">Transaction Registers</h2>
            <p className="text-gray-600">
              Access all your transaction registers and books of entry. Click on any register to view detailed
              transactions with filtering, sorting, and export capabilities.
            </p>
          </div>

          {/* Quick Access - Day Book */}
          <div className="mb-8">
            <button
              onClick={() => onNavigate?.('day-book')}
              className="w-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-lg p-6 flex items-center justify-between hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white mb-1">Day Book (All Entries)</h3>
                  <p className="text-sm text-white/80">
                    View all transactions across all document types in chronological order
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-2xl sm:text-3xl font-bold text-white">247</div>
                  <div className="text-xs text-white/80 mt-1">entries today</div>
                </div>
                <ArrowLeft className="w-6 h-6 text-white rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>

          {/* Individual Registers Grid */}
          <div>
            <h3 className="text-lg font-bold text-black mb-4">Individual Registers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredRegisters.map((register) => (
                <button
                  key={register.id}
                  onClick={() => setSelectedRegister(register.id)}
                  className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#F59E0B] transition-all text-left group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        register.color === 'text-blue-600'
                          ? 'bg-blue-50'
                          : register.color === 'text-green-600'
                          ? 'bg-green-50'
                          : register.color === 'text-red-600'
                          ? 'bg-red-50'
                          : register.color === 'text-purple-600'
                          ? 'bg-purple-50'
                          : register.color === 'text-orange-600'
                          ? 'bg-orange-50'
                          : register.color === 'text-pink-600'
                          ? 'bg-pink-50'
                          : register.color === 'text-indigo-600'
                          ? 'bg-indigo-50'
                          : 'bg-gray-50'
                      }`}
                    >
                      <register.icon className={`w-6 h-6 ${register.color}`} />
                    </div>
                    <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h4 className="text-sm font-bold text-black mb-1">{register.title}</h4>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">{register.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <div className={`text-lg font-bold ${register.color}`}>{register.count}</div>
                      <div className="text-xs text-gray-500">entries</div>
                    </div>
                    {register.amount && (
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">{register.amount}</div>
                        <div className="text-xs text-gray-500">total</div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Export Pack Section */}
          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#F59E0B] rounded-lg flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-bold text-black mb-1">Daily Books Pack</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Generate a comprehensive daily pack including Day Book, all registers, VAT summary, and audit
                  extract in one click.
                </p>
                <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium whitespace-nowrap">
                  Generate Daily Pack
                </button>
              </div>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-8 text-xs text-gray-500 text-center">
            <p>All registers show Posted transactions only by default. Use filters to include drafts or failed postings.</p>
            <p className="mt-1">Generated on: Jan 9, 2026 14:45</p>
          </div>
        </div>
      </div>
    </div>
  );
}
