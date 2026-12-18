import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      style={{
        height: '38px',
        padding: '0 14px',
        borderRadius: '19px',
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-card)',
        color: 'var(--text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '12px',
        fontWeight: 700,
        cursor: 'pointer',
      }}
    >
      {theme === 'dark' ? <Sun size={15} color="#F2B544" /> : <Moon size={15} color="#F0761B" />}
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}