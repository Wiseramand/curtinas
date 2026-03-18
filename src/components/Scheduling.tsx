'use client';
import { useState } from 'react';

const serviceOptions = [
  'Medição & Orçamento (Grátis)',
  'Consultoria de Decoração',
  'Cortinas Sob Medida',
  'Instalação Profissional',
  'Projecto de Interiores',
  'Manutenção & Lavagem',
];

export default function Scheduling() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: serviceOptions[0], date: '', msg: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px',
    border: '1px solid var(--beige-deep)',
    background: 'var(--cream)',
    fontFamily: 'var(--font-sans)', fontSize: '0.9rem',
    color: 'var(--text)', borderRadius: 2, outline: 'none',
    transition: 'border-color 0.3s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.68rem',
    letterSpacing: '0.2em', textTransform: 'uppercase',
    color: 'var(--navy)', fontWeight: 500, marginBottom: 8,
  };

  return (
    <section id="agendamento" style={{ padding: '100px 8%', background: 'var(--beige)' }}>
      <div style={{ marginBottom: 60 }}>
        <div className="section-label">Agendar</div>
        <h2 className="section-title">Marque a sua visita</h2>
        <p className="section-subtitle">
          Deixe-nos ir até si. Agende uma visita gratuita de medição e consulta sem qualquer compromisso.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 72, alignItems: 'start',
      }}>
        {/* Image side */}
        <div style={{ position: 'relative' }}>
          <div style={{
            borderRadius: 4, overflow: 'hidden',
            position: 'relative', zIndex: 1,
          }}>
            <img
              src="/images/hero-bg.png"
              alt="Interior design consultation"
              style={{ width: '100%', height: 500, objectFit: 'cover', display: 'block' }}
            />
            {/* overlay info box */}
            <div style={{
              position: 'absolute', bottom: 24, left: 24, right: 24,
              background: 'rgba(17,28,46,0.92)',
              backdropFilter: 'blur(12px)',
              padding: '20px 24px', borderRadius: 4,
              border: '1px solid rgba(184,149,62,0.3)',
              display: 'flex', alignItems: 'center', gap: 16,
            }}>
              <img
                src="/images/logo.jpg"
                alt="Logo"
                style={{
                  width: 52, height: 52,
                  objectFit: 'cover',
                  borderRadius: 6,
                  flexShrink: 0,
                  border: '1.5px solid rgba(184,149,62,0.5)',
                }}
              />
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1rem', color: 'var(--cream)',
                  marginBottom: 4,
                }}>Visita domiciliária gratuita</div>
                <div style={{
                  fontSize: '0.78rem', color: 'rgba(250,248,244,0.6)',
                  lineHeight: 1.6,
                }}>
                  Medição, consultoria e orçamento sem compromisso. Seg–Sáb das 08h às 18h.
                </div>
              </div>
            </div>
          </div>
          {/* Gold frame */}
          <div style={{
            position: 'absolute', inset: 0,
            border: '2px solid var(--gold)',
            borderRadius: 4,
            transform: 'translate(14px, 14px)',
            zIndex: 0, pointerEvents: 'none',
          }} />
        </div>

        {/* Form side */}
        {submitted ? (
          <div style={{
            textAlign: 'center', padding: '80px 40px',
            background: 'var(--cream)', borderRadius: 4,
            border: '1px solid var(--beige-deep)',
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: 20 }}>✅</div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.8rem', color: 'var(--navy)', marginBottom: 12,
            }}>Agendamento Confirmado!</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Obrigado, <strong>{form.name}</strong>! Entraremos em contacto em breve para confirmar os detalhes da visita.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-outline-dark" style={{ marginTop: 28 }}>
              Fazer novo agendamento
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{
            background: 'var(--cream)', padding: '44px 40px',
            borderRadius: 4, border: '1px solid var(--beige-deep)',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Nome completo *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="O seu nome" required style={inputStyle}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
              <div>
                <label style={labelStyle}>Telefone / WhatsApp *</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+244 9XX XXX XXX" required style={inputStyle}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@exemplo.com" style={inputStyle}
                onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Tipo de serviço</label>
                <select name="service" value={form.service} onChange={handleChange} style={{ ...inputStyle, cursor: 'pointer' }}>
                  {serviceOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Data preferida</label>
                <input name="date" type="date" value={form.date} onChange={handleChange} style={inputStyle}
                  onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                  onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
                />
              </div>
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle}>Mensagem (opcional)</label>
              <textarea name="msg" value={form.msg} onChange={handleChange}
                placeholder="Descreva o seu espaço ou necessidades..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--gold)'; }}
                onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--beige-deep)'; }}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Confirmar Agendamento
            </button>
            <p style={{ textAlign: 'center', marginTop: 14, fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              A visita de medição e orçamento é sempre gratuita e sem compromisso.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
