import { ArrowDown, GitBranch, Link, Mail } from 'lucide-react';
import { Button } from '../ui/Button';
import './Hero.css';

const SOCIAL_LINKS = [
  { href: 'https://github.com/lvasconcelos20',        label: 'GitHub',   Icon: GitBranch },
  { href: 'https://linkedin.com/in/lvasconcelos20',   label: 'LinkedIn', Icon: Link      },
  { href: 'mailto:fvm3@cin.ufpe.br',             label: 'E-mail',   Icon: Mail      },
];

/**
 * Hero — Seção de apresentação principal
 * Ordem de foco: h1 → subtítulo → CTAs → links sociais
 */
export function Hero() {
  return (
    <section
      id="topo"
      className="hero"
      aria-labelledby="hero-heading"
    >
      {/* Fundo decorativo */}
      <div className="hero__bg-blob" aria-hidden="true" />
      <div className="hero__bg-grid" aria-hidden="true" />

      <div className="container hero__content">
        {/* Avatar */}
        <div className="hero__avatar-wrapper animate-fade-in">
          <img
            src="/avatar.jpeg"
            alt="Ilustração do Dev Felipe — desenvolvedor"
            className="hero__avatar"
            width={180}
            height={180}
          />
          <span className="hero__status-dot" aria-label="Disponível para novos projetos" title="Disponível para novos projetos" />
        </div>

        {/* Texto */}
        <div className="hero__text">
          {/* Saudação com typewriter visual */}
          <p className="hero__greeting animate-fade-in-up" aria-hidden="true">
            👋 Olá, eu sou
          </p>

          <h1
            id="hero-heading"
            className="hero__name animate-fade-in-up-delay-1"
          >
            <span className="hero__name-accent">Felipe Vasconcelos</span>
          </h1>

          <p className="hero__title animate-fade-in-up-delay-2">
            Desenvolvedor Full Stack com foco em backend
          </p>

          {/* CTAs principais */}
          <div className="hero__ctas" role="group" aria-label="Ações principais">
            <Button
              href="#projetos"
              variant="primary"
              size="lg"
            >
              Ver meus projetos
            </Button>
            <Button
              href="#contato"
              variant="outline"
              size="lg"
            >
              Entre em contato
            </Button>
          </div>

          {/* Links sociais */}
          <div className="hero__socials" role="list" aria-label="Redes sociais">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
               <div key={label} className="hero__social-item" role="listitem">
                <a
                  href={href}
                  className="hero__social-link"
                  aria-label={`${label} — abre em nova aba`}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </a>

              </div>
            ))}
          </div>
        </div>
        {/* Indicador de scroll */}
        <a
          href="#projetos"
          className="hero__scroll-hint "
          aria-label="Role para ver os projetos"
        >
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
