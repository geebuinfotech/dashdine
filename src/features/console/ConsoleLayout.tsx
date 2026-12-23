import { useState } from 'react';
import {
  Settings,
  Search,
  ChevronDown,
  Wifi,
  WifiOff,
  HelpCircle,
  User,
  Home,
  Utensils,
  Users,
  Printer,
  Receipt,
  Clock,
  Building2,
  FileText,
  Database,
  Shield,
  DollarSign,
  CreditCard,
  Package,
  Truck,
  Monitor,
  Archive,
  CheckCircle2
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface ConsoleLayoutProps {
  children: React.ReactNode;
  currentSection?: string;
  breadcrumbs?: string[];
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onNavigate?: (sectionId: string) => void;
}

export default function ConsoleLayout({
  children,
  currentSection = 'dashboard',
  breadcrumbs = ['DashDine Console'],
  title,
  subtitle,
  actions,
  onNavigate
}: ConsoleLayoutProps) {
  const [selectedOutlet, setSelectedOutlet] = useState('Main Branch');
  const [isOnline, setIsOnline] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const menuSections = [
    {
      title: 'Operations Setup',
      items: [
        { id: 'floor-tables', label: 'Floor & Tables', icon: Home, status: 'ok' },
        { id: 'service-modes', label: 'Service Modes', icon: Utensils, status: 'ok' },
        { id: 'shifts-tips', label: 'Shifts & Tips', icon: Clock, status: 'warning' },
        { id: 'order-numbering', label: 'Order & Numbering', icon: Receipt, status: 'ok' }
      ]
    },
    {
      title: 'People & Access',
      items: [
        { id: 'employees', label: 'Employees', icon: Users, status: 'ok' },
        { id: 'pos-users', label: 'POS Users', icon: User, status: 'ok' },
        { id: 'roles-permissions', label: 'Roles & Permissions', icon: Shield, status: 'ok' },
        { id: 'approvals', label: 'Approvals', icon: CheckCircle2, status: 'ok' }
      ]
    },
    {
      title: 'Outlet Configuration',
      items: [
        { id: 'outlet-profile', label: 'Outlet Profile', icon: Building2, status: 'ok' },
        { id: 'taxes-charges', label: 'Taxes & Charges', icon: DollarSign, status: 'ok' },
        { id: 'subscription-payments', label: 'Subscription & Payments', icon: CreditCard, status: 'ok' },
        { id: 'receipt-invoices', label: 'Receipt & Invoices', icon: FileText, status: 'ok' }
      ]
    },
    {
      title: 'Devices',
      items: [
        { id: 'terminals', label: 'Terminals', icon: Monitor, status: 'warning' },
        { id: 'printers-routing', label: 'Printers & Routing', icon: Printer, status: 'ok' },
        { id: 'kds-screens', label: 'KDS Screens', icon: Package, status: 'ok' },
        { id: 'integrations', label: 'Integrations', icon: Truck, status: 'ok' }
      ]
    },
    {
      title: 'Data & Control',
      items: [
        { id: 'import-export', label: 'Import/Export', icon: Archive, status: 'ok' },
        { id: 'audit-log', label: 'Audit Log', icon: FileText, status: 'ok' },
        { id: 'backup-sync', label: 'Backup & Sync', icon: Database, status: 'ok' }
      ]
    }
  ];

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'ok': return 'bg-dd-success';
      case 'warning': return 'bg-dd-warning';
      case 'error': return 'bg-dd-danger';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar - Sticky */}
      <header className="sticky top-0 z-50 bg-dd-card border-b border-dd-border shadow-sm">
        <div className="min-h-16 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          {/* Left */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-dd-saffron rounded-lg flex items-center justify-center shadow-md shadow-dd-saffron/20">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg text-dd-text">DashDine Console</span>
            </div>
            
            {/* Outlet Switcher */}
            <div className="relative">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-dd-border hover:bg-gray-100 transition-colors whitespace-nowrap">
                <Building2 className="w-4 h-4 text-dd-muted" />
                <span className="text-sm text-dd-text">{selectedOutlet}</span>
                <ChevronDown className="w-4 h-4 text-dd-muted" />
              </button>
            </div>
          </div>

          {/* Center - Global Search */}
          <div className="flex-1 max-w-md lg:mx-4 max-sm:basis-full min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder="Search tables, users, devices, taxes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron text-sm text-dd-text"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            {/* Sync Status */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-dd-border">
              {isOnline ? (
                <>
                  <Wifi className="w-4 h-4 text-dd-success" />
                  <span className="text-xs text-dd-success">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-dd-warning" />
                  <span className="text-xs text-dd-warning">Queue: 3</span>
                </>
              )}
            </div>

            {/* Help */}
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <HelpCircle className="w-5 h-5 text-dd-muted" />
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-dd-border">
              <User className="w-4 h-4 text-dd-muted" />
              <div className="flex flex-col">
                <span className="text-xs text-dd-text">John Doe</span>
                <span className="text-[10px] text-dd-saffron font-medium">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Page Header */}
      {(breadcrumbs.length > 1 || title) && (
        <div className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-dd-muted mb-2">
            {breadcrumbs.map((crumb, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className={idx === breadcrumbs.length - 1 ? 'text-dd-text font-medium' : ''}>
                  {crumb}
                </span>
                {idx < breadcrumbs.length - 1 && <span>›</span>}
              </div>
            ))}
          </div>

          {/* Title & Actions */}
          <div className="flex items-center justify-between">
            <div>
              {title && <h1 className="text-2xl text-dd-text mb-1">{title}</h1>}
              {subtitle && <p className="text-sm text-dd-muted">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        </div>
      )}

      {/* Main Body - Sidebar + Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Sidebar Menu */}
        <AppSidebar title="Settings menu" activeKey={currentSection} className="lg:w-[280px] overflow-y-auto">
          <nav className="p-4">
            {menuSections.map((section, idx) => (
              <div key={idx} className="mb-6">
                <h3 className="text-xs text-dd-muted uppercase tracking-wider mb-2 px-2">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentSection === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                          isActive
                            ? 'bg-dd-saffron text-dd-navy font-medium'
                            : 'hover:bg-gray-50 text-dd-text'
                        }`}
                        onClick={() => onNavigate && onNavigate(item.id)}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1 text-left text-sm">{item.label}</span>
                        <div className={`w-2 h-2 rounded-full ${getStatusDot(item.status)}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </AppSidebar>

        {/* Right Content Panel */}
        <main className="flex-1 overflow-y-auto min-h-0 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}