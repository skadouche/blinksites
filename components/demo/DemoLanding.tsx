'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { useRef, type CSSProperties } from 'react';
import type { Demo } from '@/lib/demos';

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' }
} as const;

export default function DemoLanding({ demo, fontClass }: { demo: Demo; fontClass: string }) {
  const { theme, content } = demo;
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const styleVars = {
    '--demo-bg': theme.bg,
    '--demo-surface': theme.surface,
    '--demo-text': theme.text,
    '--demo-muted': theme.muted,
    '--demo-accent': theme.accent,
    '--demo-accent-text': theme.accentText,
    '--demo-border': theme.border
  } as CSSProperties;

  return (
    <div
      className={`${fontClass} min-h-screen bg-[var(--demo-bg)] text-[var(--demo-text)]`}
      style={styleVars}
    >
      {/* Back-to-BlinkSites bar */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-[var(--demo-bg)]/70 border-b border-[var(--demo-border)]">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-5 md:px-8 h-14">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-[var(--demo-muted)] hover:text-[var(--demo-text)] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to BlinkSites
          </Link>
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--demo-muted)]">
            Live demo · built by BlinkSites
          </span>
        </div>
      </div>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden">
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <Image src={content.heroImage} alt={content.name} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--demo-bg)] via-[var(--demo-bg)]/55 to-[var(--demo-bg)]/20" />
        </motion.div>

        <div className="relative mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-36 pb-24 md:pb-40">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[var(--demo-accent)] mb-5">
              {content.eyebrow}
            </p>
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.02] tracking-tight">
                {content.name}
              </h1>
              <p className="mt-2 text-lg md:text-xl text-[var(--demo-muted)]">{content.tagline}</p>
            </div>
            <p className="text-2xl md:text-4xl font-semibold leading-tight">{content.heroHeadline}</p>
            <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--demo-muted)] leading-relaxed">
              {content.heroSub}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <DemoButton>{content.primaryCta}</DemoButton>
              <DemoButton ghost>{content.secondaryCta}</DemoButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <motion.h2 {...fade} className="text-3xl md:text-4xl font-bold mb-12">
          {content.highlightsTitle}
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-5">
          {content.highlights.map((h, i) => (
            <motion.div
              key={h.title}
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.1 }}
              className="rounded-2xl border border-[var(--demo-border)] bg-[var(--demo-surface)] p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              {h.meta && (
                <span className="text-xs uppercase tracking-widest text-[var(--demo-accent)]">{h.meta}</span>
              )}
              <h3 className="mt-3 text-xl font-semibold">{h.title}</h3>
              <p className="mt-2 text-[var(--demo-muted)] leading-relaxed">{h.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-20 md:pb-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {content.gallery.map((src, i) => (
            <motion.div
              key={src}
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-xl border border-[var(--demo-border)] ${
                i === 0 ? 'col-span-2 row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
              }`}
            >
              <Image
                src={src}
                alt={`${content.name} gallery ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-y border-[var(--demo-border)] bg-[var(--demo-surface)]">
        <div className="mx-auto max-w-3xl px-5 md:px-8 py-20 md:py-28 text-center">
          <motion.div {...fade}>
            <div className="flex justify-center gap-1 mb-6 text-[var(--demo-accent)]">
              {[0, 1, 2, 3, 4].map(i => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-2xl md:text-3xl font-semibold leading-snug">
              “{content.testimonial.quote}”
            </p>
            <p className="mt-6 text-[var(--demo-muted)]">
              <span className="text-[var(--demo-text)] font-semibold">{content.testimonial.author}</span>
              {' · '}
              {content.testimonial.role}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-24 md:py-32 text-center">
        <motion.div {...fade}>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">{content.ctaHeadline}</h2>
          <p className="mt-5 max-w-xl mx-auto text-[var(--demo-muted)] text-lg">{content.ctaSub}</p>
          <div className="mt-9 flex justify-center">
            <DemoButton>{content.ctaButton}</DemoButton>
          </div>
        </motion.div>
      </section>

      {/* Demo footer */}
      <footer className="border-t border-[var(--demo-border)]">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--demo-muted)]">{content.footerNote}</p>
          <Link
            href="/#book"
            className="text-sm text-[var(--demo-muted)] hover:text-[var(--demo-text)] transition inline-flex items-center gap-2"
          >
            Want a site like this? Talk to BlinkSites
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </div>
  );
}

function DemoButton({ children, ghost = false }: { children: React.ReactNode; ghost?: boolean }) {
  if (ghost) {
    return (
      <Link
        href="/#book"
        className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium border border-[var(--demo-border)] text-[var(--demo-text)] hover:border-[var(--demo-accent)] transition-colors duration-300"
      >
        {children}
      </Link>
    );
  }
  return (
    <Link
      href="/#book"
      className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold bg-[var(--demo-accent)] text-[var(--demo-accent-text)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
