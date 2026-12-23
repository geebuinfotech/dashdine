import { DEMO_ADMIN, DEMO_POS } from './demoAccounts';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string, mode: 'console' | 'pos', remember: boolean) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  userRole: 'admin' | 'staff' | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<'admin' | 'staff' | null>(null);

  useEffect(() => {
    // Check for dev mode user first
    const devUser = localStorage.getItem('dashdine_dev_user');
    if (devUser) {
      try {
        const parsedUser = JSON.parse(devUser);
        setUser(parsedUser);
        setUserRole(parsedUser.user_metadata?.role || 'admin');
        setLoading(false);
        return;
      } catch (e) {
        console.log('Failed to parse dev user, clearing localStorage');
        localStorage.removeItem('dashdine_dev_user');
      }
    }
    
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      // Get user role from metadata
      if (session?.user) {
        const role = session.user.user_metadata?.role || 'staff';
        setUserRole(role);
      }
      
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      // Get user role from metadata
      if (session?.user) {
        const role = session.user.user_metadata?.role || 'staff';
        setUserRole(role);
      } else {
        setUserRole(null);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string, mode: 'console' | 'pos', remember: boolean) => {
    try {
      // DEV MODE: Bypass Supabase auth for demo credentials
      if (email === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
        console.log('✅ Dev mode: Using demo admin credentials');
        
        // Create mock session
        const mockUser = {
          id: 'dev-admin-user',
          email: 'admin@dashdine.app',
          user_metadata: { name: 'Admin User', role: 'admin' },
          app_metadata: {},
          aud: 'authenticated',
          created_at: new Date().toISOString(),
        } as User;
        
        setUser(mockUser);
        setUserRole('admin');
        
        // Store login mode
        if (remember) {
          localStorage.setItem('dashdine_remember', 'true');
        } else {
          localStorage.removeItem('dashdine_remember');
        }
        localStorage.setItem('dashdine_login_mode', mode);
        localStorage.setItem('dashdine_dev_user', JSON.stringify(mockUser));
        
        return { error: null };
      }
      
      // DEV MODE: POS Staff credentials
      if (email === DEMO_POS.email && password === DEMO_POS.password) {
        console.log('✅ Dev mode: Using demo POS staff credentials');
        
        // Create mock POS user session
        const mockUser = {
          id: 'dev-pos-user',
          email: 'pos@dashdine.app',
          user_metadata: { name: 'POS Staff', role: 'staff', pin: '1234' },
          app_metadata: {},
          aud: 'authenticated',
          created_at: new Date().toISOString(),
        } as User;
        
        setUser(mockUser);
        setUserRole('staff');
        
        // Store login mode
        if (remember) {
          localStorage.setItem('dashdine_remember', 'true');
        } else {
          localStorage.removeItem('dashdine_remember');
        }
        localStorage.setItem('dashdine_login_mode', mode);
        localStorage.setItem('dashdine_dev_user', JSON.stringify(mockUser));
        
        return { error: null };
      }
      
      // Try actual Supabase authentication
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('❌ Supabase sign in error:', error);
        return { error };
      }

      // Store login mode in localStorage
      if (remember) {
        localStorage.setItem('dashdine_remember', 'true');
      } else {
        localStorage.removeItem('dashdine_remember');
      }
      
      localStorage.setItem('dashdine_login_mode', mode);
      localStorage.removeItem('dashdine_dev_user'); // Clear dev mode if using real auth
      
      // Get user role
      if (data.user) {
        const role = data.user.user_metadata?.role || 'staff';
        setUserRole(role);
      }

      return { error: null };
    } catch (error) {
      console.error('❌ Sign in exception:', error);
      return { error };
    }
  };

  const signOut = async () => {
    console.log('🔴 Signing out...');
    await supabase.auth.signOut();
    localStorage.removeItem('dashdine_login_mode');
    localStorage.removeItem('dashdine_remember');
    localStorage.removeItem('dashdine_dev_user');
    setUser(null); // Clear user state
    setUserRole(null);
    console.log('✅ Sign out complete');
  };

  const value = {
    user,
    session,
    loading,
    signIn,
    signOut,
    userRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}