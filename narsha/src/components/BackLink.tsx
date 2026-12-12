import { Link } from 'react-router-dom';

export default function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="mb-4 inline-block text-sm text-slate-500 hover:text-slate-800">
      ← {label}
    </Link>
  );
}
