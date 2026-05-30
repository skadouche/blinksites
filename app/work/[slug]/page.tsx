import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DemoLanding from '@/components/demo/DemoLanding';
import { DEMOS, DEMO_SLUGS } from '@/lib/demos';
import { DEMO_FONTS } from '@/lib/fonts';

export function generateStaticParams() {
  return DEMO_SLUGS.map(slug => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const demo = DEMOS[params.slug];
  if (!demo) return { title: 'Demo not found · BlinkSites' };
  return {
    title: `${demo.content.name} — Live demo by BlinkSites`,
    description: demo.content.heroSub
  };
}

export default function WorkDemoPage({ params }: { params: { slug: string } }) {
  const demo = DEMOS[params.slug];
  if (!demo) notFound();

  const fontClass = DEMO_FONTS[demo.theme.fontKey].className;
  return <DemoLanding demo={demo} fontClass={fontClass} />;
}
