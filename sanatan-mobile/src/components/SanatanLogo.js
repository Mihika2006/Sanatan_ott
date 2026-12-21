import { View, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function SanatanLogo({ size = 34, color = '#F6F1E7', showWordmark = true, vertical = false }) {
  return (
    <View
      style={{
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        gap: vertical ? 16 : 10,
      }}
    >
      <Svg width={size} height={size} viewBox="0 0 240 240">
        <Path
          d="M124 18 C 96 56, 74 94, 76 124 C 78 154, 98 172, 120 172 C 142 172, 162 154, 164 124 C 166 94, 152 60, 124 18 Z"
          fill="#F0761B"
        />
        <Path
          d="M118 84 C 104 106, 96 122, 97 138 C 98 154, 108 164, 120 164 C 132 164, 142 154, 143 138 C 144 122, 134 104, 118 84 Z"
          fill="#F2B544"
        />
        <Path
          d="M40 188 C 60 212, 180 212, 200 188"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </Svg>

      {showWordmark && (
        <View style={{ alignItems: vertical ? 'center' : 'flex-start', gap: vertical ? 4 : 0 }}>
          <Text
            style={{
              fontSize: vertical ? 48 : 22,
              fontWeight: '700',
              color,
            }}
          >
            सनातन
          </Text>
          {vertical && (
            <Text
              style={{
                fontSize: 12,
                fontWeight: '800',
                letterSpacing: 6,
                color: '#F0761B',
              }}
            >
              SANATAN
            </Text>
          )}
        </View>
      )}
    </View>
  );
}