import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { HERO_BANNERS, CONTINUE_WATCHING, LIVE_AARTIS } from '../data/mockData';

export default function WatchScreen({ colors, lang, activeProfile, onOpenVideo }) {
  const ageGroup = activeProfile?.ageGroup || '18+';
  const isSenior = ageGroup === '60+';
  const isKids = ageGroup === '0-12';

  const hero = HERO_BANNERS[ageGroup] || HERO_BANNERS['18+'];
  const filteredVideos = CONTINUE_WATCHING.filter((item) => item.ageGroups.includes(ageGroup));

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
      {/* Hero Banner customized by Profile */}
      <View style={{ borderRadius: 18, backgroundColor: hero.bgColor, padding: 18, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ backgroundColor: isKids ? colors.saffron : colors.live, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }}>
            <Text style={{ color: isKids ? '#0F0D18' : '#FFF4EC', fontSize: 10, fontWeight: '800' }}>{hero.badge}</Text>
          </View>
          <Text style={{ color: '#F2C9B8', fontSize: 12, fontWeight: '600' }}>{hero.meta[lang]}</Text>
        </View>

        <Text style={{ color: '#F6F1E7', fontSize: isSenior ? 32 : 28, fontWeight: '700' }}>
          {hero.title[lang]}
        </Text>
        <Text style={{ color: '#F2C9B8', fontSize: isSenior ? 15 : 13 }}>
          {hero.subtitle[lang]}
        </Text>

        <TouchableOpacity
          style={{ height: 46, borderRadius: 12, backgroundColor: colors.saffron, alignItems: 'center', justifyContent: 'center' }}
          onPress={() => onOpenVideo({ title: hero.title, bgColor: hero.bgColor, progress: 0.38 })}
        >
          <Text style={{ color: '#0F0D18', fontSize: 15, fontWeight: '800' }}>
            {lang === 'hi' ? 'अभी देखें' : 'Watch now'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Filtered Continue Watching */}
      <Text style={{ color: colors.textPrimary, fontSize: isSenior ? 19 : 16, fontWeight: '800' }}>
        {isKids
          ? lang === 'hi' ? 'बाल गुरुकुल कहानियाँ' : 'Bal Gurukul Stories'
          : lang === 'hi' ? 'देखना जारी रखें' : 'Continue watching'}
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
        {filteredVideos.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onOpenVideo(item)}
            style={{ width: 164, gap: 8 }}
          >
            <View style={{ height: 96, borderRadius: 12, backgroundColor: item.bgColor, padding: 12, justifyContent: 'flex-end' }}>
              <Text style={{ color: '#F6F1E7', fontSize: isSenior ? 18 : 16, fontWeight: '700' }}>{item.title[lang]}</Text>
            </View>
            <View style={{ height: 3, backgroundColor: colors.borderSubtle, borderRadius: 2 }}>
              <View style={{ width: `${item.progress * 100}%`, height: 3, backgroundColor: colors.saffron, borderRadius: 2 }} />
            </View>
            <Text style={{ color: colors.textSecondary, fontSize: isSenior ? 13 : 12 }}>{item.subtitle[lang]}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Hide Live Aarti feed for Kids or keep it for Adults/Seniors */}
      {!isKids && (
        <>
          <Text style={{ color: colors.textPrimary, fontSize: isSenior ? 19 : 16, fontWeight: '800' }}>
            {lang === 'hi' ? 'आरती · अभी लाइव' : 'Aarti · live now'}
          </Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {LIVE_AARTIS.map((a) => (
              <TouchableOpacity
                key={a.id}
                onPress={() => onOpenVideo({ title: a.title, bgColor: '#5B1F1A', progress: 0.5 })}
                style={{
                  flex: 1,
                  backgroundColor: colors.bgCard,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                  padding: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.live }} />
                <View>
                  <Text style={{ color: colors.textPrimary, fontWeight: '700', fontSize: isSenior ? 16 : 14 }}>{a.title[lang]}</Text>
                  <Text style={{ color: colors.textSecondary, fontSize: 11 }}>{a.loc[lang]} · {a.viewers}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}