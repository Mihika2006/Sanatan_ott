import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Play, Download, Share2, Bookmark, Cast, Check } from 'lucide-react';
import { CONTINUE_WATCHING } from '../data/mockData';
import SanatanLogo from '../components/SanatanLogo';

export default function Player({ lang }) {
  const { id } = useParams();
  const video = CONTINUE_WATCHING.find((v) => v.id === id) || CONTINUE_WATCHING[0];
  const [saved, setSaved] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [activePart, setActivePart] = useState(video.parts[1]?.id || 1);

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Video Poster Preview */}
      <div
        style={{
          position: 'relative',
          height: '260px',
          borderRadius: '20px',
          background: video.bgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <Link
          to="/watch"
          aria-label="Back"
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            width: '40px',
            height: '40px',
            borderRadius: '20px',
            background: 'rgba(15, 13, 24, 0.6)',
            color: '#F6F1E7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft size={20} />
        </Link>

        <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
          <SanatanLogo size={30} showWordmark={false} />
        </div>

        <Link
          to={`/play/${video.id}`}
          aria-label="Play"
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '36px',
            background: 'var(--brand-saffron)',
            color: '#0F0D18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Play size={30} fill="currentColor" />
        </Link>

        <div
          style={{
            position: 'absolute',
            right: '16px',
            bottom: '18px',
            height: '24px',
            padding: '0 8px',
            borderRadius: '6px',
            background: 'rgba(15, 13, 24, 0.75)',
            color: '#F6F1E7',
            fontSize: '11px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {video.duration}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '4px',
            background: 'rgba(246, 241, 231, 0.2)',
          }}
        >
          <div style={{ width: `${video.progress}%`, height: '4px', background: 'var(--brand-saffron)' }} />
        </div>
      </div>

      {/* Title & Metadata */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', fontWeight: 600, lineHeight: 1.1 }}>
          {video.title[lang]}
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {video.meta[lang]}
        </p>
      </div>

      {/* 4 Action Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        <button
          type="button"
          onClick={() => setDownloaded((d) => !d)}
          style={{
            height: '60px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: downloaded ? 'var(--brand-saffron)' : 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
        >
          {downloaded ? <Check size={20} /> : <Download size={20} />}
          <span>{lang === 'hi' ? (downloaded ? 'डाउनलोड' : 'डाउनलोड') : downloaded ? 'Downloaded' : 'Download'}</span>
        </button>

        <button
          type="button"
          onClick={() => alert(lang === 'hi' ? 'लिंक कॉपी किया गया!' : 'Share link copied!')}
          style={{
            height: '60px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
        >
          <Share2 size={20} />
          <span>{lang === 'hi' ? 'साझा करें' : 'Share'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          style={{
            height: '60px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: saved ? 'var(--brand-saffron)' : 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
        >
          <Bookmark size={20} />
          <span>{lang === 'hi' ? (saved ? 'सहेजा गया' : 'सहेजें') : saved ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={() => alert(lang === 'hi' ? 'TV डिवाइस खोज रहे हैं...' : 'Searching for TV devices to cast...')}
          style={{
            height: '60px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '12px',
            fontWeight: 700,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
        >
          <Cast size={20} />
          <span>{lang === 'hi' ? 'कास्ट' : 'Cast'}</span>
        </button>
      </div>

      {/* Description */}
      <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
        {video.description[lang]}
      </p>

      {/* Parts / Chapters List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 800 }}>
          {lang === 'hi' ? 'भाग' : 'Parts'}
        </h3>
        {video.parts.map((part) => {
          const isCurrent = activePart === part.id;
          return (
            <div
              key={part.id}
              onClick={() => setActivePart(part.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: isCurrent ? '1.5px solid var(--brand-saffron)' : '1px solid var(--border-subtle)',
                cursor: 'pointer',
              }}
            >
              <Link
                to={`/play/${video.id}`}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '17px',
                  background: isCurrent || part.status === 'watched' ? 'var(--brand-saffron)' : 'transparent',
                  border: isCurrent || part.status === 'watched' ? 'none' : '1.5px solid var(--border-subtle)',
                  color: isCurrent || part.status === 'watched' ? '#0F0D18' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Play size={14} fill="currentColor" />
              </Link>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{part.title[lang]}</div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: isCurrent ? 'var(--brand-saffron)' : 'var(--text-secondary)',
                  }}
                >
                  {part.duration}{' '}
                  {isCurrent
                    ? lang === 'hi'
                      ? '· अभी चल रहा है'
                      : '· Now playing'
                    : part.status === 'watched'
                    ? lang === 'hi'
                      ? '· देखा जा चुका'
                      : '· Watched'
                    : ''}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}