import './SkipLink.css';

/**
 * SkipLink — Primeiro elemento focável da página
 * Visível apenas quando focado via teclado (essencial para a11y)
 */
export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Pular para o conteúdo principal
    </a>
  );
}
