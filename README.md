# Cortinas & Decor — Website

Website completo para a **Cortinas & Decor**, especialistas em decoração de interiores em Luanda, Angola.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Variables** (sem Tailwind, design system próprio)
- Pronto para deploy na **Vercel**

## Funcionalidades
- 🛍️ Loja com carrinho e checkout
- 📅 Agendamento de serviços (formulário)
- 🎨 Filtro de produtos por categoria
- 🖼️ Galeria com lightbox
- 💬 Depoimentos interactivos
- 📱 100% responsivo (mobile-first)
- 💬 Botão WhatsApp fixo

## Como instalar e correr localmente

```bash
# 1. Instalar dependências
npm install

# 2. Correr em modo desenvolvimento
npm run dev

# 3. Abrir no browser
# http://localhost:3000
```

## Deploy na Vercel

### Opção 1 — Via GitHub (recomendado)
1. Crie um repositório no GitHub e faça push do projecto
2. Aceda a [vercel.com](https://vercel.com) e clique **"Add New Project"**
3. Importe o repositório do GitHub
4. Vercel detecta automaticamente que é Next.js
5. Clique **"Deploy"** — pronto! ✅

### Opção 2 — Via Vercel CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir as instruções no terminal
```

## Estrutura do Projecto

```
src/
├── app/
│   ├── layout.tsx       # Layout raiz com metadata SEO
│   └── page.tsx         # Página principal
├── components/
│   ├── Navbar.tsx       # Navegação fixa com menu mobile
│   ├── Hero.tsx         # Secção hero com fundo de sala
│   ├── Marquee.tsx      # Faixa animada de serviços
│   ├── Collections.tsx  # Colecções / categorias
│   ├── Products.tsx     # Produtos com filtro e carrinho
│   ├── Services.tsx     # O que oferecemos
│   ├── Gallery.tsx      # Galeria de trabalhos com lightbox
│   ├── Scheduling.tsx   # Formulário de agendamento
│   ├── Testimonials.tsx # Depoimentos de clientes
│   ├── FooterCta.tsx    # CTA Banner + Rodapé
│   ├── CartContext.tsx  # Estado global do carrinho
│   ├── CartSidebar.tsx  # Sidebar do carrinho + checkout
│   └── FloatingButtons.tsx # Botões flutuantes (cart + WhatsApp)
├── data/
│   └── index.ts         # Todos os dados (produtos, serviços, etc.)
└── styles/
    └── globals.css      # Design system, variáveis CSS, utilitários
```

## Personalização

### Alterar número de WhatsApp
Em `src/components/FloatingButtons.tsx` e `src/components/FooterCta.tsx`:
```
href="https://wa.me/244XXXXXXXXX"
```

### Alterar produtos
Editar o array `PRODUCTS` em `src/data/index.ts`

### Alterar cores
Editar as variáveis CSS em `src/styles/globals.css`:
```css
:root {
  --navy: #1e2d4a;
  --gold: #b8953e;
  --beige: #f0e8d8;
}
```
