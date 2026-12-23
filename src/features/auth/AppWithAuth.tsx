import { AuthProvider } from './AuthContext';
import { AuthSetup } from './AuthSetup';
import ProtectedApp from './ProtectedApp';

export default function AppWithAuth() {
  return (
    <AuthSetup>
      <AuthProvider>
        <ProtectedApp />
      </AuthProvider>
    </AuthSetup>
  );
}