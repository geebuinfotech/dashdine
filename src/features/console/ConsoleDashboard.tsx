import { useState } from 'react';
import {
  Home,
  Users,
  Printer,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
  XCircle,
  UserPlus,
  Settings,
  Hash
} from 'lucide-react';
import ConsoleLayout from './ConsoleLayout';
import FloorTablesBuilder from './floor-tables/FloorTablesBuilder';
import ServiceModesBuilder from './service-modes/ServiceModesBuilder';
import ShiftsTipsBuilder from './shifts-tips/ShiftsTipsBuilder';
import OrderNumberingBuilder from './order-numbering/OrderNumberingBuilder';
import EmployeesDirectory from './employees/EmployeesDirectory';
import POSUsersDirectory from './pos-users/POSUsersDirectory';
import RolesPermissionsBuilder from './roles-permissions/RolesPermissionsBuilder';
import OutletProfileBuilder from './outlet-profile/OutletProfileBuilder';
import TaxesChargesBuilder from './taxes-charges/TaxesChargesBuilder';
import ReceiptInvoicesBuilder from './receipts/ReceiptInvoicesBuilder';
import SubscriptionPaymentsOverview from './subscription/SubscriptionPaymentsOverview';
import PrintersRoutingBuilder from './printers/PrintersRoutingBuilder';
import BarcodeLabelsBuilder from './barcode-labels/BarcodeLabelsBuilder';
import TerminalsDirectory from './terminals/TerminalsDirectory';
import KDSScreensBuilder from './kds-screens/KDSScreensBuilder';
import ImportExportWorkspace from './import-export/ImportExportWorkspace';
import ApprovalsBuilder from './approvals/ApprovalsBuilder';
import IntegrationsHub from './integrations/IntegrationsHub';

interface ConsoleDashboardProps {
  onNavigate: (section: string) => void;
}

