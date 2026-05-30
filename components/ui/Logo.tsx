'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

type Props = {
  size?: number;
  withWordmark?: boolean;
  href?: string;
  className?: string;
};

export default function Logo({ size = 28, withWordmark = true, href = '/', className = '' }: Props) {
  const mark = (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
        <defs>
          <linearGradient id="blinkGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0052FF" />
            <stop offset="1" stopColor="#00F2FE" />
          </linearGradient>
        </defs>
        {/* orbit ring */}
        <motion.circle
          cx="16"
          cy="16"
          r="11"
          stroke="url(#blinkGrad)"
          strokeWidth="1.4"
          strokeDasharray="3 6"
          strokeLinecap="round"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '16px 16px' }}
          opacity={0.55}
        />
        {/* core spark */}
        <motion.path
          d="M16 7 L18.4 13.6 L25 16 L18.4 18.4 L16 25 L13.6 18.4 L7 16 L13.6 13.6 Z"
          fill="url(#blinkGrad)"
          animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '16px 16px' }}
        />
      </svg>
      <span
        aria-hidden
        className="absolute inset-0 rounded-full blur-md"
        style={{ background: 'radial-gradient(circle, rgba(0,242,254,0.45), transparent 70%)' }}
      />
    </span>
  );

  const content = (
    <span className={`inline-flex items-center gap-2.5 font-display font-extrabold tracking-tight ${className}`}>
      {mark}
      {withWordmark && (
        <span className="text-lg leading-none">
          <span className="bg-gradient-to-r from-accent-blue to-accent-mint bg-clip-text text-transparent">
            Blink
          </span>
          <span className="text-white">Sites</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="BlinkSites home" className="inline-flex">
        {content}
      </Link>
    );
  }
  return content;
}
