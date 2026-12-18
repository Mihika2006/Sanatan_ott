import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Search, Check } from 'lucide-react';
import { WATCH_CATEGORIES, CONTINUE_WATCHING, LIVE_AARTIS } from '../data/mockData';
import SanatanLogo from '../components/SanatanLogo';

export default function Watch({ lang, activeProfile }) {
  const [selectedCategory, setSelectedCategory] = useState('for-you');
  const [inMyList, setInMyList] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = CONTINUE_WATCHING.filter((item) => {
    const matchesCat = selectedCategory === 'for-you' || item.category === selectedCategory;
    const matchesSearch =
      item.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.hi.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Mobile-only Top Header (Desktop uses MainLayout header) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <SanatanLogo size={30} showWordmark={false} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600 }}>
            {lang === 'hi' ? 'सनातन' : 'Sanatan'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {searchOpen && (
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'खोजें...' : 'Search katha, bhajan...'}
              style={{
                height: '38px',
                borderRadius: '19px',
                border: '1px solid var(--brand-saffron)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                padding: '0 14px',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          )}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '19px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Search size={18} />
          </button>
          <Link
            to="/profiles"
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
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {WATCH_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                height: '36px',
                padding: '0 16px',
                borderRadius: '18px',
                border: isActive ? 'none' : '1px solid var(--border-subtle)',
                background: isActive ? 'var(--brand-saffron)' : 'var(--bg-card)',
                color: isActive ? '#0F0D18' : 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}
            >
              {cat.label[lang]}
            </button>
          );
        })}
      </div>

      {/* Hero Featured Live Card */}
      <div
        style={{
          minHeight: '300px',
          borderRadius: '20px',
          background: 'var(--card-maroon)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <svg
          width="300"
          height="300"
          viewBox="0 0 240 240"
          aria-hidden="true"
          style={{ position: 'absolute', right: '-60px', top: '-20px', opacity: 0.1 }}
        >
          <path
            d="M124 18 C 96 56, 74 94, 76 124 C 78 154, 98 172, 120 172 C 142 172, 162 154, 164 124 C 166 94, 152 60, 124 18 Z"
            fill="#F6F1E7"
          />
          <path
            d="M40 188 C 60 212, 180 212, 200 188"
            fill="none"
            stroke="#F6F1E7"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', zIndex: 1 }}>
          <span
            style={{
              height: '24px',
              padding: '0 10px',
              borderRadius: '12px',
              background: 'var(--status-live)',
              color: '#FFF4EC',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            LIVE
          </span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#F2C9B8' }}>
            {lang === 'hi' ? 'दिन 3 / 7 · 2.1k देख रहे हैं' : 'Day 3 of 7 · 2.1k watching'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '24px 0', zIndex: 1 }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 44px)',
              fontWeight: 600,
              lineHeight: 1.1,
              color: '#F6F1E7',
            }}
          >
            {lang === 'hi' ? 'श्रीमद् भागवत कथा' : 'Shrimad Bhagwat Katha'}
          </h2>
          <p style={{ fontSize: '14px', fontWeight: 500, color: '#F2C9B8' }}>
            {lang === 'hi' ? 'वृन्दावन से · सात दिवसीय कथा' : 'Live from Vrindavan · 7-Day Discourse'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', maxWidth: '400px', zIndex: 1 }}>
          <Link
            to="/player/sunderkand"
            style={{
              flex: 1,
              height: '46px',
              borderRadius: '12px',
              background: 'var(--brand-saffron)',
              color: '#0F0D18',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: 800,
            }}
          >
            <Play size={16} fill="currentColor" />
            {lang === 'hi' ? 'अभी देखें' : 'Watch now'}
          </Link>

          <button
            type="button"
            onClick={() => setInMyList((prev) => !prev)}
            style={{
              height: '46px',
              padding: '0 18px',
              borderRadius: '12px',
              border: '1.5px solid #F2C9B8',
              background: inMyList ? 'rgba(246, 241, 231, 0.15)' : 'transparent',
              color: '#F6F1E7',
              fontSize: '14px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            {inMyList ? <Check size={16} /> : '+'}
            {lang === 'hi' ? (inMyList ? 'सूची में' : 'मेरी सूची') : inMyList ? 'In list' : 'My list'}
          </button>
        </div>
      </div>

      {/* Continue Watching Row */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>
            {lang === 'hi' ? 'देखना जारी रखें' : 'Continue watching'}
          </h3>
          <Link to="/player/sunderkand" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'सभी देखें' : 'See all'}
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '14px',
          }}
        >
          {filteredVideos.map((video) => (
            <Link
              key={video.id}
              to={`/player/${video.id}`}
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              <div
                style={{
                  height: '112px',
                  borderRadius: '14px',
                  background: video.bgColor,
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: '-6px',
                    top: '-24px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '104px',
                    fontWeight: 600,
                    lineHeight: 1,
                    color: '#F6F1E7',
                    opacity: 0.12,
                  }}
                >
                  {video.glyph}
                </span>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '19px',
                    fontWeight: 600,
                    lineHeight: 1.15,
                    color: '#F6F1E7',
                  }}
                >
                  {video.title[lang]}
                </div>
              </div>

              <div style={{ height: '3px', borderRadius: '2px', background: 'var(--border-subtle)' }}>
                <div
                  style={{
                    width: `${video.progress}%`,
                    height: '3px',
                    borderRadius: '2px',
                    background: 'var(--brand-saffron)',
                  }}
                />
              </div>

              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {video.subtitle[lang]}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Aarti Live Now Row */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>
            {lang === 'hi' ? 'आरती · अभी लाइव' : 'Aarti · live now'}
          </h3>
          <Link to="/player/sunderkand" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'सभी देखें' : 'See all'}
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '12px',
          }}
        >
          {LIVE_AARTIS.map((aarti) => (
            <Link
              key={aarti.id}
              to="/play/sunderkand"
              style={{
                height: '68px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '5px',
                  background: 'var(--status-live)',
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{aarti.title[lang]}</div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {aarti.location[lang]} · {aarti.viewers}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}