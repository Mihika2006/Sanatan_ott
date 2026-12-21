import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PlansScreen({ colors, lang, onBack }) {
  const [billing, setBilling] = useState('monthly');
  const [selected, setSelected] = useState('sadhak');

  const sadhakPrice = billing === 'monthly' ? '₹ 149' : '₹ 1,499';
  const parivarPrice = billing === 'monthly' ? '₹ 249' : '₹ 2,499';
  const period = billing === 'monthly' ? (lang === 'hi' ? '/ माह' : '/ month') : (lang === 'hi' ? '/ वर्ष' : '/ year');

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgPrimary }} contentContainerStyle={{ padding: 20, gap: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <TouchableOpacity
          onPress={onBack}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.bgCard,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '700' }}>
            {lang === 'hi' ? 'सदस्यता प्लान' : 'Subscription'}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            {lang === 'hi' ? 'कभी भी रद्द करें' : 'Cancel anytime'}
          </Text>
        </View>
      </View>

      {/* Monthly / Yearly Toggle */}
      <View style={{ flexDirection: 'row', padding: 4, borderRadius: 14, backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.borderSubtle }}>
        {['monthly', 'yearly'].map((type) => (
          <TouchableOpacity
            key={type}
            onPress={() => setBilling(type)}
            style={{
              flex: 1,
              height: 36,
              borderRadius: 10,
              backgroundColor: billing === type ? colors.textPrimary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: billing === type ? colors.bgPrimary : colors.textSecondary, fontSize: 13, fontWeight: '800' }}>
              {type === 'monthly' ? (lang === 'hi' ? 'मासिक' : 'Monthly') : (lang === 'hi' ? 'वार्षिक' : 'Yearly')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bhakt */}
      <View style={{ backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1, borderColor: colors.borderSubtle, padding: 16, gap: 6 }}>
        <Text style={{ color: colors.textPrimary, fontSize: 20, fontWeight: '700' }}>Bhakt · Free</Text>
        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
          {lang === 'hi' ? 'लाइव आरती, दैनिक पंचांग, 1 प्रोफ़ाइल, विज्ञापनों के साथ।' : 'Live aarti, daily panchang, 1 profile, with ads.'}
        </Text>
      </View>

      {/* Sadhak */}
      <TouchableOpacity
        onPress={() => setSelected('sadhak')}
        style={{
          backgroundColor: colors.bgCard,
          borderRadius: 16,
          borderWidth: 1.5,
          borderColor: selected === 'sadhak' ? colors.saffron : colors.borderSubtle,
          padding: 16,
          gap: 10,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: '700' }}>Sadhak</Text>
          <Text style={{ color: colors.textPrimary, fontSize: 20, fontWeight: '800' }}>
            {sadhakPrice} <Text style={{ fontSize: 11, color: colors.textSecondary }}>{period}</Text>
          </Text>
        </View>
        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
          {lang === 'hi' ? 'विज्ञापन-मुक्त कथा, डाउनलोड, मानस AI, 2 प्रोफ़ाइल।' : 'Ad-free katha, downloads, Manas AI, 2 profiles.'}
        </Text>
      </TouchableOpacity>

      {/* Parivar */}
      <TouchableOpacity
        onPress={() => setSelected('parivar')}
        style={{
          backgroundColor: colors.bgCard,
          borderRadius: 16,
          borderWidth: 1.5,
          borderColor: selected === 'parivar' ? colors.gold : colors.borderSubtle,
          padding: 16,
          gap: 10,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: '700' }}>Parivar</Text>
          <Text style={{ color: colors.textPrimary, fontSize: 20, fontWeight: '800' }}>
            {parivarPrice} <Text style={{ fontSize: 11, color: colors.textSecondary }}>{period}</Text>
          </Text>
        </View>
        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
          {lang === 'hi' ? '5 प्रोफ़ाइल, बाल व वरिष्ठ आयु वर्ग, गुरुकुल और यात्रा प्राथमिकता।' : '5 profiles, kids & senior age groups, Gurukul & yatra priority.'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          Alert.alert('Plan Selected', `Demo checkout for ${selected.toUpperCase()} (${billing})`);
          onBack();
        }}
        style={{ height: 52, borderRadius: 14, backgroundColor: colors.saffron, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: '#0F0D18', fontSize: 15, fontWeight: '800' }}>
          {lang === 'hi' ? 'जारी रखें' : `Continue with ${selected === 'sadhak' ? 'Sadhak' : 'Parivar'}`}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}