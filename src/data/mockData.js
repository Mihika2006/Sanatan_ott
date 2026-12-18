export const INITIAL_PROFILES = [
  {
    id: 'p1',
    name: { hi: 'अभिजीत', en: 'Abhijeet' },
    initial: { hi: 'अ', en: 'A' },
    ageGroup: '18+',
    ageLabel: { hi: '18+ · वयस्क', en: '18+ · Adult' },
    bgColor: '#5B1F1A',
    borderColor: '#F0761B',
    isKids: false,
  },
  {
    id: 'p2',
    name: { hi: 'माँ', en: 'Mom' },
    initial: { hi: 'मा', en: 'M' },
    ageGroup: '60+',
    ageLabel: { hi: '60+ · बड़े अक्षर', en: '60+ · Large Text' },
    bgColor: '#6B4A12',
    borderColor: '#F2B544',
    isKids: false,
  },
  {
    id: 'p3',
    name: { hi: 'बच्चे', en: 'Kids' },
    initial: { hi: 'ब', en: 'K' },
    ageGroup: '0-12',
    ageLabel: { hi: '0–12 · बाल गुरुकुल', en: '0–12 · Bal Gurukul' },
    bgColor: '#24204A',
    borderColor: '#6E67B8',
    isKids: true,
  },
];

export const AGE_GROUPS = [
  {
    id: '0-12',
    title: { hi: '0–12 · बाल', en: '0–12 · Kids' },
    shortLabel: { hi: '0–12 · बाल गुरुकुल', en: '0–12 · Bal Gurukul' },
    desc: {
      hi: 'बाल गुरुकुल कहानियाँ, भजन और एनिमेटेड कथा। चैट और भुगतान बंद।',
      en: 'Bal Gurukul stories, bhajans, animated katha. No chat, no payments.',
    },
    rules: {
      hi: [
        'होम पर केवल बाल गुरुकुल सामग्री दिखेगी',
        'लाइव चैट, मानस AI और भुगतान बंद रहेंगे',
        'माता-पिता द्वारा निर्धारित सोने का समय',
      ],
      en: [
        'Home shows only Bal Gurukul content',
        'Live chat, Manas AI and payments are off',
        'Bedtime limit, set by the parent profile',
      ],
    },
  },
  {
    id: '13-17',
    title: { hi: '13–17 · किशोर', en: '13–17 · Teen' },
    shortLabel: { hi: '13–17 · किशोर', en: '13–17 · Teen' },
    desc: {
      hi: 'पूर्ण कथा लाइब्रेरी और गुरुकुल कोर्स। भुगतान के लिए अभिभावक आवश्यक।',
      en: 'Full katha library and Gurukul courses. Payments need a parent.',
    },
    rules: {
      hi: [
        'सभी कथा, भजन और गुरुकुल कोर्स उपलब्ध',
        'यात्रा बुकिंग और सदस्यता के लिए अभिभावक PIN आवश्यक',
        'मानस AI अध्ययन मोड सक्रिय',
      ],
      en: [
        'Full katha, bhajan and Gurukul courses unlocked',
        'Yatra bookings and subscriptions require parent PIN',
        'Manas AI study mode enabled',
      ],
    },
  },
  {
    id: '18+',
    title: { hi: '18+ · वयस्क', en: '18+ · Adult' },
    shortLabel: { hi: '18+ · वयस्क', en: '18+ · Adult' },
    desc: {
      hi: 'ज्योतिष परामर्श, यात्रा बुकिंग और भुगतान सहित सभी सुविधाएँ।',
      en: 'Everything, including astro consultations, yatra bookings and payments.',
    },
    rules: {
      hi: [
        'Watch, Astro, Gurukul और Yatra की पूर्ण सुविधा',
        'मानस AI शास्त्र एवं कुंडली परामर्श',
        'परिवार प्रोफ़ाइल और सदस्यता प्रबंधन',
      ],
      en: [
        'Unrestricted access to Watch, Astro, Gurukul and Yatra',
        'Full Manas AI shastra & kundli consultations',
        'Can manage family profiles and subscription plans',
      ],
    },
  },
  {
    id: '60+',
    title: { hi: '60+ · वरिष्ठ', en: '60+ · Senior' },
    shortLabel: { hi: '60+ · बड़े अक्षर', en: '60+ · Large Text' },
    desc: {
      hi: 'बड़े अक्षर, ऑडियो-प्रथम प्लेबैक, सरल नियंत्रण और आरती रिमाइंडर।',
      en: 'Larger text, audio-first playback, simpler controls, aarti reminders.',
    },
    rules: {
      hi: [
        'सभी स्क्रीन पर बड़े और स्पष्ट अक्षर',
        'कथा, प्रवचन और भजन के लिए ऑडियो-प्रथम मोड',
        'सुबह और शाम की लाइव आरती के रिमाइंडर',
      ],
      en: [
        'Larger Devanagari and English typography across screens',
        'Audio-first mode for Katha, Pravachan and Bhajans',
        'Automatic morning & evening live Aarti reminders',
      ],
    },
  },
];

