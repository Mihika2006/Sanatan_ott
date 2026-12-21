import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DARK_THEME, LIGHT_THEME } from './src/theme';
import { INITIAL_PROFILES } from './src/data/mockData';
import WatchScreen from './src/screens/WatchScreen';
import AstroScreen from './src/screens/AstroScreen';
import GurukulScreen from './src/screens/GurukulScreen';
import YatraScreen from './src/screens/YatraScreen';

export default function App() {
  const [screen, setScreen] = useState('splash'); // splash | login | profiles | main
  const [activeTab, setActiveTab] = useState('watch'); // watch | astro | gurukul | yatra | me
  const [lang, setLang] = useState('hi');
  const [isDark, setIsDark] = useState(true);
  const [phone, setPhone] = useState('');
  const [activeProfile, setActiveProfile] = useState(INITIAL_PROFILES[0]);

  const colors = isDark ? DARK_THEME : LIGHT_THEME;
  const s = makeStyles(colors);

  if (screen === 'splash') {
    return (
      <SafeAreaView style={s.container}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <View style={{ alignItems: 'flex-end', padding: 16 }}>
          <TouchableOpacity style={s.pillBtn} onPress={() => setIsDark(!isDark)}>
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={15} color={colors.gold} />
            <Text style={s.pillBtnText}>{isDark ? 'Light' : 'Dark'}</Text>
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <Ionicons name="flame" size={96} color={colors.saffron} />
          <Text style={[s.displayTitle, { fontSize: 52 }]}>सनातन</Text>
          <Text style={{ fontSize: 12, fontWeight: '800', letterSpacing: 5, color: colors.saffron }}>SANATAN</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 14, marginTop: 8 }}>
            {lang === 'hi' ? 'कथा · आरती · ज्योतिष · गुरुकुल · यात्रा' : 'Katha · Aarti · Astro · Gurukul · Yatra'}
          </Text>
        </View>
        <View style={{ padding: 24, gap: 12 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity style={[s.langBtn, lang === 'hi' && { borderColor: colors.saffron }]} onPress={() => setLang('hi')}>
              <Text style={s.langBtnText}>हिन्दी</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.langBtn, lang === 'en' && { borderColor: colors.saffron }]} onPress={() => setLang('en')}>
              <Text style={s.langBtnText}>English</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={s.primaryBtn} onPress={() => setScreen('login')}>
            <Text style={s.primaryBtnText}>{lang === 'hi' ? 'शुरू करें · GET STARTED' : 'GET STARTED'}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'login') {
    return (
      <SafeAreaView style={s.container}>
        <View style={{ padding: 20 }}>
          <TouchableOpacity style={s.iconCircle} onPress={() => setScreen('splash')}>
            <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 20 }}>
          <View style={{ gap: 6 }}>
            <Text style={[s.displayTitle, { fontSize: 40 }]}>{lang === 'hi' ? 'नमस्ते' : 'Namaste'}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 14, fontWeight: '600' }}>
              {lang === 'hi' ? 'अपने मोबाइल नंबर से साइन इन करें' : 'Sign in with your mobile number'}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={[s.inputBox, { width: 64, alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>+91</Text>
            </View>
            <TextInput
              style={[s.inputBox, { flex: 1, borderColor: colors.saffron }]}
              placeholder="98765 43210"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
            />
          </View>
          <TouchableOpacity style={s.primaryBtn} onPress={() => setScreen('profiles')}>
            <Text style={s.primaryBtnText}>{lang === 'hi' ? 'OTP भेजें' : 'Send OTP'}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'profiles') {
    return (
      <SafeAreaView style={s.container}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 28 }}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text style={[s.displayTitle, { fontSize: 30 }]}>{lang === 'hi' ? 'कौन देख रहा है?' : "Who's watching?"}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              {lang === 'hi' ? 'प्रत्येक प्रोफ़ाइल का अपना आयु वर्ग है।' : 'Each profile has its own age group.'}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            {INITIAL_PROFILES.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={s.profileCard}
                onPress={() => {
                  setActiveProfile(p);
                  setScreen('main');
                }}
              >
                <View style={[s.avatar, { backgroundColor: p.bgColor, borderColor: p.borderColor }]}>
                  <Text style={{ fontSize: 32, color: '#F6F1E7', fontWeight: '700' }}>{p.initial[lang]}</Text>
                </View>
                <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '700' }}>{p.name[lang]}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '600' }}>{p.ageLabel[lang]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={s.topBar}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="flame" size={24} color={colors.saffron} />
          <Text style={[s.displayTitle, { fontSize: 22 }]}>{lang === 'hi' ? 'सनातन' : 'Sanatan'}</Text>
        </View>
        <TouchableOpacity style={s.pillBtn} onPress={() => setLang(lang === 'hi' ? 'en' : 'hi')}>
          <Text style={s.pillBtnText}>{lang === 'hi' ? 'EN' : 'हिन्दी'}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        {activeTab === 'watch' && <WatchScreen colors={colors} lang={lang} activeProfile={activeProfile} />}
        {activeTab === 'astro' && <AstroScreen colors={colors} lang={lang} activeProfile={activeProfile} />}
        {activeTab === 'gurukul' && <GurukulScreen colors={colors} lang={lang} />}
        {activeTab === 'yatra' && <YatraScreen colors={colors} lang={lang} activeProfile={activeProfile} />}
        {activeTab === 'me' && (
          <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
            <Text style={[s.displayTitle, { fontSize: 28 }]}>{lang === 'hi' ? 'मेरा खाता' : 'Me'}</Text>
            <View style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
              <View style={[s.avatar, { width: 52, height: 52, borderRadius: 26, backgroundColor: activeProfile.bgColor, borderColor: activeProfile.borderColor }]}>
                <Text style={{ color: '#F6F1E7', fontSize: 22, fontWeight: '700' }}>{activeProfile.initial[lang]}</Text>
              </View>
              <View>
                <Text style={{ color: colors.textPrimary, fontSize: 17, fontWeight: '700' }}>{activeProfile.name[lang]}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{activeProfile.ageLabel[lang]}</Text>
              </View>
            </View>
            <TouchableOpacity style={s.card} onPress={() => setLang(lang === 'hi' ? 'en' : 'hi')}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>
                {lang === 'hi' ? 'भाषा बदलें → English' : 'Switch Language → हिन्दी'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.card} onPress={() => setIsDark(!isDark)}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>
                {isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.card} onPress={() => setScreen('profiles')}>
              <Text style={{ color: colors.saffron, fontWeight: '700' }}>
                {lang === 'hi' ? 'प्रोफ़ाइल बदलें' : 'Switch Profile'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>

      <View style={s.bottomNav}>
        {[
          { key: 'watch', icon: 'tv-outline', label: { hi: 'देखें', en: 'Watch' } },
          { key: 'astro', icon: 'sunny-outline', label: { hi: 'ज्योतिष', en: 'Astro' } },
          { key: 'gurukul', icon: 'book-outline', label: { hi: 'गुरुकुल', en: 'Gurukul' } },
          { key: 'yatra', icon: 'map-outline', label: { hi: 'यात्रा', en: 'Yatra' } },
          { key: 'me', icon: 'person-outline', label: { hi: 'मेरा खाता', en: 'Me' } },
        ].map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity key={tab.key} style={s.navItem} onPress={() => setActiveTab(tab.key)}>
              <Ionicons name={tab.icon} size={22} color={active ? colors.saffron : colors.textSecondary} />
              <Text style={{ fontSize: 10, fontWeight: '700', color: active ? colors.saffron : colors.textSecondary }}>
                {tab.label[lang]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const makeStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bgPrimary },
    displayTitle: { color: c.textPrimary, fontWeight: '700' },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: c.borderSubtle,
    },
    card: {
      backgroundColor: c.bgCard,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.borderSubtle,
      padding: 16,
    },
    primaryBtn: { height: 52, borderRadius: 14, backgroundColor: c.saffron, alignItems: 'center', justifyContent: 'center' },
    primaryBtnText: { color: '#0F0D18', fontSize: 15, fontWeight: '800' },
    langBtn: { flex: 1, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: c.borderSubtle, backgroundColor: c.bgCard, alignItems: 'center', justifyContent: 'center' },
    langBtnText: { color: c.textPrimary, fontSize: 15, fontWeight: '700' },
    pillBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 18, borderWidth: 1, borderColor: c.borderSubtle, backgroundColor: c.bgCard },
    pillBtnText: { color: c.textPrimary, fontSize: 12, fontWeight: '700' },
    iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: c.bgCard, borderWidth: 1, borderColor: c.borderSubtle, alignItems: 'center', justifyContent: 'center' },
    inputBox: { height: 52, borderRadius: 14, borderWidth: 1, borderColor: c.borderSubtle, backgroundColor: c.bgCard, color: c.textPrimary, paddingHorizontal: 14, fontSize: 16, fontWeight: '700' },
    profileCard: { width: '45%', backgroundColor: c.bgCard, borderRadius: 18, borderWidth: 1, borderColor: c.borderSubtle, padding: 18, alignItems: 'center', gap: 8 },
    avatar: { width: 76, height: 76, borderRadius: 38, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
    bottomNav: { flexDirection: 'row', height: 68, borderTopWidth: 1, borderTopColor: c.borderSubtle, backgroundColor: c.bgPrimary, paddingBottom: 6 },
    navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  });