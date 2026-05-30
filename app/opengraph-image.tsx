import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'BlinkSites — World-class websites for local businesses & MSMEs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background:
            'radial-gradient(60% 80% at 80% 10%, rgba(0,82,255,0.35), transparent 60%), radial-gradient(50% 60% at 10% 90%, rgba(0,242,254,0.18), transparent 60%), #0B0B0C',
          color: '#fff',
          fontFamily: 'sans-serif'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 40 }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0052FF" />
                <stop offset="1" stopColor="#00F2FE" />
              </linearGradient>
            </defs>
            <path
              d="M16 6 L18.6 13.4 L26 16 L18.6 18.6 L16 26 L13.4 18.6 L6 16 L13.4 13.4 Z"
              fill="url(#g)"
            />
          </svg>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>
            <span
              style={{
                background: 'linear-gradient(90deg,#0052FF,#00F2FE)',
                backgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Blink
            </span>
            <span>Sites</span>
          </div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 980, letterSpacing: -2 }}>
          World-class websites for local businesses & MSMEs.
        </div>
        <div style={{ marginTop: 32, fontSize: 30, color: '#8A8A93', maxWidth: 900 }}>
          Lightning-fast. Built to sell. Launched in 7 days.
        </div>
      </div>
    ),
    { ...size }
  );
}
