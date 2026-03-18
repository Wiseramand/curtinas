'use client';
import { useState } from 'react';
import { TESTIMONIALS } from '@/data';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS;

  return (
    <section id="depoimentos" style={{ padding: '100px 8%', background: 'var(--beige)' }}>
      <div style={{ marginBottom: 60 }}>
        <div className="section-label">Depoimentos</div>
        <h2 className="section-title">O que dizem os nossos clientes</h2>
        <p className="section-subtitle">
          Mais de 500 famílias em Luanda já transformaram os seus lares connosco.
        </p>
      </div>

      {/* Featured large testimonial */}
      <div style={{
        background: 'var(--navy-deep)',
        borderRadius: 4, padding: '52px 56px',
        marginBottom: 32, position: 'relative', overflow: 'hidden',
      }}>
        {/* Quote mark */}
        <div style={{
          position: 'absolute', top: -10, left: 40,
          fontFamily: 'Georgia, serif', fontSize: '12rem',
          color: 'rgba(184,149,62,0.08)', lineHeight: 1,
          pointerEvents: 'none', userSelect: 'none',
        }}>"</div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Stars */}
          <div style={{ color: 'var(--gold)', fontSize: '1.1rem', letterSpacing: 4, marginBottom: 24 }}>
            {'★'.repeat(t[active].rating)}
          </div>

          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
            fontWeight: 400, color: 'rgba(250,248,244,0.9)',
            lineHeight: 1.75, fontStyle: 'italic',
            marginBottom: 36, maxWidth: 700,
          }}>"{t[active].text}"</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontSize: '1rem',
              fontWeight: 700, color: 'var(--navy-deep)',
              flexShrink: 0,
            }}>{t[active].initials}</div>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem', fontWeight: 600,
                color: 'var(--cream)',
              }}>{t[active].name}</div>
              <div style={{ fontSize: '0.76rem', color: 'rgba(250,248,244,0.45)', marginTop: 2 }}>
                {t[active].location}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <div style={{
          position: 'absolute', bottom: 40, right: 40,
          display: 'flex', gap: 10,
        }}>
          <button onClick={() => setActive(p => (p - 1 + t.length) % t.length)} style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '1px solid rgba(184,149,62,0.35)',
            background: 'none', color: 'var(--gold-light)',
            fontSize: '1rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'var(--gold)';
              (e.currentTarget as HTMLElement).style.color = 'var(--navy-deep)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'none';
              (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)';
            }}
          >←</button>
          <button onClick={() => setActive(p => (p + 1) % t.length)} style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '1px solid rgba(184,149,62,0.35)',
            background: 'none', color: 'var(--gold-light)',
            fontSize: '1rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'var(--gold)';
              (e.currentTarget as HTMLElement).style.color = 'var(--navy-deep)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'none';
              (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)';
            }}
          >→</button>
        </div>
      </div>

      {/* Grid of all testimonials */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 20,
      }}>
        {t.map((item, i) => (
          <div key={i} onClick={() => setActive(i)} style={{
            background: i === active ? 'var(--navy)' : 'var(--cream)',
            border: `1px solid ${i === active ? 'var(--gold)' : 'var(--beige-deep)'}`,
            padding: '28px 26px', borderRadius: 4,
            cursor: 'pointer', transition: 'all 0.35s',
          }}>
            <div style={{
              color: 'var(--gold)', fontSize: '0.85rem',
              letterSpacing: 3, marginBottom: 14,
            }}>{'★'.repeat(item.rating)}</div>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.95rem', lineHeight: 1.7,
              color: i === active ? 'rgba(250,248,244,0.85)' : 'var(--text-muted)',
              fontStyle: 'italic', marginBottom: 18,
            }}>"{item.text.substring(0, 100)}..."</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'var(--gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: '0.85rem',
                fontWeight: 700, color: 'var(--navy-deep)', flexShrink: 0,
              }}>{item.initials}</div>
              <div>
                <div style={{
                  fontSize: '0.85rem', fontWeight: 500,
                  color: i === active ? 'var(--cream)' : 'var(--navy)',
                }}>{item.name}</div>
                <div style={{ fontSize: '0.7rem', color: i === active ? 'rgba(250,248,244,0.45)' : '#aaa', marginTop: 1 }}>
                  {item.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
