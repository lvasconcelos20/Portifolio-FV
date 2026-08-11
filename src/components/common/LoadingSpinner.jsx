import './LoadingSpinner.css';

/**
 * LoadingSpinner — Feedback visual acessível durante carregamento
 * aria-live="polite" anuncia o estado para screen readers
 */
export function LoadingSpinner({ message = 'Carregando projetos...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={message}
      className="loading-spinner-wrapper"
    >
      <div className="loading-spinner animate-spin" aria-hidden="true" />
      <p className="loading-spinner__text">{message}</p>
    </div>
  );
}
