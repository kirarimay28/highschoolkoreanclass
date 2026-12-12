import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import * as auth from '../services/authService';
import type { User } from '../services/authService';

interface AuthState {
  user: User | null;
  loading: boolean;
  signIn: (loginId: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setUser(await auth.getCurrentUser());
  }, []);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [refresh]);

  const value: AuthState = {
    user,
    loading,
    refresh,
    signIn: async (id, pw) => {
      const u = await auth.signIn(id, pw);
      setUser(u);
      return u;
    },
    signOut: async () => {
      await auth.signOut();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
