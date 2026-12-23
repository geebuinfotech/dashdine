import { lazy, Suspense, useState, type ComponentType } from 'react';
import DashDineLogin from '@/features/auth/DashDineLogin';
import { AuthProvider, useAuth } from '@/features/auth/AuthContext';
import HomeDashboard from '@/features/dashboard/HomeDashboard';

type ModuleScreen = ComponentType<{ onBack: () => void }>;

// Each module is its own bundle, downloaded the first time it is opened.
const moduleScreens: Record<string, ModuleScreen> = {
  pos: lazy(() => import('@/features/servepos/ServePos')),
  kitchen: lazy(() => import('@/features/kitchview/KitchView')),
  inventory: lazy(() => import('@/features/stockiq/StockIQ')),
  menu: lazy(() => import('@/features/menucraft/MenuCraftStudio')),
  online: lazy(() =>
    import('@/features/customer-app/DashDineCustomerApp').then((m) => ({ default: m.DashDineCustomerApp })),
  ),
  purchasing: lazy(() => import('@/features/vendorloop/VendorLoop')),
  billing: lazy(() => import('@/features/billpro/BillPro')),
  hr: lazy(() => import('@/features/staffsuite/StaffSuite')),
  crm: lazy(() => import('@/features/dineconnect/DineConnect')),
  analytics: lazy(() => import('@/features/insightx/InsightX')),
  accounting: lazy(() => import('@/features/ledgerone/LedgerOne')),
  multibranch: lazy(() => import('@/features/commandhub/CommandHub')),
  production: lazy(() => import('@/features/preplab/PrepLab')),
  assets: lazy(() => import('@/features/capexone/CapexOne')),
  budgeting: lazy(() => import('@/features/planforge/PlanForge')),
  feedback: lazy(() => import('@/features/pulse/DashDinePulse')),
  waiter: lazy(() => import('@/features/waitergo/WaiterGo').then((m) => ({ default: m.WaiterGo }))),
};

function LoadingScreen() {
  return (
    <div role="status" className="flex h-dvh w-full flex-col items-center justify-center gap-4 bg-dd-bg">
      <div className="size-12 animate-spin rounded-full border-4 border-dd-saffron border-t-transparent" />
      <p className="text-dd-muted">Loading…</p>
    </div>
  );
}

function AuthenticatedApp() {
  const { user, loading } = useAuth();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  if (loading) return <LoadingScreen />;
  if (!user) return <DashDineLogin />;

  const Screen = selectedModule ? moduleScreens[selectedModule] : undefined;
  if (!Screen) {
    return <HomeDashboard selectedModule={selectedModule} onSelectModule={setSelectedModule} />;
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Screen onBack={() => setSelectedModule(null)} />
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}
