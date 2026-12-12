// 나르샤 분류 체계: 구분(전공/교직/교양) → 교수님 → (이후) 과목·족보
// 교수님 추가·삭제·순서 변경은 이 파일만 고치면 됩니다.

export type CategoryId = 'major' | 'teaching' | 'liberal';

export interface Professor {
  id: string;
  name: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  professors: Professor[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'major',
    label: '전공',
    description: '전공 과목 족보',
    professors: [
      { id: 'kim-hyeyoung', name: '김혜영' },
      { id: 'jo-heejeong', name: '조희정' },
      { id: 'jang-gyeonghyeon', name: '장경현' },
      { id: 'lee-jaegi', name: '이재기' },
      { id: 'seok-juyeon', name: '석주연' },
    ],
  },
  {
    id: 'teaching',
    label: '교직',
    description: '교직 과목 족보',
    professors: [
      { id: 'na-janghham', name: '나장함' },
      { id: 'go-hwajeong', name: '고화정' },
      { id: 'kim-minseong', name: '김민성' },
      { id: 'lee-hyeongnam', name: '이형남' },
      { id: 'kim-yeongil', name: '김영일' },
    ],
  },
  {
    id: 'liberal',
    label: '교양',
    description: '교양 과목 족보',
    professors: [], // TODO: 교양 교수님(또는 과목) 목록 정하기
  },
];

export const getCategory = (id: string | undefined) => CATEGORIES.find((c) => c.id === id);

export const getProfessor = (categoryId: string | undefined, professorId: string | undefined) =>
  getCategory(categoryId)?.professors.find((p) => p.id === professorId);
