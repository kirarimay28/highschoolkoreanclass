import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import { APP_NAME, APP_TAGLINE } from '../config/app';

export default function Layout({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-brand-600">{APP_NAME}</span>
            <span className="text-xs text-slate-500">{APP_TAGLINE}</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            {user?.role === 'admin' && (
              <Link to="/admin" className="rounded-md bg-brand-50 px-2 py-1 font-medium text-brand-700">
                가입 승인
              </Link>
            )}
            <span className="text-slate-600">{user?.name}</span>
            <button onClick={signOut} className="text-slate-400 hover:text-slate-700">
              로그아웃
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </div>
  );
}
