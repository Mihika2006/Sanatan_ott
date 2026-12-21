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

export const HERO_BANNERS = {
  '0-12': {
    badge: 'BAL GURUKUL',
    meta: { hi: 'एनिमेटेड श्रृंखला · 12 एपिसोड', en: 'Animated Series · 12 Episodes' },
    title: { hi: 'बाल हनुमान की कहानियाँ', en: 'Little Hanuman Stories' },
    subtitle: { hi: 'बच्चों के लिए रोचक और शिक्षाप्रद कथाएँ', en: 'Fun & moral stories from mythology for kids' },
    bgColor: '#24204A',
  },
  '60+': {
    badge: 'LIVE AARTI',
    meta: { hi: 'प्रातः एवं संध्या · ऑडियो-प्रथम', en: 'Morning & Evening · Audio-First' },
    title: { hi: 'श्रीमद् भागवत कथा', en: 'Shrimad Bhagwat Katha' },
    subtitle: { hi: 'वृन्दावन से · बड़े अक्षरों व स्पष्ट ध्वनि में', en: 'From Vrindavan · Large text & clear audio' },
    bgColor: '#5B1F1A',
  },
  '18+': {
    badge: 'LIVE',
    meta: { hi: 'दिन 3 / 7 · 2.1k देख रहे हैं', en: 'Day 3 of 7 · 2.1k watching' },
    title: { hi: 'श्रीमद् भागवत कथा', en: 'Shrimad Bhagwat Katha' },
    subtitle: { hi: 'वृन्दावन से · सात दिवसीय कथा', en: 'Live from Vrindavan · 7-Day Discourse' },
    bgColor: '#5B1F1A',
  },
};

export const CONTINUE_WATCHING = [
  {
    id: 'sunderkand',
    glyph: 'सु',
    bgColor: '#24204A',
    ageGroups: ['18+', '60+'],
    title: { hi: 'सुंदरकाण्ड पाठ', en: 'Sunderkand Path' },
    subtitle: { hi: 'भाग 2 · 23 मिनट शेष', en: 'Part 2 · 23 min left' },
    progress: 0.62,
  },
  {
    id: 'shiv-mahapuran',
    glyph: 'शि',
    bgColor: '#163A3A',
    ageGroups: ['18+', '60+'],
    title: { hi: 'शिव महापुराण', en: 'Shiv Mahapuran' },
    subtitle: { hi: 'एपिसोड 4 · 41 मिनट शेष', en: 'Ep 4 · 41 min left' },
    progress: 0.28,
  },
  {
    id: 'hanuman-chalisa',
    glyph: 'ह',
    bgColor: '#6B4A12',
    ageGroups: ['18+', '60+', '0-12'],
    title: { hi: 'हनुमान चालीसा', en: 'Hanuman Chalisa' },
    subtitle: { hi: '2 मिनट शेष', en: '2 min left' },
    progress: 0.85,
  },
  {
    id: 'bal-krishna',
    glyph: 'कृ',
    bgColor: '#163A3A',
    ageGroups: ['0-12'],
    title: { hi: 'बाल कृष्ण लीला', en: 'Bal Krishna Leela' },
    subtitle: { hi: 'एपिसोड 2 · 8 मिनट शेष', en: 'Ep 2 · 8 min left' },
    progress: 0.45,
  },
  {
    id: 'panchatantra',
    glyph: 'पं',
    bgColor: '#5B1F1A',
    ageGroups: ['0-12'],
    title: { hi: 'पंचतंत्र कथाएँ', en: 'Panchatantra Tales' },
    subtitle: { hi: 'एपिसोड 5 · 10 मिनट शेष', en: 'Ep 5 · 10 min left' },
    progress: 0.3,
  },
];

export const LIVE_AARTIS = [
  { id: 'ganga', title: { hi: 'गंगा आरती', en: 'Ganga Aarti' }, loc: { hi: 'हरिद्वार', en: 'Haridwar' }, viewers: '4.3k' },
  { id: 'bhasma', title: { hi: 'भस्म आरती', en: 'Bhasma Aarti' }, loc: { hi: 'उज्जैन', en: 'Ujjain' }, viewers: '6.8k' },
];

export const RASHIS = [
  {
    id: 'mesh',
    name: { hi: 'मेष', en: 'Aries' },
    prediction: {
      hi: 'आज नए कार्यों की शुरुआत के लिए शुभ समय है। पारिवारिक सहयोग मिलेगा।',
      en: 'Auspicious time to start new work today. Family support brings peace.',
    },
  },
  {
    id: 'vrishabh',
    name: { hi: 'वृषभ', en: 'Taurus' },
    prediction: {
      hi: 'आर्थिक मामलों में संयम रखें। संध्या समय देव दर्शन शुभ रहेगा।',
      en: 'Be patient with finances. Evening temple visit brings clarity.',
    },
  },
  {
    id: 'mithun',
    name: { hi: 'मिथुन', en: 'Gemini' },
    prediction: {
      hi: 'अध्ययन और आध्यात्मिक चर्चा में रुचि बढ़ेगी।',
      en: 'Strong focus in learning and spiritual study today.',
    },
  },
  {
    id: 'kark',
    name: { hi: 'कर्क', en: 'Cancer' },
    prediction: {
      hi: 'माता-पिता का आशीर्वाद प्राप्त होगा। यात्रा के योग बन रहे हैं।',
      en: 'Blessings from elders bring harmony. Favorable for short travel.',
    },
  },
];

export const GURUKUL_COURSES = [
  {
    id: 'gita-18',
    glyph: 'गी',
    bgColor: '#24204A',
    title: { hi: 'भगवद्गीता — 18 पाठ', en: 'Bhagavad Gita — 18 lessons' },
    progressLabel: '7/18',
    percent: 39,
  },
  {
    id: 'sanskrit-30',
    glyph: 'सं',
    bgColor: '#163A3A',
    title: { hi: 'प्रारंभिक संस्कृत — 30 पाठ', en: 'Sanskrit for beginners — 30 lessons' },
    progressLabel: '3/30',
    percent: 10,
  },
];

export const YATRA_PACKAGES = [
  {
    id: 'ujjain',
    glyph: 'उ',
    bgColor: '#5B1F1A',
    title: { hi: 'महाकाल दर्शन, उज्जैन', en: 'Mahakal Darshan, Ujjain' },
    subtitle: { hi: '1 दिन · इंदौर से 55 किमी · भस्म आरती पास', en: '1 day · 55 km from Indore · Bhasma aarti pass' },
    price: '₹ 1,499',
  },
  {
    id: 'omkareshwar',
    glyph: 'ओ',
    bgColor: '#163A3A',
    title: { hi: 'ओंकारेश्वर, नर्मदा परिक्रमा', en: 'Omkareshwar, Narmada Parikrama' },
    subtitle: { hi: '2 दिन · इंदौर से 80 किमी · नौका दर्शन', en: '2 days · 80 km from Indore · Boat darshan' },
    price: '₹ 2,999',
  },
  {
    id: 'kashi',
    glyph: 'का',
    bgColor: '#6B4A12',
    title: { hi: 'काशी · प्रयाग · अयोध्या', en: 'Kashi · Prayag · Ayodhya' },
    subtitle: { hi: '5 दिन · ट्रेन + ठहराव · गंगा आरती सीटें', en: '5 days · Train + stay · Ganga aarti seats' },
    price: '₹ 14,500',
  },
];