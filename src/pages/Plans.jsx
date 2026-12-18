import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';

export default function Plans({ lang }) {
  const [billing, setBilling] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState('sadhak');
  const navigate = useNavigate();

  const sadhakPrice = billing === 'monthly' ? '₹ 149' : '₹ 1,499';
  const parivarPrice = billing === 'monthly' ? '₹ 249' : '₹ 2,499';
  const periodLabel = billing === 'monthly' ? (lang === 'hi' ? '/ माह' : '/ month') : (lang === 'hi' ? '/ वर्ष' : '/ year');

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link
          to="/me"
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
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600 }}>
            {lang === 'hi' ? 'सदस्यता प्लान' : 'Subscription'}
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {lang === 'hi' ? 'कभी भी रद्द करें' : 'Cancel anytime'}
          </p>
        </div>
      </div>

      {/* Monthly / Yearly Switch */}
      <div
        style={{
          display: 'flex',
          padding: '4px',
          borderRadius: '14px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <button
          type="button"
          onClick={() => setBilling('monthly')}
          style={{
            flex: 1,
            height: '38px',
            borderRadius: '10px',
            border: 'none',
            background: billing === 'monthly' ? 'var(--text-primary)' : 'transparent',
            color: billing === 'monthly' ? 'var(--bg-primary)' : 'var(--text-secondary)',
            fontSize: '13px',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {lang === 'hi' ? 'मासिक' : 'Monthly'}
        </button>
        <button
          type="button"
          onClick={() => setBilling('yearly')}
          style={{
            flex: 1,
            height: '38px',
            borderRadius: '10px',
            border: 'none',
            background: billing === 'yearly' ? 'var(--text-primary)' : 'transparent',
            color: billing === 'yearly' ? 'var(--bg-primary)' : 'var(--text-secondary)',
            fontSize: '13px',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {lang === 'hi' ? 'वार्षिक (2 माह मुफ्त)' : 'Yearly (Save 16%)'}
        </button>
      </div>

      {/* Bhakt Free Tier */}
      <div
        style={{
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600 }}>
              Bhakt
            </span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'निःशुल्क' : 'Free'}
            </span>
          </div>
          <span
            style={{
              height: '22px',
              padding: '0 10px',
              borderRadius: '11px',
              background: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {lang === 'hi' ? 'वर्तमान' : 'CURRENT'}
          </span>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          {lang === 'hi'
            ? 'लाइव आरती, दैनिक पंचांग, 1 प्रोफ़ाइल, विज्ञापनों के साथ।'
            : 'Live aarti, daily panchang, 1 profile, with ads.'}
        </p>
      </div>

      {/* Sadhak Tier */}
      <div
        onClick={() => setSelectedPlan('sadhak')}
        style={{
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: selectedPlan === 'sadhak' ? '1.5px solid var(--brand-saffron)' : '1px solid var(--border-subtle)',
          padding: '18px 16px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          position: 'relative',
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '-11px',
            left: '16px',
            height: '22px',
            padding: '0 10px',
            borderRadius: '11px',
            background: 'var(--brand-saffron)',
            color: '#0F0D18',
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {lang === 'hi' ? 'सर्वाधिक लोकप्रिय' : 'MOST POPULAR'}
        </span>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600 }}>
              Sadhak
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'साधक · एक श्रद्धालु के लिए' : 'For one devotee'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '22px', fontWeight: 800 }}>{sadhakPrice}</span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {periodLabel}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            lang === 'hi' ? 'सभी कथा, प्रवचन और भजन विज्ञापन-मुक्त' : 'All katha, pravachan and bhajan, ad-free',
            lang === 'hi' ? 'यात्रा के लिए ऑफलाइन डाउनलोड' : 'Downloads for travel',
            lang === 'hi' ? 'मानस AI, दैनिक राशिफल और कुंडली' : 'Manas AI, daily rashifal and kundli',
            lang === 'hi' ? '2 प्रोफ़ाइल, एक समय में 1 स्क्रीन' : '2 profiles, 1 screen at a time',
          ].map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600 }}>
              <Check size={16} color="var(--brand-saffron)" style={{ flexShrink: 0 }} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Parivar Tier */}
      <div
        onClick={() => setSelectedPlan('parivar')}
        style={{
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: selectedPlan === 'parivar' ? '1.5px solid var(--brand-gold)' : '1px solid var(--border-subtle)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600 }}>
              Parivar
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {lang === 'hi' ? 'परिवार · पूरे घर के लिए' : 'For the whole household'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '22px', fontWeight: 800 }}>{parivarPrice}</span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {periodLabel}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            lang === 'hi' ? 'साधक की सभी सुविधाएँ, 2 स्क्रीन' : 'Everything in Sadhak, 2 screens',
            lang === 'hi' ? 'बच्चों और वरिष्ठ आयु वर्ग सहित 5 प्रोफ़ाइल' : '5 profiles with kids and senior age groups',
            lang === 'hi' ? 'गुरुकुल कोर्स और यात्रा प्राथमिकता बुकिंग' : 'Gurukul courses and yatra priority booking',
          ].map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600 }}>
              <Check size={16} color="var(--brand-gold)" style={{ flexShrink: 0 }} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Continue CTA */}
      <button
        type="button"
        onClick={() => {
          alert(
            lang === 'hi'
              ? `${selectedPlan === 'sadhak' ? 'Sadhak' : 'Parivar'} प्लान चुना गया! (डेमो भुगतान)`
              : `Selected ${selectedPlan === 'sadhak' ? 'Sadhak' : 'Parivar'} plan! (Demo checkout)`
          );
          navigate('/me');
        }}
        style={{
          height: '54px',
          borderRadius: '14px',
          border: 'none',
          background: 'var(--brand-saffron)',
          color: '#0F0D18',
          fontSize: '15px',
          fontWeight: 800,
          cursor: 'pointer',
          marginTop: '6px',
        }}
      >
        {lang === 'hi'
          ? `${selectedPlan === 'sadhak' ? 'Sadhak' : 'Parivar'} के साथ आगे बढ़ें`
          : `Continue with ${selectedPlan === 'sadhak' ? 'Sadhak' : 'Parivar'}`}
      </button>
      <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'center' }}>
        UPI · Cards · Net banking · {lang === 'hi' ? 'कीमतों में GST शामिल है' : 'Prices include GST'}
      </p>
    </div>
  );
}