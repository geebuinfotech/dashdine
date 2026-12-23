import { useState } from 'react';
import {
  Upload,
  Zap,
  Filter,
  Search,
  Download,
  Lock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Link as LinkIcon
} from 'lucide-react';

interface BRSReconciliationProps {
  accountData?: any;
}

interface StatementLine {
  id: string;
  date: string;
  description: string;
  reference: string;
  debit: number;
  credit: number;
  balance: number;
  matchStatus: 'Unmatched' | 'Matched' | 'Partial';
  suggestedMatches?: number;
}

interface BookEntry {
  id: string;
  date: string;
  docType: string;
  docNo: string;
  party: string;
  debit: number;
  credit: number;
  reference: string;
  matchStatus: 'Unmatched' | 'Matched' | 'Partial';
}

export default function BRSReconciliation({ accountData }: BRSReconciliationProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('2025-01');
  const [showImportWizard, setShowImportWizard] = useState(false);
  const [showMatchingDrawer, setShowMatchingDrawer] = useState(false);
  const [selectedStatementLine, setSelectedStatementLine] = useState<StatementLine | null>(null);

  const mockStatementLines: StatementLine[] = [
    {
      id: 'S1',
      date: '2025-01-07',
      description: 'Cash Deposit - Main Branch',
      reference: 'DEP-20250107-001',
      debit: 45000,
      credit: 0,
      balance: 245000,
      matchStatus: 'Matched',
      suggestedMatches: 1
    },
    {
      id: 'S2',
      date: '2025-01-07',
      description: 'Transfer to ADCB',
      reference: 'TRX-567',
      debit: 0,
      credit: 100000,
      balance: 145000,
      matchStatus: 'Matched',
      suggestedMatches: 1
    },
    {
      id: 'S3',
      date: '2025-01-06',
      description: 'Card Settlement - Network',
      reference: 'BATCH-070125',
      debit: 28350,
      credit: 0,
      balance: 173350,
      matchStatus: 'Unmatched',
      suggestedMatches: 3
    },
    {
      id: 'S4',
      date: '2025-01-05',
      description: 'Bank Charges',
      reference: 'CHG-Q1-2025',
      debit: 0,
      credit: 150,
      balance: 173200,
      matchStatus: 'Unmatched',
      suggestedMatches: 0
    }
  ];

  const mockBookEntries: BookEntry[] = [
    {
      id: 'B1',
      date: '2025-01-07',
      docType: 'Contra',
      docNo: 'CV-MB-2025-0001',
      party: '-',
      debit: 45000,
      credit: 0,
      reference: 'DEP-20250107-001',
      matchStatus: 'Matched'
    },
    {
      id: 'B2',
      date: '2025-01-07',
      docType: 'Contra',
      docNo: 'CV-MB-2025-0002',
      party: '-',
      debit: 0,
      credit: 100000,
      reference: 'TRX-567',
      matchStatus: 'Matched'
    },
    {
      id: 'B3',
      date: '2025-01-06',
      docType: 'Receipt',
      docNo: 'RV-MB-2025-0001',
      party: 'Al Manara Hotels',
      debit: 15000,
      credit: 0,
      reference: 'Card-Batch-001',
      matchStatus: 'Unmatched'
    },
    {
      id: 'B4',
      date: '2025-01-06',
      docType: 'Receipt',
      docNo: 'RV-MB-2025-0002',
      party: 'Emirates Catering',
      debit: 13350,
      credit: 0,
      reference: 'Card-Batch-002',
      matchStatus: 'Unmatched'
    }
  ];

  const stats = {
    statementBalance: 173200,
    bookBalance: 173350,
    unmatchedStatement: mockStatementLines.filter(l => l.matchStatus === 'Unmatched').length,
    unmatchedBooks: mockBookEntries.filter(e => e.matchStatus === 'Unmatched').length
  };

  const getMatchStatusBadge = (status: string) => {
    const styles = {
      'Unmatched': 'bg-orange-100 text-orange-700',
      'Matched': 'bg-green-100 text-green-700',
      'Partial': 'bg-yellow-100 text-yellow-700'
    };

    const icons = {
      'Unmatched': AlertCircle,
      'Matched': CheckCircle2,
      'Partial': AlertCircle
    };

    const Icon = icons[status as keyof typeof icons];

    return (
      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${styles[status as keyof typeof styles]}`}>
        <Icon className="w-3 h-3" />
        {status}
      </span>
    );
  };

  const handleMatch = (line: StatementLine) => {
    setSelectedStatementLine(line);
    setShowMatchingDrawer(true);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Bank Reconciliation (BRS)</h1>
              <p className="text-sm text-gray-500">Match bank statements with book entries</p>
            </div>

            {/* Center */}
            <div className="flex items-center gap-4 max-2xl:flex-wrap">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Account: Emirates NBD - Main</option>
                <option>Account: ADCB - Payroll</option>
              </select>

              <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option>Period: January 2025</option>
                <option>Period: December 2024</option>
                <option>Custom Range</option>
              </select>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowImportWizard(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4" />
                Import Statement
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Zap className="w-4 h-4" />
                Auto-Match
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                <Lock className="w-4 h-4" />
                Close Period
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1 - KPI Tiles */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">
                {stats.statementBalance.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
              </div>
              <div className="text-xs text-gray-500">Statement Balance</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">
                {stats.bookBalance.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
              </div>
              <div className="text-xs text-gray-500">Book Balance</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.unmatchedStatement}</div>
              <div className="text-xs text-gray-500">Unmatched Statement</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.unmatchedBooks}</div>
              <div className="text-xs text-gray-500">Unmatched Books</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Reconciliation Canvas (2-Panel) */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full">
          {/* A) Bank Statement Panel */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-blue-50">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-bold text-blue-900">Bank Statement</h3>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      className="pl-10 pr-4 py-1.5 bg-white border border-blue-200 rounded text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <button className="px-3 py-1.5 bg-white border border-blue-200 text-blue-700 text-xs rounded hover:bg-blue-100 transition-colors whitespace-nowrap">
                    Unmatched Only
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <table className="w-full min-w-[690px]">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Description</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Debit</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Credit</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockStatementLines.map((line) => (
                    <tr key={line.id} className={line.matchStatus === 'Unmatched' ? 'bg-orange-50' : ''}>
                      <td className="px-3 py-2 text-sm text-gray-700">{line.date}</td>
                      <td className="px-3 py-2">
                        <div className="text-sm text-black">{line.description}</div>
                        <div className="text-xs text-gray-500">{line.reference}</div>
                      </td>
                      <td className="px-3 py-2 text-right text-sm text-green-700">
                        {line.debit > 0 ? line.debit.toLocaleString() : '-'}
                      </td>
                      <td className="px-3 py-2 text-right text-sm text-red-700">
                        {line.credit > 0 ? line.credit.toLocaleString() : '-'}
                      </td>
                      <td className="px-3 py-2">
                        {getMatchStatusBadge(line.matchStatus)}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {line.matchStatus === 'Unmatched' && (
                          <button
                            onClick={() => handleMatch(line)}
                            className="flex items-center gap-1 px-3 py-1 bg-[#F59E0B] text-dd-navy text-xs rounded hover:bg-[#D97706] transition-colors ml-auto whitespace-nowrap"
                          >
                            <LinkIcon className="w-3 h-3" />
                            Match
                            {line.suggestedMatches && line.suggestedMatches > 0 && (
                              <span className="ml-1 px-1.5 py-0.5 bg-white text-[#F59E0B] rounded-full">
                                {line.suggestedMatches}
                              </span>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* B) Books Panel */}
          <div className="xl:col-span-6 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-green-50">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-bold text-green-900">Book Entries</h3>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Doc No / Ref..."
                      className="pl-10 pr-4 py-1.5 bg-white border border-green-200 rounded text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <button className="px-3 py-1.5 bg-white border border-green-200 text-green-700 text-xs rounded hover:bg-green-100 transition-colors whitespace-nowrap">
                    Unmatched Only
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <table className="w-full min-w-[690px]">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Doc Type</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Doc No</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Debit</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Credit</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockBookEntries.map((entry) => (
                    <tr key={entry.id} className={entry.matchStatus === 'Unmatched' ? 'bg-orange-50' : ''}>
                      <td className="px-3 py-2 text-sm text-gray-700">{entry.date}</td>
                      <td className="px-3 py-2">
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">
                          {entry.docType}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="text-sm font-mono text-black">{entry.docNo}</div>
                        {entry.party !== '-' && (
                          <div className="text-xs text-gray-500">{entry.party}</div>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right text-sm text-green-700">
                        {entry.debit > 0 ? entry.debit.toLocaleString() : '-'}
                      </td>
                      <td className="px-3 py-2 text-right text-sm text-red-700">
                        {entry.credit > 0 ? entry.credit.toLocaleString() : '-'}
                      </td>
                      <td className="px-3 py-2">
                        {getMatchStatusBadge(entry.matchStatus)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Matching Drawer */}
      {showMatchingDrawer && selectedStatementLine && (
        <div className="fixed inset-0 z-[60] flex items-center justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowMatchingDrawer(false)} />
          
          <div className="relative w-[520px] h-full bg-white shadow-2xl flex flex-col max-w-full">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h2 className="text-xl font-bold text-black min-w-0">Match Statement Line</h2>
                <button
                  onClick={() => setShowMatchingDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <XCircle className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-sm font-medium text-blue-900 mb-2">{selectedStatementLine.description}</div>
                <div className="flex items-center justify-between text-xs text-blue-700">
                  <span>Date: {selectedStatementLine.date}</span>
                  <span className="font-mono">Ref: {selectedStatementLine.reference}</span>
                </div>
                <div className="mt-2 text-lg font-bold text-blue-900">
                  {selectedStatementLine.debit > 0 
                    ? `Dr: ${selectedStatementLine.debit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}`
                    : `Cr: ${selectedStatementLine.credit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}`
                  }
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-bold text-black mb-3">Suggested Matches</div>
                  <div className="space-y-2">
                    {mockBookEntries
                      .filter(e => e.matchStatus === 'Unmatched')
                      .map((entry) => (
                        <button
                          key={entry.id}
                          className="w-full p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors text-left"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-mono text-green-900">{entry.docNo}</span>
                            <span className="text-sm font-medium text-green-700">
                              {entry.debit > 0 ? entry.debit.toLocaleString() : entry.credit.toLocaleString()}
                            </span>
                          </div>
                          <div className="text-xs text-green-700">
                            {entry.docType} • {entry.date} • {entry.party}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-bold text-black mb-3">Match Mode</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-4 py-2 bg-white border-2 border-[#F59E0B] text-[#F59E0B] text-sm font-medium rounded-lg whitespace-nowrap">
                      1:1 Match
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-300 whitespace-nowrap">
                      1:Many
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-300 whitespace-nowrap">
                      Many:1
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-300 whitespace-nowrap">
                      Split
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 space-y-3">
              <button className="w-full px-4 py-3 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                Confirm Match
              </button>
              <button className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Create Adjustment JV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
