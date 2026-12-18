import { Link, useNavigate } from 'react-router-dom';
import { Plus, ChevronRight } from 'lucide-react';
import SanatanLogo from '../components/SanatanLogo';

export default function Profiles({ profiles, activeProfile, setActiveProfile, lang }) {
  const navigate = useNavigate();

  const handleSelectProfile = (profile) => {
    setActiveProfile(profile);
    navigate('/watch');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 28px 32px',
        maxWidth: '520px',
        margin: '0 auto',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <SanatanLogo size={30} />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '28px',
        }}
      >
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', fontWeight: 600 }}>
            {lang === 'hi' ? 'कौन देख रहा है?' : "Who's watching?"}
          </h1>
          <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {lang === 'hi'
              ? 'प्रत्येक प्रोफ़ाइल का अपना आयु वर्ग है।'
              : 'Each profile has its own age group and content settings.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }}>
          {profiles.map((profile) => {
            const isSelected = activeProfile?.id === profile.id;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => handleSelectProfile(profile)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '20px 12px',
                  borderRadius: '18px',
                  background: 'var(--bg-card)',
                  border: isSelected
                    ? `1.5px solid ${profile.borderColor}`
                    : '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                {profile.isKids && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      height: '20px',
                      padding: '0 8px',
                      borderRadius: '10px',
                      background: 'var(--card-purple)',
                      color: '#F6F1E7',
                      fontSize: '9px',
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    KIDS
                  </span>
                )}

                <div
                  style={{
                    width: '88px',
                    height: '88px',
                    borderRadius: '44px',
                    background: profile.bgColor,
                    border: `3px solid ${profile.borderColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '38px',
                    fontWeight: 600,
                    color: '#F6F1E7',
                  }}
                >
                  {profile.initial[lang]}
                </div>

                <span
                  style={{
                    fontFamily: lang === 'hi' ? 'var(--font-hindi)' : 'var(--font-sans)',
                    fontSize: '17px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {profile.name[lang]}
                </span>

                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {profile.ageLabel[lang]}
                </span>
              </button>
            );
          })}

          <Link
            to="/age-group"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '20px 12px',
              borderRadius: '18px',
              border: '1.5px dashed var(--border-dashed)',
            }}
          >
            <div
              style={{
                width: '88px',
                height: '88px',
                borderRadius: '44px',
                border: '2px dashed var(--border-dashed)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              <Plus size={28} />
            </div>
            <span style={{ fontSize: '15px', fontWeight: 700 }}>
              {lang === 'hi' ? 'प्रोफ़ाइल जोड़ें' : 'Add profile'}
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'परिवार प्लान पर 5 तक' : 'Up to 5 on Parivar'}
            </span>
          </Link>
        </div>

        <Link
          to="/age-group"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-secondary)',
          }}
        >
          {lang === 'hi' ? 'आयु वर्ग प्रबंधित करें' : 'Manage age groups'}
          <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}