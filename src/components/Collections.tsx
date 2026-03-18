'use client';
import { COLLECTIONS } from '@/data';

export default function Collections() {
  return (
    <section id="colecoes" style={{ padding: '100px 8%', background: 'var(--beige)' }}>
      <div style={{ marginBottom: 56 }}>
        <div className="section-label">Colecções</div>
        <h2 className="section-title">Explore a nossa colecção</h2>
        <p className="section-subtitle">
          Cada produto é selecionado com critério para garantir qualidade e elegância no seu espaço.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 24,
      }}>
        {COLLECTIONS.map(col => (
          <a
            key={col.id}
            href="#produtos"
            style={{
              background: 'var(--cream)',
              border: '1px solid var(--beige-deep)',
              borderRadius: 4, overflow: 'hidden',
              cursor: 'pointer',
              textDecoration: 'none', color: 'inherit',
              display: 'block',
              transition: 'all 0.4s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = 'translateY(-7px)';
              el.style.boxShadow = '0 20px 50px rgba(30,45,74,0.14)';
              el.style.borderColor = 'var(--gold)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = 'none';
              el.style.borderColor = 'var(--beige-deep)';
            }}
          >
            <div style={{ height: 230, overflow: 'hidden', position: 'relative' }}>
              <img
                src={col.img}
                alt={col.name}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s',
                  display: 'block',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.07)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
              />
              <div style={{
                position: 'absolute', bottom: 12, right: 12,
                background: 'var(--gold)',
                color: 'var(--navy-deep)',
                fontSize: '0.6rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', fontWeight: 700,
                padding: '5px 10px', borderRadius: 2,
              }}>{col.count} produtos</div>
            </div>
            <div style={{ padding: '22px 22px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem', fontWeight: 600,
                color: 'var(--navy)', marginBottom: 4,
              }}>{col.name}</div>
              <div style={{
                fontSize: '0.8rem', color: 'var(--text-muted)',
                letterSpacing: '0.05em',
              }}>{col.desc}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
