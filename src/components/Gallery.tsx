'use client';
import { useState } from 'react';
import { GALLERY } from '@/data';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<null | typeof GALLERY[0]>(null);

  return (
    <section id="galeria" style={{ padding: '100px 8%', background: 'var(--cream)' }}>
      <div style={{ marginBottom: 56 }}>
        <div className="section-label">Portfolio</div>
        <h2 className="section-title">Trabalhos realizados</h2>
        <p className="section-subtitle">
          Uma selecção dos nossos projectos mais recentes em Luanda e arredores.
        </p>
      </div>

      {/* Masonry-like grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridTemplateRows: 'auto',
        gap: 14,
      }}>
        {GALLERY.map((item, i) => (
          <div
            key={item.id}
            onClick={() => setLightbox(item)}
            style={{
              gridColumn: item.size === 'large' ? (i === 0 ? 'span 2' : '3 / span 2') : 'span 1',
              gridRow: item.size === 'large' ? 'span 2' : 'span 1',
              overflow: 'hidden', borderRadius: 4,
              cursor: 'pointer', position: 'relative',
              minHeight: item.size === 'large' ? 460 : 220,
            }}
            className="gallery-item"
          >
            <img
              src={item.img} alt={item.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s' }}
              className="gallery-img"
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(17,28,46,0.75) 0%, transparent 50%)',
              opacity: 0, transition: 'opacity 0.4s',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'flex-end', padding: 20,
            }} className="gallery-overlay">
              <div style={{
                background: 'var(--gold)', color: 'var(--navy-deep)',
                fontSize: '0.58rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', fontWeight: 700,
                padding: '4px 10px', borderRadius: 2,
                display: 'inline-block', marginBottom: 6, width: 'fit-content',
              }}>{item.tag}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem', fontWeight: 600,
                color: 'var(--cream)',
              }}>{item.title}</div>
              <div style={{
                width: 36, height: 36,
                border: '1.5px solid var(--gold-light)',
                borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: 'var(--gold-light)', fontSize: '1rem',
                position: 'absolute', top: 16, right: 16,
              }}>+</div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 500,
            background: 'rgba(10,16,28,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20, cursor: 'zoom-out',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: 900, width: '100%', position: 'relative' }}>
            <img
              src={lightbox.img} alt={lightbox.title}
              style={{ width: '100%', borderRadius: 4, display: 'block', maxHeight: '80vh', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(to top, rgba(17,28,46,0.9), transparent)',
              padding: '24px 28px', borderRadius: '0 0 4px 4px',
            }}>
              <div style={{
                background: 'var(--gold)', color: 'var(--navy-deep)',
                fontSize: '0.62rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', fontWeight: 700,
                padding: '4px 12px', borderRadius: 2, display: 'inline-block', marginBottom: 8,
              }}>{lightbox.tag}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem', fontWeight: 600,
                color: 'var(--cream)',
              }}>{lightbox.title}</div>
            </div>
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute', top: -16, right: -16,
                background: 'var(--gold)', color: 'var(--navy-deep)',
                width: 36, height: 36, borderRadius: '50%',
                fontSize: '1.2rem', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                border: 'none', cursor: 'pointer', fontWeight: 700,
              }}
            >✕</button>
          </div>
        </div>
      )}

      <style>{`
        .gallery-item:hover .gallery-img { transform: scale(1.07); }
        .gallery-item:hover .gallery-overlay { opacity: 1 !important; }
        @media (max-width: 768px) {
          #galeria > div + div {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 500px) {
          #galeria > div + div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
