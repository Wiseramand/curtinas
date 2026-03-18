import type { Metadata } from 'next';
import '@/styles/globals.css';
import { CartProvider } from '@/components/CartContext';

export const metadata: Metadata = {
  title: 'Cortinas & Decor — Especialista do Lar | Luanda',
  description: 'Especialistas em cortinas sob medida, papel de parede, tapetes e decoração de interiores em Luanda, Angola. Visita domiciliária gratuita.',
  keywords: 'cortinas, decoração interiores, luanda, angola, tapetes, papel de parede, estores',
  openGraph: {
    title: 'Cortinas & Decor — Especialista do Lar',
    description: 'Transforme o seu lar com elegância. Cortinas sob medida, decoração de interiores em Luanda.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
