import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RASHIS } from '../data/mockData';

export default function AstroScreen({ colors, lang, activeProfile }) {
  const [selectedRashiId, setSelectedRashiId] = useState('mesh');
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState(null);

  const selectedRashi = RASHIS.find((r) => r.id === selectedRashiId) || RASHIS[0];
  const isKids = activeProfile?.ageGroup === '0-12';

  const handleAsk = () => {
    if (!question.trim()) return;
    setReply(
      lang === 'hi'
        ? `"${question}" — आज शुक्ल द्वादशी और रोहिणी नक्षत्र है। शुभ कार्य प्रातः 7:00 से 10:30 के बीच करें।`
        : `"${question}" — Today is Shukla Dwadashi with Rohini Nakshatra. Best window: 7:00 AM–10:30 AM.`
    );
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }}>
      <View>
        <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '700' }}>
          {lang === 'hi' ? 'ज्योतिष' : 'Astro'}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
          {lang === 'hi' ? 'पंचांग · राशिफल · कुंडली' : 'Panchang · Rashifal · Kundli'}
        </Text>
      </View>

      {/* Today's Panchang */}
      <View style={{ backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1, borderColor: colors.borderSubtle, padding: 16, gap: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700' }}>
            {lang === 'hi' ? 'आज का पंचांग' : "Today's Panchang"}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>Indore</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 }}>
          {[
            ['TITHI', lang === 'hi' ? 'द्वादशी' : 'Dwadashi'],
            ['NAKSHATRA', lang === 'hi' ? 'रोहिणी' : 'Rohini'],
            ['PAKSHA', lang === 'hi' ? 'शुक्ल' : 'Shukla'],
            ['SUNRISE', '06:54'],
            ['SUNSET', '17:42'],
            ['RAHU KAAL', '09:36–10:57'],
          ].map(([label, val]) => (
            <View key={label} style={{ width: '33%' }}>
              <Text style={{ fontSize: 10, fontWeight: '700', color: label === 'RAHU KAAL' ? colors.saffron : colors.textSecondary }}>{label}</Text>
              <Text style={{ fontSize: 14, fontWeight: '700', color: label === 'RAHU KAAL' ? colors.saffron : colors.textPrimary }}>{val}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Rashifal */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {RASHIS.map((r) => {
          const active = r.id === selectedRashiId;
          return (
            <TouchableOpacity
              key={r.id}
              onPress={() => setSelectedRashiId(r.id)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 18,
                backgroundColor: active ? colors.saffron : colors.bgCard,
                borderWidth: active ? 0 : 1,
                borderColor: colors.borderSubtle,
              }}
            >
              <Text style={{ color: active ? '#0F0D18' : colors.textPrimary, fontWeight: '700', fontSize: 13 }}>
                {r.name[lang]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={{ backgroundColor: colors.bgCard, borderRadius: 14, borderWidth: 1, borderColor: colors.borderSubtle, padding: 14 }}>
        <Text style={{ color: colors.textSecondary, fontSize: 13, lineHeight: 20 }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>{selectedRashi.name[lang]}: </Text>
          {selectedRashi.prediction[lang]}
        </Text>
      </View>

      {/* Manas AI (hidden on Kids profile) */}
      {!isKids && (
        <View style={{ backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1.5, borderColor: colors.saffron, padding: 16, gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Ionicons name="sparkles" size={20} color={colors.saffron} />
            <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '800' }}>Ask Manas AI</Text>
          </View>
          {reply && <Text style={{ color: colors.textPrimary, fontSize: 13, lineHeight: 19 }}>{reply}</Text>}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              style={{
                flex: 1,
                height: 44,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                backgroundColor: colors.bgInput,
                color: colors.textPrimary,
                paddingHorizontal: 12,
              }}
              placeholder={lang === 'hi' ? 'पूछिए…' : 'Ask a question…'}
              placeholderTextColor={colors.textSecondary}
              value={question}
              onChangeText={setQuestion}
            />
            <TouchableOpacity
              onPress={handleAsk}
              style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: colors.saffron, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="arrow-forward" size={18} color="#0F0D18" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}