'use client';
import { useCart } from './CartContext';

export default function FloatingButtons() {
  const { count, setOpen } = useCart();
  return (
    <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 50, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* WhatsApp */}
      <a
        href="https://wa.me/244900000000"
        target="_blank" rel="noreferrer"
        title="Fale connosco no WhatsApp"
        style={{
          width: 50, height: 50, borderRadius: '50%',
          background: '#25D366', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.4rem',
          boxShadow: '0 6px 24px rgba(37,211,102,0.5)',
          transition: 'transform 0.3s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
      >💬</a>

      {/* Cart */}
      <button
        onClick={() => setOpen(true)}
        title="Carrinho"
        style={{
          width: 54, height: 54, borderRadius: '50%',
          background: 'var(--navy)', color: 'var(--gold-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.4rem', position: 'relative',
          boxShadow: '0 8px 30px rgba(30,45,74,0.4)',
          transition: 'all 0.3s', border: 'none', cursor: 'pointer',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = 'var(--gold)';
          el.style.color = 'var(--navy-deep)';
          el.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = 'var(--navy)';
          el.style.color = 'var(--gold-light)';
          el.style.transform = 'scale(1)';
        }}
      >
        🛒
        {count > 0 && (
          <span style={{
            position: 'absolute', top: -5, right: -5,
            background: 'var(--gold)', color: 'var(--navy-deep)',
            width: 20, height: 20, borderRadius: '50%',
            fontSize: '0.65rem', fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{count}</span>
        )}
      </button>
    </div>
  );
}
