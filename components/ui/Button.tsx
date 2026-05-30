import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  showArrow?: boolean;
};

export default function Button({ href, children, variant = 'primary', showArrow = false }: Props) {
  const cls = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}
