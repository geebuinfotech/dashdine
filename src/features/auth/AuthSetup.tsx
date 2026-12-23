import { useEffect, useState } from 'react';
import { projectId, publicAnonKey } from '@/lib/supabase/info';

export function AuthSetup({ children }: { children: React.ReactNode }) {
  const [setupComplete, setSetupComplete] = useState(false);
  const [setupError, setSetupError] = useState<string | null>(null);

  useEffect(() => {
    const setupUsers = async () => {
      // Check if setup has already been done
      const setupDone = localStorage.getItem('dashdine_auth_setup');
      if (setupDone === 'complete') {
        setSetupComplete(true);
        return;
      }

      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-38938539/setup-users`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          console.log('✅ DashDine users setup complete:', data);
          localStorage.setItem('dashdine_auth_setup', 'complete');
          setSetupComplete(true);
        } else {
          console.log('⚠️ User setup failed:', data);
          setSetupError(data.error || 'Setup failed');
          // Still allow login attempts even if setup fails (users might already exist)
          setSetupComplete(true);
        }
      } catch (error) {
        console.log('⚠️ User setup error:', error);
        setSetupError('Network error during setup');
        // Still allow login attempts
        setSetupComplete(true);
      }
    };

    setupUsers();
  }, []);

  if (!setupComplete) {
    return (
      <div className="min-h-dvh w-full flex items-center justify-center bg-gradient-to-br from-dd-navy via-dd-navy to-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-dd-saffron/30 border-t-dd-saffron rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-lg font-medium">Setting up DashDine...</p>
          <p className="text-gray-400 text-sm mt-2">Initializing authentication system</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}