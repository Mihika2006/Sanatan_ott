import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MeScreen({
  colors,
  lang,
  setLang,
  activeProfile,
  profilesCount,
  onOpenProfiles,
  onOpenPlans,
  onLogout,
}) {
  const [aartiReminders, setAartiReminders] = useState(true);
  const [logoutVisible, setLogoutVisible] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }}>
        {/* Header Row */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: activeProfile.bgColor,
              borderWidth: 3,
              borderColor: activeProfile.borderColor,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 26, fontWeight: '700', color: '#F6F1E7' }}>
              {activeProfile.initial[lang]}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.textPrimary, fontSize: 20, fontWeight: '700' }}>
              {activeProfile.name[lang]}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
              +91 98••• ••210 · {activeProfile.ageLabel[lang]}
            </Text>
          </View>
          <TouchableOpacity
            onPress={onOpenPlans}
            style={{
              height: 30,
              paddingHorizontal: 12,
              borderRadius: 15,
              backgroundColor: colors.saffron,
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#0F0D18', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 }}>
              SADHAK
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity
            onPress={onOpenProfiles}
            style={{ flex: 1, backgroundColor: colors.bgCard, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}
          >
            <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: '800' }}>{profilesCount}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>
              {lang === 'hi' ? 'प्रोफ़ाइल' : 'Profiles'}
            </Text>
          </TouchableOpacity>
          <View style={{ flex: 1, backgroundColor: colors.bgCard, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}>
            <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: '800' }}>3</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>
              {lang === 'hi' ? 'डाउनलोड' : 'Downloads'}
            </Text>
          </View>
          <View style={{ flex: 1, backgroundColor: colors.bgCard, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}>
            <Text style={{ color: colors.saffron, fontSize: 22, fontWeight: '800' }}>12</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '700' }}>
              {lang === 'hi' ? 'दिन स्ट्रीक' : 'Day streak'}
            </Text>
          </View>
        </View>

        {/* ACCOUNT Section */}
        <Text style={{ color: colors.textSecondary, fontSize: 10, fontWeight: '800', letterSpacing: 1.6, marginTop: 4 }}>
          {lang === 'hi' ? 'खाता' : 'ACCOUNT'}
        </Text>

        <View
          style={{
            backgroundColor: colors.bgCard,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            overflow: 'hidden',
          }}
        >
          {[
            { icon: 'people-outline', label: lang === 'hi' ? 'प्रोफ़ाइल और आयु वर्ग' : 'Profiles and age groups', onPress: onOpenProfiles },
            { icon: 'card-outline', label: lang === 'hi' ? 'सदस्यता प्लान' : 'Subscription', value: 'Sadhak', onPress: onOpenPlans },
            { icon: 'download-outline', label: lang === 'hi' ? 'डाउनलोड' : 'Downloads', value: 'Wi-Fi only', onPress: () => Alert.alert('Downloads', 'Wi-Fi only enabled') },
            { icon: 'globe-outline', label: lang === 'hi' ? 'भाषा' : 'Language', value: lang === 'hi' ? 'हिन्दी' : 'English', onPress: () => setLang(lang === 'hi' ? 'en' : 'hi') },
          ].map((row) => (
            <TouchableOpacity
              key={row.label}
              onPress={row.onPress}
              style={{
                height: 52,
                paddingHorizontal: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                borderBottomWidth: 1,
                borderBottomColor: colors.borderSubtle,
              }}
            >
              <Ionicons name={row.icon} size={19} color={colors.textSecondary} />
              <Text style={{ flex: 1, color: colors.textPrimary, fontSize: 14, fontWeight: '700' }}>{row.label}</Text>
              {row.value && <Text style={{ color: colors.textSecondary, fontSize: 12, fontWeight: '700' }}>{row.value}</Text>}
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}

          {/* Aarti reminders toggle */}
          <TouchableOpacity
            onPress={() => setAartiReminders(!aartiReminders)}
            style={{
              height: 52,
              paddingHorizontal: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              borderBottomWidth: 1,
              borderBottomColor: colors.borderSubtle,
            }}
          >
            <Ionicons name="notifications-outline" size={19} color={colors.textSecondary} />
            <Text style={{ flex: 1, color: colors.textPrimary, fontSize: 14, fontWeight: '700' }}>
              {lang === 'hi' ? 'आरती रिमाइंडर' : 'Aarti reminders'}
            </Text>
            <View
              style={{
                width: 40,
                height: 24,
                borderRadius: 12,
                backgroundColor: aartiReminders ? colors.saffron : colors.borderSubtle,
                justifyContent: 'center',
                alignItems: aartiReminders ? 'flex-end' : 'flex-start',
                paddingHorizontal: 3,
              }}
            >
              <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#0F0D18' }} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Alert.alert('Support', 'support@sanatanott.com')}
            style={{ height: 52, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <Ionicons name="help-circle-outline" size={19} color={colors.textSecondary} />
            <Text style={{ flex: 1, color: colors.textPrimary, fontSize: 14, fontWeight: '700' }}>
              {lang === 'hi' ? 'सहायता और समर्थन' : 'Help and support'}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Log out Button */}
        <TouchableOpacity
          onPress={() => setLogoutVisible(true)}
          style={{
            height: 52,
            borderRadius: 16,
            backgroundColor: colors.bgCard,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Ionicons name="log-out-outline" size={18} color="#E36A5C" />
          <Text style={{ color: '#E36A5C', fontSize: 14, fontWeight: '800' }}>
            {lang === 'hi' ? 'लॉग आउट' : 'Log out'}
          </Text>
        </TouchableOpacity>

        <Text style={{ color: colors.textSecondary, fontSize: 11, fontWeight: '600', textAlign: 'center' }}>
          Sanatan v1.0
        </Text>
      </ScrollView>

      {/* Log out Confirmation Bottom Sheet Modal */}
      <Modal transparent visible={logoutVisible} animationType="slide" onRequestClose={() => setLogoutVisible(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setLogoutVisible(false)}
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' }}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={{
              backgroundColor: colors.bgCard,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              borderTopWidth: 1,
              borderTopColor: colors.borderSubtle,
              padding: 24,
              gap: 16,
            }}
          >
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: colors.borderDashed, alignSelf: 'center' }} />
            <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '700' }}>
              {lang === 'hi' ? 'सनातन से लॉग आउट करें?' : 'Log out of Sanatan?'}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13, lineHeight: 20 }}>
              {lang === 'hi'
                ? 'दोबारा साइन इन करने के लिए OTP की आवश्यकता होगी। डाउनलोड 30 दिनों तक इस डिवाइस पर रहेंगे। आरती रिमाइंडर रुक जाएंगे।'
                : "You'll need an OTP to sign in again. Downloads stay on this device for 30 days. Aarti reminders will pause."}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setLogoutVisible(false);
                onLogout();
              }}
              style={{ height: 52, borderRadius: 14, backgroundColor: '#8C2B22', alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#F6F1E7', fontSize: 15, fontWeight: '800' }}>
                {lang === 'hi' ? 'लॉग आउट' : 'Log out'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setLogoutVisible(false)}
              style={{
                height: 52,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                backgroundColor: colors.bgPrimary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700' }}>
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}