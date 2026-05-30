'use client';

import { motion } from 'framer-motion';
import { EyeOff, Cog, TrendingUp } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import { VALUE_PROPS } from '@/lib/content';

const ICONS = { EyeOff, Cog, TrendingUp };

export default function ValueProps() {
  return (
    <section className="section-padding">
      <div className="container-x">
        <div className="max-w-2xl mb-16">
          <p className="text-accent-mint text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Why BlinkSites
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">
            The problems we kill —{' '}
            <span className="text-text-muted">so you can focus on your business.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {VALUE_PROPS.map((v, i) => {
            const Icon = ICONS[v.icon];
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="h-full">
                  <div className="h-12 w-12 rounded-xl bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-mint mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">{v.title}</h3>
                  <p className="text-text-muted leading-relaxed">{v.body}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
