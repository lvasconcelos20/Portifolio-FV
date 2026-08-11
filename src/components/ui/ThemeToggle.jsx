import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

const THEME_CONFIG = {
  light: {
    label: 'Tema Claro',
    nextLabel: 'Mudar para Tema Escuro',
    Icon: Sun,
  },
  dark: {
    label: 'Tema Escuro',
    nextLabel: 'Mudar para Tema Claro',
    Icon: Moon,
  },
};

/**
 * ThemeToggle — Alterna entre os 3 temas com anúncio acessível
 */
export function ThemeToggle({ theme, onCycle }) {
  const config = THEME_CONFIG[theme] || THEME_CONFIG.light;
  const { Icon, label, nextLabel } = config;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onCycle}
      aria-label={nextLabel}
      title={nextLabel}
    >
      <Icon size={20} aria-hidden="true" />
      <span className="theme-toggle__label">{label}</span>
    </button>
  );
}
