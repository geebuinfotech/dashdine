import { useState } from "react";
import { DollarSign, CreditCard, TrendingUp, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Payment {
  id: string;
  orderId: string;
  tableName: string;
  amount: number;
  method: "cash" | "card" | "online" | "mixed";
  status: "completed" | "pending" | "failed";
  timestamp: string;
  tip?: number;
}

const mockPayments: Payment[] = [
  {
    id: "PAY-001",
    orderId: "ORD-001",
    tableName: "Table 1",
    amount: 245.5,
    method: "card",
    status: "completed",
    timestamp: "10:45 AM",
    tip: 25.0,
  },
  {
    id: "PAY-002",
    orderId: "ORD-003",
    tableName: "Table 3",
    amount: 187.0,
    method: "cash",
    status: "completed",
    timestamp: "11:20 AM",
    tip: 20.0,
  },
  {
    id: "PAY-003",
    orderId: "ORD-005",
    tableName: "Table 5",
    amount: 425.75,
    method: "online",
    status: "pending",
    timestamp: "11:35 AM",
  },
  {
    id: "PAY-004",
    orderId: "ORD-007",
    tableName: "Table 7",
    amount: 156.0,
    method: "cash",
    status: "completed",
    timestamp: "12:05 PM",
    tip: 15.0,
  },
];

export function PaymentsRegister() {
  const [selectedShift] = useState("Current Shift");

  // Calculate totals
  const cashCollected = mockPayments
    .filter((p) => p.method === "cash" && p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0);

  const cardCollected = mockPayments
    .filter((p) => p.method === "card" && p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0);

  const tipsCollected = mockPayments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.tip || 0), 0);

  const pendingSettlements = mockPayments.filter(
    (p) => p.status === "pending"
  ).length;

  const totalCollected = cashCollected + cardCollected;

  return (
    <div className="flex flex-col xl:flex-row h-full">
      {/* Left Panel - Summary */}
      <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r p-4 sm:p-6 bg-gray-50 flex-shrink-0">
        <div className="mb-6">
          <div className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Shift
          </div>
          <div className="font-semibold text-lg">{selectedShift}</div>
          <div className="text-xs text-gray-500">Lunch Shift • 9:00 AM - 5:00 PM</div>
        </div>

        {/* Summary Tiles */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <DollarSign className="size-5 text-emerald-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500">Cash Collected</div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  ${cashCollected.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <CreditCard className="size-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500">Card Collected</div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  ${cardCollected.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <TrendingUp className="size-5 text-amber-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500">Tips Collected</div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  ${tipsCollected.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Clock className="size-5 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500">Pending</div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  {pendingSettlements}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="text-xs text-gray-600 mb-1">Total Collected</div>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-600">
              ${totalCollected.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2">
          <Button variant="outline" className="w-full justify-start h-10">
            Cash Drop
          </Button>
          <Button variant="outline" className="w-full justify-start h-10">
            Reconcile Drawer
          </Button>
          <Button variant="outline" className="w-full justify-start h-10 text-red-600 border-red-200 hover:bg-red-50">
            Report Issue
          </Button>
        </div>
      </div>

      {/* Main Content - Payments List */}
      <div className="flex-none xl:flex-1 p-4 sm:p-6 overflow-auto min-w-0">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-1">Recent Payments</h2>
          <p className="text-sm text-gray-500">
            {mockPayments.length} transactions in current shift
          </p>
        </div>

        <div className="space-y-3">
          {mockPayments.map((payment) => (
            <PaymentCard key={payment.id} payment={payment} />
          ))}
        </div>

        {mockPayments.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <CreditCard className="size-12 mb-3 text-gray-400" />
            <div className="text-sm">No payments yet</div>
          </div>
        )}
      </div>
    </div>
  );
}

function PaymentCard({ payment }: { payment: Payment }) {
  const methodConfig = {
    cash: { icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
    card: { icon: CreditCard, color: "text-blue-600", bg: "bg-blue-50" },
    online: { icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
    mixed: { icon: DollarSign, color: "text-amber-600", bg: "bg-amber-50" },
  };

  const statusConfig = {
    completed: {
      icon: CheckCircle,
      badge: "bg-emerald-600 text-white",
      label: "Completed",
    },
    pending: {
      icon: Clock,
      badge: "bg-amber-600 text-white",
      label: "Pending",
    },
    failed: {
      icon: AlertCircle,
      badge: "bg-red-600 text-white",
      label: "Failed",
    },
  };

  const methodInfo = methodConfig[payment.method];
  const statusInfo = statusConfig[payment.status];
  const MethodIcon = methodInfo.icon;
  const StatusIcon = statusInfo.icon;

  return (
    <div className="bg-white border rounded-xl p-4 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg ${methodInfo.bg} flex items-center justify-center`}>
            <MethodIcon className={`size-6 ${methodInfo.color}`} />
          </div>
          <div>
            <div className="font-semibold">{payment.tableName}</div>
            <div className="text-xs text-gray-500">{payment.orderId}</div>
          </div>
        </div>
        <Badge className={`${statusInfo.badge} text-xs`}>
          <StatusIcon className="size-3 mr-1" />
          {statusInfo.label}
        </Badge>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <div className="text-xs text-gray-500">Amount</div>
            <div className="text-lg font-bold">${payment.amount.toFixed(2)}</div>
          </div>
          {payment.tip && (
            <div>
              <div className="text-xs text-gray-500">Tip</div>
              <div className="text-base font-semibold text-emerald-600">
                +${payment.tip.toFixed(2)}
              </div>
            </div>
          )}
          <div>
            <div className="text-xs text-gray-500">Method</div>
            <div className="text-sm font-medium capitalize">{payment.method}</div>
          </div>
        </div>
        <div className="text-xs text-gray-500">{payment.timestamp}</div>
      </div>
    </div>
  );
}
