'use client';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--navy-deep) 0%, #1a2640 45%, #243558 100%)',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      paddingTop: 72,
    }}>
      {/* Background image - local file */}
      <img
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center right',
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      />

      {/* Gradient overlay left */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(105deg, rgba(17,28,46,0.96) 0%, rgba(17,28,46,0.85) 45%, rgba(17,28,46,0.4) 75%, transparent 100%)',
      }} />

      {/* Dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: 'radial-gradient(rgba(184,149,62,0.12) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Gold vertical accent */}
      <div style={{
        position: 'absolute', left: '5%', top: '15%', bottom: '15%',
        width: 2, background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
        zIndex: 2, opacity: 0.5,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 3,
        padding: '80px 8%', maxWidth: 780,
        opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.9s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div className="section-label" style={{ marginBottom: 20, animationDelay: '0.1s' }}>
          Especialista em Decoração de Interiores — Luanda
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
          fontWeight: 700, lineHeight: 1.08,
          color: 'var(--cream)',
          marginBottom: 24,
          letterSpacing: '-0.01em',
        }}>
          Elegância que{' '}
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>transforma</em>
          <br />o seu lar
        </h1>

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
          fontWeight: 300, color: 'rgba(250,248,244,0.72)',
          lineHeight: 1.85, marginBottom: 48, maxWidth: 520,
        }}>
          Cortinas sob medida, papel de parede exclusivo e decoração personalizada para criar ambientes sofisticados que reflectem a sua personalidade.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 72 }}>
          <a href="#produtos" className="btn-primary">
            Ver Colecção
          </a>
          <a href="#agendamento" className="btn-outline">
            Visita Gratuita
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 48, flexWrap: 'wrap',
          paddingTop: 40, borderTop: '1px solid rgba(184,149,62,0.2)',
        }}>
          {[
            { num: '500+', label: 'Projectos Realizados' },
            { num: '12', label: 'Anos de Experiência' },
            { num: '98%', label: 'Clientes Satisfeitos' },
          ].map(s => (
            <div key={s.label}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.2rem', fontWeight: 700,
                color: 'var(--gold-light)', lineHeight: 1,
              }}>{s.num}</div>
              <div style={{
                fontSize: '0.68rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'rgba(250,248,244,0.45)',
                fontWeight: 300, marginTop: 6,
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%',
        transform: 'translateX(-50%)', zIndex: 3,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 8,
        opacity: 0.5,
      }}>
        <div style={{
          fontSize: '0.6rem', letterSpacing: '0.3em',
          textTransform: 'uppercase', color: 'var(--gold-light)',
        }}>Explorar</div>
        <div style={{
          width: 1, height: 40, background: 'var(--gold)',
          animation: 'fadeScroll 1.5s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes fadeScroll {
          0%, 100% { opacity: 0.2; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(0.6); }
        }
      `}</style>
    </section>
  );
}
