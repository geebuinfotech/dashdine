import { useAuth } from './AuthContext';
import DashDineLogin from './DashDineLogin';
import App from '@/app/App';

export default function ProtectedApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-dvh w-full bg-dd-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-dd-saffron border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-dd-text text-lg">Loading DashDine...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <DashDineLogin />;
  }

  return <App />;
}