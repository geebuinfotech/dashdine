import { useState } from "react";
import { Clock, DollarSign, CheckCircle, Flame, Plus, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Order {
  id: string;
  tableId: string;
  tableName: string;
  status: "open" | "preparing" | "ready" | "served" | "closed";
  amount: number;
  timeOpen: number; // minutes
  itemsCount: number;
  readyItemsCount?: number;
  waiter: string;
  priority?: boolean;
}

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    tableId: "1",
    tableName: "Table 1",
    status: "preparing",
    amount: 245.5,
    timeOpen: 15,
    itemsCount: 8,
    waiter: "John",
  },
  {
    id: "ORD-002",
    tableId: "3",
    tableName: "Table 3",
    status: "ready",
    amount: 187.0,
    timeOpen: 28,
    itemsCount: 5,
    readyItemsCount: 5,
    waiter: "John",
  },
  {
    id: "ORD-003",
    tableId: "4",
    tableName: "Table 4",
    status: "served",
    amount: 512.75,
    timeOpen: 45,
    itemsCount: 12,
    waiter: "John",
  },
  {
    id: "ORD-004",
    tableId: "6",
    tableName: "Table 6",
    status: "preparing",
    amount: 325.0,
    timeOpen: 22,
    itemsCount: 7,
    readyItemsCount: 3,
    waiter: "John",
    priority: true,
  },
  {
    id: "ORD-005",
    tableId: "8",
    tableName: "Table 8",
    status: "open",
    amount: 890.5,
    timeOpen: 18,
    itemsCount: 15,
    waiter: "Sarah",
  },
];

export function OrdersList({ onOpenOrder }: { onOpenOrder: (table: any) => void }) {
  const [filterMyOrders, setFilterMyOrders] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");

  const statuses = [
    { id: "all", label: "All" },
    { id: "open", label: "Open" },
    { id: "preparing", label: "Preparing" },
    { id: "ready", label: "Ready" },
    { id: "served", label: "Served" },
    { id: "closed", label: "Closed" },
  ];

  const filteredOrders = mockOrders.filter((order) => {
    if (filterMyOrders && order.waiter !== "John") return false;
    if (filterStatus !== "all" && order.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="flex flex-col xl:flex-row h-full">
      {/* Left Panel - Filters */}
      <div className="w-full xl:w-64 border-b xl:border-b-0 xl:border-r p-4 bg-gray-50 flex-shrink-0">
        <div className="space-y-3 xl:space-y-4">
          <div>
            <div className="hidden xl:block text-xs font-semibold text-gray-500 uppercase mb-2">
              View
            </div>
            <div className="flex gap-2 overflow-x-auto xl:block xl:space-y-1">
              <button
                onClick={() => setFilterMyOrders(true)}
                className={`flex-shrink-0 whitespace-nowrap xl:w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterMyOrders
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 xl:bg-transparent xl:border-transparent"
                }`}
              >
                My Orders
              </button>
              <button
                onClick={() => setFilterMyOrders(false)}
                className={`flex-shrink-0 whitespace-nowrap xl:w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !filterMyOrders
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 xl:bg-transparent xl:border-transparent"
                }`}
              >
                All Orders
              </button>
            </div>
          </div>

          <div>
            <div className="hidden xl:block text-xs font-semibold text-gray-500 uppercase mb-2">
              Status
            </div>
            <div className="flex gap-2 overflow-x-auto xl:block xl:space-y-1">
              {statuses.map((status) => (
                <button
                  key={status.id}
                  onClick={() => setFilterStatus(status.id)}
                  className={`flex-shrink-0 whitespace-nowrap xl:w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status.id
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 xl:bg-transparent xl:border-transparent"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 xl:block xl:pt-4 xl:border-t xl:space-y-2">
            <div className="flex gap-1.5 xl:justify-between text-sm">
              <span className="text-gray-600">My Active</span>
              <span className="font-semibold">
                {mockOrders.filter((o) => o.waiter === "John" && o.status !== "closed").length}
              </span>
            </div>
            <div className="flex gap-1.5 xl:justify-between text-sm">
              <span className="text-gray-600">Items Ready</span>
              <span className="font-semibold text-emerald-600">
                {mockOrders.filter((o) => o.status === "ready").length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Orders List */}
      <div className="flex-none xl:flex-1 p-4 sm:p-6 overflow-auto min-w-0">
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onOpenOrder={() =>
                onOpenOrder({ id: order.tableId, name: order.tableName })
              }
            />
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <ClipboardList className="size-12 mb-3 text-gray-400" />
            <div className="text-sm">No orders match your filters</div>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderCard({
  order,
  onOpenOrder,
}: {
  order: Order;
  onOpenOrder: () => void;
}) {
  const statusConfig = {
    open: {
      bg: "bg-blue-50 border-blue-200",
      badge: "bg-blue-600 text-white",
      label: "Open",
    },
    preparing: {
      bg: "bg-amber-50 border-amber-200",
      badge: "bg-amber-600 text-white",
      label: "Preparing",
    },
    ready: {
      bg: "bg-emerald-50 border-emerald-200",
      badge: "bg-emerald-600 text-white",
      label: "Ready",
    },
    served: {
      bg: "bg-purple-50 border-purple-200",
      badge: "bg-purple-600 text-white",
      label: "Served",
    },
    closed: {
      bg: "bg-gray-50 border-gray-200",
      badge: "bg-gray-600 text-white",
      label: "Closed",
    },
  };

  const config = statusConfig[order.status];

  return (
    <div
      className={`${config.bg} border rounded-xl p-4 hover:shadow-md transition-all`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="font-semibold text-base">{order.tableName}</div>
            {order.priority && (
              <Flame className="size-4 text-red-500 fill-red-500" />
            )}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {order.id} • {order.waiter}
          </div>
        </div>
        <Badge className={`${config.badge} text-xs`}>{config.label}</Badge>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="size-4 text-gray-500" />
          <span>{order.timeOpen}m</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="size-4 text-gray-500" />
          <span className="font-semibold">${order.amount.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">{order.itemsCount} items</span>
        </div>
      </div>

      {order.readyItemsCount && order.readyItemsCount > 0 && (
        <div className="mb-4">
          <Badge
            variant="outline"
            className="border-emerald-500 text-emerald-700 bg-emerald-50"
          >
            <CheckCircle className="size-3 mr-1" />
            {order.readyItemsCount} items ready
          </Badge>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {order.status === "ready" && (
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white col-span-2"
          >
            Mark Served
          </Button>
        )}
        {order.status === "served" && (
          <Button
            size="sm"
            className="bg-pink-600 hover:bg-pink-700 text-white col-span-2"
          >
            Request Bill
          </Button>
        )}
        {(order.status === "open" || order.status === "preparing") && (
          <Button
            size="sm"
            variant="outline"
            onClick={onOpenOrder}
            className="col-span-2 border-emerald-500 text-emerald-700 hover:bg-emerald-50"
          >
            <Plus className="size-4 mr-2" />
            Add Items
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={onOpenOrder}>
          View
        </Button>
      </div>
    </div>
  );
}