export const WATCH_CATEGORIES = [
  { id: 'for-you', label: { hi: 'आपके लिए', en: 'For you' } },
  { id: 'katha', label: { hi: 'कथा', en: 'Katha' } },
  { id: 'aarti', label: { hi: 'आरती', en: 'Aarti' } },
  { id: 'bhajan', label: { hi: 'भजन', en: 'Bhajan' } },
  { id: 'pravachan', label: { hi: 'प्रवचन', en: 'Pravachan' } },
  { id: 'shorts', label: { hi: 'शॉर्ट्स', en: 'Shorts' } },
];

export const CONTINUE_WATCHING = [
  {
    id: 'sunderkand',
    category: 'katha',
    glyph: 'सु',
    bgColor: '#24204A',
    title: { hi: 'सुंदरकाण्ड पाठ', en: 'Sunderkand Path' },
    subtitle: { hi: 'भाग 2 · 23 मिनट शेष', en: 'Part 2 · 23 min left' },
    progress: 62,
    duration: '1:12:04',
    meta: {
      hi: '1 घंटा 12 मिनट · हिन्दी · HD · हनुमान जयंती विशेष',
      en: '1 h 12 min · Hindi · HD · Hanuman Jayanti special',
    },
    description: {
      hi: 'रामचरितमानस का पाँचवाँ काण्ड — हनुमान जी की लंका यात्रा, सीता जी की खोज और लंका दहन। पूर्ण पाठ, तीन भागों में।',
      en: 'Fifth chapter of Ramcharitmanas — Hanuman’s leap to Lanka, search for Sita, and burning of Lanka. Complete recitation in three parts.',
    },
    parts: [
      { id: 1, title: { hi: 'भाग 1 · हनुमान जी की छलांग', en: 'Part 1 · Hanuman’s Leap' }, duration: '24 min', status: 'watched' },
      { id: 2, title: { hi: 'भाग 2 · अशोक वाटिका', en: 'Part 2 · Ashoka Vatika' }, duration: '26 min', status: 'playing' },
      { id: 3, title: { hi: 'भाग 3 · लंका दहन', en: 'Part 3 · Burning of Lanka' }, duration: '22 min', status: 'upcoming' },
    ],
  },
  {
    id: 'shiv-mahapuran',
    category: 'katha',
    glyph: 'शि',
    bgColor: '#163A3A',
    title: { hi: 'शिव महापुराण', en: 'Shiv Mahapuran' },
    subtitle: { hi: 'एपिसोड 4 · 41 मिनट शेष', en: 'Ep 4 · 41 min left' },
    progress: 28,
    duration: '58:20',
    meta: {
      hi: '58 मिनट · हिन्दी · HD · श्रावण विशेष',
      en: '58 min · Hindi · HD · Shravan special',
    },
    description: {
      hi: 'द्वादश ज्योतिर्लिंगों की महिमा और भगवान शिव की दिव्य लीलाओं का विस्तृत वर्णन।',
      en: 'Sacred stories of the twelve Jyotirlingas and divine teachings of Lord Shiva.',
    },
    parts: [
      { id: 1, title: { hi: 'भाग 1 · सृष्टि उत्पत्ति', en: 'Part 1 · Creation of the Cosmos' }, duration: '28 min', status: 'watched' },
      { id: 2, title: { hi: 'भाग 2 · द्वादश ज्योतिर्लिंग', en: 'Part 2 · Twelve Jyotirlingas' }, duration: '30 min', status: 'playing' },
    ],
  },
  {
    id: 'hanuman-chalisa',
    category: 'bhajan',
    glyph: 'ह',
    bgColor: '#6B4A12',
    title: { hi: 'हनुमान चालीसा', en: 'Hanuman Chalisa' },
    subtitle: { hi: '2 मिनट शेष', en: '2 min left' },
    progress: 85,
    duration: '14:10',
    meta: {
      hi: '14 मिनट · अवधी / हिन्दी · अर्थ सहित',
      en: '14 min · Awadhi / Hindi · With meaning',
    },
    description: {
      hi: 'गोस्वामी तुलसीदास रचित श्री हनुमान चालीसा का मधुर संगीतमय पाठ एवं भावार्थ।',
      en: 'Melodious recitation of Goswami Tulsidas’s Shri Hanuman Chalisa with line-by-line translation.',
    },
    parts: [
      { id: 1, title: { hi: 'संपूर्ण हनुमान चालीसा', en: 'Complete Hanuman Chalisa' }, duration: '14 min', status: 'playing' },
    ],
  },
];

