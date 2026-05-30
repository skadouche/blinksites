import Reveal from '@/components/ui/Reveal';
import { INDUSTRIES } from '@/lib/content';

export default function TrustBar() {
  const doubled = [...INDUSTRIES, ...INDUSTRIES];
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015]">
      <div className="container-x px-6 md:px-10 lg:px-16 py-8">
        <Reveal y={12}>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-text-muted/70 mb-5">
            Trusted by ambitious teams across
          </p>
        </Reveal>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {doubled.map((label, i) => (
              <span
                key={i}
                className="text-base md:text-lg font-display font-semibold text-white/60 flex items-center gap-12"
              >
                {label}
                <span className="text-white/20">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
