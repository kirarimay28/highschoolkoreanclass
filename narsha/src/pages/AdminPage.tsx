import { useEffect, useState } from 'react';
import { listUsers, setUserStatus, type User, type UserStatus } from '../services/authService';

const TABS: { id: UserStatus; label: string }[] = [
  { id: 'pending', label: '승인 대기' },
  { id: 'approved', label: '승인됨' },
  { id: 'rejected', label: '거절됨' },
];

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [tab, setTab] = useState<UserStatus>('pending');

  const reload = () => listUsers().then(setUsers);
  useEffect(() => { reload(); }, []);

  const change = async (id: string, status: UserStatus) => {
    await setUserStatus(id, status);
    reload();
  };

  const shown = users.filter((u) => u.status === tab);

  return (
    <>
      <h2 className="mb-4 text-lg font-bold">가입 승인 관리</h2>
      <div className="mb-4 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3 py-1.5 text-sm ${tab === t.id ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 shadow-sm'}`}
          >
            {t.label} {users.filter((u) => u.status === t.id).length}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-slate-400 shadow-sm">해당하는 회원이 없어요.</p>
      ) : (
        <ul className="divide-y rounded-2xl bg-white shadow-sm">
          {shown.map((u) => (
            <li key={u.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <div className="font-medium">{u.name} <span className="text-sm text-slate-400">({u.studentNo})</span></div>
                <div className="text-xs text-slate-400">@{u.loginId} · {new Date(u.createdAt).toLocaleDateString('ko-KR')} 가입</div>
              </div>
              <div className="flex gap-2 text-sm">
                {u.status !== 'approved' && (
                  <button onClick={() => change(u.id, 'approved')} className="rounded-md bg-brand-600 px-3 py-1.5 text-white">승인</button>
                )}
                {u.status !== 'rejected' && (
                  <button onClick={() => change(u.id, 'rejected')} className="rounded-md border px-3 py-1.5 text-slate-600">
                    {u.status === 'approved' ? '승인 취소' : '거절'}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
