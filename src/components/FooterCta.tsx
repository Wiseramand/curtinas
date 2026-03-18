'use client';

export function CtaBanner() {
  return (
    <section style={{
      background: 'linear-gradient(120deg, var(--navy-deep) 0%, var(--navy-mid) 60%, var(--navy) 100%)',
      padding: '80px 8%',
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', gap: 40, flexWrap: 'wrap',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(184,149,62,0.07) 1px, transparent 1px)',
        backgroundSize: '40px 40px', pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
          color: 'var(--cream)', fontWeight: 700,
          lineHeight: 1.2, marginBottom: 10,
        }}>
          Pronto para transformar <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>o seu espaço?</em>
        </h2>
        <p style={{ color: 'rgba(250,248,244,0.6)', fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 300 }}>
          Agende uma visita gratuita. Vamos até si, medimos e apresentamos o projecto ideal.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        <a href="#agendamento" className="btn-primary">Visita Gratuita</a>
        <a href="https://wa.me/244900000000" target="_blank" rel="noreferrer" className="btn-outline">
          💬 WhatsApp
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ background: '#0a1018', color: 'rgba(250,248,244,0.55)', padding: '72px 8% 36px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 48, paddingBottom: 48,
        borderBottom: '1px solid rgba(184,149,62,0.12)',
        marginBottom: 32,
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: '1.3rem',
            fontWeight: 700, color: 'var(--cream)', marginBottom: 6,
          }}>Cortinas & Decor</div>
          <div style={{ fontSize: '0.62rem', letterSpacing: '0.28em', color: 'var(--gold-light)', textTransform: 'uppercase', marginBottom: 16 }}>
            Especialista do Lar
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.8, maxWidth: 260, fontFamily: 'var(--font-serif)', fontWeight: 300 }}>
            Especialistas em decoração de interiores em Luanda. Mais de 12 anos a transformar lares com elegância e qualidade.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {['f', 'ig', 'in', '💬'].map((s, i) => (
              <a key={i} href="#" style={{
                width: 36, height: 36,
                border: '1px solid rgba(184,149,62,0.25)',
                borderRadius: 2, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', color: 'var(--gold-pale)',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--navy-deep)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none'; (e.currentTarget as HTMLElement).style.color = 'var(--gold-pale)'; }}
              >{s}</a>
            ))}
          </div>
        </div>

        {/* Produtos */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream)', marginBottom: 20 }}>
            Produtos
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {['Cortinas de Linho', 'Cortinas de Veludo', 'Estores Romanos', 'Persiennas', 'Tapetes', 'Papel de Parede'].map(item => (
              <li key={item} style={{ marginBottom: 10 }}>
                <a href="#produtos" style={{ fontSize: '0.82rem', color: 'rgba(250,248,244,0.5)', transition: 'color 0.3s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(250,248,244,0.5)'; }}
                >{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Serviços */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream)', marginBottom: 20 }}>
            Serviços
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {['Medição Gratuita', 'Consultoria', 'Instalação', 'Sob Medida', 'Projecto de Interiores', 'Manutenção'].map(item => (
              <li key={item} style={{ marginBottom: 10 }}>
                <a href="#servicos" style={{ fontSize: '0.82rem', color: 'rgba(250,248,244,0.5)', transition: 'color 0.3s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--gold-light)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(250,248,244,0.5)'; }}
                >{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream)', marginBottom: 20 }}>
            Contacto
          </h4>
          {[
            { icon: '📍', text: 'Rua do Comércio, Nº 142\nLuanda, Angola' },
            { icon: '📞', text: '+244 900 000 000' },
            { icon: '✉️', text: 'geral@cortinasedecor.ao' },
            { icon: '🕒', text: 'Seg–Sáb: 08h–18h' },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'flex-start' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--gold)', flexShrink: 0 }}>{c.icon}</span>
              <span style={{ fontSize: '0.82rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{c.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontSize: '0.75rem' }}>© 2025 Cortinas & Decor. Todos os direitos reservados.</span>
        <span style={{ fontFamily: 'var(--font-display)', color: 'var(--gold-light)', fontSize: '0.95rem' }}>
          Especialista do Lar
        </span>
        <span style={{ fontSize: '0.75rem' }}>Luanda, Angola</span>
      </div>
    </footer>
  );
}
