import './Tag.css';

/**
 * Tag — Chip de tecnologia
 * @param {boolean} active — estado selecionado (para filtros)
 * @param {boolean} interactive — torna o chip um botão clicável
 */
export function Tag({ children, active = false, interactive = false, onClick, className = '' }) {
  const classes = [
    'tag',
    active ? 'tag--active' : '',
    interactive ? 'tag--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (interactive) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        aria-pressed={active}
      >
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
