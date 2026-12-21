import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';
import SanatanLogo from '../components/SanatanLogo';

export default function PlayScreen({ colors, lang, video, onBack }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [locked, setLocked] = useState(false);
  const [speed, setSpeed] = useState('1×');

  // Lock screen to Landscape on open, restore Portrait on exit
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
    };
  }, []);

  const cycleSpeed = () => {
    const speeds = ['1×', '1.25×', '1.5×', '2×'];
    setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length]);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#14111F',
        paddingHorizontal: 24,
        paddingVertical: 18,
        justifyContent: 'space-between',
      }}
    >
      <StatusBar hidden />

      {/* Background Watermark */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontSize: 220, fontWeight: '700', color: '#F6F1E7', opacity: 0.05 }}>
          {video?.glyph || 'सु'}
        </Text>
      </View>

      {/* Top Overlay Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 10,
          elevation: 10,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity
            onPress={onBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(15, 13, 24, 0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="chevron-back" size={22} color="#F6F1E7" />
          </TouchableOpacity>
          <View>
            <Text style={{ color: '#F6F1E7', fontSize: 17, fontWeight: '700' }}>
              {video?.title?.[lang] || (lang === 'hi' ? 'सुंदरकाण्ड पाठ' : 'Sunderkand Path')}
            </Text>
            <Text style={{ color: '#A89E92', fontSize: 12 }}>
              {lang === 'hi' ? 'भाग 2 · अशोक वाटिका' : 'Part 2 · Ashoka Vatika'}
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <SanatanLogo size={26} showWordmark={false} />
          <TouchableOpacity
            style={{
              height: 34,
              paddingHorizontal: 10,
              borderRadius: 17,
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.25)',
              backgroundColor: 'rgba(15,13,24,0.65)',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#F6F1E7', fontSize: 11, fontWeight: '800' }}>CC</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.25)',
              backgroundColor: 'rgba(15,13,24,0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="tv-outline" size={16} color="#F6F1E7" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Center Transport Controls */}
      {!locked && (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <TouchableOpacity
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              backgroundColor: 'rgba(15,13,24,0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="play-back" size={24} color="#F6F1E7" />
            <Text style={{ color: '#F6F1E7', fontSize: 9, fontWeight: '800' }}>10s</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setIsPlaying(!isPlaying)}
            style={{
              width: 76,
              height: 76,
              borderRadius: 38,
              backgroundColor: colors.saffron,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={32}
              color="#0F0D18"
              style={!isPlaying ? { marginLeft: 4 } : undefined}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              backgroundColor: 'rgba(15,13,24,0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="play-forward" size={24} color="#F6F1E7" />
            <Text style={{ color: '#F6F1E7', fontSize: 9, fontWeight: '800' }}>10s</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Scrubber & Controls */}
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text style={{ color: '#F6F1E7', fontSize: 12, fontWeight: '700', width: 42 }}>32:18</Text>
          <View style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(246,241,231,0.2)', justifyContent: 'center' }}>
            <View style={{ width: '45%', height: 4, borderRadius: 2, backgroundColor: colors.saffron }} />
            <View
              style={{
                position: 'absolute',
                left: '45%',
                width: 14,
                height: 14,
                marginLeft: -7,
                borderRadius: 7,
                backgroundColor: colors.saffron,
                borderWidth: 2,
                borderColor: '#14111F',
              }}
            />
          </View>
          <Text style={{ color: '#A89E92', fontSize: 12, fontWeight: '700', width: 48, textAlign: 'right' }}>
            1:12:04
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View
            style={{
              height: 32,
              paddingHorizontal: 12,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.2)',
              backgroundColor: 'rgba(15,13,24,0.65)',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#F6F1E7', fontSize: 11, fontWeight: '700' }}>
              {lang === 'hi' ? 'ऑडियो · हिन्दी' : 'Audio · Hindi'}
            </Text>
          </View>

          <View
            style={{
              height: 32,
              paddingHorizontal: 12,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.2)',
              backgroundColor: 'rgba(15,13,24,0.65)',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#F6F1E7', fontSize: 11, fontWeight: '700' }}>Auto · 1080p</Text>
          </View>

          <TouchableOpacity
            onPress={cycleSpeed}
            style={{
              height: 32,
              paddingHorizontal: 12,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.2)',
              backgroundColor: 'rgba(15,13,24,0.65)',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#F6F1E7', fontSize: 11, fontWeight: '700' }}>{speed}</Text>
          </TouchableOpacity>

          <View style={{ flex: 1 }} />

          <TouchableOpacity
            onPress={() => setLocked(!locked)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: locked ? colors.saffron : 'rgba(15,13,24,0.65)',
              borderWidth: 1,
              borderColor: 'rgba(246,241,231,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name={locked ? 'lock-closed' : 'lock-open-outline'} size={15} color={locked ? '#0F0D18' : '#F6F1E7'} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onBack}
            style={{
              height: 32,
              paddingHorizontal: 12,
              borderRadius: 16,
              backgroundColor: '#F6F1E7',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text style={{ color: '#0F0D18', fontSize: 11, fontWeight: '800' }}>
              {lang === 'hi' ? 'अगला: भाग 3' : 'Next: Part 3'}
            </Text>
            <Ionicons name="play-skip-forward" size={13} color="#0F0D18" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}