export const LIVE_AARTIS = [
  {
    id: 'ganga-aarti',
    title: { hi: 'गंगा आरती', en: 'Ganga Aarti' },
    location: { hi: 'हरिद्वार', en: 'Haridwar' },
    viewers: '4.3k',
  },
  {
    id: 'bhasma-aarti',
    title: { hi: 'भस्म आरती', en: 'Bhasma Aarti' },
    location: { hi: 'उज्जैन', en: 'Ujjain' },
    viewers: '6.8k',
  },
];

export const RASHIS = [
  {
    id: 'mesh',
    name: { hi: 'मेष', en: 'Aries' },
    prediction: {
      hi: 'आज नए कार्यों की शुरुआत के लिए शुभ समय है। पारिवारिक सहयोग मिलेगा और मन शांत रहेगा।',
      en: 'Auspicious time to begin new endeavors today. Family support brings peace of mind.',
    },
  },
  {
    id: 'vrishabh',
    name: { hi: 'वृषभ', en: 'Taurus' },
    prediction: {
      hi: 'आर्थिक मामलों में संयम रखें। संध्या समय देव दर्शन से मानसिक ऊर्जा बढ़ेगी।',
      en: 'Exercise patience in financial decisions. Evening temple visit boosts mental clarity.',
    },
  },
  {
    id: 'mithun',
    name: { hi: 'मिथुन', en: 'Gemini' },
    prediction: {
      hi: 'वाणी में मधुरता बनाए रखें। अध्ययन और आध्यात्मिक चर्चा में रुचि बढ़ेगी।',
      en: 'Keep speech gentle and thoughtful. Strong focus in learning and spiritual study.',
    },
  },
  {
    id: 'kark',
    name: { hi: 'कर्क', en: 'Cancer' },
    prediction: {
      hi: 'माता-पिता का आशीर्वाद प्राप्त होगा। यात्रा के योग बन रहे हैं।',
      en: 'Blessings from elders bring harmony. Favorable alignment for short travel.',
    },
  },
  {
    id: 'singh',
    name: { hi: 'सिंह', en: 'Leo' },
    prediction: {
      hi: 'कार्यक्षेत्र में सम्मान बढ़ेगा। सूर्य अर्घ्य देना विशेष फलदायी रहेगा।',
      en: 'Recognition at work increases. Offering water to Surya brings auspicious results.',
    },
  },
  {
    id: 'kanya',
    name: { hi: 'कन्या', en: 'Virgo' },
    prediction: {
      hi: 'स्वास्थ्य के प्रति सजग रहें। ध्यान और प्राणायाम से दिन संतुलित रहेगा।',
      en: 'Stay mindful of health. Meditation and pranayama keep your day balanced.',
    },
  },
];

export const GURUKUL_COURSES = [
  {
    id: 'gita-18',
    glyph: 'गी',
    bgColor: '#24204A',
    title: { hi: 'भगवद्गीता — 18 पाठ', en: 'Bhagavad Gita — 18 lessons' },
    completed: 7,
    total: 18,
    percent: 39,
  },
  {
    id: 'sanskrit-30',
    glyph: 'सं',
    bgColor: '#163A3A',
    title: { hi: 'प्रारंभिक संस्कृत — 30 पाठ', en: 'Sanskrit for beginners — 30 lessons' },
    completed: 3,
    total: 30,
    percent: 10,
  },
];

export const YATRA_PACKAGES = [
  {
    id: 'ujjain',
    glyph: 'उ',
    bgColor: '#5B1F1A',
    title: { hi: 'महाकाल दर्शन, उज्जैन', en: 'Mahakal Darshan, Ujjain' },
    subtitle: {
      hi: '1 दिन · इंदौर से 55 किमी · भस्म आरती पास',
      en: '1 day · 55 km from Indore · Bhasma aarti pass',
    },
    price: '₹ 1,499',
  },
  {
    id: 'omkareshwar',
    glyph: 'ओ',
    bgColor: '#163A3A',
    title: { hi: 'ओंकारेश्वर, नर्मदा परिक्रमा', en: 'Omkareshwar, Narmada Parikrama' },
    subtitle: {
      hi: '2 दिन · इंदौर से 80 किमी · नौका दर्शन',
      en: '2 days · 80 km from Indore · Boat darshan',
    },
    price: '₹ 2,999',
  },
  {
    id: 'kashi-ayodhya',
    glyph: 'का',
    bgColor: '#6B4A12',
    title: { hi: 'काशी · प्रयाग · अयोध्या', en: 'Kashi · Prayag · Ayodhya' },
    subtitle: {
      hi: '5 दिन · ट्रेन + ठहराव · गंगा आरती सीटें',
      en: '5 days · Train + stay · Ganga aarti seats',
    },
    price: '₹ 14,500',
  },
];