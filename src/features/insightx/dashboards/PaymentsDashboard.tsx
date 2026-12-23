import React from 'react';
import { CreditCard, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function PaymentsDashboard() {
  const paymentModes = [
    { mode: 'Card', amount: 22840, transactions: 168, approved: 22660, pending: 0, failed: 180 },
    { mode: 'Cash', amount: 18450, transactions: 142, approved: 18450, pending: 0, failed: 0 },
    { mode: 'Credit', amount: 3240, transactions: 18, approved: 2190, pending: 1050, failed: 0 },
    { mode: 'Wallet', amount: 750, transactions: 14, approved: 750, pending: 0, failed: 0 }
  ];

  const settlementStatus = [
    { gateway: 'Network International', approved: 15240, pending: 850, failed: 120, rate: 95.2 },
    { gateway: 'Stripe', approved: 7420, pending: 200, failed: 60, rate: 96.8 }
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="p-2.5 rounded-lg bg-green-50 w-fit mb-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-xs text-[#64748B] mb-1">Total Approved</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 44,270</p>
          <p className="text-xs text-green-600 mt-1">96.2% success rate</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="p-2.5 rounded-lg bg-amber-50 w-fit mb-3">
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-xs text-[#64748B] mb-1">Pending Settlement</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 1,450</p>
          <p className="text-xs text-[#64748B] mt-1">Expected in 24-48 hrs</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="p-2.5 rounded-lg bg-red-50 w-fit mb-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-xs text-[#64748B] mb-1">Failed Transactions</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 180</p>
          <p className="text-xs text-red-600 mt-1">3 transactions failed</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="p-2.5 rounded-lg bg-blue-50 w-fit mb-3">
            <CreditCard className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xs text-[#64748B] mb-1">Cash Variance</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">-AED 30</p>
          <p className="text-xs text-amber-600 mt-1">0.16% difference</p>
        </div>
      </div>

      {/* Payment Mode Breakdown */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
        <h3 className="text-lg text-[#0F172A] font-semibold mb-6">Payment Mode Breakdown</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px]">
            <thead className="border-b border-[#E2E8F0]">
              <tr>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-medium">Payment Mode</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Total Amount</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Transactions</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Approved</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Pending</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Failed</th>
              </tr>
            </thead>
            <tbody>
              {paymentModes.map((payment, idx) => (
                <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="text-sm text-[#0F172A] font-medium">{payment.mode}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-[#0F172A] font-semibold">AED {payment.amount.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-[#0F172A]">{payment.transactions}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-green-600 font-medium">AED {payment.approved.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-amber-600 font-medium">
                      {payment.pending > 0 ? `AED ${payment.pending.toLocaleString()}` : '-'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-red-600 font-medium">
                      {payment.failed > 0 ? `AED ${payment.failed.toLocaleString()}` : '-'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Settlement Status by Gateway */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
        <h3 className="text-lg text-[#0F172A] font-semibold mb-6">Settlement Status by Gateway</h3>
        
        <div className="space-y-4">
          {settlementStatus.map((gateway, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm text-[#0F172A] font-semibold">{gateway.gateway}</h4>
                <span className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
                  gateway.rate >= 95 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {gateway.rate}% success rate
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Approved</p>
                  <p className="text-lg text-green-600 font-bold">AED {gateway.approved.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Pending</p>
                  <p className="text-lg text-amber-600 font-bold">AED {gateway.pending.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Failed</p>
                  <p className="text-lg text-red-600 font-bold">AED {gateway.failed.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
