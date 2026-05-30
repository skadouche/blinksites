import type { DemoFontKey } from './fonts';

export type DemoTheme = {
  fontKey: DemoFontKey;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string; // text color on top of accent
  border: string;
};

export type DemoCard = { title: string; body: string; meta?: string };

export type DemoContent = {
  eyebrow: string;
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSub: string;
  heroImage: string;
  primaryCta: string;
  secondaryCta: string;
  highlightsTitle: string;
  highlights: DemoCard[];
  gallery: string[];
  testimonial: { quote: string; author: string; role: string };
  ctaHeadline: string;
  ctaSub: string;
  ctaButton: string;
  footerNote: string;
};

export type Demo = { slug: string; theme: DemoTheme; content: DemoContent };

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEMOS: Record<string, Demo> = {
  aurora: {
    slug: 'aurora',
    theme: {
      fontKey: 'cafe',
      bg: '#13100C',
      surface: '#1C1813',
      text: '#F6EFE3',
      muted: '#B6A98F',
      accent: '#C8964F',
      accentText: '#1B1206',
      border: 'rgba(200,150,79,0.22)'
    },
    content: {
      eyebrow: 'Est. 2018 · Fine Dining',
      name: 'Aurora',
      tagline: 'Café & Kitchen',
      heroHeadline: 'Slow mornings, candlelit evenings.',
      heroSub:
        'A seasonal, locally-sourced menu served in a warm, intimate room. Reserve your table and let the evening unfold.',
      heroImage: img('1517248135467-4c7edcad34c4', 1600),
      primaryCta: 'Reserve a Table',
      secondaryCta: 'View the Menu',
      highlightsTitle: 'A taste of Aurora',
      highlights: [
        { title: 'Seasonal Plates', body: 'A rotating menu built around the morning market haul.', meta: 'Chef’s table' },
        { title: 'Single-Origin Coffee', body: 'Hand-poured beans roasted in small weekly batches.', meta: 'All day' },
        { title: 'Candlelit Evenings', body: 'Intimate dinners with a curated natural-wine list.', meta: 'From 6pm' }
      ],
      gallery: [
        img('1481833761820-0509d3217039'),
        img('1414235077428-338989a2e8c0'),
        img('1559339352-11d035aa65de'),
        img('1424847651672-bf20a4b0982b')
      ],
      testimonial: {
        quote: 'The best neighbourhood table in the city. Every detail, from the lighting to the last bite, is considered.',
        author: 'Priya Nair',
        role: 'Food critic, The Daily Plate'
      },
      ctaHeadline: 'Join us this week.',
      ctaSub: 'Tables fill fast on weekends — reserve now and we’ll hold your spot.',
      ctaButton: 'Book Your Table',
      footerNote: '12 Lantern Lane · Open Tue–Sun · 8am–11pm'
    }
  },
  halo: {
    slug: 'halo',
    theme: {
      fontKey: 'salon',
      bg: '#14110F',
      surface: '#1E1A18',
      text: '#F7F1EE',
      muted: '#C4B2AC',
      accent: '#E7B6A9',
      accentText: '#2A1714',
      border: 'rgba(231,182,169,0.24)'
    },
    content: {
      eyebrow: 'Premium Salon & Studio',
      name: 'Halo Studio',
      tagline: 'Hair · Skin · Glow',
      heroHeadline: 'Your best look, effortlessly.',
      heroSub:
        'Master stylists, clean products, and a calm space designed around you. Book your chair in under a minute.',
      heroImage: img('1560066984-138dadb4c035', 1600),
      primaryCta: 'Book Your Chair',
      secondaryCta: 'See Services',
      highlightsTitle: 'Signature services',
      highlights: [
        { title: 'Precision Cuts', body: 'Tailored to your face shape, hair type and lifestyle.', meta: 'from 45 min' },
        { title: 'Gloss & Colour', body: 'Dimensional, low-maintenance colour that grows out beautifully.', meta: 'from 90 min' },
        { title: 'Glow Facials', body: 'Results-driven skincare with a relaxing finish.', meta: 'from 60 min' }
      ],
      gallery: [
        img('1522337360788-8b13dee7a37e'),
        img('1487412947147-5cebf100ffc2'),
        img('1503951914875-452162b0f3f1'),
        img('1595476108010-b4d1f102b1b1')
      ],
      testimonial: {
        quote: 'I’ve never had colour this natural. The booking was instant and the result lasted months.',
        author: 'Anika Rao',
        role: 'Regular client'
      },
      ctaHeadline: 'Ready to glow?',
      ctaSub: 'Pick a time that works for you — confirmation lands in your inbox instantly.',
      ctaButton: 'Book an Appointment',
      footerNote: 'Halo Studio · Walk-ins welcome · Tue–Sun'
    }
  },
  northbeam: {
    slug: 'northbeam',
    theme: {
      fontKey: 'interiors',
      bg: '#0E1116',
      surface: '#161B22',
      text: '#EAF0F7',
      muted: '#93A1B3',
      accent: '#F5A524',
      accentText: '#1A1304',
      border: 'rgba(245,165,36,0.22)'
    },
    content: {
      eyebrow: 'Construction & Interior Design',
      name: 'Northbeam',
      tagline: 'Build · Design · Deliver',
      heroHeadline: 'We build spaces that work harder.',
      heroSub:
        'End-to-end design and construction for homes and workplaces. On time, on budget, built to last.',
      heroImage: img('1503387762-592deb58ef4e', 1600),
      primaryCta: 'Request a Quote',
      secondaryCta: 'View Projects',
      highlightsTitle: 'Why teams choose Northbeam',
      highlights: [
        { title: 'Design-Build', body: 'One accountable team from first sketch to final handover.', meta: '01' },
        { title: 'Fixed Timelines', body: 'Transparent milestones and weekly progress you can track.', meta: '02' },
        { title: '10-Year Warranty', body: 'We stand behind the structure and the finish.', meta: '03' }
      ],
      gallery: [
        img('1600585154340-be6161a56a0c'),
        img('1600566753086-00f18fb6b3ea'),
        img('1600607687939-ce8a6c25118c'),
        img('1600210492493-0946911123ea')
      ],
      testimonial: {
        quote: 'They delivered a full office fit-out two days early and the craftsmanship is genuinely exceptional.',
        author: 'Vikram Shah',
        role: 'Operations Director, Meridian Co.'
      },
      ctaHeadline: 'Let’s build it right.',
      ctaSub: 'Tell us about your project and we’ll send a detailed, no-obligation estimate.',
      ctaButton: 'Get Your Estimate',
      footerNote: 'Northbeam Interiors · Licensed & Insured · Serving the metro region'
    }
  }
};

export const DEMO_SLUGS = Object.keys(DEMOS);
