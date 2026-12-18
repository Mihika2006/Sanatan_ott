import { useState } from 'react';
import { Flame, Play, Sparkles, Mic } from 'lucide-react';
import { GURUKUL_COURSES } from '../data/mockData';

export default function Gurukul({ lang, activeProfile }) {
  const [showExplanation, setShowExplanation] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'user',
      text: {
        hi: 'गीता के दूसरे अध्याय का सार क्या है?',
        en: 'What is the essence of Chapter 2 of the Gita?',
      },
    },
    {
      sender: 'ai',
      text: {
        hi: 'अध्याय 2 — सांख्य योग। आत्मा नित्य है, शरीर नश्वर; इसलिए शोक छोड़कर अपने कर्तव्य का पालन करो…',
        en: 'Chapter 2 — Sankhya Yoga. The soul is eternal while the body is temporary; therefore set aside grief and perform your duty (Dharma)…',
      },
    },
  ]);

  const isKids = activeProfile?.ageGroup === '0-12';

  const handleSend = () => {
    if (!inputMsg.trim()) return;
    const userText = inputMsg;
    setInputMsg('');
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: { hi: userText, en: userText } },
      {
        sender: 'ai',
        text: {
          hi: 'शास्त्रों के अनुसार निष्काम कर्म और स्वाध्याय से बुद्धि स्थिर होती है।',
          en: 'According to the scriptures, selfless action (Nishkama Karma) and self-study steady the intellect.',
        },
      },
    ]);
  };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header & Streak */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600, lineHeight: 1.1 }}>
            {lang === 'hi' ? 'गुरुकुल' : 'Gurukul'}
          </h1>
          <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'गुरुकुल · सीखें, पूछें, जानें' : 'Learn, ask, discover'}
          </p>
        </div>

        <div
          style={{
            height: '36px',
            padding: '0 14px',
            borderRadius: '18px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--brand-saffron)',
            fontSize: '12px',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Flame size={15} fill="currentColor" />
          {lang === 'hi' ? '12-दिन स्ट्रीक' : '12-day streak'}
        </div>
      </div>

      {/* Shloka of the Day Card */}
      <div
        style={{
          borderRadius: '18px',
          background: 'var(--card-maroon)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#F2C9B8',
          }}
        >
          {lang === 'hi' ? 'आज का श्लोक · गीता 2.47' : 'Shloka of the day · Gita 2.47'}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '25px',
            fontWeight: 500,
            lineHeight: 1.35,
            color: '#F6F1E7',
          }}
        >
          कर्मण्येवाधिकारस्ते
          <br />
          मा फलेषु कदाचन।
        </div>

        <div style={{ fontSize: '13px', fontWeight: 500, lineHeight: 1.45, color: '#F2C9B8' }}>
          {lang === 'hi'
            ? 'तुम्हारा अधिकार केवल कर्म करने में है, उसके फल में कभी नहीं।'
            : 'You have a right to your action alone, never to its fruit.'}
        </div>

        {showExplanation && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '10px',
              background: 'rgba(15, 13, 24, 0.35)',
              fontSize: '13px',
              color: '#F6F1E7',
              lineHeight: 1.5,
            }}
          >
            {lang === 'hi'
              ? 'भावार्थ: श्रीकृष्ण अर्जुन से कहते हैं कि परिणाम की चिंता छोड़कर पूरी निष्ठा से अपना कर्तव्य निभाना ही कर्मयोग है।'
              : 'Meaning: Lord Krishna advises Arjuna that performing one’s duty sincerely without attachment to outcomes is the essence of Karma Yoga.'}
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => alert(lang === 'hi' ? 'संस्कृत उच्चारण चल रहा है...' : 'Playing Sanskrit recitation...')}
            style={{
              height: '38px',
              padding: '0 16px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--brand-saffron)',
              color: '#0F0D18',
              fontSize: '12px',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <Play size={14} fill="currentColor" />
            {lang === 'hi' ? 'सुनें' : 'Listen'}
          </button>

          <button
            type="button"
            onClick={() => setShowExplanation((s) => !s)}
            style={{
              height: '38px',
              padding: '0 16px',
              borderRadius: '10px',
              border: '1.5px solid #F2C9B8',
              background: 'transparent',
              color: '#F6F1E7',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {lang === 'hi' ? 'भावार्थ' : 'Explain'}
          </button>
        </div>
      </div>

      {/* Manas AI Chat Card */}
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
              <div style={{ fontSize: '15px', fontWeight: 800 }}>Manas AI</div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {lang === 'hi' ? 'वेद, पुराण और गीता से उत्तर' : 'Answers from the Vedas, Puranas and Gita'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '10px 14px',
                  borderRadius: msg.sender === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: msg.sender === 'user' ? 'var(--brand-saffron)' : 'var(--bg-input)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-subtle)',
                  color: msg.sender === 'user' ? '#0F0D18' : 'var(--text-primary)',
                  fontSize: '14px',
                  lineHeight: 1.45,
                }}
              >
                {msg.text[lang]}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'hi' ? 'अपना प्रश्न लिखें…' : 'Write your question…'}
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
              onClick={handleSend}
              aria-label="Send or Voice"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Mic size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Your Courses List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 800 }}>
            {lang === 'hi' ? 'आपके पाठ्यक्रम' : 'Your courses'}
          </h2>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'सभी देखें' : 'Browse all'}
          </span>
        </div>

        {GURUKUL_COURSES.map((course) => (
          <div
            key={course.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: course.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 600,
                color: '#F6F1E7',
                flexShrink: 0,
              }}
            >
              {course.glyph}
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: 700 }}>{course.title[lang]}</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {course.completed}/{course.total}
                </span>
              </div>
              <div style={{ height: '4px', borderRadius: '2px', background: 'var(--border-subtle)' }}>
                <div
                  style={{
                    width: `${course.percent}%`,
                    height: '4px',
                    borderRadius: '2px',
                    background: 'var(--brand-saffron)',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}