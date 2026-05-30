'use client';

import { motion } from 'framer-motion';
import { PROCESS } from '@/lib/content';

export default function Process() {
  return (
    <section className="section-padding relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:60px_60px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="container-x relative">
        <div className="max-w-2xl mb-16">
          <p className="text-accent-mint text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            The Process
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">
            3 steps. Zero friction.{' '}
            <span className="text-text-muted">From idea to live site.</span>
          </h2>
        </div>

        <div className="relative grid md:grid-cols-3 gap-6 md:gap-4">
          <div
            aria-hidden
            className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-accent-mint/40 to-transparent"
          />
          {PROCESS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <div className="flex md:flex-col items-start gap-6">
                <div className="relative shrink-0">
                  <div className="h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-bg-elev border border-white/10 flex items-center justify-center font-display font-extrabold text-2xl md:text-3xl text-accent-mint shadow-[0_0_40px_-15px_rgba(0,242,254,0.5)]">
                    {step.n}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-accent-mint/70 mb-2">
                    {step.duration}
                  </div>
                  <h3 className="font-display font-bold text-xl md:text-2xl mb-3">{step.title}</h3>
                  <p className="text-text-muted leading-relaxed max-w-sm">{step.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
