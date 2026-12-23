import { useState } from 'react';
import {
  Bell,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  DollarSign,
  LayoutDashboard,
  LogOut,
  Search,
  ShoppingBag,
  Store,
  User,
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { useAuth } from '@/features/auth/AuthContext';
import ModuleComingSoon from './ModuleComingSoon';
import { modules } from './modules';

const stats = [
  { label: "Today's Revenue", value: '$12,450', change: '+12.5%', icon: DollarSign, color: 'text-dd-success bg-dd-success/10' },
  { label: 'Orders Today', value: '156', change: '+8.2%', icon: ShoppingBag, color: 'text-dd-info bg-dd-info/10' },
  { label: 'Active Tables', value: '18/32', change: '56% occupied', icon: Store, color: 'text-dd-saffron-hover bg-dd-saffron/10' },
  { label: 'Avg Wait Time', value: '12 min', change: '-3 min', icon: Clock, color: 'text-dd-teal bg-dd-teal/10' },
];

const quickAccessIds = ['pos', 'kitchen', 'inventory', 'menu', 'online'];

const categories = [
  { id: 'core', label: 'Core Modules' },
  { id: 'addon', label: 'Add-on Suites' },
] as const;

interface HomeDashboardProps {
  /** Set when a module without screens is open. */
  selectedModule: string | null;
  onSelectModule: (id: string | null) => void;
}

export default function HomeDashboard({ selectedModule, onSelectModule }: HomeDashboardProps) {
  const { signOut, user, userRole } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'core' | 'addon'>('core');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();
  const visibleModules = modules.filter((m) =>
    search
      ? `${m.name} ${m.subBrand} ${m.description}`.toLowerCase().includes(search)
      : m.category === activeTab,
  );
  const comingSoon = modules.find((m) => m.id === selectedModule);
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // The collapsed state only applies to the desktop column, never the drawer.
  const labelClass = collapsed ? 'lg:hidden' : '';

  return (
    <div className="flex h-dvh w-full flex-col bg-dd-bg lg:flex-row">
      <AppSidebar title="DashDine" activeKey={selectedModule} className={collapsed ? 'lg:w-20' : 'lg:w-64'}>
        <div className="border-b border-dd-border p-5">
          <p className={`text-2xl font-bold tracking-tight ${labelClass}`}>
            <span className="text-dd-navy">Dash</span>
            <span className="text-dd-saffron">Dine</span>
          </p>
          <p className={`text-xs text-dd-muted ${labelClass}`}>F&B Management Suite</p>
          {collapsed && (
            <p className="hidden text-center text-xl font-bold lg:block">
              <span className="text-dd-navy">D</span>
              <span className="text-dd-saffron">D</span>
            </p>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          <button
            onClick={() => onSelectModule(null)}
            title="Dashboard"
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 ${
              selectedModule === null
                ? 'bg-dd-saffron font-semibold text-dd-navy'
                : 'text-dd-text hover:bg-gray-100'
            }`}
          >
            <LayoutDashboard className="size-5 flex-shrink-0" />
            <span className={labelClass}>Dashboard</span>
          </button>

          <p className={`px-4 pb-1 pt-5 text-xs font-semibold text-dd-muted ${labelClass}`}>Quick access</p>
          {modules
            .filter((m) => quickAccessIds.includes(m.id))
            .map((module) => (
              <button
                key={module.id}
                onClick={() => onSelectModule(module.id)}
                title={module.name}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-dd-text hover:bg-gray-100"
              >
                <module.icon className="size-5 flex-shrink-0 text-dd-muted" />
                <span className={`truncate text-sm ${labelClass}`}>{module.name}</span>
              </button>
            ))}
        </nav>

        <div className="hidden border-t border-dd-border p-3 lg:block">
          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-dd-muted hover:bg-gray-100"
          >
            {collapsed ? <ChevronsRight className="size-5" /> : <ChevronsLeft className="size-5" />}
            <span className={labelClass}>Collapse menu</span>
          </button>
        </div>
      </AppSidebar>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex flex-shrink-0 items-center gap-3 border-b border-dd-border bg-white px-4 py-3 lg:px-8">
          <div className="relative min-w-0 max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dd-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules"
              aria-label="Search modules"
              className="w-full rounded-xl border border-dd-border bg-dd-bg py-2 pl-10 pr-3 text-dd-text placeholder:text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <button aria-label="Notifications" className="relative flex size-10 items-center justify-center rounded-xl hover:bg-gray-100">
              <Bell className="size-5 text-dd-muted" />
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-dd-danger" />
            </button>

            <div className="relative flex items-center gap-3">
              <div className="hidden text-right md:block">
                <p className="text-sm text-dd-text">{user?.email || 'Admin User'}</p>
                <p className="text-xs capitalize text-dd-muted">{userRole || 'Main Branch'}</p>
              </div>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                aria-label="Account menu"
                aria-expanded={showUserMenu}
                className="flex size-10 items-center justify-center rounded-full bg-dd-navy text-white hover:bg-dd-navy-hover"
              >
                <User className="size-5" />
              </button>

              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-full z-20 mt-2 w-60 rounded-xl border border-dd-border bg-white shadow-lg">
                    <div className="border-b border-dd-border p-3">
                      <p className="truncate text-sm font-medium text-dd-text">{user?.email}</p>
                      <p className="text-xs capitalize text-dd-muted">{userRole} role</p>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={() => signOut()}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-dd-danger hover:bg-red-50"
                      >
                        <LogOut className="size-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto">
          {comingSoon ? (
            <ModuleComingSoon module={comingSoon} onBack={() => onSelectModule(null)} />
          ) : (
            <div className="mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-dd-text sm:text-3xl">Welcome to DashDine</h1>
                  <p className="text-dd-muted">Your complete F&B management platform</p>
                </div>
                <p className="text-sm text-dd-muted">{today}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-dd-border bg-white p-4 sm:p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className={`flex size-10 items-center justify-center rounded-xl ${stat.color}`}>
                        <stat.icon className="size-5" />
                      </span>
                      <span className="text-xs font-medium text-dd-muted sm:text-sm">{stat.change}</span>
                    </div>
                    <p className="text-xl font-semibold tabular-nums text-dd-text sm:text-2xl">{stat.value}</p>
                    <p className="text-sm text-dd-muted">{stat.label}</p>
                  </div>
                ))}
              </div>

              <section>
                {search ? (
                  <h2 className="mb-5 text-lg font-semibold text-dd-text">
                    {visibleModules.length} {visibleModules.length === 1 ? 'module matches' : 'modules match'} "{query.trim()}"
                  </h2>
                ) : (
                  <div className="mb-5 flex gap-2 overflow-x-auto border-b border-dd-border">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setActiveTab(category.id)}
                        className={`-mb-px flex-shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium sm:text-base ${
                          activeTab === category.id
                            ? 'border-dd-saffron text-dd-text'
                            : 'border-transparent text-dd-muted hover:text-dd-text'
                        }`}
                      >
                        {category.label} ({modules.filter((m) => m.category === category.id).length})
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
                  {visibleModules.map((module) => (
                    <button
                      key={module.id}
                      onClick={() => onSelectModule(module.id)}
                      className="flex items-start gap-4 rounded-2xl border border-dd-border bg-white p-4 text-left transition-[border-color,box-shadow] hover:border-dd-saffron hover:shadow-md sm:p-5"
                    >
                      <span className={`flex size-12 flex-shrink-0 items-center justify-center rounded-xl ${module.iconColor}`}>
                        <module.icon className="size-6 text-white" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-dd-text">{module.name}</span>
                        <span className="block text-sm font-medium text-dd-saffron-hover">{module.subBrand}</span>
                        <span className="mt-1 block text-sm font-normal text-dd-muted">{module.description}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
