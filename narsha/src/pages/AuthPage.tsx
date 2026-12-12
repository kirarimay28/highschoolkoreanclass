import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signUp } from '../services/authService';
import { APP_NAME, APP_TAGLINE } from '../config/app';

type Mode = 'login' | 'signup';

const input = 'w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-brand-500';

export default function AuthPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState({ loginId: '', password: '', name: '', studentNo: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  if (user) return <Navigate to={user.status === 'approved' ? '/' : '/pending'} replace />;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      if (mode === 'signup') {
        if (!form.loginId || !form.password || !form.name || !form.studentNo) throw new Error('모든 칸을 입력해 주세요.');
        await signUp(form);
        setMode('login');
        setNotice('가입 신청이 완료됐어요. 총괄 승인 후 이용할 수 있습니다.');
        return;
      }
      const u = await signIn(form.loginId, form.password);
      navigate(u.status === 'approved' ? '/' : '/pending', { replace: true });
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-brand-600">{APP_NAME}</h1>
          <p className="mt-1 text-slate-500">{APP_TAGLINE}</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm font-medium">
            {(['login', 'signup'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setError(''); }}
                className={`rounded-md py-2 ${mode === m ? 'bg-white shadow-sm' : 'text-slate-500'}`}
              >
                {m === 'login' ? '로그인' : '회원가입'}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === 'signup' && (
              <>
                <input className={input} placeholder="이름" value={form.name} onChange={set('name')} />
                <input className={input} placeholder="학번" value={form.studentNo} onChange={set('studentNo')} />
              </>
            )}
            <input className={input} placeholder="아이디" value={form.loginId} onChange={set('loginId')} autoComplete="username" />
            <input
              className={input}
              type="password"
              placeholder="비밀번호"
              value={form.password}
              onChange={set('password')}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            {notice && <p className="text-sm text-brand-600">{notice}</p>}
            <button className="w-full rounded-lg bg-brand-600 py-2.5 font-semibold text-white hover:bg-brand-700">
              {mode === 'login' ? '로그인' : '가입 신청'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
