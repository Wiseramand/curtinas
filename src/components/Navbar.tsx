'use client';
import { useState, useEffect } from 'react';
import { useCart } from './CartContext';

const links = [
  { href: '#colecoes', label: 'Colecções' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#depoimentos', label: 'Clientes' },
];

export default function Navbar() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 100,
        background: scrolled ? 'rgba(17,28,46,0.98)' : 'rgba(17,28,46,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(184,149,62,0.4)' : '1px solid rgba(184,149,62,0.2)',
        transition: 'all 0.4s ease',
        padding: '0 5%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%)',
            borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy-deep)',
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
          }}>C&</div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: '1.05rem',
              fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.02em',
            }}>Cortinas & Decor</div>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.6rem',
              letterSpacing: '0.25em', color: 'var(--gold-light)',
              textTransform: 'uppercase', fontWeight: 300,
            }}>Especialista do Lar</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul style={{
          display: 'flex', gap: 36, listStyle: 'none', alignItems: 'center',
        }} className="nav-desktop">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} style={{
                color: 'rgba(250,248,244,0.75)',
                fontSize: '0.78rem', letterSpacing: '0.12em',
                textTransform: 'uppercase', fontWeight: 400,
                transition: 'color 0.3s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,248,244,0.75)')}
              >{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="#agendamento" style={{
            background: 'var(--gold)', color: 'var(--navy-deep)',
            padding: '9px 20px', borderRadius: 3,
            fontSize: '0.72rem', letterSpacing: '0.15em',
            textTransform: 'uppercase', fontWeight: 600,
            transition: 'all 0.3s', display: 'none',
          }} className="nav-cta"
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold-light)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold)'; }}
          >Agendar</a>

          <button onClick={() => setOpen(true)} style={{
            position: 'relative', color: 'var(--cream)',
            fontSize: '1.3rem', padding: 6, borderRadius: '50%',
            transition: 'color 0.3s', background: 'none', border: 'none',
          }}>
            🛒
            {count > 0 && (
              <span style={{
                position: 'absolute', top: -4, right: -4,
                background: 'var(--gold)', color: 'var(--navy-deep)',
                width: 18, height: 18, borderRadius: '50%',
                fontSize: '0.65rem', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{count}</span>
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(p => !p)}
            style={{ color: 'var(--cream)', fontSize: '1.4rem', padding: 4 }}
            className="nav-burger"
          >{menuOpen ? '✕' : '☰'}</button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 72, left: 0, right: 0, zIndex: 99,
          background: 'var(--navy-deep)',
          borderBottom: '2px solid var(--gold)',
          padding: '24px 5%',
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', padding: '14px 0',
                color: 'rgba(250,248,244,0.8)',
                fontSize: '0.88rem', letterSpacing: '0.15em',
                textTransform: 'uppercase', borderBottom: '1px solid rgba(184,149,62,0.15)',
              }}>
              {l.label}
            </a>
          ))}
          <a href="#agendamento" onClick={() => setMenuOpen(false)} style={{
            display: 'block', marginTop: 16,
            background: 'var(--gold)', color: 'var(--navy-deep)',
            padding: '14px 20px', borderRadius: 3, textAlign: 'center',
            fontSize: '0.78rem', letterSpacing: '0.18em',
            textTransform: 'uppercase', fontWeight: 600,
          }}>Agendar Visita Gratuita</a>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .nav-desktop { display: flex !important; }
          .nav-cta { display: inline-flex !important; }
          .nav-burger { display: none !important; }
        }
        @media (max-width: 899px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
}
