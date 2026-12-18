import { Link } from 'react-router-dom';
import SanatanLogo from '../components/SanatanLogo';
import ThemeToggle from '../components/ThemeToggle';

export default function Splash({ theme, toggleTheme, lang, setLang }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px',
        maxWidth: '460px',
        margin: '0 auto',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          textAlign: 'center',
        }}
      >
        <SanatanLogo size={136} vertical />
        <p
          style={{
            fontFamily: lang === 'hi' ? 'var(--font-hindi)' : 'var(--font-sans)',
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
          }}
        >
          {lang === 'hi'
            ? 'कथा · आरती · ज्योतिष · गुरुकुल · यात्रा'
            : 'Katha · Aarti · Astro · Gurukul · Yatra'}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={() => setLang('hi')}
            style={{
              flex: 1,
              height: '48px',
              borderRadius: '12px',
              border: `1.5px solid ${lang === 'hi' ? 'var(--brand-saffron)' : 'var(--border-subtle)'}`,
              background: 'var(--bg-card)',
              color: lang === 'hi' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-hindi)',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            हिन्दी
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            style={{
              flex: 1,
              height: '48px',
              borderRadius: '12px',
              border: `1.5px solid ${lang === 'en' ? 'var(--brand-saffron)' : 'var(--border-subtle)'}`,
              background: 'var(--bg-card)',
              color: lang === 'en' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            English
          </button>
        </div>

        <Link
          to="/login"
          style={{
            height: '54px',
            borderRadius: '14px',
            background: 'var(--brand-saffron)',
            color: '#0F0D18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontFamily: lang === 'hi' ? 'var(--font-hindi)' : 'var(--font-sans)',
            fontSize: '16px',
            fontWeight: 800,
          }}
        >
          {lang === 'hi' ? 'शुरू करें · GET STARTED' : 'GET STARTED'}
        </Link>

        <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
          {lang === 'hi' ? 'पहले से सदस्य हैं? ' : 'Already a member? '}
          <Link to="/login" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
            {lang === 'hi' ? 'साइन इन करें' : 'Sign in'}
          </Link>
        </div>
      </div>
    </div>
  );
}