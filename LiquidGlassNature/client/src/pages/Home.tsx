import { useEffect, useRef, useState } from 'react';
import { Leaf, Sparkles, TreePine, Bird, Sun, Droplets } from 'lucide-react';
import backgroundImage from '@assets/generated_images/Vibrant_green_forest_nature_wallpaper_30798411.png';
import { MessageBoard } from '@/components/MessageBoard';
import '../styles/liquid-glass.css';

export default function Home() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      id: '1',
      icon: <TreePine className="w-8 h-8" />,
      title: 'Natureza Imersiva',
      description: 'Experimente a beleza de ambientes naturais através de visuais impressionantes e interações suaves.',
    },
    {
      id: '2',
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Design de Vidro Líquido',
      description: 'Efeitos avançados de glassmorfismo com desfoque e distorção para uma sensação premium.',
    },
    {
      id: '3',
      icon: <Leaf className="w-8 h-8" />,
      title: 'Rolagem Parallax',
      description: 'Profundidade multicamadas com elementos movendo-se em velocidades diferentes para experiência dimensional.',
    },
    {
      id: '4',
      icon: <Sun className="w-8 h-8" />,
      title: 'Estética Moderna',
      description: 'Linguagem de design contemporânea combinando temas da natureza com tecnologias web de ponta.',
    },
    {
      id: '5',
      icon: <Bird className="w-8 h-8" />,
      title: 'Animações Suaves',
      description: 'Transições cuidadosamente elaboradas e micro-interações para uma experiência deliciosa.',
    },
    {
      id: '6',
      icon: <Droplets className="w-8 h-8" />,
      title: 'Design Responsivo',
      description: 'Otimizado para todos os dispositivos com efeitos de vidro adaptativos e layouts flexíveis.',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* SVG Filter Definition */}
      <div className="glass-filter-container">
        <svg width="0" height="0">
          <defs>
            <filter id="glass-distortion">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" />
              <feDisplacementMap in="SourceGraphic" scale="25" />
            </filter>
          </defs>
        </svg>
      </div>

      {/* Background Layer - Fixed Nature Wallpaper */}
      <div
        className="parallax-background"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Parallax Mid-Layer - Floating Elements */}
      <div
        className="parallax-mid-layer motion-safe:block motion-reduce:hidden"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute top-20 left-10 opacity-20">
          <Leaf className="w-24 h-24 text-green-300 motion-safe:animate-pulse" style={{ animationDuration: '3s' }} />
        </div>
        <div className="absolute top-40 right-20 opacity-15">
          <Leaf className="w-32 h-32 text-green-400 motion-safe:animate-pulse" style={{ animationDuration: '4s' }} />
        </div>
        <div className="absolute top-[600px] left-[15%] opacity-10">
          <Leaf className="w-20 h-20 text-emerald-300 motion-safe:animate-pulse" style={{ animationDuration: '5s' }} />
        </div>
      </div>

      {/* Main Content with Parallax */}
      <div
        ref={contentRef}
        className="parallax-content relative z-20"
      >
        {/* Main Glass Panel Container */}
        <div className="min-h-screen flex items-center justify-center py-16 px-4">
          <div className="liquid-glass-main" data-testid="container-main-glass">
            {/* Glass Navigation */}
            <nav className="glass-nav" data-testid="nav-main">
              <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                  <TreePine className="w-8 h-8 text-black" />
                  <span className="text-2xl font-bold text-black font-serif">Liquid Nature</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                  <a
                    href="#features"
                    className="text-black hover:text-black/70 font-medium transition-colors"
                    data-testid="link-features"
                  >
                    Recursos
                  </a>
                  <a
                    href="#about"
                    className="text-black hover:text-black/70 font-medium transition-colors"
                    data-testid="link-about"
                  >
                    Sobre
                  </a>
                  <a
                    href="#messages"
                    className="text-black hover:text-black/70 font-medium transition-colors"
                    data-testid="link-messages"
                  >
                    Mensagens
                  </a>
                  <a
                    href="#contact"
                    className="text-black hover:text-black/70 font-medium transition-colors"
                    data-testid="link-contact"
                  >
                    Contato
                  </a>
                </div>
              </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-8 md:px-16" data-testid="section-hero">
              <div className="max-w-4xl mx-auto text-center">
                <h1
                  className="text-5xl md:text-6xl font-bold text-black mb-6 fade-in-up"
                  style={{ animationDelay: '0.1s' }}
                >
                  Experiência de Vidro Líquido
                </h1>
                <p
                  className="text-xl md:text-2xl text-black/90 mb-12 leading-relaxed fade-in-up"
                  style={{ animationDelay: '0.2s' }}
                >
                  Uma fusão perfeita entre a natureza vibrante e o design moderno, criando uma experiência visual
                  imersiva com efeitos de vidro líquido e movimento parallax.
                </p>
                <div
                  className="flex flex-wrap items-center justify-center gap-6 fade-in-up"
                  style={{ animationDelay: '0.3s' }}
                >
                  <a 
                    href="https://google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="glass-button" 
                    data-testid="button-explore"
                  >
                    <Sparkles className="w-5 h-5" />
                    Explorar Agora
                  </a>
                  <a 
                    href="https://google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="glass-button" 
                    data-testid="button-learn-more"
                  >
                    <Leaf className="w-5 h-5" />
                    Saiba Mais
                  </a>
                  <a 
                    href="https://google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="glass-button" 
                    data-testid="button-get-started"
                  >
                    <Sun className="w-5 h-5" />
                    Começar
                  </a>
                </div>
              </div>
            </section>

            {/* Features Grid Section */}
            <section id="features" className="px-8 md:px-16 pb-12" data-testid="section-features">
              <div className="glass-container p-12 mb-12 fade-in-up" style={{ animationDelay: '0.4s' }}>
                <h2 className="text-4xl font-bold text-black mb-4 text-center">Recursos Principais</h2>
                <p className="text-xl text-black/90 text-center mb-12 leading-relaxed max-w-3xl mx-auto">
                  Descubra as características que tornam esta experiência única, combinando tecnologia avançada com
                  design inspirado na natureza.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <div
                      key={feature.id}
                      className="glass-card fade-in-up"
                      style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                      data-testid={`card-feature-${feature.id}`}
                    >
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6 mx-auto">
                        <div className="text-black">{feature.icon}</div>
                      </div>
                      <h3 className="text-xl font-semibold text-black mb-3 text-center">{feature.title}</h3>
                      <p className="text-base text-black/90 leading-relaxed text-center">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="px-8 md:px-16 pb-12" data-testid="section-about">
              <div className="glass-container p-12 mb-12 fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-bold text-black mb-6">Sobre o Projeto</h2>
                  <div className="space-y-6">
                    <p className="text-lg text-black/90 leading-relaxed">
                      Este projeto demonstra a implementação de técnicas avançadas de design web, incluindo efeitos de
                      glassmorfismo líquido, rolagem parallax multicamadas e animações fluidas. Cada elemento foi
                      cuidadosamente projetado para criar uma experiência imersiva que conecta o usuário com a natureza
                      através da tecnologia.
                    </p>
                    <p className="text-lg text-black/90 leading-relaxed">
                      O efeito de vidro líquido é alcançado através de uma combinação de backdrop-filter blur, filtros
                      SVG personalizados para distorção, e sobreposições de gradiente transparente. O movimento parallax
                      cria profundidade visual, fazendo com que diferentes camadas se movam em velocidades distintas
                      durante a rolagem.
                    </p>
                    <p className="text-lg text-black/90 leading-relaxed">
                      O design responsivo garante que a experiência seja consistente em todos os dispositivos, com
                      ajustes inteligentes nos efeitos de desfoque e no comportamento parallax para otimizar o
                      desempenho em telas menores.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Message Board Section */}
            <section id="messages" className="px-8 md:px-16 pb-12" data-testid="section-messages">
              <div className="fade-in-up" style={{ animationDelay: '0.65s' }}>
                <MessageBoard />
              </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="px-8 md:px-16 pb-16" data-testid="section-cta">
              <div className="glass-container py-16 px-12 text-center fade-in-up" style={{ animationDelay: '0.7s' }}>
                <h2 className="text-4xl font-bold text-black mb-6">Pronto para Começar?</h2>
                <p className="text-xl text-black/90 mb-12 max-w-2xl mx-auto leading-relaxed">
                  Explore mais sobre design de vidro líquido e técnicas de parallax. Crie experiências visuais
                  impressionantes que conectam arte e tecnologia.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-6">
                  <a 
                    href="https://google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="glass-button text-lg" 
                    data-testid="button-contact"
                  >
                    <Sparkles className="w-6 h-6" />
                    Entre em Contato
                  </a>
                  <a 
                    href="https://google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="glass-button text-lg" 
                    data-testid="button-portfolio"
                  >
                    <TreePine className="w-6 h-6" />
                    Ver Portfólio
                  </a>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="glass-nav mt-8" data-testid="footer-main">
              <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto gap-4 py-4">
                <p className="text-black/80 text-sm">
                  © 2025 Liquid Nature Experience. Todos os direitos reservados.
                </p>
                <div className="flex items-center gap-6">
                  <a
                    href="#privacy"
                    className="text-black/80 hover:text-black text-sm transition-colors"
                    data-testid="link-privacy"
                  >
                    Privacidade
                  </a>
                  <a
                    href="#terms"
                    className="text-black/80 hover:text-black text-sm transition-colors"
                    data-testid="link-terms"
                  >
                    Termos
                  </a>
                  <a
                    href="#support"
                    className="text-black/80 hover:text-black text-sm transition-colors"
                    data-testid="link-support"
                  >
                    Suporte
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
