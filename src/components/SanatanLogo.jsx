export default function SanatanLogo({ size = 34, showWordmark = true, vertical = false }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        gap: vertical ? '20px' : '10px',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 240 240" role="img" aria-label="Sanatan">
        <path
          d="M124 18 C 96 56, 74 94, 76 124 C 78 154, 98 172, 120 172 C 142 172, 162 154, 164 124 C 166 94, 152 60, 124 18 Z"
          fill="#F0761B"
        />
        <path
          d="M118 84 C 104 106, 96 122, 97 138 C 98 154, 108 164, 120 164 C 132 164, 142 154, 143 138 C 144 122, 134 104, 118 84 Z"
          fill="#F2B544"
        />
        <path
          d="M40 188 C 60 212, 180 212, 200 188"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: vertical ? 'center' : 'flex-start',
            gap: vertical ? '6px' : '0',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: vertical ? '54px' : '24px',
              fontWeight: 600,
              lineHeight: 1.05,
              color: 'var(--text-primary)',
            }}
          >
            सनातन
          </span>
          {vertical && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.46em',
                color: 'var(--brand-saffron)',
                paddingLeft: '6px',
              }}
            >
              SANATAN
            </span>
          )}
        </div>
      )}
    </div>
  );
}