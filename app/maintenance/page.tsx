import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Down for Maintenance | Serava Retreats',
  robots: { index: false, follow: false },
}

export default function MaintenancePage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#F8F6F1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 20px',
      fontFamily: "'Lato', system-ui, sans-serif",
    }}>
      <div style={{ maxWidth: 480, width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: '#263D35', lineHeight: 1.1 }}>
            Serava Retreats
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.3em', color: '#C5A875', textTransform: 'uppercase' }}>
            Eagle Beach · Aruba
          </span>
        </div>

        <div style={{ width: 48, height: 2, background: '#C5A875', margin: '4px auto' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#263D35' }}>
            We'll be back shortly
          </h1>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: '#55554F' }}>
            Our website is currently undergoing scheduled maintenance. We apologise for any inconvenience and will be back online very soon.
          </p>
        </div>

        <div style={{ padding: '20px 24px', background: '#FFFFFF', borderRadius: 16, border: '1px solid #E8DDCC', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#263D35' }}>In the meantime, reach us directly</span>
          <a href="mailto:info@seravaretreats.com" style={{ color: '#7A6236', fontSize: 15, textDecoration: 'none' }}>
            info@seravaretreats.com
          </a>
        </div>
      </div>
    </div>
  )
}
