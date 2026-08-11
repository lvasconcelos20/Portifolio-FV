import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import './ErrorMessage.css';

/**
 * ErrorMessage — Componente de erro acessível
 * role="alert" anuncia imediatamente para screen readers
 */
export function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" aria-live="assertive" className="error-message">
      <AlertCircle size={32} className="error-message__icon" aria-hidden="true" />
      <div className="error-message__content">
        <h3 className="error-message__title">Ops! Algo deu errado</h3>
        <p className="error-message__text">{message}</p>
        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="error-message__retry"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Tentar novamente
          </Button>
        )}
      </div>
    </div>
  );
}
