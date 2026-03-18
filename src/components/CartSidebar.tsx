'use client';
import { useState } from 'react';
import { useCart } from './CartContext';

function fmt(v: number) {
  return new Intl.NumberFormat('pt-PT').format(v) + ' Kz';
}

export default function CartSidebar() {
  const { items, change, remove, total, count, isOpen, setOpen, clear } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ name: '', phone: '', address: '', payment: 'Multicaixa Express' });
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckedOut(true);
    clear();
    setCheckoutOpen(false);
  };

  if (!isOpen) return null;

  const inputS: React.CSSProperties = {
    width: '100%', padding: '11px 14px',
    border: '1px solid var(--beige-deep)',
    background: 'var(--cream)', fontFamily: 'var(--font-sans)',
    fontSize: '0.88rem', borderRadius: 2, outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(10,16,28,0.72)',
        }}
      />

      {/* Sidebar */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 201,
        width: 420, background: 'var(--cream)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(10,16,28,0.25)',
      }}>
        {/* Header */}
        <div style={{
          padding: '22px 28px',
          background: 'var(--navy)', borderBottom: '2px solid var(--gold)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexShrink: 0,
        }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)', fontSize: '1.1rem' }}>
              Carrinho
            </h3>
            <div style={{ fontSize: '0.7rem', color: 'var(--gold-light)', marginTop: 2 }}>
              {count} {count === 1 ? 'item' : 'itens'}
            </div>
          </div>
          <button onClick={() => setOpen(false)} style={{
            color: 'var(--gold-light)', fontSize: '1.4rem', padding: 4, lineHeight: 1,
          }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
          {checkedOut ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🎉</div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--navy)', marginBottom: 8 }}>
                Encomenda Recebida!
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                Obrigado pela sua compra. Entraremos em contacto em 24 horas para confirmar a entrega.
              </p>
              <button onClick={() => { setCheckedOut(false); setOpen(false); }} className="btn-primary" style={{ marginTop: 24 }}>
                Continuar a explorar
              </button>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#bbb' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16, opacity: 0.3 }}>🛒</div>
              <div style={{ fontSize: '0.9rem' }}>O seu carrinho está vazio.</div>
              <button onClick={() => setOpen(false)} className="btn-outline-dark" style={{ marginTop: 20 }}>
                Ver produtos
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} style={{
                display: 'flex', gap: 14, paddingBottom: 18, marginBottom: 18,
                borderBottom: '1px solid var(--beige)',
              }}>
                <img src={item.img} alt={item.name} style={{
                  width: 72, height: 72, objectFit: 'cover',
                  borderRadius: 3, border: '1px solid var(--beige-deep)',
                  flexShrink: 0,
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.92rem', fontWeight: 600,
                    color: 'var(--navy)', marginBottom: 4,
                  }}>{item.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--gold)', fontWeight: 500 }}>
                    {fmt(item.price)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                    <button onClick={() => change(item.id, -1)} style={{
                      width: 28, height: 28, border: '1px solid var(--beige-deep)',
                      borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
                      background: 'none', color: 'var(--navy)',
                    }}>−</button>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500, minWidth: 20, textAlign: 'center' }}>
                      {item.qty}
                    </span>
                    <button onClick={() => change(item.id, 1)} style={{
                      width: 28, height: 28, border: '1px solid var(--beige-deep)',
                      borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
                      background: 'none', color: 'var(--navy)',
                    }}>+</button>
                    <button onClick={() => remove(item.id)} style={{
                      marginLeft: 'auto', fontSize: '0.7rem',
                      color: '#bbb', background: 'none', cursor: 'pointer',
                      letterSpacing: '0.05em',
                    }}>Remover</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {!checkedOut && items.length > 0 && (
          <div style={{
            padding: '20px 28px',
            borderTop: '1px solid var(--beige-deep)',
            flexShrink: 0,
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 16,
            }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#999' }}>Total</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--navy)' }}>
                {fmt(total)}
              </span>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
              onClick={() => setCheckoutOpen(true)}>
              Finalizar Encomenda
            </button>
            <button className="btn-outline-dark" style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setOpen(false)}>
              Continuar a Comprar
            </button>
          </div>
        )}
      </div>

      {/* Checkout modal */}
      {checkoutOpen && (
        <div onClick={() => setCheckoutOpen(false)} style={{
          position: 'fixed', inset: 0, zIndex: 400,
          background: 'rgba(10,16,28,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: 'var(--cream)', maxWidth: 520, width: '100%',
            borderRadius: 4, overflow: 'hidden',
          }}>
            <div style={{
              background: 'var(--navy)', padding: '22px 28px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)', fontSize: '1.1rem' }}>
                Finalizar Encomenda
              </h3>
              <button onClick={() => setCheckoutOpen(false)} style={{ color: 'var(--gold-light)', fontSize: '1.3rem' }}>✕</button>
            </div>
            <form onSubmit={handleCheckout} style={{ padding: '32px 28px' }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--navy)', fontWeight: 500, marginBottom: 8 }}>Nome completo *</label>
                <input required value={checkoutForm.name} onChange={e => setCheckoutForm(p => ({ ...p, name: e.target.value }))} placeholder="Nome completo" style={inputS}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--navy)', fontWeight: 500, marginBottom: 8 }}>Telefone *</label>
                <input required value={checkoutForm.phone} onChange={e => setCheckoutForm(p => ({ ...p, phone: e.target.value }))} placeholder="+244 9XX XXX XXX" style={inputS}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--navy)', fontWeight: 500, marginBottom: 8 }}>Endereço de entrega</label>
                <input value={checkoutForm.address} onChange={e => setCheckoutForm(p => ({ ...p, address: e.target.value }))} placeholder="Bairro, Rua, Nº..." style={inputS}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--navy)', fontWeight: 500, marginBottom: 8 }}>Forma de pagamento</label>
                <select value={checkoutForm.payment} onChange={e => setCheckoutForm(p => ({ ...p, payment: e.target.value }))} style={{ ...inputS, cursor: 'pointer' }}>
                  <option>Multicaixa Express</option>
                  <option>Transferência Bancária</option>
                  <option>Pagamento na Entrega</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Confirmar Encomenda — {fmt(total)}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
