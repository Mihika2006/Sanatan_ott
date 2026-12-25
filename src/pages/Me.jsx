import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  CreditCard,
  Download,
  Globe,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react';

export default function Me({ activeProfile, lang, setLang, profiles = [] }) {
  const [aartiReminders, setAartiReminders] = useState(true);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Profile Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            width: '62px',
            height: '62px',
            borderRadius: '31px',
            background: activeProfile?.bgColor || '#5B1F1A',
            border: `3px solid ${activeProfile?.borderColor || '#F0761B'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 600,
            color: '#F6F1E7',
            flexShrink: 0,
          }}
        >
          {activeProfile?.initial?.[lang] || 'अ'}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '20px', fontWeight: 700, lineHeight: 1.15 }}>
            {activeProfile?.name?.[lang] || (lang === 'hi' ? 'अभिजीत' : 'Abhijeet')}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '3px' }}>
            +91 98••• ••210 · {activeProfile?.ageLabel?.[lang]}
          </div>
        </div>

        <Link
          to="/plans"
          style={{
            height: '30px',
            padding: '0 14px',
            borderRadius: '15px',
            background: 'var(--brand-saffron)',
            color: '#0F0D18',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          SADHAK
        </Link>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        <Link
          to="/profiles"
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span style={{ fontSize: '22px', fontWeight: 800 }}>{profiles?.length || 3}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'प्रोफ़ाइल' : 'Profiles'}
          </span>
        </Link>

        <Link
          to="/player/sunderkand"
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span style={{ fontSize: '22px', fontWeight: 800 }}>3</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'डाउनलोड' : 'Downloads'}
          </span>
        </Link>

        <Link
          to="/gurukul"
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span style={{ fontSize: '22px', fontWeight: 800, color: 'var(--brand-saffron)' }}>12</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'दिन स्ट्रीक' : 'Day streak'}
          </span>
        </Link>
      </div>

      {/* Account Settings List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div
          style={{
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
            padding: '0 4px',
          }}
        >
          {lang === 'hi' ? 'खाता' : 'Account'}
        </div>

        <div
          style={{
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Link
            to="/profiles"
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <Users size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'प्रोफ़ाइल और आयु वर्ग' : 'Profiles and age groups'}
            </span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </Link>

          <Link
            to="/plans"
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <CreditCard size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'सदस्यता प्लान' : 'Subscription'}
            </span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Sadhak
            </span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </Link>

          <button
            type="button"
            onClick={() => alert(lang === 'hi' ? 'केवल Wi-Fi डाउनलोड सक्रिय है।' : 'Wi-Fi only downloads enabled.')}
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              border: 'none',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <Download size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'डाउनलोड' : 'Downloads'}
            </span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'केवल Wi-Fi' : 'Wi-Fi only'}
            </span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              border: 'none',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <Globe size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'भाषा' : 'Language'}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--brand-saffron)' }}>
              {lang === 'hi' ? 'हिन्दी' : 'English'}
            </span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </button>

          <button
            type="button"
            onClick={() => setAartiReminders((prev) => !prev)}
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              border: 'none',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <Bell size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'आरती रिमाइंडर' : 'Aarti reminders'}
            </span>
            <div
              style={{
                width: '40px',
                height: '24px',
                borderRadius: '12px',
                background: aartiReminders ? 'var(--brand-saffron)' : 'var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: aartiReminders ? 'flex-end' : 'flex-start',
                padding: '0 3px',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ width: '18px', height: '18px', borderRadius: '9px', background: '#0F0D18' }} />
            </div>
          </button>

          <button
            type="button"
            onClick={() => alert(lang === 'hi' ? 'सहायता केंद्र: support@sanatanott.com' : 'Help & Support: support@sanatanott.com')}
            style={{
              height: '54px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <HelpCircle size={19} color="var(--text-secondary)" />
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 700 }}>
              {lang === 'hi' ? 'सहायता और समर्थन' : 'Help and support'}
            </span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </button>
        </div>
      </div>

      {/* Log Out Button */}
      <button
        type="button"
        onClick={() => setLogoutModalOpen(true)}
        style={{
          height: '52px',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontSize: '14px',
          fontWeight: 800,
          color: '#E36A5C',
          cursor: 'pointer',
        }}
      >
        <LogOut size={18} />
        {lang === 'hi' ? 'लॉग आउट' : 'Log out'}
      </button>

      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'center' }}>
        Sanatan v1.0
      </div>

      {/* Log Out Confirmation Modal / Bottom Sheet */}
      {logoutModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            zIndex: 100,
            padding: '16px',
          }}
          onClick={() => setLogoutModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '460px',
              background: 'var(--bg-card)',
              borderRadius: '24px',
              border: '1px solid var(--border-subtle)',
              padding: '18px 24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '4px',
                borderRadius: '2px',
                background: 'var(--border-dashed)',
                alignSelf: 'center',
              }}
            />
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 600 }}>
                {lang === 'hi' ? 'सनातन से लॉग आउट करें?' : 'Log out of Sanatan?'}
              </h2>
              <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--text-secondary)', marginTop: '6px' }}>
                {lang === 'hi'
                  ? 'दोबारा साइन इन करने के लिए OTP की आवश्यकता होगी। डाउनलोड 30 दिनों तक इस डिवाइस पर रहेंगे। आरती रिमाइंडर रुक जाएंगे।'
                  : "You'll need an OTP to sign in again. Downloads stay on this device for 30 days. Aarti reminders will pause."}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={handleConfirmLogout}
                style={{
                  height: '52px',
                  borderRadius: '14px',
                  border: 'none',
                  background: '#8C2B22',
                  color: '#F6F1E7',
                  fontSize: '15px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {lang === 'hi' ? 'लॉग आउट' : 'Log out'}
              </button>
              <button
                type="button"
                onClick={() => setLogoutModalOpen(false)}
                style={{
                  height: '52px',
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}