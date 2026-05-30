'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { PORTFOLIO } from '@/lib/content';

export default function Portfolio() {
  const [featured, ...rest] = PORTFOLIO;

  return (
    <section id="work" className="section-padding">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-accent-mint text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Selected Work
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">
              Sites that actually <span className="text-text-muted">sell.</span>
            </h2>
          </div>
          <p className="text-text-muted max-w-sm">
            A glimpse of recent builds — each one crafted around a specific business goal,
            shipped in days, not months.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-6">
          <PortfolioCard item={featured} className="lg:col-span-3" featured />
          <div className="lg:col-span-2 grid gap-6">
            {rest.map(item => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({
  item,
  className = '',
  featured = false
}: {
  item: (typeof PORTFOLIO)[number];
  className?: string;
  featured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Link
        href={`/work/${item.slug}`}
        className="group relative block h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elev transition-colors duration-300 hover:border-accent-mint/40"
      >
        <div className={`relative w-full ${featured ? 'aspect-[16/11]' : 'aspect-[16/10]'}`}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/40 to-transparent" />

          {/* View-demo affordance */}
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-bg-base/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-white translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View live demo
            <ArrowUpRight className="h-3.5 w-3.5 text-accent-mint" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-medium uppercase tracking-widest text-accent-mint">
              {item.tag}
            </span>
            <span className="text-white/30">/</span>
            <span className="text-xs text-text-muted">Built for Speed. Optimized for Local SEO.</span>
          </div>
          <h3 className="font-display font-bold text-2xl md:text-3xl">{item.title}</h3>
          <p className="text-text-muted mt-2 max-w-md">{item.blurb}</p>
        </div>
      </Link>
    </motion.div>
  );
}
