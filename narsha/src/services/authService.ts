// 회원 데이터 접근 계층.
// 지금은 이 브라우저의 localStorage 에만 저장합니다 (뼈대 단계).
// 실제 서버(Supabase 등)로 바꿀 때는 이 파일의 함수 구현만 교체하면 화면은 그대로 동작합니다.
import { ADMIN_SEED } from '../config/app';

export type UserStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'admin' | 'member';

export interface User {
  id: string;
  loginId: string;
  name: string;
  studentNo: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

interface StoredUser extends User {
  password: string; // mock 전용. 실제 서버에서는 절대 평문 저장하지 않음
}

const USERS_KEY = 'narsha:users';
const SESSION_KEY = 'narsha:session';

function load(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY);
  let users: StoredUser[] = raw ? JSON.parse(raw) : [];
  if (!users.some((u) => u.role === 'admin')) {
    users = [
      {
        id: crypto.randomUUID(),
        loginId: ADMIN_SEED.loginId,
        password: ADMIN_SEED.password,
        name: ADMIN_SEED.name,
        studentNo: '-',
        role: 'admin',
        status: 'approved',
        createdAt: new Date().toISOString(),
      },
      ...users,
    ];
    save(users);
  }
  return users;
}

function save(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

const strip = ({ password: _pw, ...u }: StoredUser): User => u;

export interface SignUpInput {
  loginId: string;
  password: string;
  name: string;
  studentNo: string;
}

export async function signUp(input: SignUpInput): Promise<User> {
  const users = load();
  if (users.some((u) => u.loginId === input.loginId)) throw new Error('이미 사용 중인 아이디입니다.');
  const user: StoredUser = {
    ...input,
    id: crypto.randomUUID(),
    role: 'member',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  save([...users, user]);
  return strip(user);
}

export async function signIn(loginId: string, password: string): Promise<User> {
  const user = load().find((u) => u.loginId === loginId && u.password === password);
  if (!user) throw new Error('아이디 또는 비밀번호가 맞지 않습니다.');
  localStorage.setItem(SESSION_KEY, user.id);
  return strip(user);
}

export async function signOut() {
  localStorage.removeItem(SESSION_KEY);
}

export async function getCurrentUser(): Promise<User | null> {
  const id = localStorage.getItem(SESSION_KEY);
  const user = id ? load().find((u) => u.id === id) : undefined;
  return user ? strip(user) : null;
}

// ── 총괄 전용 ──
export async function listUsers(): Promise<User[]> {
  return load().filter((u) => u.role !== 'admin').map(strip);
}

export async function setUserStatus(userId: string, status: UserStatus) {
  save(load().map((u) => (u.id === userId ? { ...u, status } : u)));
}
