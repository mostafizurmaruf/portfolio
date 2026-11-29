import { ImageResponse } from 'next/og';
import { owner } from '@/data/site';

export const alt = `${owner.name} — ${owner.role}`;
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
          background: 'linear-gradient(135deg, #ffffff 0%, #f3efff 55%, #e4dbff 100%)',
          color: '#0f0a1e',
        }}
      >
        <div style={{ fontSize: 30, color: '#6d28d9', fontWeight: 600, letterSpacing: 2 }}>PORTFOLIO</div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>{owner.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#3f3a52' }}>{owner.role}</div>
      </div>
    ),
    size,
  );
}
