import Link from 'next/link';
import { ReactNode } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export default function Button({
  href,
  children,
  variant = 'primary',
}: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:opacity-90'
      : 'border border-slate-300 text-slate-900 hover:bg-slate-50';

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition ${styles}`}
    >
      {children}
    </Link>
  );
}