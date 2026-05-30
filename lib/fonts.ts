import { Playfair_Display, Cormorant_Garamond, Space_Grotesk } from 'next/font/google';

// Café — warm, editorial serif
export const cafeFont = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--demo-font',
  display: 'swap'
});

// Salon — chic, high-contrast serif
export const salonFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--demo-font',
  display: 'swap'
});

// Interiors — bold, structural grotesk
export const interiorsFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--demo-font',
  display: 'swap'
});

export const DEMO_FONTS = {
  cafe: cafeFont,
  salon: salonFont,
  interiors: interiorsFont
} as const;

export type DemoFontKey = keyof typeof DEMO_FONTS;
