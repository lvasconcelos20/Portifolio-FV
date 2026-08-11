import { GitBranch, Link, Mail, Phone, Heart } from 'lucide-react';
import './Footer.css';

const CONTACT_LINKS = [
  {
    href: 'https://github.com/lvasconcelos20',
    label: 'GitHub',
    Icon: GitBranch,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/felipe-vasconcelos-607063207/',
    label: 'LinkedIn',
    Icon: Link,
    external: true,
  },
  {
    href: 'mailto:fvm3@cin.ufpe.br',
    label: 'E-mail',
    Icon: Mail,
    external: false,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__links">
          {CONTACT_LINKS.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              className="footer__link"
              aria-label={external ? `${label} — abre em nova aba` : label}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <p className="footer__credit">
          Feito 
          
          por{' '}
          <a
            href="https://github.com/lvasconcelos20"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__name-link"
          >
            Felipe Vasconcelos
          </a>{' '}
          &copy; {currentYear}
        </p>
      </div>
    </footer>
  );
}
