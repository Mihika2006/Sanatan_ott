import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GURUKUL_COURSES } from '../data/mockData';

export default function GurukulScreen({ colors, lang }) {
  const [showExplain, setShowExplain] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <View>
          <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '700' }}>
            {lang === 'hi' ? 'गुरुकुल' : 'Gurukul'}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
            {lang === 'hi' ? 'सीखें, पूछें, जानें' : 'Learn, ask, discover'}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.bgCard, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: colors.borderSubtle }}>
          <Ionicons name="flame" size={14} color={colors.saffron} />
          <Text style={{ color: colors.saffron, fontSize: 12, fontWeight: '800' }}>
            {lang === 'hi' ? '12-दिन स्ट्रीक' : '12-day streak'}
          </Text>
        </View>
      </View>

      {/* Shloka of the Day */}
      <View style={{ backgroundColor: colors.cardMaroon, borderRadius: 18, padding: 18, gap: 10 }}>
        <Text style={{ color: '#F2C9B8', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 }}>
          {lang === 'hi' ? 'आज का श्लोक · गीता 2.47' : 'SHLOKA OF THE DAY · GITA 2.47'}
        </Text>
        <Text style={{ color: '#F6F1E7', fontSize: 22, fontWeight: '600', lineHeight: 32 }}>
          कर्मण्येवाधिकारस्ते{'\n'}मा फलेषु कदाचन।
        </Text>
        <Text style={{ color: '#F2C9B8', fontSize: 13 }}>
          {lang === 'hi'
            ? 'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं।'
            : 'You have a right to your action alone, never to its fruit.'}
        </Text>
        {showExplain && (
          <Text style={{ color: '#F6F1E7', fontSize: 12, lineHeight: 18, marginTop: 4 }}>
            {lang === 'hi'
              ? 'भावार्थ: परिणाम की चिंता छोड़कर कर्तव्य निभाना ही कर्मयोग है।'
              : 'Meaning: Performing your duty sincerely without attachment to results is Karma Yoga.'}
          </Text>
        )}
        <TouchableOpacity
          onPress={() => setShowExplain(!showExplain)}
          style={{ alignSelf: 'flex-start', borderWidth: 1, borderColor: '#F2C9B8', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, marginTop: 4 }}
        >
          <Text style={{ color: '#F6F1E7', fontSize: 12, fontWeight: '700' }}>
            {lang === 'hi' ? 'भावार्थ' : 'Explain'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Your Courses */}
      <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '800' }}>
        {lang === 'hi' ? 'आपके पाठ्यक्रम' : 'Your courses'}
      </Text>
      {GURUKUL_COURSES.map((c) => (
        <View key={c.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.bgCard, borderRadius: 14, borderWidth: 1, borderColor: colors.borderSubtle, padding: 14 }}>
          <View style={{ width: 46, height: 46, borderRadius: 12, backgroundColor: c.bgColor, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#F6F1E7', fontSize: 20, fontWeight: '700' }}>{c.glyph}</Text>
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700', fontSize: 14 }}>{c.title[lang]}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>{c.progressLabel}</Text>
            </View>
            <View style={{ height: 4, borderRadius: 2, backgroundColor: colors.borderSubtle }}>
              <View style={{ width: `${c.percent}%`, height: 4, borderRadius: 2, backgroundColor: colors.saffron }} />
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}