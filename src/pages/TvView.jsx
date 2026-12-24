import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Radio,
  SunMedium,
  BookOpen,
  Landmark,
  Users,
  CreditCard,
  Settings,
  LogIn,
  Play,
  Check,
  Flame,
} from 'lucide-react';
import SanatanLogo from '../components/SanatanLogo';
import {
  INITIAL_PROFILES,
  CONTINUE_WATCHING,
  LIVE_AARTIS,
  RASHIS,
  GURUKUL_COURSES,
  YATRA_PACKAGES,
} from '../data/mockData';

const TV_MENU = [
  { id: 'watch', label: { hi: 'देखें', en: 'Watch' }, icon: Tv },
  { id: 'live', label: { hi: 'लाइव आरती', en: 'Live Aarti' }, icon: Radio },
  { id: 'astro', label: { hi: 'ज्योतिष', en: 'Astro' }, icon: SunMedium },
  { id: 'gurukul', label: { hi: 'गुरुकुल', en: 'Gurukul' }, icon: BookOpen },
  { id: 'yatra', label: { hi: 'यात्रा', en: 'Yatra' }, icon: Landmark },
  { id: 'profiles', label: { hi: 'प्रोफ़ाइल', en: 'Profiles' }, icon: Users },
  { id: 'plans', label: { hi: 'सदस्यता', en: 'Subscription' }, icon: CreditCard },
  { id: 'settings', label: { hi: 'सेटिंग्स', en: 'Settings' }, icon: Settings },
  { id: 'login', label: { hi: 'साइन इन', en: 'Sign In' }, icon: LogIn },
];

