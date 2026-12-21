import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
  BackHandler,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { DARK_THEME, LIGHT_THEME } from './src/theme';
import { INITIAL_PROFILES } from './src/data/mockData';
import SanatanLogo from './src/components/SanatanLogo';
import WatchScreen from './src/screens/WatchScreen';
import AstroScreen from './src/screens/AstroScreen';
import GurukulScreen from './src/screens/GurukulScreen';
import YatraScreen from './src/screens/YatraScreen';
import PlayerScreen from './src/screens/PlayerScreen';
import MeScreen from './src/screens/MeScreen';
import PlansScreen from './src/screens/PlansScreen';
import PlayScreen from './src/screens/PlayScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

function MainApp() {
  const [screen, setScreen] = useState('splash'); // splash | login | profiles | main | player | play | plans
  const [activeTab, setActiveTab] = useState('watch'); // watch | astro | gurukul | yatra | me
  const [lang, setLang] = useState('hi');
  const [isDark, setIsDark] = useState(true);
  const [phone, setPhone] = useState('');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [activeProfile, setActiveProfile] = useState(INITIAL_PROFILES[0]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const onBackPress = () => {
      if (screen === 'play') {
        setScreen('player');
        return true;
      }
      if (screen === 'player' || screen === 'plans') {
        setScreen('main');
        return true;
      }
      if (screen === 'profiles') {
        setScreen('login');
        return true;
      }
      if (screen === 'login') {
        setScreen('splash');
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [screen]);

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
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          <SanatanLogo size={126} color={colors.textPrimary} vertical />
          <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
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
          <TouchableOpacity onPress={() => setScreen('login')} style={{ alignItems: 'center', paddingTop: 4 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              {lang === 'hi' ? 'पहले से सदस्य हैं? ' : 'Already a member? '}
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>
                {lang === 'hi' ? 'साइन इन करें' : 'Sign in'}
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'login') {
    return (
      <SafeAreaView style={s.container}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 }}>
          <TouchableOpacity style={s.iconCircle} onPress={() => setScreen('splash')}>
            <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <SanatanLogo size={28} color={colors.textPrimary} />
          <View style={{ width: 40 }} />
        </View>

        <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 18 }}>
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

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: colors.borderSubtle }} />
            <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>OR</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: colors.borderSubtle }} />
          </View>

          <TouchableOpacity style={s.socialBtn} onPress={() => setScreen('profiles')}>
            <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: colors.textPrimary, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: colors.bgPrimary, fontWeight: '800', fontSize: 12 }}>G</Text>
            </View>
            <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '700' }}>
              {lang === 'hi' ? 'Google के साथ जारी रखें' : 'Continue with Google'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.socialBtn} onPress={() => setScreen('profiles')}>
            <Ionicons name="mail-outline" size={18} color={colors.textPrimary} />
            <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '700' }}>
              {lang === 'hi' ? 'ईमेल के साथ जारी रखें' : 'Continue with email'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'profiles') {
    return (
      <SafeAreaView style={s.container}>
        <View style={{ alignItems: 'center', paddingTop: 20 }}>
          <SanatanLogo size={28} color={colors.textPrimary} />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 24 }}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text style={[s.displayTitle, { fontSize: 30 }]}>{lang === 'hi' ? 'कौन देख रहा है?' : "Who's watching?"}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              {lang === 'hi' ? 'प्रत्येक प्रोफ़ाइल का अपना आयु वर्ग है।' : 'Each profile has its own age group.'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            {profiles.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={s.profileCard}
                onPress={() => {
                  setActiveProfile(p);
                  setScreen('main');
                }}
              >
                <View style={[s.avatar, { backgroundColor: p.bgColor, borderColor: p.borderColor }]}>
                  <Text style={{ fontSize: 30, color: '#F6F1E7', fontWeight: '700' }}>{p.initial[lang]}</Text>
                </View>
                <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '700' }}>{p.name[lang]}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '600' }}>{p.ageLabel[lang]}</Text>
              </TouchableOpacity>
            ))}

            {/* Add Profile Card */}
            <TouchableOpacity
              style={[s.profileCard, { borderStyle: 'dashed', borderColor: colors.borderDashed }]}
              onPress={() => {
                if (profiles.length >= 5) {
                  Alert.alert('Limit Reached', 'Up to 5 profiles on Parivar plan.');
                  return;
                }
                const nextId = `p${profiles.length + 1}`;
                setProfiles((prev) => [
                  ...prev,
                  {
                    id: nextId,
                    name: { hi: `सदस्य ${prev.length + 1}`, en: `Member ${prev.length + 1}` },
                    initial: { hi: 'स', en: 'M' },
                    ageGroup: '18+',
                    ageLabel: { hi: '18+ · वयस्क', en: '18+ · Adult' },
                    bgColor: '#163A3A',
                    borderColor: '#F0761B',
                    isKids: false,
                  },
                ]);
              }}
            >
              <View style={[s.avatar, { borderStyle: 'dashed', borderColor: colors.borderDashed, borderWidth: 2 }]}>
                <Ionicons name="add" size={28} color={colors.textSecondary} />
              </View>
              <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700' }}>
                {lang === 'hi' ? 'प्रोफ़ाइल जोड़ें' : 'Add profile'}
              </Text>
              <Text style={{ color: colors.textSecondary, fontSize: 11 }}>
                {lang === 'hi' ? '5 तक' : 'Up to 5 on Parivar'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => Alert.alert(lang === 'hi' ? 'आयु वर्ग' : 'Manage Age Groups', 'Tap a profile to switch between 0–12 Kids, 18+ Adult, and 60+ Senior.')}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}
          >
            <Text style={{ color: colors.textSecondary, fontSize: 13, fontWeight: '700' }}>
              {lang === 'hi' ? 'आयु वर्ग प्रबंधित करें' : 'Manage age groups'}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'player') {
    return (
      <SafeAreaView style={s.container}>
        <PlayerScreen
          colors={colors}
          lang={lang}
          video={selectedVideo}
          onBack={() => setScreen('main')}
          onPlay={() => setScreen('play')}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'play') {
    return (
      <PlayScreen
        colors={colors}
        lang={lang}
        video={selectedVideo}
        onBack={() => setScreen('player')}
      />
    );
  }

  if (screen === 'plans') {
    return (
      <SafeAreaView style={s.container}>
        <PlansScreen colors={colors} lang={lang} onBack={() => setScreen('main')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={s.topBar}>
        <SanatanLogo size={26} color={colors.textPrimary} />
        <TouchableOpacity style={s.pillBtn} onPress={() => setLang(lang === 'hi' ? 'en' : 'hi')}>
          <Text style={s.pillBtnText}>{lang === 'hi' ? 'EN' : 'हिन्दी'}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        {activeTab === 'watch' && (
          <WatchScreen
            colors={colors}
            lang={lang}
            activeProfile={activeProfile}
            onOpenVideo={(vid) => {
              setSelectedVideo(vid);
              setScreen('player');
            }}
          />
        )}
        {activeTab === 'astro' && <AstroScreen colors={colors} lang={lang} activeProfile={activeProfile} />}
        {activeTab === 'gurukul' && <GurukulScreen colors={colors} lang={lang} />}
        {activeTab === 'yatra' && <YatraScreen colors={colors} lang={lang} activeProfile={activeProfile} />}
        {activeTab === 'me' && (
          <MeScreen
            colors={colors}
            lang={lang}
            setLang={setLang}
            activeProfile={activeProfile}
            profilesCount={profiles.length}
            onOpenProfiles={() => setScreen('profiles')}
            onOpenPlans={() => setScreen('plans')}
            onLogout={() => setScreen('login')}
          />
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
    primaryBtn: { height: 52, borderRadius: 14, backgroundColor: c.saffron, alignItems: 'center', justifyContent: 'center' },
    primaryBtnText: { color: '#0F0D18', fontSize: 15, fontWeight: '800' },
    socialBtn: {
      height: 50,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: c.borderSubtle,
      backgroundColor: c.bgCard,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    langBtn: { flex: 1, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: c.borderSubtle, backgroundColor: c.bgCard, alignItems: 'center', justifyContent: 'center' },
    langBtnText: { color: c.textPrimary, fontSize: 15, fontWeight: '700' },
    pillBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 18, borderWidth: 1, borderColor: c.borderSubtle, backgroundColor: c.bgCard },
    pillBtnText: { color: c.textPrimary, fontSize: 12, fontWeight: '700' },
    iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: c.bgCard, borderWidth: 1, borderColor: c.borderSubtle, alignItems: 'center', justifyContent: 'center' },
    inputBox: { height: 52, borderRadius: 14, borderWidth: 1, borderColor: c.borderSubtle, backgroundColor: c.bgCard, color: c.textPrimary, paddingHorizontal: 14, fontSize: 16, fontWeight: '700' },
    profileCard: { width: '45%', backgroundColor: c.bgCard, borderRadius: 18, borderWidth: 1, borderColor: c.borderSubtle, padding: 16, alignItems: 'center', gap: 8 },
    avatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
    bottomNav: { flexDirection: 'row', height: 68, borderTopWidth: 1, borderTopColor: c.borderSubtle, backgroundColor: c.bgPrimary, paddingBottom: 6 },
    navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  });