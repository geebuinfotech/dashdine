import { DEMO_ADMIN, DEMO_POS } from './demoAccounts';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, clearToken, getToken, replaceToken, setToken, SESSION_EXPIRED_EVENT } from '@/lib/api/client';
import { IDLE_TIMEOUT_MS } from './sessionConfig';
import { useSessionTimeout } from './useSessionTimeout';
import { SessionTimeoutDialog } from './SessionTimeoutDialog';

type Role = 'admin' | 'staff';

/** The signed-in user. Shape kept close to the old Supabase user so screens keep working. */
export interface AuthUser {
  id: string;
  email: string;
  user_metadata: { name: string; role: Role; pin?: string };
}

/** What the backend returns for a user (see dashdine-backend UserResponse). */
interface BackendUser {
  id: number;
  email: string;
  name: string;
  role: Role;
}

interface TokenResponse {
  token: string;
  expiresAt: string;
  user: BackendUser;
}

interface AuthContextType {
  user: AuthUser | null;
  session: { token: string } | null;
  loading: boolean;
  signIn: (email: string, password: string, mode: 'console' | 'pos', remember: boolean) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  userRole: Role | null;
  /** Why the user was signed out automatically (expired token, inactivity), shown on the login page. */
  sessionNotice: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function toAuthUser(u: BackendUser): AuthUser {
  return { id: String(u.id), email: u.email, user_metadata: { name: u.name, role: u.role } };
}

function rememberLogin(mode: 'console' | 'pos', remember: boolean) {
  if (remember) localStorage.setItem('dashdine_remember', 'true');
  else localStorage.removeItem('dashdine_remember');
  localStorage.setItem('dashdine_login_mode', mode);
}

function forgetLogin() {
  clearToken();
  localStorage.removeItem('dashdine_login_mode');
  localStorage.removeItem('dashdine_remember');
  localStorage.removeItem('dashdine_dev_user');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<{ token: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  const userRole = user?.user_metadata.role ?? null;

  /** Sign out because of something other than the user clicking "Sign out". */
  const endSession = useCallback((notice: string) => {
    forgetLogin();
    setSession(null);
    setUser(null);
    setSessionNotice(notice);
  }, []);

  // The server said our token is no longer valid.
  useEffect(() => {
    const onExpired = () => endSession('Your session has expired. Please sign in again.');
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  }, [endSession]);

  useEffect(() => {
    // Demo accounts (no server) first.
    const devUser = localStorage.getItem('dashdine_dev_user');
    if (devUser) {
      try {
        setUser(JSON.parse(devUser));
        setLoading(false);
        return;
      } catch {
        localStorage.removeItem('dashdine_dev_user');
      }
    }

    // A saved token: renew it, which also tells us who it belongs to.
    // An expired or invalid token is rejected (401) and handled by the expiry listener above.
    if (!getToken()) {
      setLoading(false);
      return;
    }
    api<TokenResponse>('/api/auth/refresh', { method: 'POST' })
      .then((res) => {
        replaceToken(res.token);
        setSession({ token: res.token });
        setUser(toAuthUser(res.user));
      })
      .catch(() => {
        /* 401 is handled by the expiry listener; a network error keeps the token so a reload can retry */
      })
      .finally(() => setLoading(false));
  }, []);

  const renewToken = useCallback(() => {
    api<TokenResponse>('/api/auth/refresh', { method: 'POST' })
      .then((res) => {
        replaceToken(res.token);
        setSession({ token: res.token });
      })
      .catch(() => {
        /* 401 signs out via the expiry listener; other errors retry at the next interval */
      });
  }, []);

  const signIn = async (email: string, password: string, mode: 'console' | 'pos', remember: boolean) => {
    setSessionNotice(null);

    // DEV MODE: demo credentials never reach the server.
    const demo =
      email === DEMO_ADMIN.email && password === DEMO_ADMIN.password
        ? { id: 'dev-admin-user', email: DEMO_ADMIN.email, user_metadata: { name: 'Admin User', role: 'admin' as Role } }
        : email === DEMO_POS.email && password === DEMO_POS.password
          ? { id: 'dev-pos-user', email: DEMO_POS.email, user_metadata: { name: 'POS Staff', role: 'staff' as Role, pin: '1234' } }
          : null;
    if (demo) {
      clearToken();
      setUser(demo);
      rememberLogin(mode, remember);
      localStorage.setItem('dashdine_dev_user', JSON.stringify(demo));
      return { error: null };
    }

    try {
      const res = await api<TokenResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setToken(res.token, remember);
      localStorage.removeItem('dashdine_dev_user');
      rememberLogin(mode, remember);
      setSession({ token: res.token });
      setUser(toAuthUser(res.user));
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    forgetLogin();
    setSession(null);
    setUser(null);
    setSessionNotice(null);
  };

  // Sign out after a period of inactivity, and keep the token fresh while the user is active.
  const { secondsLeft, stay } = useSessionTimeout({
    enabled: user !== null,
    onTimeout: () => endSession(`You were signed out after ${IDLE_TIMEOUT_MS / 60000} minutes of inactivity.`),
    onRenew: session ? renewToken : undefined,
  });

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signOut, userRole, sessionNotice }}>
      {children}
      <SessionTimeoutDialog secondsLeft={secondsLeft} onStay={stay} onSignOut={signOut} />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
