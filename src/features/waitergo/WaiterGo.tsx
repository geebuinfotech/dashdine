import { useState } from "react";
import { 
  ArrowLeft,
  LayoutGrid, 
  ClipboardList, 
  CreditCard, 
  MoreHorizontal,
  Wifi,
  WifiOff,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TablesScreen } from "./TablesScreen";
import { OrderComposer } from "./OrderComposer";
import { OrdersList } from "./OrdersList";
import { BillPayment } from "./BillPayment";
import { PaymentsRegister } from "./PaymentsRegister";
import { MoreScreen } from "./MoreScreen";

type TabType = "tables" | "orders" | "payments" | "more";

export function WaiterGo({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<TabType>("tables");
  const [searchQuery, setSearchQuery] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [outlet] = useState("Main Outlet");
  const [shift] = useState("Lunch Shift");
  const [shiftStatus] = useState("Active");

  // Mock data for active order composer
  const [activeOrderTable, setActiveOrderTable] = useState<any>(null);

  const renderContent = () => {
    switch (activeTab) {
      case "tables":
        return <TablesScreen onOpenOrder={setActiveOrderTable} />;
      case "orders":
        return <OrdersList onOpenOrder={setActiveOrderTable} />;
      case "payments":
        return <PaymentsRegister />;
      case "more":
        return <MoreScreen />;
      default:
        return <TablesScreen onOpenOrder={setActiveOrderTable} />;
    }
  };

  // Show order composer if table is selected
  if (activeOrderTable) {
    return (
      <OrderComposer 
        table={activeOrderTable} 
        onClose={() => setActiveOrderTable(null)} 
      />
    );
  }

  return (
    <div className="h-dvh flex flex-col bg-white">
      {/* Top Bar - Always visible */}
      <div className="border-b px-4 py-3 flex items-center justify-between bg-white max-2xl:flex-wrap gap-y-2">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex size-10 items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="size-5 text-gray-600" />
          </button>
          <div>
            <div className="font-semibold text-base">{outlet}</div>
            <div className="text-xs text-gray-500 flex items-center gap-2">
              {shift}
              <Badge 
                variant="outline" 
                className="h-5 text-[10px] border-emerald-500 text-emerald-600"
              >
                {shiftStatus}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Search */}
          <div className="relative hidden w-full sm:w-64 sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search table, order, customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-sm"
            />
          </div>

          {/* Sync indicator */}
          <button
            onClick={() => setIsOnline(!isOnline)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOnline ? (
              <Wifi className="size-5 text-emerald-600" />
            ) : (
              <WifiOff className="size-5 text-red-500" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        {renderContent()}
      </div>

      {/* Bottom Tab Navigation */}
      <div className="border-t bg-white">
        <div className="flex items-center">
          <TabButton
            icon={LayoutGrid}
            label="Tables"
            active={activeTab === "tables"}
            onClick={() => setActiveTab("tables")}
          />
          <TabButton
            icon={ClipboardList}
            label="Orders"
            active={activeTab === "orders"}
            onClick={() => setActiveTab("orders")}
          />
          <TabButton
            icon={CreditCard}
            label="Payments"
            active={activeTab === "payments"}
            onClick={() => setActiveTab("payments")}
          />
          <TabButton
            icon={MoreHorizontal}
            label="More"
            active={activeTab === "more"}
            onClick={() => setActiveTab("more")}
          />
        </div>
      </div>
    </div>
  );
}

function TabButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: any;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
        active
          ? "text-emerald-600 border-t-2 border-emerald-600"
          : "text-gray-500 hover:text-gray-700 border-t-2 border-transparent"
      }`}
    >
      <Icon className="size-5" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}
