import { useState } from "react";
import { Clock, DollarSign, AlertCircle, Users, LayoutGrid, Utensils, ShoppingBag, Bike, Smartphone, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

interface Table {
  id: string;
  name: string;
  floor: string;
  orderType?: "dine-in" | "take-away" | "delivery" | "online";
  status: "available" | "seated" | "ordered" | "food-ready" | "guest-check-printed" | "bill-requested";
  timeOpen?: number; // minutes
  amount?: number;
  covers?: number;
  badges?: {
    type: "kds-delay" | "manager-needed" | "allergy";
    label: string;
  }[];
}

const mockTables: Table[] = [
  {
    id: "1",
    name: "Table 1",
    floor: "Main Hall",
    orderType: "dine-in",
    status: "ordered",
    timeOpen: 15,
    amount: 245.5,
    covers: 4,
  },
  {
    id: "2",
    name: "Table 2",
    floor: "Main Hall",
    status: "available",
  },
  {
    id: "3",
    name: "Table 3",
    floor: "Main Hall",
    orderType: "dine-in",
    status: "food-ready",
    timeOpen: 28,
    amount: 187.0,
    covers: 2,
    badges: [{ type: "kds-delay", label: "KDS Delay" }],
  },
  {
    id: "4",
    name: "Table 4",
    floor: "Main Hall",
    orderType: "dine-in",
    status: "bill-requested",
    timeOpen: 45,
    amount: 512.75,
    covers: 6,
  },
  {
    id: "5",
    name: "Table 5",
    floor: "Main Hall",
    orderType: "dine-in",
    status: "seated",
    timeOpen: 5,
    covers: 2,
  },
  {
    id: "6",
    name: "Table 6",
    floor: "Terrace",
    orderType: "dine-in",
    status: "ordered",
    timeOpen: 22,
    amount: 325.0,
    covers: 3,
    badges: [{ type: "allergy", label: "Allergy Note" }],
  },
  {
    id: "7",
    name: "Table 7",
    floor: "Terrace",
    status: "available",
  },
  {
    id: "8",
    name: "Table 8",
    floor: "VIP",
    orderType: "dine-in",
    status: "ordered",
    timeOpen: 18,
    amount: 890.5,
    covers: 4,
  },
  {
    id: "9",
    name: "Table 9",
    floor: "Main Hall",
    orderType: "dine-in",
    status: "guest-check-printed",
    timeOpen: 52,
    amount: 425.75,
    covers: 4,
  },
  {
    id: "ta-1",
    name: "TA-001",
    floor: "Delivery Pickup",
    orderType: "take-away",
    status: "ordered",
    timeOpen: 8,
    amount: 125.0,
  },
  {
    id: "ta-2",
    name: "TA-002",
    floor: "Delivery Pickup",
    orderType: "take-away",
    status: "food-ready",
    timeOpen: 15,
    amount: 89.5,
  },
  {
    id: "del-1",
    name: "DEL-1234",
    floor: "Delivery Pickup",
    orderType: "delivery",
    status: "ordered",
    timeOpen: 12,
    amount: 215.75,
  },
  {
    id: "del-2",
    name: "DEL-1235",
    floor: "Delivery Pickup",
    orderType: "delivery",
    status: "food-ready",
    timeOpen: 18,
    amount: 178.0,
  },
  {
    id: "onl-1",
    name: "ONL-5678",
    floor: "Delivery Pickup",
    orderType: "online",
    status: "ordered",
    timeOpen: 6,
    amount: 95.25,
  },
];

export function TablesScreen({ onOpenOrder }: { onOpenOrder: (table: any) => void }) {
  const [selectedFloor, setSelectedFloor] = useState("All");
  const [selectedOrderType, setSelectedOrderType] = useState<string>("all");
  const [filterType, setFilterType] = useState("all");

  const floors = ["All", "Main Hall", "Terrace", "VIP", "Delivery Pickup"];

  const orderTypes = [
    { id: "all", label: "All", icon: LayoutGrid },
    { id: "dine-in", label: "Dine In", icon: Utensils },
    { id: "take-away", label: "Take Away", icon: ShoppingBag },
    { id: "delivery", label: "Delivery", icon: Bike },
    { id: "online", label: "Online", icon: Smartphone },
  ];

  const filteredTables = mockTables.filter((table) => {
    if (selectedFloor !== "All" && table.floor !== selectedFloor) return false;
    
    // Order type filter
    if (selectedOrderType !== "all") {
      if (selectedOrderType === "dine-in" && table.orderType !== "dine-in" && table.orderType !== undefined) return false;
      if (selectedOrderType === "take-away" && table.orderType !== "take-away") return false;
      if (selectedOrderType === "delivery" && table.orderType !== "delivery") return false;
      if (selectedOrderType === "online" && table.orderType !== "online") return false;
    }
    
    if (filterType === "my-tables") return table.status !== "available";
    if (filterType === "open-bills") return table.amount && table.amount > 0;
    if (filterType === "needs-attention") 
      return table.status === "food-ready" || table.status === "bill-requested" || table.badges;
    
    return true;
  });

  // Shown under the selected order type on desktop, and as their own row below it.
  const floorChips = (
    <div className="flex flex-wrap gap-1.5">
                        {floors.map((floor) => (
                          <button
                            key={floor}
                            onClick={() => setSelectedFloor(floor)}
                            className={`whitespace-nowrap px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              selectedFloor === floor
                                ? "bg-[#F59E0B] text-dd-navy"
                                : "bg-white border border-gray-300 text-gray-700 hover:border-gray-400"
                            }`}
                          >
                            {floor}
                          </button>
                        ))}
                      </div>
  );

  const newOrderButton = (
    <Button
                        onClick={() => {
                          // Generate unique order ID
                          const orderPrefix = 
                            selectedOrderType === "take-away" ? "TA" :
                            selectedOrderType === "delivery" ? "DEL" :
                            "ONL";
                          const orderId = `${orderPrefix}-${Math.floor(1000 + Math.random() * 9000)}`;
                          
                          // Create new order object
                          const newOrder = {
                            id: orderId,
                            name: orderId,
                            floor: "Delivery Pickup",
                            orderType: selectedOrderType,
                            status: "new",
                            timeOpen: 0,
                          };
                          
                          // Open order composer
                          onOpenOrder(newOrder);
                        }}
                        className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm h-9"
                      >
                        <Plus className="size-4 mr-1.5" />
                        New Order
                      </Button>
  );

  return (
    <div className="flex flex-col xl:flex-row h-full">
      {/* Left Panel - Floors & Filters */}
      <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r p-4 bg-gray-50 flex-shrink-0">
        <div className="space-y-3 xl:space-y-4">
          {/* Order Types */}
          <div>
            <div className="hidden xl:block text-xs font-semibold text-gray-500 uppercase mb-2">
              Order Types
            </div>
            <div className="flex gap-2 overflow-x-auto xl:block xl:space-y-1">
              {orderTypes.map((orderType) => (
                <div key={orderType.id}>
                  <button
                    onClick={() => setSelectedOrderType(orderType.id)}
                    className={`flex-shrink-0 whitespace-nowrap xl:w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      selectedOrderType === orderType.id
                        ? "bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]"
                        : "text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 xl:bg-transparent xl:border-transparent"
                    }`}
                  >
                    <orderType.icon className="size-4" />
                    {orderType.label}
                  </button>

                  {/* Floors under Dine In */}
                  {orderType.id === "dine-in" && selectedOrderType === "dine-in" && (
                    <div className="hidden xl:block ml-6 mt-2 space-y-2">
                      <div className="text-[10px] font-semibold text-gray-400 uppercase mb-1">
                        Floors
                      </div>
                      {floorChips}
                    </div>
                  )}

                  {/* New Order button for Take Away, Delivery, Online */}
                  {(orderType.id === "take-away" || orderType.id === "delivery" || orderType.id === "online") && 
                   selectedOrderType === orderType.id && (
                    <div className="hidden xl:block ml-6 mt-2">
                      {newOrderButton}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {selectedOrderType !== "all" && (
            <div className="xl:hidden">{selectedOrderType === "dine-in" ? floorChips : newOrderButton}</div>
          )}

          {/* Filters */}
          <div>
            <div className="hidden xl:block text-xs font-semibold text-gray-500 uppercase mb-2">
              Filters
            </div>
            <div className="flex gap-2 overflow-x-auto xl:block xl:space-y-1">
              {[
                { id: "all", label: "All Tables" },
                { id: "my-tables", label: "My Tables" },
                { id: "open-bills", label: "Open Bills" },
                { id: "needs-attention", label: "Needs Attention" },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setFilterType(filter.id)}
                  className={`flex-shrink-0 whitespace-nowrap xl:w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterType === filter.id
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 xl:bg-transparent xl:border-transparent"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 xl:block xl:pt-4 xl:border-t xl:space-y-2">
            <div className="flex gap-1.5 xl:justify-between text-sm">
              <span className="text-gray-600">Available</span>
              <span className="font-semibold">
                {mockTables.filter((t) => t.status === "available").length}
              </span>
            </div>
            <div className="flex gap-1.5 xl:justify-between text-sm">
              <span className="text-gray-600">Occupied</span>
              <span className="font-semibold">
                {mockTables.filter((t) => t.status !== "available").length}
              </span>
            </div>
            <div className="flex gap-1.5 xl:justify-between text-sm">
              <span className="text-gray-600">Total Covers</span>
              <span className="font-semibold">
                {mockTables.reduce((sum, t) => sum + (t.covers || 0), 0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid - Tables */}
      <div className="flex-none xl:flex-1 p-4 sm:p-6 overflow-auto min-w-0">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 sm:gap-4">
          {filteredTables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              onClick={() => onOpenOrder(table)}
            />
          ))}
        </div>

        {filteredTables.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <LayoutGrid className="size-12 mb-3 text-gray-400" />
            <div className="text-sm">No tables match your filters</div>
          </div>
        )}
      </div>
    </div>
  );
}

function TableCard({ table, onClick }: { table: Table; onClick: () => void }) {
  const statusConfig = {
    available: {
      bg: "bg-white border-2 border-gray-300",
      badge: "bg-gray-100 text-gray-600",
      label: "Available",
      ring: "ring-gray-300",
      glow: "",
      shadowColor: "rgba(0, 0, 0, 0)",
    },
    seated: {
      bg: "bg-white border-2 border-emerald-400",
      badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      label: "Seated",
      ring: "ring-emerald-400",
      glow: "",
      shadowColor: "rgba(16, 185, 129, 0.3)",
    },
    ordered: {
      bg: "bg-emerald-50 border-2 border-emerald-500",
      badge: "bg-emerald-600 text-white",
      label: "Ordered",
      ring: "ring-emerald-500",
      glow: "",
      shadowColor: "rgba(16, 185, 129, 0.4)",
    },
    "food-ready": {
      bg: "bg-amber-50 border-2 border-amber-500",
      badge: "bg-amber-600 text-white",
      label: "Food Ready",
      ring: "ring-amber-500",
      glow: "",
      shadowColor: "rgba(245, 158, 11, 0.4)",
    },
    "guest-check-printed": {
      bg: "bg-purple-50 border-2 border-purple-500",
      badge: "bg-purple-600 text-white",
      label: "Guest Check Printed",
      ring: "ring-purple-500",
      glow: "",
      shadowColor: "rgba(168, 85, 247, 0.4)",
    },
    "bill-requested": {
      bg: "bg-pink-50 border-2 border-pink-500",
      badge: "bg-pink-600 text-white",
      label: "Bill Requested",
      ring: "ring-pink-500",
      glow: "",
      shadowColor: "rgba(236, 72, 153, 0.4)",
    },
  };

  const orderTypeConfig = {
    "dine-in": { icon: Utensils, label: "Dine In", color: "text-emerald-600" },
    "take-away": { icon: ShoppingBag, label: "Take Away", color: "text-blue-600" },
    "delivery": { icon: Bike, label: "Delivery", color: "text-orange-600" },
    "online": { icon: Smartphone, label: "Online", color: "text-purple-600" },
  };

  const config = statusConfig[table.status];
  const orderTypeInfo = table.orderType ? orderTypeConfig[table.orderType] : null;
  const OrderTypeIcon = orderTypeInfo?.icon;

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <button
          onClick={onClick}
          className="relative group cursor-pointer transition-all duration-300  w-full"
        >
          {/* Circular Card */}
          <div className={`aspect-square rounded-2xl ${config.bg} p-2 flex flex-col items-center justify-center relative overflow-hidden ${
            table.status !== "available" ? config.glow : ""
          }`}
          style={{
            boxShadow: table.status !== "available" 
              ? `0 0 20px ${config.shadowColor}, 0 4px 6px rgba(0, 0, 0, 0.1)`
              : "0 2px 4px rgba(0, 0, 0, 0.1)"
          }}
          >
            {/* Animated Ring for Active Tables */}
            {table.status !== "available" && (
              <div className={`absolute inset-0 rounded-2xl ${config.ring} ring-2 opacity-20 animate-pulse`}></div>
            )}

            {/* Order Type Icon Badge (Top Right) */}
            {OrderTypeIcon && (
              <div className={`absolute top-1.5 right-1.5 p-1 bg-white rounded-full shadow-sm border ${
                table.orderType === "take-away" ? "border-blue-400" :
                table.orderType === "delivery" ? "border-orange-400" :
                table.orderType === "online" ? "border-purple-400" :
                "border-emerald-400"
              }`}>
                <OrderTypeIcon className={`size-3.5 ${orderTypeInfo.color}`} />
              </div>
            )}

            {/* Badges Container (Top Left) */}
            {table.badges && table.badges.length > 0 && (
              <div className="absolute top-1.5 left-1.5 flex flex-col gap-0.5">
                {table.badges.slice(0, 2).map((badge, idx) => (
                  <Badge
                    key={idx}
                    variant="destructive"
                    className={`text-[10px] h-4 px-1 leading-none ${
                      badge.type === "kds-delay"
                        ? "bg-red-600"
                        : badge.type === "allergy"
                        ? "bg-orange-600"
                        : "bg-amber-600"
                    }`}
                  >
                    {badge.label}
                  </Badge>
                ))}
              </div>
            )}

            {/* Center Content - Compact Layout */}
            <div className="text-center z-10 flex flex-col items-center justify-center h-full space-y-0.5">
              {/* Table Name */}
              <div className="font-bold text-base leading-tight text-gray-900">
                {table.name}
              </div>

              {/* Status Badge - Compact */}
              <div className={`inline-block px-1.5 py-0.5 rounded-full text-[11px] font-semibold leading-none ${config.badge}`}>
                {config.label}
              </div>

              {/* Time & Amount - Combined Row */}
              {table.timeOpen !== undefined && table.timeOpen > 0 && (
                <div className="flex items-center justify-center gap-0.5 text-xs text-gray-600">
                  <Clock className="size-3" />
                  <span className="font-medium">{table.timeOpen}m</span>
                </div>
              )}

              {table.amount && (
                <div className="text-base font-bold text-gray-900 leading-tight">
                  ${table.amount.toFixed(2)}
                </div>
              )}

              {/* Covers - Compact */}
              {table.covers && (
                <div className="flex items-center justify-center gap-0.5 text-[11px] text-gray-600">
                  <Users className="size-3" />
                  <span>{table.covers}</span>
                </div>
              )}

              {/* Floor - Bottom */}
              <div className="text-[11px] text-gray-500 font-medium leading-none">
                {table.floor}
              </div>
            </div>

            {/* Bottom Decorative Element for Active Tables */}
            {table.status !== "available" && (
              <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/5 to-transparent rounded-b-full pointer-events-none"></div>
            )}
          </div>
        </button>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem onClick={onClick}>
          <span className="font-medium">Open Order</span>
        </ContextMenuItem>
        <ContextMenuItem>Add Note</ContextMenuItem>
        <ContextMenuItem>Transfer Table</ContextMenuItem>
        {table.amount && table.status !== "guest-check-printed" && (
          <ContextMenuItem>Guest Check</ContextMenuItem>
        )}
        {table.status === "guest-check-printed" && (
          <ContextMenuItem>Settle Check</ContextMenuItem>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
}