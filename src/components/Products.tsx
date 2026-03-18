'use client';
import { useState } from 'react';
import { PRODUCTS } from '@/data';
import { useCart } from './CartContext';

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'cortinas', label: 'Cortinas' },
  { id: 'persiennas', label: 'Persiennas' },
  { id: 'tapetes', label: 'Tapetes' },
  { id: 'papel', label: 'Papel de Parede' },
];

function fmt(v: number) {
  return new Intl.NumberFormat('pt-PT').format(v) + ' Kz';
}

export default function Products() {
  const [active, setActive] = useState('all');
  const { add } = useCart();

  const filtered = active === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === active);

  return (
    <section id="produtos" style={{ padding: '100px 8%', background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-end', marginBottom: 52,
        flexWrap: 'wrap', gap: 24,
      }}>
        <div>
          <div className="section-label">Loja</div>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Produtos em destaque</h2>
        </div>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setActive(f.id)} style={{
              padding: '9px 20px', fontSize: '0.72rem',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              border: '1px solid',
              borderColor: active === f.id ? 'var(--navy)' : 'var(--beige-deep)',
              background: active === f.id ? 'var(--navy)' : 'transparent',
              color: active === f.id ? 'var(--cream)' : 'var(--text-muted)',
              borderRadius: 2, cursor: 'pointer',
              transition: 'all 0.3s',
              fontFamily: 'var(--font-sans)',
            }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 28,
      }}>
        {filtered.map(p => (
          <div key={p.id} style={{
            background: 'var(--cream)',
            border: '1px solid var(--beige-deep)',
            borderRadius: 4, overflow: 'hidden',
            transition: 'all 0.4s',
            position: 'relative',
          }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = '0 16px 48px rgba(30,45,74,0.12)';
              el.style.borderColor = 'rgba(184,149,62,0.5)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = 'none';
              el.style.borderColor = 'var(--beige-deep)';
            }}
          >
            {p.badge && (
              <div style={{
                position: 'absolute', top: 14, left: 14, zIndex: 2,
                background: 'var(--navy)', color: 'var(--gold-light)',
                fontSize: '0.6rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', padding: '5px 12px', borderRadius: 2,
                fontWeight: 600,
              }}>{p.badge}</div>
            )}

            {/* Image */}
            <div style={{ height: 280, overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
              className="prod-img-wrap"
            >
              <img
                src={p.img} alt={p.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', display: 'block' }}
                className="prod-img"
              />
              {/* Hover overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(19,29,48,0.75), transparent 55%)',
                opacity: 0, transition: 'opacity 0.4s',
                display: 'flex', alignItems: 'flex-end', padding: 20,
              }} className="prod-overlay">
                <button
                  onClick={() => add({ id: p.id, name: p.name, price: p.price, img: p.img })}
                  style={{
                    background: 'var(--gold)', color: 'var(--navy-deep)',
                    padding: '12px 0', width: '100%', borderRadius: 2,
                    fontSize: '0.72rem', letterSpacing: '0.18em',
                    textTransform: 'uppercase', fontWeight: 600,
                    fontFamily: 'var(--font-sans)', cursor: 'pointer',
                    border: 'none', transition: 'background 0.3s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold-light)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold)'; }}
                >
                  + Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: '22px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem', fontWeight: 600,
                color: 'var(--navy)', marginBottom: 7,
              }}>{p.name}</div>
              <div style={{
                fontSize: '0.82rem', color: 'var(--text-muted)',
                lineHeight: 1.65, marginBottom: 18,
              }}>{p.desc}</div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#aaa', marginBottom: 2 }}>A partir de</div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem', fontWeight: 700,
                    color: 'var(--navy)',
                  }}>{fmt(p.price)}</div>
                </div>
                <button
                  onClick={() => add({ id: p.id, name: p.name, price: p.price, img: p.img })}
                  style={{
                    background: 'var(--navy)', color: 'var(--gold-light)',
                    padding: '10px 18px', borderRadius: 2,
                    fontSize: '0.7rem', letterSpacing: '0.12em',
                    textTransform: 'uppercase', fontWeight: 500,
                    fontFamily: 'var(--font-sans)', cursor: 'pointer',
                    border: 'none', transition: 'all 0.3s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'var(--gold)';
                    el.style.color = 'var(--navy-deep)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'var(--navy)';
                    el.style.color = 'var(--gold-light)';
                  }}
                >+ Carrinho</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .prod-img-wrap:hover .prod-img { transform: scale(1.05); }
        .prod-img-wrap:hover .prod-overlay { opacity: 1 !important; }
      `}</style>
    </section>
  );
}
