import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PendingPage() {
  const { user, loading, signOut, refresh } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.status === 'approved') return <Navigate to="/" replace />;

  const rejected = user.status === 'rejected';
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="text-4xl">{rejected ? '🚫' : '⏳'}</div>
        <h2 className="mt-4 text-lg font-bold">{rejected ? '가입이 거절되었어요' : '승인 대기 중이에요'}</h2>
        <p className="mt-2 text-sm text-slate-500">
          {rejected
            ? '자세한 내용은 총괄에게 문의해 주세요.'
            : `${user.name}님의 가입 신청을 총괄이 확인하고 있어요. 승인되면 바로 이용할 수 있습니다.`}
        </p>
        <div className="mt-6 flex gap-2">
          {!rejected && (
            <button onClick={refresh} className="flex-1 rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white">
              승인 확인
            </button>
          )}
          <button onClick={signOut} className="flex-1 rounded-lg border py-2 text-sm text-slate-600">
            로그아웃
          </button>
        </div>
      </div>
    </div>
  );
}
