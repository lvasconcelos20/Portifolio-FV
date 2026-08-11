import './Button.css';

/**
 * Button — Componente acessível com área mínima de 44x44px
 *
 * @param {'primary' | 'secondary' | 'ghost' | 'outline'} variant
 * @param {'sm' | 'md' | 'lg'} size
 * @param {boolean} disabled
 * @param {React.ReactNode} children
 * @param {string} [href] — Se fornecido, renderiza como <a>
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  href,
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    disabled ? 'btn--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
