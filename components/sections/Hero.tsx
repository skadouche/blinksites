'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import DeviceMockup from '@/components/ui/DeviceMockup';
import { HERO, PORTFOLIO } from '@/lib/content';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10 lg:px-16">
      {/* background fx */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 aurora blur-[40px] opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent-blue/30 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-accent-mint/10 blur-[120px]"
      />

      <div className="container-x relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-mint animate-pulse" />
            {HERO.eyebrow}
          </div>
          <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight">
            {HERO.headline.split('World-Class')[0]}
            <span className="bg-gradient-to-r from-white via-accent-mint to-accent-blue bg-clip-text text-transparent">
              World-Class Website.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg text-text-muted leading-relaxed">
            {HERO.sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#book" showArrow>
              {HERO.primaryCta}
            </Button>
            <Button href="#work" variant="ghost">
              {HERO.secondaryCta}
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-text-muted">
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map(i => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-bg-base bg-gradient-to-br from-accent-blue to-accent-mint"
                />
              ))}
            </div>
            <span>Trusted by 40+ local businesses & MSMEs</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-5 relative"
        >
          <DeviceMockup
            src={PORTFOLIO[0].image}
            alt="Sample website preview"
            priority
            className="rotate-1"
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-xl bg-bg-elev/90 backdrop-blur border border-white/10 px-4 py-3 shadow-2xl"
          >
            <div className="h-9 w-9 rounded-lg bg-accent-blue/20 flex items-center justify-center text-accent-mint font-bold">
              ✦
            </div>
            <div className="text-sm">
              <div className="font-semibold">Launched in 7 days</div>
              <div className="text-text-muted text-xs">100 / 100 PageSpeed</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
