# 나르샤 — 족보 문제은행

승인된 회원만 쓰는 족보 문제은행입니다. (1단계: 뼈대)
React + Vite + TypeScript + Tailwind · 지금은 서버 없이 localStorage 로 동작합니다.

```bash
cd narsha
npm install
npm run dev
```

## 흐름

1. 로그인 / 회원가입 (이름·학번·아이디·비밀번호)
2. 가입하면 **승인 대기** → 총괄이 [가입 승인] 화면에서 승인해야 이용 가능
3. 전공 / 교직 / 교양 선택 → 교수님 선택 → 교수님별 족보 (준비 중)

총괄 계정(mock): `admin` / `narsha-admin` — `src/config/app.ts`

## 고칠 곳

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 전공·교직·교양, 교수님 목록 | `src/config/catalog.ts` |
| 앱 이름, 총괄 계정 | `src/config/app.ts` |
| 회원 저장 방식 (→ 서버 연결) | `src/services/authService.ts` |
| 접근 규칙 (승인 전 차단, 총괄 전용) | `src/App.tsx` |
