import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import { YATRA_PACKAGES } from '../data/mockData';

export default function YatraScreen({ colors, lang, activeProfile }) {
  const isKids = activeProfile?.ageGroup === '0-12';

  const handleBook = (title) => {
    if (isKids) {
      Alert.alert(lang === 'hi' ? 'अनुमति नहीं' : 'Restricted', lang === 'hi' ? 'बाल प्रोफ़ाइल से बुकिंग बंद है।' : 'Bookings are off on Kids profiles.');
      return;
    }
    Alert.alert(title, lang === 'hi' ? 'बुकिंग अनुरोध शुरू किया गया!' : 'Booking inquiry started!');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '700' }}>
        {lang === 'hi' ? 'यात्रा' : 'Yatra'}
      </Text>

      <TouchableOpacity
        onPress={() => handleBook(lang === 'hi' ? 'चार धाम यात्रा' : 'Char Dham Yatra')}
        style={{ backgroundColor: colors.cardPurple, borderRadius: 18, padding: 18, gap: 8 }}
      >
        <Text style={{ color: colors.saffron, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>
          {lang === 'hi' ? 'मई से यात्रा प्रारंभ' : 'SEASON OPENS MAY'}
        </Text>
        <Text style={{ color: '#F6F1E7', fontSize: 26, fontWeight: '700' }}>
          {lang === 'hi' ? 'चार धाम यात्रा' : 'Char Dham Yatra'}
        </Text>
        <Text style={{ color: '#B9B3D6', fontSize: 12 }}>
          11 days · Yamunotri · Gangotri · Kedarnath · Badrinath
        </Text>
      </TouchableOpacity>

      {YATRA_PACKAGES.map((pkg) => (
        <TouchableOpacity
          key={pkg.id}
          onPress={() => handleBook(pkg.title[lang])}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: colors.bgCard,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            padding: 14,
          }}
        >
          <View style={{ width: 52, height: 52, borderRadius: 12, backgroundColor: pkg.bgColor, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#F6F1E7', fontSize: 20, fontWeight: '700' }}>{pkg.glyph}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.textPrimary, fontWeight: '700', fontSize: 15 }}>{pkg.title[lang]}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{pkg.subtitle[lang]}</Text>
            <Text style={{ color: colors.saffron, fontWeight: '800', fontSize: 13 }}>{pkg.price}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}