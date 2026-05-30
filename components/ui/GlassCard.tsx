import type { ReactNode } from 'react';

export default function GlassCard({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass-card p-8 transition-all duration-300 hover:border-accent-mint/40 hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}
