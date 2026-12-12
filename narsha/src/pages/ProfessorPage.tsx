import { Navigate, useParams } from 'react-router-dom';
import { getCategory, getProfessor } from '../config/catalog';
import BackLink from '../components/BackLink';

// 교수님별 족보(문제은행) 화면 — 다음 단계에서 채울 자리
export default function ProfessorPage() {
  const { categoryId, professorId } = useParams();
  const category = getCategory(categoryId);
  const professor = getProfessor(categoryId, professorId);
  if (!category || !professor) return <Navigate to="/" replace />;

  return (
    <>
      <BackLink to={`/c/${category.id}`} label={`${category.label} 교수님 목록`} />
      <h2 className="text-lg font-bold">{professor.name} 교수님</h2>
      <p className="mb-4 text-sm text-slate-500">{category.label}</p>
      <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center text-slate-400">
        족보 문제은행 준비 중
        <div className="mt-2 text-xs">과목 · 연도/학기 · 문제 목록이 여기에 들어갑니다</div>
      </div>
    </>
  );
}
