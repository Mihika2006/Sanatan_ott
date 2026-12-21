import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SanatanLogo from '../components/SanatanLogo';

export default function PlayerScreen({ colors, lang, video, onBack, onPlay }) {
  const [saved, setSaved] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [activePart, setActivePart] = useState(2);

  const parts = [
    { id: 1, title: { hi: 'भाग 1 · हनुमान जी की छलांग', en: 'Part 1 · Hanuman’s Leap' }, meta: '24 min · Watched' },
    { id: 2, title: { hi: 'भाग 2 · अशोक वाटिका', en: 'Part 2 · Ashoka Vatika' }, meta: '26 min · Now playing' },
    { id: 3, title: { hi: 'भाग 3 · लंका दहन', en: 'Part 3 · Burning of Lanka' }, meta: '22 min' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgPrimary }} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* Video Poster Header */}
      <View
        style={{
          height: 236,
          backgroundColor: video?.bgColor || '#24204A',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <TouchableOpacity
          onPress={onBack}
          hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}
          style={{
            position: 'absolute',
            top: 28,
            left: 16,
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: 'rgba(15,13,24,0.75)',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            elevation: 10,
          }}
        >
          <Ionicons name="chevron-back" size={22} color="#F6F1E7" />
        </TouchableOpacity>

        <View style={{ position: 'absolute', top: 16, right: 16 }}>
          <SanatanLogo size={30} showWordmark={false} />
        </View>

        <TouchableOpacity
          onPress={onPlay}
          style={{
            width: 68,
            height: 68,
            borderRadius: 34,
            backgroundColor: colors.saffron,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="play" size={30} color="#0F0D18" style={{ marginLeft: 3 }} />
        </TouchableOpacity>

        <View
          style={{
            position: 'absolute',
            right: 14,
            bottom: 16,
            backgroundColor: 'rgba(15,13,24,0.75)',
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderRadius: 6,
          }}
        >
          <Text style={{ color: '#F6F1E7', fontSize: 11, fontWeight: '700' }}>1:12:04</Text>
        </View>

        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, backgroundColor: 'rgba(246,241,231,0.2)' }}>
          <View style={{ width: `${(video?.progress || 0.38) * 100}%`, height: 4, backgroundColor: colors.saffron }} />
        </View>
      </View>

      <View style={{ padding: 20, gap: 16 }}>
        {/* Title & Metadata */}
        <View style={{ gap: 6 }}>
          <Text style={{ color: colors.textPrimary, fontSize: 30, fontWeight: '700' }}>
            {video?.title?.[lang] || (lang === 'hi' ? 'सुंदरकाण्ड पाठ' : 'Sunderkand Path')}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
            {lang === 'hi'
              ? '1 घंटा 12 मिनट · हिन्दी · HD · हनुमान जयंती विशेष'
              : '1 h 12 min · Hindi · HD · Hanuman Jayanti special'}
          </Text>
        </View>

        {/* 4 Action Buttons */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[
            {
              icon: downloaded ? 'checkmark' : 'download-outline',
              label: lang === 'hi' ? 'डाउनलोड' : 'Download',
              active: downloaded,
              onPress: () => setDownloaded(!downloaded),
            },
            {
              icon: 'share-outline',
              label: lang === 'hi' ? 'साझा करें' : 'Share',
              active: false,
              onPress: () => Alert.alert(lang === 'hi' ? 'साझा करें' : 'Share', 'Link copied!'),
            },
            {
              icon: saved ? 'bookmark' : 'bookmark-outline',
              label: lang === 'hi' ? 'सहेजें' : 'Save',
              active: saved,
              onPress: () => setSaved(!saved),
            },
            {
              icon: 'tv-outline',
              label: lang === 'hi' ? 'कास्ट' : 'Cast',
              active: false,
              onPress: () => Alert.alert('Cast', 'Searching for TV devices...'),
            },
          ].map((btn) => (
            <TouchableOpacity
              key={btn.label}
              onPress={btn.onPress}
              style={{
                flex: 1,
                height: 58,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                backgroundColor: colors.bgCard,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <Ionicons name={btn.icon} size={20} color={btn.active ? colors.saffron : colors.textPrimary} />
              <Text style={{ fontSize: 11, fontWeight: '700', color: btn.active ? colors.saffron : colors.textPrimary }}>
                {btn.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description */}
        <Text style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 21 }}>
          {lang === 'hi'
            ? 'रामचरितमानस का पाँचवाँ काण्ड — हनुमान जी की लंका यात्रा, सीता जी की खोज और लंका दहन। पूर्ण पाठ, तीन भागों में।'
            : 'Fifth chapter of Ramcharitmanas — Hanuman’s journey to Lanka, search for Sita, and burning of Lanka. Complete recitation in three parts.'}
        </Text>

        {/* Parts List */}
        <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '800' }}>
          {lang === 'hi' ? 'भाग' : 'Parts'}
        </Text>
        <View style={{ gap: 10 }}>
          {parts.map((part) => {
            const isActive = activePart === part.id;
            return (
              <TouchableOpacity
                key={part.id}
                onPress={() => {
                  setActivePart(part.id);
                  onPlay();
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor: colors.bgCard,
                  borderWidth: 1,
                  borderColor: isActive ? colors.saffron : colors.borderSubtle,
                }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: isActive || part.id === 1 ? colors.saffron : 'transparent',
                    borderWidth: isActive || part.id === 1 ? 0 : 1.5,
                    borderColor: colors.borderSubtle,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name="play"
                    size={13}
                    color={isActive || part.id === 1 ? '#0F0D18' : colors.textSecondary}
                    style={{ marginLeft: 2 }}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700' }}>
                    {part.title[lang]}
                  </Text>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: isActive ? colors.saffron : colors.textSecondary }}>
                    {part.meta}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}