import { User, Clock, Settings, LogOut, HelpCircle, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export function MoreScreen() {
  const waiter = {
    name: "John Doe",
    role: "Senior Waiter",
    avatar: "JD",
    shift: "Lunch Shift",
    shiftStart: "9:00 AM",
    shiftEnd: "5:00 PM",
    tablesServed: 12,
    ordersCompleted: 24,
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-4 sm:p-6 text-white mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-xl sm:text-2xl font-bold">
              {waiter.avatar}
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold">{waiter.name}</div>
              <div className="text-emerald-100 text-sm">{waiter.role}</div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
          >
            <Settings className="size-5" />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <div className="text-emerald-100 text-xs mb-1">Tables Served</div>
            <div className="text-xl sm:text-2xl font-bold">{waiter.tablesServed}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <div className="text-emerald-100 text-xs mb-1">Orders Done</div>
            <div className="text-xl sm:text-2xl font-bold">{waiter.ordersCompleted}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <div className="text-emerald-100 text-xs mb-1">Shift Status</div>
            <Badge className="bg-white text-emerald-600 text-xs">Active</Badge>
          </div>
        </div>
      </div>

      {/* Current Shift */}
      <div className="bg-white border rounded-xl p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Clock className="size-5 text-emerald-600" />
          <div className="font-semibold">Current Shift</div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">{waiter.shift}</div>
            <div className="text-xs text-gray-500">
              {waiter.shiftStart} - {waiter.shiftEnd}
            </div>
          </div>
          <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
            End Shift
          </Button>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="space-y-2">
        {/* Account */}
        <div className="bg-white border rounded-xl overflow-hidden">
          <MenuButton
            icon={User}
            label="My Profile"
            description="View and edit your profile"
          />
          <Separator />
          <MenuButton
            icon={Bell}
            label="Notifications"
            description="Manage notifications"
            badge="3"
          />
          <Separator />
          <MenuButton
            icon={Shield}
            label="Permissions"
            description="View your access permissions"
          />
        </div>

        {/* App Settings */}
        <div className="bg-white border rounded-xl overflow-hidden">
          <MenuButton
            icon={Settings}
            label="App Settings"
            description="Preferences and configuration"
          />
          <Separator />
          <MenuButton
            icon={HelpCircle}
            label="Help & Support"
            description="Get help or report issues"
          />
        </div>

        {/* Logout */}
        <div className="bg-white border rounded-xl overflow-hidden">
          <MenuButton
            icon={LogOut}
            label="Logout"
            description="Sign out of your account"
            variant="danger"
          />
        </div>
      </div>

      {/* App Info */}
      <div className="mt-8 text-center text-xs text-gray-500">
        <div className="mb-1">WaiterGo v1.0.0</div>
        <div>Part of DashDine ERP Suite</div>
      </div>
    </div>
  );
}

function MenuButton({
  icon: Icon,
  label,
  description,
  badge,
  variant = "default",
}: {
  icon: any;
  label: string;
  description: string;
  badge?: string;
  variant?: "default" | "danger";
}) {
  return (
    <button
      className={`w-full p-4 flex items-center gap-4 transition-colors ${
        variant === "danger"
          ? "hover:bg-red-50"
          : "hover:bg-gray-50"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          variant === "danger"
            ? "bg-red-50 text-red-600"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        <Icon className="size-6" />
      </div>
      <div className="flex-1 text-left">
        <div className={`font-medium ${variant === "danger" ? "text-red-600" : ""}`}>
          {label}
        </div>
        <div className="text-xs text-gray-500">{description}</div>
      </div>
      {badge && (
        <Badge className="bg-emerald-600 text-white">{badge}</Badge>
      )}
    </button>
  );
}
