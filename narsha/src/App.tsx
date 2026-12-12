import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import type { ReactNode } from 'react';
import AuthPage from './pages/AuthPage';
import PendingPage from './pages/PendingPage';
import HomePage from './pages/HomePage';
import ProfessorListPage from './pages/ProfessorListPage';
import ProfessorPage from './pages/ProfessorPage';
import AdminPage from './pages/AdminPage';
import Layout from './components/Layout';

// 접근 규칙: 비로그인 → /login, 승인 전 → /pending, 승인 후 → 앱 사용, 총괄만 /admin
function Guard({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.status !== 'approved') return <Navigate to="/pending" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />;
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/pending" element={<PendingPage />} />
      <Route path="/" element={<Guard><HomePage /></Guard>} />
      <Route path="/c/:categoryId" element={<Guard><ProfessorListPage /></Guard>} />
      <Route path="/c/:categoryId/:professorId" element={<Guard><ProfessorPage /></Guard>} />
      <Route path="/admin" element={<Guard admin><AdminPage /></Guard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
