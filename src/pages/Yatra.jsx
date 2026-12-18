import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { YATRA_PACKAGES } from '../data/mockData';

export default function Yatra({ lang, activeProfile }) {
  const [query, setQuery] = useState('');
  const isKids = activeProfile?.ageGroup === '0-12';

  const filteredPackages = YATRA_PACKAGES.filter(
    (pkg) =>
      pkg.title.en.toLowerCase().includes(query.toLowerCase()) ||
      pkg.title.hi.includes(query) ||
      pkg.subtitle.en.toLowerCase().includes(query.toLowerCase())
  );

  const handleBook = (title) => {
    if (isKids) {
      alert(
        lang === 'hi'
          ? 'बाल प्रोफ़ाइल से बुकिंग बंद है। कृपया वयस्क प्रोफ़ाइल चुनें।'
          : 'Bookings are disabled on Kids profiles. Switch to an 18+ profile.'
      );
      return;
    }
    alert(lang === 'hi' ? `${title} के लिए बुकिंग अनुरोध भेजा गया!` : `Booking inquiry started for ${title}!`);
  };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600, lineHeight: 1.1 }}>
          {lang === 'hi' ? 'यात्रा' : 'Yatra'}
        </h1>
        <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
          {lang === 'hi'
            ? 'तीर्थ यात्रा · दर्शन, ठहराव और यात्रा, एक साथ'
            : 'Pilgrimage · Darshan, stay and travel, together'}
        </p>
      </div>

      {/* Where To Search Bar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label
          htmlFor="yatra-q"
          style={{
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
          }}
        >
          {lang === 'hi' ? 'कहाँ जाना है?' : 'Where to?'}
        </label>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            height: '48px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            padding: '0 14px',
          }}
        >
          <Search size={18} color="var(--text-secondary)" />
          <input
            id="yatra-q"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'काशी, केदारनाथ, उज्जैन…' : 'Kashi, Kedarnath, Ujjain…'}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '15px',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Featured Char Dham Banner */}
      <div
        onClick={() => handleBook(lang === 'hi' ? 'चार धाम यात्रा' : 'Char Dham Yatra')}
        style={{
          borderRadius: '20px',
          background: 'var(--card-purple)',
          padding: '22px',
          minHeight: '216px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-10px',
            top: '-36px',
            fontFamily: 'var(--font-display)',
            fontSize: '170px',
            fontWeight: 600,
            lineHeight: 1,
            color: '#F6F1E7',
            opacity: 0.08,
          }}
        >
          चा
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              height: '24px',
              padding: '0 10px',
              borderRadius: '12px',
              background: 'var(--brand-saffron)',
              color: '#0F0D18',
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {lang === 'hi' ? 'मई से यात्रा प्रारंभ' : 'SEASON OPENS MAY'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '14px 0' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '36px',
              fontWeight: 600,
              lineHeight: 1.1,
              color: '#F6F1E7',
            }}
          >
            {lang === 'hi' ? 'चार धाम यात्रा' : 'Char Dham Yatra'}
          </h2>
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#B9B3D6' }}>
            {lang === 'hi'
              ? '11 दिन · यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ'
              : '11 days · Yamunotri · Gangotri · Kedarnath · Badrinath'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '15px', fontWeight: 800, color: '#F6F1E7' }}>
            {lang === 'hi' ? '₹ 28,999 से ' : 'From ₹ 28,999 '}
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#B9B3D6' }}>
              {lang === 'hi' ? '/ व्यक्ति' : '/ person'}
            </span>
          </div>
          <div
            style={{
              height: '36px',
              padding: '0 16px',
              borderRadius: '10px',
              background: '#F6F1E7',
              color: '#0F0D18',
              fontSize: '12px',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {lang === 'hi' ? 'योजना बनाएं' : 'Plan'}
          </div>
        </div>
      </div>

      {/* Near You Packages */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>
            {lang === 'hi' ? 'आपके नज़दीक' : 'Near you'}
          </h3>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'सभी पैकेज' : 'All packages'}
          </span>
        </div>

        {filteredPackages.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => handleBook(pkg.title[lang])}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '12px',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                background: pkg.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '24px',
                fontWeight: 600,
                color: '#F6F1E7',
                flexShrink: 0,
              }}
            >
              {pkg.glyph}
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>{pkg.title[lang]}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {pkg.subtitle[lang]}
              </div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--brand-saffron)' }}>
                {pkg.price}
              </div>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
          </div>
        ))}
      </div>
    </div>
  );
}