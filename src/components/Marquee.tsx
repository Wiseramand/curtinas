const items = [
  'Cortinas Sob Medida', 'Papel de Parede', 'Tapetes de Luxo',
  'Almofadas Decorativas', 'Persiennas Premium', 'Consultoria de Decoração',
  'Instalação Profissional', 'Estores Blackout', 'Varões em Latão',
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div style={{
      background: 'var(--gold)',
      padding: '13px 0',
      overflow: 'hidden',
      display: 'flex',
    }}>
      <div style={{
        display: 'flex',
        whiteSpace: 'nowrap',
        animation: 'marquee 35s linear infinite',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontSize: '0.7rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--navy-deep)',
            fontWeight: 600,
            padding: '0 32px',
          }}>
            {item}
            <span style={{ marginLeft: 32, opacity: 0.5, fontSize: '0.55rem' }}>✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
