import { useState } from 'react';
import { MapPin, Sparkles, ArrowRight, ChevronRight } from 'lucide-react';
import { RASHIS } from '../data/mockData';

export default function Astro({ lang, activeProfile }) {
  const [city, setCity] = useState('Indore');
  const [selectedRashiId, setSelectedRashiId] = useState('mesh');
  const [question, setQuestion] = useState('');
  const [aiReply, setAiReply] = useState(null);
  const [kundliOpen, setKundliOpen] = useState(false);

  const selectedRashi = RASHIS.find((r) => r.id === selectedRashiId) || RASHIS[0];
  const isKids = activeProfile?.ageGroup === '0-12';

  const handleAsk = (promptText) => {
    const query = promptText || question;
    if (!query.trim()) return;
    setQuestion(query);
    setAiReply(
      lang === 'hi'
        ? `"${query}" — पंचांग के अनुसार आज शुक्ल द्वादशी एवं रोहिणी नक्षत्र है। राहुकाल (12:11–13:36) को छोड़कर प्रातः 7:00 से 10:30 के बीच शुभ कार्य करना उत्तम रहेगा।`
        : `"${query}" — According to today's Panchang (Shukla Dwadashi, Rohini Nakshatra), auspicious activities are best performed between 7:00 AM and 10:30 AM, avoiding Rahu Kaal (12:11–13:36).`
    );
  };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header & City Pill */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600, lineHeight: 1.1 }}>
            {lang === 'hi' ? 'ज्योतिष' : 'Astro'}
          </h1>
          <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'ज्योतिष · पंचांग · कुंडली' : 'Jyotish · Panchang · Kundli'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCity((c) => (c === 'Indore' ? 'Ujjain' : c === 'Ujjain' ? 'Varanasi' : 'Indore'))}
          style={{
            height: '36px',
            padding: '0 14px',
            borderRadius: '18px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <MapPin size={14} color="var(--brand-saffron)" />
          {city}
        </button>
      </div>

      {/* Today's Panchang Card */}
      <div
        style={{
          borderRadius: '18px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '16px', fontWeight: 700 }}>
            {lang === 'hi' ? 'आज का पंचांग' : "Today's Panchang"}
          </span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Sat, 12 Dec · {city}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '14px' }}>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Tithi
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600 }}>
              {lang === 'hi' ? 'द्वादशी' : 'Dwadashi'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Nakshatra
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600 }}>
              {lang === 'hi' ? 'रोहिणी' : 'Rohini'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Paksha
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600 }}>
              {lang === 'hi' ? 'शुक्ल' : 'Shukla'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Sunrise
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700 }}>6:54</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Sunset
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700 }}>17:42</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brand-saffron)' }}>
              Rahu kaal
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--brand-saffron)' }}>
              09:36–10:57
            </div>
          </div>
        </div>
      </div>

      {/* Rashifal Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 800 }}>
            {lang === 'hi' ? 'राशिफल' : 'Rashifal'}
          </h2>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'अपनी राशि चुनें' : 'Choose your rashi'}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {RASHIS.map((rashi) => {
            const active = rashi.id === selectedRashiId;
            return (
              <button
                key={rashi.id}
                type="button"
                onClick={() => setSelectedRashiId(rashi.id)}
                style={{
                  height: '36px',
                  padding: '0 16px',
                  borderRadius: '18px',
                  border: active ? 'none' : '1px solid var(--border-subtle)',
                  background: active ? 'var(--brand-saffron)' : 'var(--bg-card)',
                  color: active ? '#0F0D18' : 'var(--text-primary)',
                  fontSize: '14px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                {rashi.name[lang]}
              </button>
            );
          })}
        </div>

        <div
          style={{
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            padding: '14px 16px',
            fontSize: '13px',
            lineHeight: 1.5,
            color: 'var(--text-secondary)',
          }}
        >
          <strong style={{ color: 'var(--text-primary)' }}>{selectedRashi.name[lang]}: </strong>
          {selectedRashi.prediction[lang]}
        </div>
      </div>

      {/* Ask Manas AI Card (Hidden if 0-12 Kids profile is active) */}
      {!isKids && (
        <div
          style={{
            borderRadius: '18px',
            border: '1.5px solid var(--brand-saffron)',
            background: 'var(--bg-card)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '17px',
                background: 'var(--brand-saffron)',
                color: '#0F0D18',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Sparkles size={18} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 800 }}>Ask Manas AI</div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {lang === 'hi' ? 'शास्त्रों पर आधारित वैदिक AI' : 'Vedic AI, trained on the shastras'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleAsk(lang === 'hi' ? 'गृह प्रवेश का मुहूर्त?' : 'Auspicious Griha Pravesh muhurat?')}
              style={{
                height: '32px',
                padding: '0 12px',
                borderRadius: '16px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              {lang === 'hi' ? 'गृह प्रवेश का मुहूर्त?' : 'Griha Pravesh muhurat?'}
            </button>
            <button
              type="button"
              onClick={() => handleAsk(lang === 'hi' ? 'मंगल दोष क्या है?' : 'What is Mangal Dosha?')}
              style={{
                height: '32px',
                padding: '0 12px',
                borderRadius: '16px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              {lang === 'hi' ? 'मंगल दोष क्या है?' : 'What is Mangal Dosha?'}
            </button>
          </div>

          {aiReply && (
            <div
              style={{
                padding: '12px',
                borderRadius: '12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              {aiReply}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              placeholder={lang === 'hi' ? 'पूछिए…' : 'Ask a question…'}
              style={{
                flex: 1,
                height: '44px',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '14px',
                padding: '0 14px',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => handleAsk()}
              aria-label="Send"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                border: 'none',
                background: 'var(--brand-saffron)',
                color: '#0F0D18',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Free Kundli Card */}
      <div
        onClick={() => setKundliOpen((k) => !k)}
        style={{
          borderRadius: '16px',
          background: 'var(--card-purple)',
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          cursor: 'pointer',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '17px', fontWeight: 700, color: '#F6F1E7' }}>
            {lang === 'hi' ? 'अपनी कुंडली बनाएँ' : 'Generate your Kundli'}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#B9B3D6' }}>
            {lang === 'hi' ? 'निःशुल्क · जन्म तिथि, समय और स्थान' : 'Free · birth date, time and place'}
          </div>
        </div>
        <ChevronRight size={22} color="#F6F1E7" />
      </div>

      {kundliOpen && (
        <div
          style={{
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            padding: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '10px',
          }}
        >
          <input
            type="date"
            style={{
              height: '42px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-input)',
              color: 'var(--text-primary)',
              padding: '0 12px',
            }}
          />
          <input
            type="time"
            style={{
              height: '42px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-input)',
              color: 'var(--text-primary)',
              padding: '0 12px',
            }}
          />
          <button
            type="button"
            onClick={() => alert(lang === 'hi' ? 'जन्म कुंडली तैयार है!' : 'Janam Kundli chart generated!')}
            style={{
              height: '42px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--brand-saffron)',
              color: '#0F0D18',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {lang === 'hi' ? 'कुंडली देखें' : 'View Chart'}
          </button>
        </div>
      )}
    </div>
  );
}