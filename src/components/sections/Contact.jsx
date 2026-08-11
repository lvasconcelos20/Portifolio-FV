import { GitBranch, Link, Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import './Contact.css';

const CONTACT_ITEMS = [
  {
    id: 'github',
    Icon: GitBranch,
    label: 'GitHub',
    value: 'lvasconcelos20',
    href: 'https://github.com/lvasconcelos20',
    description: 'Veja meus repositórios e contribuições',
    external: true,
  },
  {
    id: 'linkedin',
    Icon: Link,
    label: 'LinkedIn',
    value: 'felipe-vasconcelos',
    href: 'https://www.linkedin.com/in/felipe-vasconcelos-607063207/',
    description: 'Meu perfil profissional e experiências',
    external: true,
  },
  {
    id: 'email',
    Icon: Mail,
    label: 'E-mail',
    value: 'fvm3@cin.ufpe.br',
    href: 'mailto:fvm3@cin.ufpe.br',
    description: 'Me envie uma mensagem direta',
    external: false,
  },
];


export function Contact() {
  return (
    <section
      id="contato"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <header className="section-header animate-fade-in-up">
          <p className="contact__section-label" aria-hidden="true">
            <MessageCircle size={16} aria-hidden="true" /> Contato
          </p>
          <h2 id="contact-heading">Vamos conversar?</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>
            Estou disponível para projetos freelance, oportunidades CLT ou
            simplesmente uma boa conversa sobre tecnologia.
          </p>
        </header>

        <div className="contact__layout">
          {/* Cards de contato */}
          <ul
            className="contact__list"
            role="list"
            aria-label="Formas de contato"
          >
            {CONTACT_ITEMS.map(({ id, Icon, label, value, href, description, external }) => (
              <li key={id} role="listitem">
                <a
                  href={href}
                  className="contact__card"
                  aria-label={`${label}: ${value}${external ? ' — abre em nova aba' : ''}`}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <div className="contact__card-icon-wrapper" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <div className="contact__card-content">
                    <span className="contact__card-label">{label}</span>
                    <span className="contact__card-value">{value}</span>
                    <span className="contact__card-desc">{description}</span>
                  </div>
                  <div className="contact__card-arrow" aria-hidden="true">
                    →
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="contact__cta animate-fade-in-up">
            <div className="contact__cta-inner">
              <h3 className="contact__cta-title">
                Pronto para começar um projeto?
              </h3>
              <p className="contact__cta-text">
                Respondo em até 24h em dias úteis. Vamos construir algo incrível
                juntos!
              </p>
              <Button
                href="mailto:fvm3@cin.ufpe.br"
                variant="primary"
                size="lg"
              >
                <Mail size={18} aria-hidden="true" />
                Enviar mensagem
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