export default function ConsoleDashboard({ onNavigate }: ConsoleDashboardProps) {
  const [currentSection, setCurrentSection] = useState<string | null>(null);
  const [alertFilter, setAlertFilter] = useState<'all' | 'critical'>('all');
  const [auditFilter, setAuditFilter] = useState<'today' | '7days'>('today');

  // If a section is selected, show its component
  if (currentSection === 'floor-tables') {
    return <FloorTablesBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'service-modes') {
    return <ServiceModesBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'shifts-tips') {
    return <ShiftsTipsBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'order-numbering') {
    return <OrderNumberingBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'employees' || currentSection === 'users-roles') {
    return <EmployeesDirectory onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'pos-users') {
    return <POSUsersDirectory onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'roles-permissions') {
    return <RolesPermissionsBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'outlet-profile') {
    return <OutletProfileBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'taxes-charges') {
    return <TaxesChargesBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'receipt-invoices') {
    return <ReceiptInvoicesBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'subscription-payments') {
    return <SubscriptionPaymentsOverview onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'printers-routing') {
    return <PrintersRoutingBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'barcode-labels') {
    return <BarcodeLabelsBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'terminals-directory') {
    return <TerminalsDirectory onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'devices-printers' || currentSection === 'terminals') {
    return <TerminalsDirectory onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'kds-screens') {
    return <KDSScreensBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'import-export') {
    return <ImportExportWorkspace onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'approvals') {
    return <ApprovalsBuilder onBack={() => setCurrentSection(null)} />;
  }
  if (currentSection === 'integrations') {
    return <IntegrationsHub onBack={() => setCurrentSection(null)} />;
  }

  const quickSetupCards = [
    {
      id: 'floor-tables',
      icon: Home,
      title: 'Floor & Tables',
      stats: [
        { label: 'Areas', value: '4' },
        { label: 'Tables', value: '28' },
        { label: 'Occupied', value: '12' }
      ],
      color: 'bg-dd-info/10 text-dd-info'
    },
    {
      id: 'service-modes',
      icon: Settings,
      title: 'Service Modes',
      stats: [
        { label: 'Active', value: '4' },
        { label: 'Dine-In', value: '65%' },
        { label: 'Delivery', value: '20%' }
      ],
      color: 'bg-dd-saffron/10 text-dd-saffron'
    },
    {
      id: 'shifts-tips',
      icon: Clock,
      title: 'Shifts & Tips',
      stats: [
        { label: 'Shifts', value: '3' },
        { label: 'Active', value: '2' },
        { label: 'Tips Pool', value: 'Yes' }
      ],
      color: 'bg-dd-teal/10 text-dd-teal'
    },
    {
      id: 'order-numbering',
      icon: Hash,
      title: 'Order & Numbering',
      stats: [
        { label: 'Streams', value: '8' },
        { label: 'Active', value: '6' },
        { label: 'Tokens', value: '12' }
      ],
      color: 'bg-purple-500/10 text-purple-600'
    },
    {
      id: 'users-roles',
      icon: Users,
      title: 'Users & Roles',
      stats: [
        { label: 'Users', value: '15' },
        { label: 'Roles', value: '5' },
        { label: 'Pending', value: '2' }
      ],
      color: 'bg-dd-success/10 text-dd-success'
    },
    {
      id: 'devices-printers',
      icon: Printer,
      title: 'Devices & Printers',
      stats: [
        { label: 'Terminals', value: '3' },
        { label: 'Printers', value: '6' },
        { label: 'Issues', value: '1' }
      ],
      color: 'bg-dd-warning/10 text-dd-warning'
    },
    {
      id: 'taxes-charges',
      icon: DollarSign,
      title: 'Taxes & Charges',
      stats: [
        { label: 'Active', value: '3' },
        { label: 'Service', value: '10%' },
        { label: 'Inclusive', value: 'Yes' }
      ],
      color: 'bg-dd-danger/10 text-dd-danger'
    }
  ];

  const systemAlerts = [
    {
      id: 1,
      type: 'error',
      title: 'Printer Offline',
      description: 'Kitchen Printer #2 has been offline for 15 minutes',
      action: 'Reconnect'
    },
    {
      id: 2,
      type: 'warning',
      title: 'KDS Disconnected',
      description: 'Bar KDS screen lost connection',
      action: 'Fix'
    },
    {
      id: 3,
      type: 'warning',
      title: 'Sync Queue Pending',
      description: '8 orders waiting to sync to cloud',
      action: 'Retry Sync'
    },
    {
      id: 4,
      type: 'info',
      title: 'Missing Tax Mapping',
      description: '3 menu items have no tax category assigned',
      action: 'Review'
    }
  ];

  const recentChanges = [
    {
      id: 1,
      time: '2m ago',
      user: 'John Doe',
      action: 'Role updated',
      entity: 'Manager → Added POS access',
      icon: Shield
    },
    {
      id: 2,
      time: '15m ago',
      user: 'Sarah Khan',
      action: 'Table added',
      entity: 'T29 in Main Hall',
      icon: Home
    },
    {
      id: 3,
      time: '1h ago',
      user: 'Admin',
      action: 'Tax rule changed',
      entity: 'VAT 5% → Applied to Beverages',
      icon: DollarSign
    },
    {
      id: 4,
      time: '2h ago',
      user: 'Michael Lee',
      action: 'Employee created',
      entity: 'Ahmed Ali - Waiter',
      icon: UserPlus
    },
    {
      id: 5,
      time: '3h ago',
      user: 'Admin',
      action: 'Printer configured',
      entity: 'Cold Kitchen → IP updated',
      icon: Printer
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="w-5 h-5 text-dd-danger" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-dd-warning" />;
      default: return <CheckCircle2 className="w-5 h-5 text-dd-info" />;
    }
  };

  const getAlertBg = (type: string) => {
    switch (type) {
      case 'error': return 'bg-dd-danger/10 border-dd-danger/20';
      case 'warning': return 'bg-dd-warning/10 border-dd-warning/20';
      default: return 'bg-dd-info/10 border-dd-info/20';
    }
  };

  return (
    <ConsoleLayout currentSection="dashboard" onNavigate={(sectionId) => setCurrentSection(sectionId)}>
      <div className="p-4 sm:p-6 space-y-6">
        {/* Row 1: Quick Setup Cards */}
        <div>
          <h2 className="text-lg text-dd-text mb-4">Quick Setup</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickSetupCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="bg-dd-card rounded-xl border border-dd-border p-5 hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => setCurrentSection(card.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                  </div>
                  
                  <h3 className="text-base text-dd-text mb-3">{card.title}</h3>
                  
                  <div className="flex items-center justify-between text-xs">
                    {card.stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-dd-muted">{stat.label}</div>
                        <div className="text-dd-text font-semibold mt-1">{stat.value}</div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-4 py-2 bg-dd-saffron hover:bg-dd-saffron-hover text-dd-navy rounded-lg transition-colors text-sm font-medium">
                    Open
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2: Health & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Alerts */}
          <div className="bg-dd-card rounded-xl border border-dd-border p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-lg text-dd-text">System Alerts</h3>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button
                  onClick={() => setAlertFilter('all')}
                  className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs transition-colors ${
                    alertFilter === 'all'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setAlertFilter('critical')}
                  className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs transition-colors ${
                    alertFilter === 'critical'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  Critical
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {systemAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${getAlertBg(alert.type)}`}
                >
                  <div className="flex items-start gap-3 max-sm:flex-wrap">
                    <div className="flex-shrink-0 mt-0.5">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
                      <h4 className="text-sm font-medium text-dd-text mb-1">
                        {alert.title}
                      </h4>
                      <p className="text-xs text-dd-muted">{alert.description}</p>
                    </div>
                    <button className="flex-shrink-0 px-3 py-1 bg-white border border-dd-border rounded-lg text-xs font-medium text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                      {alert.action}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Changes */}
          <div className="bg-dd-card rounded-xl border border-dd-border p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-lg text-dd-text">Recent Changes</h3>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button
                  onClick={() => setAuditFilter('today')}
                  className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs transition-colors ${
                    auditFilter === 'today'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  Today
                </button>
                <button
                  onClick={() => setAuditFilter('7days')}
                  className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs transition-colors ${
                    auditFilter === '7days'
                      ? 'bg-dd-saffron text-dd-navy'
                      : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                  }`}
                >
                  7 Days
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {recentChanges.map((change) => {
                const Icon = change.icon;
                return (
                  <div
                    key={change.id}
                    className="flex items-start gap-3 pb-3 border-b border-dd-border last:border-0 last:pb-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-dd-muted" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-dd-text font-medium">
                          {change.action}
                        </span>
                        <span className="text-xs text-dd-muted">{change.time}</span>
                      </div>
                      <p className="text-xs text-dd-muted">{change.entity}</p>
                      <p className="text-xs text-dd-muted mt-0.5">by {change.user}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => onNavigate('audit-log')}
              className="w-full mt-4 py-2 border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors"
            >
              View Full Audit Log
            </button>
          </div>
        </div>

        {/* Row 3: Terminal Operations Shortcuts */}
        <div>
          <h2 className="text-lg text-dd-text mb-4">Terminal Operations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Shift Management */}
            <div className="bg-dd-card rounded-xl border border-dd-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-dd-info/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-dd-info" />
                </div>
                <div>
                  <h3 className="text-base text-dd-text">Shift Management</h3>
                  <p className="text-xs text-dd-muted">Current shift status</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-dd-success/10 rounded-lg border border-dd-success/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-success font-medium">Shift Open</span>
                    <span className="text-xs text-dd-success">Morning Shift</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-dd-muted">Expected:</span>
                      <span className="text-dd-text font-medium ml-1">AED 5,240</span>
                    </div>
                    <div>
                      <span className="text-dd-muted">Counted:</span>
                      <span className="text-dd-text font-medium ml-1">AED 5,235</span>
                    </div>
                  </div>
                </div>

                <button className="w-full py-2 bg-dd-saffron hover:bg-dd-saffron-hover text-dd-navy rounded-lg transition-colors text-sm font-medium">
                  View Shift Details
                </button>
              </div>
            </div>

            {/* Approval Rules */}
            <div className="bg-dd-card rounded-xl border border-dd-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-dd-teal/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-dd-teal" />
                </div>
                <div>
                  <h3 className="text-base text-dd-text">Approval Rules</h3>
                  <p className="text-xs text-dd-muted">Security settings</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-dd-success" />
                    <span className="text-sm text-dd-text">Discount Approval</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-dd-success font-medium">Active</span>
                    <div className="w-10 h-5 bg-dd-success rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-dd-success" />
                    <span className="text-sm text-dd-text">Void Approval</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-dd-success font-medium">Active</span>
                    <div className="w-10 h-5 bg-dd-success rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('approvals')}
                  className="w-full py-2 border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors"
                >
                  Configure Rules
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ConsoleLayout>
  );
}