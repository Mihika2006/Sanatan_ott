import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  Play as PlayIcon,
  Pause,
  RotateCcw,
  RotateCw,
  Cast,
  MoreVertical,
  Lock,
  Unlock,
  SkipForward,
} from 'lucide-react';
import { CONTINUE_WATCHING } from '../data/mockData';
import SanatanLogo from '../components/SanatanLogo';

export default function Play({ lang }) {
  const { id } = useParams();
  const video = CONTINUE_WATCHING.find((v) => v.id === id) || CONTINUE_WATCHING[0];
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState('1×');
  const [locked, setLocked] = useState(false);

  const cycleSpeed = () => {
    const speeds = ['1×', '1.25×', '1.5×', '2×'];
    setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length]);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#14111F',
        color: '#F6F1E7',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '22px 28px',
        overflow: 'hidden',
      }}
    >
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(240px, 40vw, 420px)',
          fontWeight: 600,
          lineHeight: 1,
          color: '#F6F1E7',
          opacity: 0.05,
          pointerEvents: 'none',
        }}
      >
        {video.glyph}
      </div>

      {/* Top Overlay Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link
            to={`/player/${video.id}`}
            aria-label="Back"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '21px',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={20} />
          </Link>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 700 }}>{video.title[lang]}</div>
            <div style={{ fontSize: '12px', color: '#A89E92' }}>
              {video.parts[1]?.title[lang] || video.parts[0]?.title[lang]}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <SanatanLogo size={30} showWordmark={false} />
          <button
            type="button"
            style={{
              height: '36px',
              padding: '0 12px',
              borderRadius: '18px',
              border: '1px solid rgba(246, 241, 231, 0.25)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            CC
          </button>
          <button
            type="button"
            aria-label="Cast"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              border: '1px solid rgba(246, 241, 231, 0.25)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Cast size={17} />
          </button>
          <button
            type="button"
            aria-label="Settings"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              border: '1px solid rgba(246, 241, 231, 0.25)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <MoreVertical size={17} />
          </button>
        </div>
      </div>

      {/* Center Transport Controls */}
      {!locked && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '44px',
            zIndex: 2,
          }}
        >
          <button
            type="button"
            aria-label="Rewind 10s"
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '28px',
              border: 'none',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={28} />
            <span style={{ position: 'absolute', fontSize: '9px', fontWeight: 800 }}>10</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '40px',
              border: 'none',
              background: 'var(--brand-saffron)',
              color: '#0F0D18',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {isPlaying ? <Pause size={30} fill="currentColor" /> : <PlayIcon size={30} fill="currentColor" />}
          </button>

          <button
            type="button"
            aria-label="Forward 10s"
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '28px',
              border: 'none',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <RotateCw size={28} />
            <span style={{ position: 'absolute', fontSize: '9px', fontWeight: 800 }}>10</span>
          </button>
        </div>
      )}

      {/* Bottom Scrubber & Audio/Quality Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, width: '44px' }}>32:18</span>
          <div
            style={{
              flex: 1,
              height: '4px',
              borderRadius: '2px',
              background: 'rgba(246, 241, 231, 0.2)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '58%',
                height: '4px',
                borderRadius: '2px',
                background: 'rgba(246, 241, 231, 0.35)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '45%',
                height: '4px',
                borderRadius: '2px',
                background: 'var(--brand-saffron)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '45%',
                top: '-5px',
                width: '14px',
                height: '14px',
                marginLeft: '-7px',
                borderRadius: '7px',
                background: 'var(--brand-saffron)',
                border: '2px solid #14111F',
              }}
            />
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#A89E92', width: '52px', textAlign: 'right' }}>
            {video.duration}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              border: '1px solid rgba(246, 241, 231, 0.2)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {lang === 'hi' ? 'ऑडियो · हिन्दी' : 'Audio · Hindi'}
          </button>

          <button
            type="button"
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              border: '1px solid rgba(246, 241, 231, 0.2)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Auto · 1080p
          </button>

          <button
            type="button"
            onClick={cycleSpeed}
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              border: '1px solid rgba(246, 241, 231, 0.2)',
              background: 'rgba(15, 13, 24, 0.65)',
              color: '#F6F1E7',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {speed}
          </button>

          <div style={{ flex: 1 }} />

          <button
            type="button"
            onClick={() => setLocked((l) => !l)}
            aria-label="Lock controls"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '17px',
              border: '1px solid rgba(246, 241, 231, 0.2)',
              background: locked ? 'var(--brand-saffron)' : 'rgba(15, 13, 24, 0.65)',
              color: locked ? '#0F0D18' : '#F6F1E7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {locked ? <Lock size={16} /> : <Unlock size={16} />}
          </button>

          <Link
            to={`/player/${video.id}`}
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              background: '#F6F1E7',
              color: '#0F0D18',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 800,
            }}
          >
            {lang === 'hi' ? 'अगला: भाग 3' : 'Next: Part 3'}
            <SkipForward size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}