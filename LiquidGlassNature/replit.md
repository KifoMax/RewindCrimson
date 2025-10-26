# Liquid Nature Experience

Uma experiência visual imersiva que combina efeitos de vidro líquido (glassmorphism), design inspirado na natureza e rolagem parallax suave.

## Visão Geral

Este projeto demonstra técnicas avançadas de design web moderno:
- **Efeitos de Vidro Líquido**: Glassmorphism com backdrop-filter blur, filtros SVG para distorção
- **Parallax Scrolling**: Múltiplas camadas movendo-se em velocidades diferentes
- **Design Responsivo**: Otimizado para desktop, tablet e mobile
- **Animações Suaves**: Transições cuidadosas e micro-interações

## Arquitetura

### Estrutura de Camadas (Z-Index)
1. **Background Layer (z-0)**: Papel de parede de natureza vibrante (floresta verde)
2. **Parallax Mid-Layer (z-10)**: Elementos flutuantes (folhas) com movimento
3. **Main Glass Panel (z-20)**: Painel principal de vidro líquido cobrindo ~90% da viewport
4. **Content Containers (z-30)**: Containers de vidro aninhados para conteúdo
5. **Interactive Elements (z-40)**: Botões e navegação com efeito glass

### Tecnologias
- **Frontend**: React + TypeScript + Tailwind CSS
- **Efeitos**: CSS backdrop-filter, SVG filters, Framer Motion
- **Backend**: Express.js (servindo assets estáticos)
- **Build**: Vite

## Estrutura do Projeto

```
client/
├── src/
│   ├── pages/
│   │   └── Home.tsx              # Página principal com todos os efeitos
│   ├── styles/
│   │   └── liquid-glass.css      # Estilos customizados para efeitos de vidro
│   ├── App.tsx                   # Roteamento
│   └── index.css                 # Estilos base (Tailwind)
├── index.html                    # HTML principal com meta tags SEO
└── attached_assets/
    └── generated_images/         # Imagem de fundo da natureza

shared/
└── schema.ts                     # Schemas e tipos TypeScript

server/
├── routes.ts                     # Rotas da API (mínimas)
└── storage.ts                    # Interface de storage
```

## Características Principais

### 1. Efeito de Vidro Líquido
- Backdrop blur de 20-24px para profundidade
- Filtros SVG (feTurbulence + feDisplacementMap) para distorção
- Brilho interno (inset box-shadow) para efeito de vidro
- Gradientes transparentes para variação visual

### 2. Parallax Scrolling
- Background: movimento 0.3x (mais lento)
- Mid-layer: movimento 0.5x (médio)
- Conteúdo: movimento 1x (normal)
- Efeito de profundidade e imersão

### 3. Componentes de Vidro

#### Glass Buttons
- Blur de 24px (aumentado para visibilidade)
- Background: rgba(255,255,255,0.2)
- Border com glow interno
- Transições suaves em hover/active
- Texto preto para contraste

#### Glass Containers
- Blur de 16px
- Background semi-transparente
- Bordas sutis
- Animação de elevação em hover

#### Glass Cards
- Blur de 12px
- Layout em grid responsivo
- Ícones centralizados
- Texto preto para legibilidade

### 4. Responsividade
- Desktop (1280px+): Painel de 1500px com todos os efeitos
- Tablet (768-1279px): Painel 90%, blur reduzido
- Mobile (<768px): Painel 95%, blur mínimo, parallax reduzido

### 5. Acessibilidade
- Suporte a prefers-reduced-motion
- Contraste de texto adequado (preto em vidro)
- Focus indicators em elementos interativos
- Navegação por teclado

## Seções da Página

1. **Hero Section**: Título principal, descrição e 3 CTAs com efeito glass
2. **Features Grid**: 6 cards em grid responsivo mostrando recursos
3. **About Section**: Explicação detalhada do projeto
4. **CTA Section**: Call-to-action final com botões
5. **Footer**: Links e copyright

## Como Executar

O workflow "Start application" já está configurado:
```bash
npm run dev
```

Isso inicia o servidor Express (backend) e Vite (frontend) na mesma porta.

## Performance

- Imagens otimizadas em WebP/PNG
- Lazy loading de componentes
- CSS otimizado com Tailwind
- Parallax com `will-change` para performance de GPU
- Passive event listeners para scroll

## Design System

### Cores
- Texto: Preto (#000000, rgba(0,0,0,0.9))
- Vidro: Branco semi-transparente (5-20% opacity)
- Bordas: Branco com 15-30% opacity
- Background: Imagem de natureza verde

### Tipografia
- Família: Inter (sans-serif), Georgia (serif/accent)
- Headings: 48px (hero), 32px (section), 20px (cards)
- Body: 16px com line-height 1.6
- Buttons: 18px, weight 500

### Espaçamento
- Sections: py-16 a py-24
- Containers: p-8 a p-12
- Gaps: gap-8 (grid)
- Margins: mb-8 a mb-16

## Navegação

- Smooth scroll para âncoras (#features, #about, #contact)
- Links na navbar com hover transitions
- Footer com links adicionais

## Futuras Melhorias

- [ ] Mais elementos parallax (pássaros, luz solar)
- [ ] Animações scroll-triggered mais complexas
- [ ] Modo escuro adaptativo
- [ ] Formulário de contato funcional
- [ ] Galeria de imagens com lightbox glass
- [ ] Efeitos de partículas flutuantes
- [ ] Integração com CMS para conteúdo dinâmico

## Créditos

Design inspirado por Apple's glassmorphism e sites modernos com parallax como Firewatch.
