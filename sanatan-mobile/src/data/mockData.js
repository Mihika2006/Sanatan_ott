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

export const CONTINUE_WATCHING = [
  {
    id: 'sunderkand',
    glyph: 'सु',
    bgColor: '#24204A',
    title: { hi: 'सुंदरकाण्ड पाठ', en: 'Sunderkand Path' },
    subtitle: { hi: 'भाग 2 · 23 मिनट शेष', en: 'Part 2 · 23 min left' },
    progress: 0.62,
  },
  {
    id: 'shiv-mahapuran',
    glyph: 'शि',
    bgColor: '#163A3A',
    title: { hi: 'शिव महापुराण', en: 'Shiv Mahapuran' },
    subtitle: { hi: 'एपिसोड 4 · 41 मिनट शेष', en: 'Ep 4 · 41 min left' },
    progress: 0.28,
  },
  {
    id: 'hanuman-chalisa',
    glyph: 'ह',
    bgColor: '#6B4A12',
    title: { hi: 'हनुमान चालीसा', en: 'Hanuman Chalisa' },
    subtitle: { hi: '2 मिनट शेष', en: '2 min left' },
    progress: 0.85,
  },
];

export const LIVE_AARTIS = [
  { id: 'ganga', title: { hi: 'गंगा आरती', en: 'Ganga Aarti' }, loc: { hi: 'हरिद्वार', en: 'Haridwar' }, viewers: '4.3k' },
  { id: 'bhasma', title: { hi: 'भस्म आरती', en: 'Bhasma Aarti' }, loc: { hi: 'उज्जैन', en: 'Ujjain' }, viewers: '6.8k' },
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
];