import { Link, Navigate, useParams } from 'react-router-dom';
import { getCategory } from '../config/catalog';
import BackLink from '../components/BackLink';

export default function ProfessorListPage() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);
  if (!category) return <Navigate to="/" replace />;

  return (
    <>
      <BackLink to="/" label="처음으로" />
      <h2 className="mb-4 text-lg font-bold">{category.label} · 교수님 선택</h2>
      {category.professors.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-slate-400 shadow-sm">아직 준비 중이에요.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {category.professors.map((p) => (
            <Link
              key={p.id}
              to={`/c/${category.id}/${p.id}`}
              className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="text-lg font-semibold">{p.name}</div>
              <div className="text-sm text-slate-500">교수님</div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
