import './LoadingSpinner.css';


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
