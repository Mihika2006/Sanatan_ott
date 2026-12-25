import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Radio,
  SunMedium,
  BookOpen,
  Landmark,
  UserCircle2,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Check,
  Flame,
  CreditCard,
  Settings,
  LogIn,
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

// Minimal Hotstar-style TV sidebar
const TV_MENU = [
  { id: 'watch', label: { hi: 'देखें', en: 'Watch' }, icon: Tv },
  { id: 'live', label: { hi: 'लाइव आरती', en: 'Live Aarti' }, icon: Radio },
  { id: 'astro', label: { hi: 'ज्योतिष', en: 'Astro' }, icon: SunMedium },
  { id: 'gurukul', label: { hi: 'गुरुकुल', en: 'Gurukul' }, icon: BookOpen },
  { id: 'yatra', label: { hi: 'यात्रा', en: 'Yatra' }, icon: Landmark },
  { id: 'myspace', label: { hi: 'मेरा स्थान', en: 'My Space' }, icon: UserCircle2 },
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
  const [mySpaceTab, setMySpaceTab] = useState('profiles'); // profiles | plans | settings | login
  const [playingVideo, setPlayingVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(38);
  const [speed, setSpeed] = useState('1×');

  // Interactive Subscription State
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly | yearly
  const [selectedPlan, setSelectedPlan] = useState('sadhak'); // bhakt | sadhak | parivar

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [selectedRashiId, setSelectedRashiId] = useState('mesh');
  const [tvPhone, setTvPhone] = useState('');
  const [localLang, setLocalLang] = useState(lang);
  const [localDark, setLocalDark] = useState(theme === 'dark');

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

  // D-Pad Arrow Key simulation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (playingVideo) {
        if (e.key === ' ') {
          e.preventDefault();
          setIsPlaying((p) => !p);
        } else if (e.key === 'ArrowRight') {
          setProgress((p) => Math.min(100, p + 5));
        } else if (e.key === 'ArrowLeft') {
          setProgress((p) => Math.max(0, p - 5));
        } else if (e.key === 'Escape') {
          setPlayingVideo(null);
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        setFocusedIndex((prev) => (prev + 1) % cards.length);
      } else if (e.key === 'ArrowLeft') {
        setFocusedIndex((prev) => (prev - 1 + cards.length) % cards.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cards.length, playingVideo]);

  const handleSelectTvProfile = (profile) => {
    if (setActiveProfile) setActiveProfile(profile);
    setActiveNav('watch');
  };

  // FULL TV PLAYER (Interactive Play/Pause, Skip, Scrubber, Audio/Quality/Speed)
  if (playingVideo) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'radial-gradient(circle at center, #24192F 0%, #0A0812 75%)',
          color: '#F6F1E7',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '32px 48px',
        }}
      >
        {/* Top Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={() => setPlayingVideo(null)}
            style={{
              height: '44px',
              padding: '0 22px',
              borderRadius: '12px',
              border: '2px solid #F0761B',
              background: 'rgba(26,23,38,0.85)',
              color: '#F6F1E7',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ← {currentLang === 'hi' ? 'टीवी पर वापस जाएं' : 'Back to TV'}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#F0761B', letterSpacing: '0.12em' }}>
              SMART TV PLAYER · 4K HDR
            </span>
          </div>
        </div>

        {/* Center Transport Controls */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 700 }}>
            {playingVideo.title}
          </div>
          <div style={{ fontSize: '16px', color: '#A89E92' }}>{playingVideo.subtitle}</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '28px', marginTop: '14px' }}>
            <button
              type="button"
              onClick={() => setProgress((p) => Math.max(0, p - 10))}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '28px',
                border: '1px solid #3A3450',
                background: 'rgba(26,23,38,0.85)',
                color: '#F6F1E7',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="-10s"
            >
              <RotateCcw size={22} />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                width: '86px',
                height: '86px',
                borderRadius: '43px',
                border: 'none',
                background: '#F0761B',
                color: '#0F0D18',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(240,118,27,0.4)',
              }}
            >
              {isPlaying ? <Pause size={36} fill="#0F0D18" /> : <Play size={36} fill="#0F0D18" />}
            </button>

            <button
              type="button"
              onClick={() => setProgress((p) => Math.min(100, p + 10))}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '28px',
                border: '1px solid #3A3450',
                background: 'rgba(26,23,38,0.85)',
                color: '#F6F1E7',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="+10s"
            >
              <RotateCw size={22} />
            </button>
          </div>
        </div>

        {/* Bottom Scrubber & Meta Pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700 }}>
              {Math.floor((progress / 100) * 72)}:18
            </span>
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                setProgress(Math.round(pct));
              }}
              style={{
                flex: 1,
                height: '8px',
                borderRadius: '4px',
                background: '#2A2536',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <div style={{ width: `${progress}%`, height: '8px', borderRadius: '4px', background: '#F0761B' }} />
            </div>
            <span style={{ fontSize: '13px', color: '#A89E92', fontWeight: 700 }}>1:12:04</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              style={{
                height: '36px',
                padding: '0 14px',
                borderRadius: '18px',
                border: '1px solid #3A3450',
                background: '#1A1726',
                color: '#F6F1E7',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              {isMuted ? 'Muted' : 'Audio · हिन्दी'}
            </button>
            <div
              style={{
                height: '36px',
                padding: '0 14px',
                borderRadius: '18px',
                border: '1px solid #3A3450',
                background: '#1A1726',
                display: 'flex',
                alignItems: 'center',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              Auto · 4K
            </div>
            <button
              type="button"
              onClick={() => {
                const list = ['1×', '1.25×', '1.5×', '2×'];
                setSpeed(list[(list.indexOf(speed) + 1) % list.length]);
              }}
              style={{
                height: '36px',
                padding: '0 14px',
                borderRadius: '18px',
                border: '1px solid #3A3450',
                background: '#1A1726',
                color: '#F6F1E7',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              {speed}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const PLANS = [
    {
      id: 'bhakt',
      name: 'Bhakt',
      priceMonthly: currentLang === 'hi' ? 'निःशुल्क' : 'Free',
      priceYearly: currentLang === 'hi' ? 'निःशुल्क' : 'Free',
      desc: 'Live aarti, daily panchang, 1 profile, with ads.',
    },
    {
      id: 'sadhak',
      name: 'Sadhak',
      priceMonthly: '₹ 149 / mo',
      priceYearly: '₹ 1,499 / yr',
      desc: 'Ad-free katha, downloads, Manas AI, 2 profiles.',
    },
    {
      id: 'parivar',
      name: 'Parivar',
      priceMonthly: '₹ 249 / mo',
      priceYearly: '₹ 2,499 / yr',
      desc: '5 profiles, kids & senior modes, Gurukul & Yatra priority.',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: bg, color: textMain, display: 'flex', fontFamily: 'var(--font-sans)' }}>
      {/* Hotstar-style Minimal TV Sidebar */}
      <aside
        style={{
          width: '230px',
          background: sidebarBg,
          borderRight: `1px solid ${borderCol}`,
          padding: '26px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div onClick={() => setActiveNav('watch')} style={{ cursor: 'pointer' }}>
            <SanatanLogo size={34} />
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                    padding: '13px 16px',
                    borderRadius: '14px',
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
      <main style={{ flex: 1, padding: '36px 44px', display: 'flex', flexDirection: 'column', gap: '28px', overflowY: 'auto' }}>
        {/* WATCH / LIVE / YATRA */}
        {(activeNav === 'watch' || activeNav === 'live' || activeNav === 'yatra') && (
          <>
            <div
              style={{
                minHeight: '270px',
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
                }}
              >
                {activeNav === 'yatra' ? 'SEASON OPENS MAY' : 'LIVE NOW'}
              </span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '46px', fontWeight: 600, color: '#F6F1E7' }}>
                {activeNav === 'yatra'
                  ? currentLang === 'hi' ? 'चार धाम यात्रा' : 'Char Dham Yatra'
                  : currentLang === 'hi' ? 'श्रीमद् भागवत कथा' : 'Shrimad Bhagwat Katha'}
              </h1>
              <button
                type="button"
                onClick={() =>
                  setPlayingVideo({
                    title: currentLang === 'hi' ? 'श्रीमद् भागवत कथा' : 'Shrimad Bhagwat Katha',
                    subtitle: currentLang === 'hi' ? 'वृन्दावन से · 4K लाइव' : 'Live from Vrindavan · 4K Ultra HD',
                  })
                }
                style={{
                  alignSelf: 'flex-start',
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
                {currentLang === 'hi' ? 'अभी चलाएं' : 'Play Live'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px' }}>
              {cards.map((card, idx) => {
                const isFocused = focusedIndex === idx;
                return (
                  <div
                    key={card.id}
                    onMouseEnter={() => setFocusedIndex(idx)}
                    onClick={() => card.playable && setPlayingVideo({ title: card.title, subtitle: card.subtitle })}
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
                      cursor: card.playable ? 'pointer' : 'default',
                    }}
                  >
                    <span style={{ alignSelf: 'flex-start', padding: '4px 10px', borderRadius: '8px', background: 'rgba(15, 13, 24, 0.55)', fontSize: '11px', fontWeight: 800 }}>
                      {card.badge}
                    </span>
                    <div>
                      <div style={{ fontSize: '22px', fontWeight: 700 }}>{card.title}</div>
                      <div style={{ fontSize: '13px', opacity: 0.85, marginTop: '4px' }}>{card.subtitle}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ASTRO / JYOTISH */}
        {activeNav === 'astro' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600 }}>
              {currentLang === 'hi' ? 'ज्योतिष · पंचांग' : 'Astro · Panchang'}
            </h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '16px', background: cardBg, border: `1px solid ${borderCol}`, borderRadius: '20px', padding: '28px' }}>
              {[
                ['TITHI', currentLang === 'hi' ? 'द्वादशी' : 'Dwadashi'],
                ['NAKSHATRA', currentLang === 'hi' ? 'रोहिणी' : 'Rohini'],
                ['PAKSHA', currentLang === 'hi' ? 'शुक्ल' : 'Shukla'],
                ['SUNRISE', '06:54 AM'],
                ['SUNSET', '05:42 PM'],
                ['RAHU KAAL', '09:36 – 10:57'],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: label === 'RAHU KAAL' ? '#F0761B' : textSub }}>{label}</div>
                  <div style={{ fontSize: '26px', fontWeight: 700, color: label === 'RAHU KAAL' ? '#F0761B' : textMain, marginTop: '4px' }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {RASHIS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRashiId(r.id)}
                  style={{
                    padding: '12px 22px',
                    borderRadius: '22px',
                    border: r.id === selectedRashiId ? '2px solid #F0761B' : `1px solid ${borderCol}`,
                    background: r.id === selectedRashiId ? '#F0761B' : cardBg,
                    color: r.id === selectedRashiId ? '#0F0D18' : textMain,
                    fontSize: '16px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {r.name[currentLang]}
                </button>
              ))}
            </div>
            <div style={{ background: cardBg, border: `1px solid ${borderCol}`, borderRadius: '18px', padding: '24px', fontSize: '18px', lineHeight: 1.6 }}>
              <strong style={{ color: '#F0761B' }}>{selectedRashi.name[currentLang]}: </strong>
              {selectedRashi.prediction[currentLang]}
            </div>
          </div>
        )}

        {/* GURUKUL */}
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
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#F2C9B8', letterSpacing: '0.14em' }}>SHLOKA OF THE DAY · GITA 2.47</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.3, margin: '14px 0' }}>
                कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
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

        {/* MY SPACE (Hotstar-style Hub: Profiles, Subscription, Settings, Sign In) */}
        {activeNav === 'myspace' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
            {/* Top Profile / Sign-In Action Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 600 }}>
                  {currentLang === 'hi' ? 'मेरा स्थान' : 'My Space'}
                </h1>
                <p style={{ color: textSub, fontSize: '14px' }}>
                  {currentProfile.name[currentLang]} · {selectedPlan.toUpperCase()} Plan
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { id: 'profiles', label: currentLang === 'hi' ? 'प्रोफ़ाइल' : 'Profiles', icon: UserCircle2 },
                  { id: 'plans', label: currentLang === 'hi' ? 'सदस्यता' : 'Subscription', icon: CreditCard },
                  { id: 'settings', label: currentLang === 'hi' ? 'सेटिंग्स' : 'Settings', icon: Settings },
                  { id: 'login', label: currentLang === 'hi' ? 'साइन इन' : 'Sign In', icon: LogIn },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = mySpaceTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMySpaceTab(tab.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 18px',
                        borderRadius: '12px',
                        border: active ? '2px solid #F0761B' : `1px solid ${borderCol}`,
                        background: active ? 'rgba(240,118,27,0.16)' : cardBg,
                        color: active ? '#F0761B' : textMain,
                        fontSize: '14px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={17} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {mySpaceTab === 'profiles' && (
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                {INITIAL_PROFILES.map((p) => {
                  const isSelected = currentProfile.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectTvProfile(p)}
                      style={{
                        width: '200px',
                        padding: '26px 18px',
                        borderRadius: '22px',
                        background: cardBg,
                        border: isSelected ? `3px solid ${p.borderColor}` : `2px solid ${borderCol}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        color: textMain,
                      }}
                    >
                      <div style={{ width: '92px', height: '92px', borderRadius: '46px', background: p.bgColor, border: `3px solid ${p.borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '40px', color: '#F6F1E7' }}>
                        {p.initial[currentLang]}
                      </div>
                      <span style={{ fontSize: '19px', fontWeight: 700 }}>{p.name[currentLang]}</span>
                      <span style={{ fontSize: '12px', color: textSub }}>{p.ageLabel[currentLang]}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {mySpaceTab === 'plans' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Monthly / Yearly Toggle */}
                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '6px', padding: '5px', borderRadius: '14px', background: cardBg, border: `1px solid ${borderCol}` }}>
                  {['monthly', 'yearly'].map((cycle) => (
                    <button
                      key={cycle}
                      type="button"
                      onClick={() => setBillingCycle(cycle)}
                      style={{
                        padding: '9px 20px',
                        borderRadius: '10px',
                        border: 'none',
                        background: billingCycle === cycle ? '#F0761B' : 'transparent',
                        color: billingCycle === cycle ? '#0F0D18' : textSub,
                        fontSize: '14px',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      {cycle === 'monthly'
                        ? currentLang === 'hi' ? 'मासिक (Monthly)' : 'Monthly'
                        : currentLang === 'hi' ? 'वार्षिक (Yearly)' : 'Yearly'}
                    </button>
                  ))}
                </div>

                {/* Clickable Plan Cards with Orange Border */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px' }}>
                  {PLANS.map((plan) => {
                    const isSelected = selectedPlan === plan.id;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        style={{
                          background: cardBg,
                          border: isSelected ? '3px solid #F0761B' : `2px solid ${borderCol}`,
                          borderRadius: '22px',
                          padding: '28px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                          cursor: 'pointer',
                          transition: 'border-color 0.2s ease',
                        }}
                      >
                        <div style={{ fontSize: '28px', fontWeight: 700 }}>{plan.name}</div>
                        <div style={{ fontSize: '24px', fontWeight: 800, color: '#F0761B' }}>
                          {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                        </div>
                        <div style={{ fontSize: '14px', color: textSub, lineHeight: 1.5 }}>{plan.desc}</div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPlan(plan.id);
                          }}
                          style={{
                            marginTop: 'auto',
                            height: '46px',
                            borderRadius: '12px',
                            border: 'none',
                            background: isSelected ? '#F0761B' : borderCol,
                            color: isSelected ? '#0F0D18' : textMain,
                            fontWeight: 800,
                            cursor: 'pointer',
                          }}
                        >
                          {isSelected ? (currentLang === 'hi' ? 'चयनित' : 'Selected') : (currentLang === 'hi' ? 'चुनें' : 'Select')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {mySpaceTab === 'settings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '580px' }}>
                <button
                  type="button"
                  onClick={() => switchLang(currentLang === 'hi' ? 'en' : 'hi')}
                  style={{ padding: '20px', borderRadius: '16px', background: cardBg, border: `1px solid ${borderCol}`, color: textMain, fontSize: '17px', fontWeight: 700, display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
                >
                  <span>{currentLang === 'hi' ? 'भाषा (Language)' : 'Language'}</span>
                  <span style={{ color: '#F0761B' }}>{currentLang === 'hi' ? 'हिन्दी → English' : 'English → हिन्दी'}</span>
                </button>
                <button
                  type="button"
                  onClick={switchTheme}
                  style={{ padding: '20px', borderRadius: '16px', background: cardBg, border: `1px solid ${borderCol}`, color: textMain, fontSize: '17px', fontWeight: 700, display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
                >
                  <span>{currentLang === 'hi' ? 'थीम (Theme)' : 'Theme'}</span>
                  <span style={{ color: '#F0761B' }}>{isDark ? 'Dark → Light' : 'Light → Dark'}</span>
                </button>
                <div style={{ padding: '20px', borderRadius: '16px', background: cardBg, border: `1px solid ${borderCol}`, fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Check size={18} color="#F0761B" />
                  <span>4K Ultra HD Streaming Enabled</span>
                </div>
              </div>
            )}

            {mySpaceTab === 'login' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '480px' }}>
                <p style={{ color: textSub, fontSize: '15px' }}>
                  {currentLang === 'hi' ? 'अपना 10-अंकों का मोबाइल नंबर दर्ज करें:' : 'Enter your 10-digit mobile number:'}
                </p>
                <input
                  type="tel"
                  maxLength={10}
                  value={tvPhone}
                  onChange={(e) => setTvPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="98765 43210"
                  style={{
                    height: '54px',
                    borderRadius: '14px',
                    border: '2px solid #F0761B',
                    background: cardBg,
                    color: textMain,
                    fontSize: '20px',
                    fontWeight: 700,
                    padding: '0 18px',
                    outline: 'none',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setMySpaceTab('profiles')}
                  style={{
                    height: '54px',
                    borderRadius: '14px',
                    border: 'none',
                    background: '#F0761B',
                    color: '#0F0D18',
                    fontSize: '17px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {currentLang === 'hi' ? 'OTP भेजें और जारी रखें' : 'Send OTP & Continue'}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}