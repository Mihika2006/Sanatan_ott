import { NavLink, Link } from 'react-router-dom';
import { Tv, SunMedium, BookOpen, Landmark, User, CreditCard } from 'lucide-react';
import SanatanLogo from './SanatanLogo';
import ThemeToggle from './ThemeToggle';


const NAV_ITEMS = [
  { to: '/watch', label: { hi: 'देखें', en: 'Watch' }, icon: Tv },
  { to: '/astro', label: { hi: 'ज्योतिष', en: 'Astro' }, icon: SunMedium },
  { to: '/gurukul', label: { hi: 'गुरुकुल', en: 'Gurukul' }, icon: BookOpen },
  { to: '/yatra', label: { hi: 'यात्रा', en: 'Yatra' }, icon: Landmark },
  { to: '/plans', label: { hi: 'प्लान', en: 'Plans' }, icon: CreditCard },
  { to: '/me', label: { hi: 'मेरा खाता', en: 'Me' }, icon: User },
];

export default function MainLayout({ children, activeProfile, theme, toggleTheme, lang, setLang }) {
  return (
    <div className="app-shell">
      {/* Desktop Top Navigation Bar */}
      <header className="desktop-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
          <Link to="/watch">
            <SanatanLogo size={34} />
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: isActive ? 'var(--brand-saffron)' : 'var(--text-secondary)',
                })}
              >
                <Icon size={18} />
                <span>{label[lang]}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
            style={{
              height: '38px',
              padding: '0 12px',
              borderRadius: '19px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {lang === 'hi' ? 'EN' : 'हिन्दी'}
          </button>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          <Link
            to="/profiles"
            title="Switch Profile"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '19px',
              border: '1.5px solid var(--brand-saffron)',
              background: 'var(--bg-card)',
              fontSize: '16px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {activeProfile?.initial?.[lang] || 'A'}
          </Link>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="main-content">{children}</main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: isActive ? 'var(--brand-saffron)' : 'var(--text-secondary)',
            })}
          >
            <Icon size={22} strokeWidth={1.8} />
            <span>{label[lang]}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}