export default function TvView({
  lang = 'en',
  setLang,
  theme = 'dark',
  toggleTheme,
  activeProfile,
  setActiveProfile,
}) {
  const [activeNav, setActiveNav] = useState('watch');
  const [playingVideo, setPlayingVideo] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [selectedRashiId, setSelectedRashiId] = useState('mesh');
  const [tvPhone, setTvPhone] = useState('');
  const [localLang, setLocalLang] = useState(lang);
  const [localDark, setLocalDark] = useState(theme === 'dark');

  // Use parent state if provided, otherwise fall back to local TV state
  const currentLang = setLang ? lang : localLang;
  const switchLang = (next) => (setLang ? setLang(next) : setLocalLang(next));
  const isDark = toggleTheme ? theme === 'dark' : localDark;
  const switchTheme = () => (toggleTheme ? toggleTheme() : setLocalDark((d) => !d));

  const bg = isDark ? '#0F0D18' : '#F6F1E7';
  const sidebarBg = isDark ? '#14111F' : '#EFE8DA';
  const cardBg = isDark ? '#1A1726' : '#FFFFFF';
  const borderCol = isDark ? '#2A2536' : '#E7DDCB';
  const textMain = isDark ? '#F6F1E7' : '#1A1626';
  const textSub = isDark ? '#A89E92' : '#6F665C';

  const currentProfile = activeProfile || INITIAL_PROFILES[0];
  const selectedRashi = RASHIS.find((r) => r.id === selectedRashiId) || RASHIS[0];

  const cards =
    activeNav === 'live'
      ? LIVE_AARTIS.map((a) => ({
          id: a.id,
          title: a.title[currentLang],
          subtitle: `${a.location[currentLang]} · ${a.viewers} watching`,
          bg: '#5B1F1A',
          badge: 'LIVE',
          playable: true,
        }))
      : activeNav === 'yatra'
      ? YATRA_PACKAGES.map((y) => ({
          id: y.id,
          title: y.title[currentLang],
          subtitle: y.subtitle[currentLang],
          bg: y.bgColor,
          badge: y.price,
          playable: false,
        }))
      : CONTINUE_WATCHING.map((v) => ({
          id: v.id,
          title: v.title[currentLang],
          subtitle: v.subtitle[currentLang],
          bg: v.bgColor,
          badge: v.duration,
          playable: true,
        }));

  // Simulate TV Remote D-Pad navigation with Keyboard Arrow Keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setFocusedIndex((prev) => (prev + 1) % cards.length);
      } else if (e.key === 'ArrowLeft') {
        setFocusedIndex((prev) => (prev - 1 + cards.length) % cards.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cards.length]);

  const handleSelectTvProfile = (profile) => {
    if (setActiveProfile) setActiveProfile(profile);
    // Stay inside TV mode — switch straight to Watch tab!
    setActiveNav('watch');
  };

  if (playingVideo) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#0A0812',
          color: '#F6F1E7',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '32px 44px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={() => setPlayingVideo(null)}
            style={{
              height: '46px',
              padding: '0 22px',
              borderRadius: '12px',
              border: '2px solid #F0761B',
              background: '#1A1726',
              color: '#F6F1E7',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ← {currentLang === 'hi' ? 'टीवी पर वापस जाएं' : 'Back to TV'}
          </button>
          <span style={{ fontSize: '12px', fontWeight: 800, color: '#F0761B', letterSpacing: '0.12em' }}>
            SMART TV PLAYER · 4K
          </span>
        </div>

        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'center' }}>
          <div style={{ fontSize: '44px', fontWeight: 700 }}>{playingVideo.title}</div>
          <div style={{ fontSize: '16px', color: '#A89E92' }}>{playingVideo.subtitle}</div>
          <div
            style={{
              width: '86px',
              height: '86px',
              borderRadius: '43px',
              background: '#F0761B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '12px',
            }}
          >
            <Play size={36} fill="#0F0D18" color="#0F0D18" />
          </div>
        </div>

        <div style={{ height: '6px', borderRadius: '3px', background: '#2A2536', overflow: 'hidden' }}>
          <div style={{ width: '42%', height: '6px', background: '#F0761B' }} />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: bg,
        color: textMain,
        display: 'flex',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* TV Left Sidebar Rail */}
      <aside
        style={{
          width: '240px',
          background: sidebarBg,
          borderRight: `1px solid ${borderCol}`,
          padding: '24px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div onClick={() => setActiveNav('watch')} style={{ cursor: 'pointer' }}>
            <SanatanLogo size={34} />
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {TV_MENU.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setFocusedIndex(0);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: active ? 'rgba(240, 118, 27, 0.16)' : 'transparent',
                    border: active ? '2px solid #F0761B' : '2px solid transparent',
                    color: active ? '#F0761B' : textSub,
                    fontSize: '15px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <Icon size={20} />
                  <span>{item.label[currentLang]}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            padding: '12px',
            borderRadius: '14px',
            background: cardBg,
            border: `1px solid ${borderCol}`,
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: textSub, letterSpacing: '0.12em' }}>
            SMART TV · 4K
          </span>
          <span style={{ fontSize: '14px', fontWeight: 700 }}>
            {currentProfile.name[currentLang]} ({currentProfile.ageGroup})
          </span>
          <Link to="/watch" style={{ fontSize: '12px', color: '#F0761B', fontWeight: 700, marginTop: '4px' }}>
            {currentLang === 'hi' ? 'वेब व्यू पर जाएं →' : 'Exit to Web View →'}
          </Link>
        </div>
      </aside>

      {/* Main 16:9 TV Stage */}
      <main
        style={{
          flex: 1,
          padding: '36px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
          overflowY: 'auto',
        }}
      >
        {/* WATCH / LIVE AARTI / YATRA */}
        {(activeNav === 'watch' || activeNav === 'live' || activeNav === 'yatra') && (
          <>
            <div
              style={{
                minHeight: '280px',
                borderRadius: '24px',
                background:
                  activeNav === 'yatra'
                    ? 'linear-gradient(120deg, #24204A 0%, #163A3A 100%)'
                    : 'linear-gradient(120deg, #5B1F1A 0%, #24204A 100%)',
                padding: '36px 40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '14px',
              }}
            >
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: '5px 12px',
                  borderRadius: '12px',
                  background: activeNav === 'yatra' ? '#F0761B' : '#D9412F',
                  color: activeNav === 'yatra' ? '#0F0D18' : '#FFF4EC',
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                }}
              >
                {activeNav === 'yatra'
                  ? currentLang === 'hi'
                    ? 'मई से यात्रा प्रारंभ'
                    : 'SEASON OPENS MAY'
                  : 'LIVE NOW'}
              </span>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 600, color: '#F6F1E7', lineHeight: 1.1 }}>
                {activeNav === 'yatra'
                  ? currentLang === 'hi'
                    ? 'चार धाम यात्रा'
                    : 'Char Dham Yatra'
                  : currentLang === 'hi'
                  ? 'श्रीमद् भागवत कथा'
                  : 'Shrimad Bhagwat Katha'}
              </h1>

              <p style={{ fontSize: '16px', color: '#F2C9B8', maxWidth: '620px' }}>
                {activeNav === 'yatra'
                  ? currentLang === 'hi'
                    ? '11 दिन · यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ'
                    : '11 days · Yamunotri · Gangotri · Kedarnath · Badrinath'
                  : currentLang === 'hi'
                  ? 'वृन्दावन से 4K अल्ट्रा HD में सीधा प्रसारण।'
                  : 'Live from Vrindavan in 4K Ultra HD.'}
              </p>

              <div style={{ marginTop: '6px' }}>
                <button
                  type="button"
                  onClick={() =>
                    setPlayingVideo({
                      title:
                        activeNav === 'yatra'
                          ? currentLang === 'hi'
                            ? 'चार धाम यात्रा'
                            : 'Char Dham Yatra'
                          : currentLang === 'hi'
                          ? 'श्रीमद् भागवत कथा'
                          : 'Shrimad Bhagwat Katha',
                      subtitle:
                        activeNav === 'yatra'
                          ? currentLang === 'hi'
                            ? '11 दिन · यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ'
                            : '11 days · Yamunotri · Gangotri · Kedarnath · Badrinath'
                          : currentLang === 'hi'
                          ? 'वृन्दावन से · 4K लाइव'
                          : 'Live from Vrindavan · 4K Ultra HD',
                    })
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    height: '50px',
                    padding: '0 28px',
                    borderRadius: '14px',
                    border: 'none',
                    background: '#F0761B',
                    color: '#0F0D18',
                    fontSize: '16px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <Play size={18} fill="currentColor" />
                  {activeNav === 'yatra'
                    ? currentLang === 'hi'
                      ? 'योजना बनाएं'
                      : 'Plan Yatra'
                    : currentLang === 'hi'
                    ? 'अभी चलाएं'
                    : 'Play Live'}
                </button>
              </div>
            </div>

            <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 800 }}>
                {activeNav === 'live'
                  ? currentLang === 'hi'
                    ? 'लाइव मंदिर आरती'
                    : 'Live Temple Aarti'
                  : activeNav === 'yatra'
                  ? currentLang === 'hi'
                    ? 'तीर्थ यात्रा पैकेज'
                    : 'Pilgrimage Packages'
                  : currentLang === 'hi'
                  ? 'देखना जारी रखें'
                  : 'Continue Watching'}
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px' }}>
                {cards.map((card, idx) => {
                  const isFocused = focusedIndex === idx;
                  const inner = (
                    <div
                      onMouseEnter={() => setFocusedIndex(idx)}
                      style={{
                        borderRadius: '18px',
                        background: card.bg,
                        padding: '22px',
                        minHeight: '160px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        border: isFocused ? '3px solid #F0761B' : '3px solid transparent',
                        transform: isFocused ? 'scale(1.03)' : 'scale(1)',
                        transition: 'all 0.2s ease',
                        color: '#F6F1E7',
                      }}
                    >
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          padding: '4px 10px',
                          borderRadius: '8px',
                          background: 'rgba(15, 13, 24, 0.55)',
                          fontSize: '11px',
                          fontWeight: 800,
                        }}
                      >
                        {card.badge}
                      </span>
                      <div>
                        <div style={{ fontSize: '22px', fontWeight: 700 }}>{card.title}</div>
                        <div style={{ fontSize: '13px', color: 'rgba(246, 241, 231, 0.85)', marginTop: '4px' }}>
                          {card.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                  return card.playable ? (
                    <div
                      key={card.id}
                      onClick={() => setPlayingVideo({ title: card.title, subtitle: card.subtitle })}
                      style={{ cursor: 'pointer' }}
                    >
                      {inner}
                    </div>
                  ) : (
                    <div key={card.id}>{inner}</div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* ASTRO / JYOTISH TAB (TV Layout) */}
        {activeNav === 'astro' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
                {currentLang === 'hi' ? 'ज्योतिष · पंचांग' : 'Astro · Panchang'}
              </h1>
              <p style={{ color: textSub, fontSize: '15px' }}>Indore · Sat, 12 Dec</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '16px',
                background: cardBg,
                border: `1px solid ${borderCol}`,
                borderRadius: '20px',
                padding: '28px',
              }}
            >
              {[
                ['TITHI', currentLang === 'hi' ? 'द्वादशी' : 'Dwadashi'],
                ['NAKSHATRA', currentLang === 'hi' ? 'रोहिणी' : 'Rohini'],
                ['PAKSHA', currentLang === 'hi' ? 'शुक्ल' : 'Shukla'],
                ['SUNRISE', '06:54 AM'],
                ['SUNSET', '05:42 PM'],
                ['RAHU KAAL', '09:36 – 10:57'],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: label === 'RAHU KAAL' ? '#F0761B' : textSub }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 700, color: label === 'RAHU KAAL' ? '#F0761B' : textMain, marginTop: '4px' }}>
                    {val}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {RASHIS.map((r) => {
                const active = r.id === selectedRashiId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRashiId(r.id)}
                    style={{
                      padding: '12px 22px',
                      borderRadius: '22px',
                      border: active ? '2px solid #F0761B' : `1px solid ${borderCol}`,
                      background: active ? '#F0761B' : cardBg,
                      color: active ? '#0F0D18' : textMain,
                      fontSize: '16px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {r.name[currentLang]}
                  </button>
                );
              })}
            </div>

            <div style={{ background: cardBg, border: `1px solid ${borderCol}`, borderRadius: '18px', padding: '24px', fontSize: '18px', lineHeight: 1.6 }}>
              <strong style={{ color: '#F0761B' }}>{selectedRashi.name[currentLang]}: </strong>
              {selectedRashi.prediction[currentLang]}
            </div>
          </div>
        )}

        {/* GURUKUL TAB (TV Layout) */}
        {activeNav === 'gurukul' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
                {currentLang === 'hi' ? 'गुरुकुल' : 'Gurukul'}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '20px', background: cardBg, border: `1px solid ${borderCol}`, color: '#F0761B', fontWeight: 800 }}>
                <Flame size={18} />
                {currentLang === 'hi' ? '12-दिन स्ट्रीक' : '12-day streak'}
              </div>
            </div>

            <div style={{ background: '#5B1F1A', borderRadius: '22px', padding: '32px', color: '#F6F1E7' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#F2C9B8', letterSpacing: '0.14em' }}>
                {currentLang === 'hi' ? 'आज का श्लोक · गीता 2.47' : 'SHLOKA OF THE DAY · GITA 2.47'}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.3, margin: '14px 0' }}>
                कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
              </div>
              <div style={{ fontSize: '18px', color: '#F2C9B8' }}>
                {currentLang === 'hi'
                  ? 'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं।'
                  : 'You have a right to your action alone, never to its fruit.'}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px' }}>
              {GURUKUL_COURSES.map((c) => (
                <div key={c.id} style={{ background: cardBg, border: `1px solid ${borderCol}`, borderRadius: '18px', padding: '22px', display: 'flex', alignItems: 'center', gap: '18px' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '14px', background: c.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '28px', color: '#F6F1E7' }}>
                    {c.glyph}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '19px', fontWeight: 700 }}>{c.title[currentLang]}</div>
                    <div style={{ height: '6px', background: borderCol, borderRadius: '3px', marginTop: '10px' }}>
                      <div style={{ width: `${c.percent}%`, height: '6px', background: '#F0761B', borderRadius: '3px' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROFILES TAB (Stays inside TV mode!) */}
        {activeNav === 'profiles' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
              {currentLang === 'hi' ? 'कौन देख रहा है?' : "Who's watching?"}
            </h1>
            <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {INITIAL_PROFILES.map((p) => {
                const isSelected = currentProfile.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectTvProfile(p)}
                    style={{
                      width: '210px',
                      padding: '28px 20px',
                      borderRadius: '22px',
                      background: cardBg,
                      border: isSelected ? `3px solid ${p.borderColor}` : `2px solid ${borderCol}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      color: textMain,
                    }}
                  >
                    <div style={{ width: '100px', height: '100px', borderRadius: '50px', background: p.bgColor, border: `3px solid ${p.borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '44px', color: '#F6F1E7' }}>
                      {p.initial[currentLang]}
                    </div>
                    <span style={{ fontSize: '20px', fontWeight: 700 }}>{p.name[currentLang]}</span>
                    <span style={{ fontSize: '13px', color: textSub }}>{p.ageLabel[currentLang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBSCRIPTION PLANS TAB (TV Layout) */}
        {activeNav === 'plans' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
              {currentLang === 'hi' ? 'सदस्यता प्लान' : 'Subscription Plans'}
            </h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px' }}>
              {[
                { name: 'Bhakt', price: currentLang === 'hi' ? 'निःशुल्क' : 'Free', desc: 'Live aarti, daily panchang, 1 profile, with ads.' },
                { name: 'Sadhak', price: '₹ 149 / mo', featured: true, desc: 'Ad-free katha, downloads, Manas AI, 2 profiles.' },
                { name: 'Parivar', price: '₹ 249 / mo', desc: '5 profiles, kids & senior modes, Gurukul & Yatra priority.' },
              ].map((plan) => (
                <div
                  key={plan.name}
                  style={{
                    background: cardBg,
                    border: plan.featured ? '3px solid #F0761B' : `1px solid ${borderCol}`,
                    borderRadius: '22px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ fontSize: '28px', fontWeight: 700 }}>{plan.name}</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: '#F0761B' }}>{plan.price}</div>
                  <div style={{ fontSize: '14px', color: textSub, lineHeight: 1.5 }}>{plan.desc}</div>
                  <button
                    type="button"
                    onClick={() => alert(`Selected ${plan.name} plan on TV!`)}
                    style={{
                      marginTop: 'auto',
                      height: '46px',
                      borderRadius: '12px',
                      border: 'none',
                      background: plan.featured ? '#F0761B' : borderCol,
                      color: plan.featured ? '#0F0D18' : textMain,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {currentLang === 'hi' ? 'चुनें' : 'Select'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB (TV Layout) */}
        {activeNav === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '640px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
              {currentLang === 'hi' ? 'सेटिंग्स' : 'Settings'}
            </h1>
            <button
              type="button"
              onClick={() => switchLang(currentLang === 'hi' ? 'en' : 'hi')}
              style={{ padding: '22px', borderRadius: '18px', background: cardBg, border: `1px solid ${borderCol}`, color: textMain, fontSize: '18px', fontWeight: 700, display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <span>{currentLang === 'hi' ? 'भाषा (Language)' : 'Language'}</span>
              <span style={{ color: '#F0761B' }}>{currentLang === 'hi' ? 'हिन्दी → English' : 'English → हिन्दी'}</span>
            </button>
            <button
              type="button"
              onClick={switchTheme}
              style={{ padding: '22px', borderRadius: '18px', background: cardBg, border: `1px solid ${borderCol}`, color: textMain, fontSize: '18px', fontWeight: 700, display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <span>{currentLang === 'hi' ? 'थीम (Theme)' : 'Theme'}</span>
              <span style={{ color: '#F0761B' }}>{isDark ? 'Dark → Light' : 'Light → Dark'}</span>
            </button>
            <div style={{ padding: '22px', borderRadius: '18px', background: cardBg, border: `1px solid ${borderCol}`, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Check size={20} color="#F0761B" />
              <span>{currentLang === 'hi' ? '4K अल्ट्रा HD स्ट्रीमिंग सक्रिय' : '4K Ultra HD Streaming Enabled'}</span>
            </div>
          </div>
        )}

        {/* SIGN IN / LOGIN TAB (TV Layout) */}
        {activeNav === 'login' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '520px', justifyContent: 'center', flex: 1 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: 600 }}>
              {currentLang === 'hi' ? 'टीवी पर साइन इन करें' : 'Sign in on TV'}
            </h1>
            <p style={{ color: textSub, fontSize: '16px' }}>
              {currentLang === 'hi' ? 'अपना 10-अंकों का मोबाइल नंबर दर्ज करें:' : 'Enter your 10-digit mobile number:'}
            </p>
            <input
              type="tel"
              maxLength={10}
              value={tvPhone}
              onChange={(e) => setTvPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="98765 43210"
              style={{
                height: '58px',
                borderRadius: '14px',
                border: '2px solid #F0761B',
                background: cardBg,
                color: textMain,
                fontSize: '22px',
                fontWeight: 700,
                padding: '0 20px',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => setActiveNav('profiles')}
              style={{
                height: '58px',
                borderRadius: '14px',
                border: 'none',
                background: '#F0761B',
                color: '#0F0D18',
                fontSize: '18px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {currentLang === 'hi' ? 'OTP भेजें और जारी रखें' : 'Send OTP & Continue'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}