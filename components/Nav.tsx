'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl bg-bg-base/70 border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between px-6 md:px-10 lg:px-16 h-16">
        <Logo />
        <Link
          href="#book"
          className="btn-primary !px-5 !py-2 text-sm"
        >
          Book a Call
        </Link>
      </div>
    </header>
  );
}
