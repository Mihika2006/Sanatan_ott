import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { AGE_GROUPS } from '../data/mockData';

export default function AgeGroup({ profiles, setProfiles, lang }) {
  const [selectedProfileId, setSelectedProfileId] = useState(profiles[2]?.id || profiles[0].id);
  const currentProfile = profiles.find((p) => p.id === selectedProfileId) || profiles[0];
  const [selectedAge, setSelectedAge] = useState(currentProfile.ageGroup);
  const navigate = useNavigate();

  const activeRuleSet = AGE_GROUPS.find((g) => g.id === selectedAge) || AGE_GROUPS[0];

  const handleProfileSwitch = (prof) => {
    setSelectedProfileId(prof.id);
    setSelectedAge(prof.ageGroup);
  };

  const handleSave = () => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === currentProfile.id
          ? {
              ...p,
              ageGroup: selectedAge,
              ageLabel: activeRuleSet.shortLabel,
              isKids: selectedAge === '0-12',
            }
          : p
      )
    );
    navigate('/profiles');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '520px',
        margin: '0 auto',
        padding: '20px 24px 28px',
      }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link
            to="/profiles"
            aria-label="Back"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '20px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={20} />
          </Link>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 600 }}>
              {lang === 'hi' ? 'आयु वर्ग' : 'Age group'}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {lang === 'hi'
                ? `प्रोफ़ाइल: ${currentProfile.name.hi} · सामग्री, अक्षर का आकार और भुगतान तय करता है`
                : `Profile: ${currentProfile.name.en} · decides content, text size and payments`}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {profiles.map((prof) => (
            <button
              key={prof.id}
              type="button"
              onClick={() => handleProfileSwitch(prof)}
              style={{
                height: '34px',
                padding: '0 14px',
                borderRadius: '17px',
                border:
                  prof.id === currentProfile.id
                    ? '1.5px solid var(--brand-saffron)'
                    : '1px solid var(--border-subtle)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {prof.name[lang]}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {AGE_GROUPS.map((group) => {
            const checked = selectedAge === group.id;
            return (
              <label
                key={group.id}
                onClick={() => setSelectedAge(group.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'var(--bg-card)',
                  border: `1.5px solid ${checked ? 'var(--brand-saffron)' : 'var(--border-subtle)'}`,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="ageGroup"
                  checked={checked}
                  onChange={() => setSelectedAge(group.id)}
                  style={{ width: '20px', height: '20px', accentColor: '#F0761B', flexShrink: 0 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '16px', fontWeight: 700 }}>{group.title[lang]}</div>
                  <div style={{ fontSize: '12px', lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                    {group.desc[lang]}
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        <div
          style={{
            borderRadius: '16px',
            background: 'var(--card-purple)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div
            style={{
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#B9B3D6',
            }}
          >
            {lang === 'hi' ? `${selectedAge} के लिए बदलाव` : `What changes for ${selectedAge}`}
          </div>
          {activeRuleSet.rules[lang].map((rule, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#F6F1E7',
              }}
            >
              <Check size={16} color="#F2B544" style={{ flexShrink: 0 }} />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingTop: '18px' }}>
        <button
          type="button"
          onClick={handleSave}
          style={{
            width: '100%',
            height: '54px',
            borderRadius: '14px',
            border: 'none',
            background: 'var(--brand-saffron)',
            color: '#0F0D18',
            fontSize: '15px',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {lang === 'hi' ? `${currentProfile.name.hi} के लिए सहेजें` : `Save for ${currentProfile.name.en}`}
        </button>
      </div>
    </div>
  );
}