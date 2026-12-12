import { Link } from 'react-router-dom';
import { CATEGORIES } from '../config/catalog';

export default function HomePage() {
  return (
    <>
      <h2 className="mb-4 text-lg font-bold">어떤 족보를 찾으세요?</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to={`/c/${c.id}`}
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-2xl font-bold text-brand-600">{c.label}</div>
            <div className="mt-1 text-sm text-slate-500">{c.description}</div>
            <div className="mt-4 text-xs text-slate-400">
              {c.professors.length ? `교수님 ${c.professors.length}분` : '준비 중'}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
