import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail } from 'lucide-react';
import SanatanLogo from '../components/SanatanLogo';

export default function Login({ lang }) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    if (!otpSent) {
      if (phone.trim().length >= 10) setOtpSent(true);
      else alert(lang === 'hi' ? 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.');
    } else {
      navigate('/profiles');
    }
  };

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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link
          to="/"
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
          }}
        >
          <ChevronLeft size={20} />
        </Link>
        <SanatanLogo size={30} />
        <div style={{ width: '40px' }} />
      </div>

      <form
        onSubmit={handleContinue}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '24px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600, lineHeight: 1.1 }}>
            {lang === 'hi' ? 'नमस्ते' : 'Namaste'}
          </h1>
          <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {otpSent
              ? lang === 'hi'
                ? `+91 ${phone} पर भेजा गया 6-अंकों का OTP दर्ज करें`
                : `Enter the 6-digit OTP sent to +91 ${phone}`
              : lang === 'hi'
              ? 'अपने मोबाइल नंबर से साइन इन करें'
              : 'Sign in with your mobile number'}
          </p>
        </div>

        {!otpSent ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="phone"
              style={{
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
              }}
            >
              {lang === 'hi' ? 'मोबाइल नंबर' : 'Mobile number'}
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div
                style={{
                  width: '64px',
                  height: '52px',
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-card)',
                  fontSize: '15px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                +91
              </div>
              <input
                id="phone"
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="98765 43210"
                style={{
                  flex: 1,
                  height: '52px',
                  borderRadius: '14px',
                  border: '1.5px solid var(--brand-saffron)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '17px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  padding: '0 16px',
                  outline: 'none',
                }}
              />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'हम SMS द्वारा 6-अंकों का OTP भेजेंगे।' : "We'll send a 6-digit OTP by SMS."}
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="otp"
              style={{
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
              }}
            >
              {lang === 'hi' ? '6-अंकों का OTP (डेमो हेतु कोई भी 6 अंक)' : '6-Digit OTP (Enter any 6 digits for demo)'}
            </label>
            <input
              id="otp"
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="123456"
              style={{
                height: '52px',
                borderRadius: '14px',
                border: '1.5px solid var(--brand-saffron)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.3em',
                padding: '0 16px',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => setOtpSent(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--brand-saffron)',
                fontSize: '12px',
                fontWeight: 700,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              {lang === 'hi' ? 'मोबाइल नंबर बदलें' : 'Change mobile number'}
            </button>
          </div>
        )}

        <button
          type="submit"
          style={{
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
          {otpSent
            ? lang === 'hi'
              ? 'सत्यापित करें और आगे बढ़ें'
              : 'Verify & Continue'
            : lang === 'hi'
            ? 'OTP भेजें'
            : 'Send OTP'}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-subtle)' }} />
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'या' : 'OR'}
          </span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-subtle)' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link
            to="/profiles"
            style={{
              height: '50px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontSize: '14px',
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '11px',
                background: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                fontSize: '13px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              G
            </span>
            {lang === 'hi' ? 'Google के साथ जारी रखें' : 'Continue with Google'}
          </Link>

          <Link
            to="/profiles"
            style={{
              height: '50px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontSize: '14px',
              fontWeight: 700,
            }}
          >
            <Mail size={18} />
            {lang === 'hi' ? 'ईमेल के साथ जारी रखें' : 'Continue with email'}
          </Link>
        </div>
      </form>
    </div>
  );
}