'use client';
import { SERVICES } from '@/data';

export default function Services() {
  const scroll = () => {
    document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" style={{
      padding: '100px 8%',
      background: 'var(--navy-deep)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(184,149,62,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
      }} />

      {/* Gold corner accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 300, height: 300,
        background: 'radial-gradient(circle at top right, rgba(184,149,62,0.08), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: 60 }}>
          <div className="section-label">Serviços</div>
          <h2 className="section-title light">O que oferecemos</h2>
          <p className="section-subtitle light">
            Do projecto à instalação, cuidamos de cada detalhe para que o seu espaço seja perfeito.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {SERVICES.map((s, i) => (
            <div key={i} style={{
              border: '1px solid rgba(184,149,62,0.2)',
              padding: '38px 32px', borderRadius: 4,
              transition: 'all 0.4s', cursor: 'pointer',
              position: 'relative', overflow: 'hidden',
              background: 'rgba(255,255,255,0.02)',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(184,149,62,0.06)';
                el.style.borderColor = 'rgba(184,149,62,0.45)';
                el.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(255,255,255,0.02)';
                el.style.borderColor = 'rgba(184,149,62,0.2)';
                el.style.transform = 'translateY(0)';
              }}
              onClick={scroll}
            >
              {/* Top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2, background: 'var(--gold)',
                transform: 'scaleX(0)', transformOrigin: 'left',
                transition: 'transform 0.4s',
              }} className="service-bar" />

              <div style={{ fontSize: '2rem', marginBottom: 18 }}>{s.icon}</div>

              <div style={{
                display: 'inline-block',
                background: 'rgba(184,149,62,0.15)',
                color: 'var(--gold-pale)',
                fontSize: '0.6rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', fontWeight: 600,
                padding: '4px 10px', borderRadius: 2, marginBottom: 14,
              }}>{s.tag}</div>

              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem', fontWeight: 600,
                color: 'var(--cream)', marginBottom: 12,
              }}>{s.name}</div>

              <p style={{
                fontSize: '0.86rem', color: 'rgba(250,248,244,0.55)',
                lineHeight: 1.8, fontWeight: 300, marginBottom: 24,
              }}>{s.desc}</p>

              <div style={{ borderTop: '1px solid rgba(184,149,62,0.15)', paddingTop: 18 }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem', color: 'var(--gold-light)',
                  fontWeight: 700, marginBottom: 2,
                }}>{s.price}</div>
                <div style={{
                  fontSize: '0.68rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(250,248,244,0.35)',
                }}>{s.priceNote}</div>
              </div>

              <div style={{
                marginTop: 20, display: 'flex', alignItems: 'center', gap: 8,
                color: 'var(--gold)', fontSize: '0.72rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
              }}>
                Agendar agora
                <span style={{ transition: 'transform 0.3s' }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        div:hover > .service-bar { transform: scaleX(1) !important; }
      `}</style>
    </section>
  );
}
