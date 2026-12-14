import type { CalendarEvent, EventCategory } from '../types/calendar';

interface CuratedHolidaySpec {
  date: string; // MM-DD or YYYY-MM-DD
  name: string;
  localName?: string;
  category: EventCategory;
  description?: string;
  isNationwide?: boolean;
}

const INDIA_FIXED: CuratedHolidaySpec[] = [
  { date: '01-01', name: "New Year's Day", category: 'observance', description: 'First day of the Gregorian calendar year.' },
  { date: '01-14', name: 'Makar Sankranti / Pongal', localName: 'मकर संक्रांति / பொங்கல்', category: 'observance', description: 'Harvest festival celebrated across India marking the sun’s transition into Capricorn.', isNationwide: false },
  { date: '01-26', name: 'Republic Day', localName: 'गणतंत्र दिवस', category: 'public', description: 'Commemorates the adoption of the Constitution of India in 1950.' },
  { date: '04-14', name: 'Ambedkar Jayanti', localName: 'अम्बेडकर जयंती', category: 'public', description: 'Birth anniversary of Dr. B. R. Ambedkar, principal architect of the Indian Constitution.' },
  { date: '08-15', name: 'Independence Day', localName: 'स्वतंत्रता दिवस', category: 'public', description: 'Celebrates India’s independence in 1947 with flag hoisting and national celebrations.' },
  { date: '10-02', name: 'Gandhi Jayanti', localName: 'गांधी जयंती', category: 'public', description: 'Birth anniversary of Mahatma Gandhi, observed as a national holiday.' },
  { date: '12-25', name: 'Christmas Day', localName: 'क्रिसमस', category: 'public', description: 'Annual festival commemorating the birth of Jesus Christ.' },
];

const INDIA_VARIABLE_BY_YEAR: Record<number, CuratedHolidaySpec[]> = {
  2025: [
    { date: '2025-02-26', name: 'Maha Shivaratri', localName: 'महाशिवरात्रि', category: 'public', description: 'Hindu festival celebrating Lord Shiva.' },
    { date: '2025-03-14', name: 'Holi', localName: 'होली', category: 'public', description: 'Festival of colors celebrating spring and renewal.' },
    { date: '2025-03-31', name: 'Eid ul-Fitr', localName: 'ईद उल-फ़ित्र', category: 'public', description: 'Marks the end of Ramadan.' },
    { date: '2025-04-06', name: 'Ram Navami', localName: 'राम नवमी', category: 'observance' },
    { date: '2025-04-18', name: 'Good Friday', category: 'public' },
    { date: '2025-05-12', name: 'Buddha Purnima', localName: 'बुद्ध पूर्णिमा', category: 'public' },
    { date: '2025-06-07', name: 'Eid al-Adha', localName: 'ईद उल-अज़हा', category: 'public' },
    { date: '2025-08-09', name: 'Raksha Bandhan', localName: 'रक्षाबंधन', category: 'observance' },
    { date: '2025-08-16', name: 'Janmashtami', localName: 'जन्माष्टमी', category: 'public' },
    { date: '2025-08-27', name: 'Ganesh Chaturthi', localName: 'गणेश चतुर्थी', category: 'observance', isNationwide: false },
    { date: '2025-10-02', name: 'Dussehra (Vijayadashami)', localName: 'दशहरा', category: 'public' },
    { date: '2025-10-20', name: 'Diwali (Deepavali)', localName: 'दीपावली', category: 'public', description: 'Festival of lights celebrated across India.' },
    { date: '2025-11-05', name: 'Guru Nanak Jayanti', localName: 'गुरु नानक जयंती', category: 'public' },
  ],
  2026: [
    { date: '2026-02-15', name: 'Maha Shivaratri', localName: 'महाशिवरात्रि', category: 'public', description: 'Hindu festival dedicated to Lord Shiva.' },
    { date: '2026-03-04', name: 'Holi', localName: 'होली', category: 'public', description: 'Festival of colors welcoming spring.' },
    { date: '2026-03-21', name: 'Eid ul-Fitr', localName: 'ईद उल-फ़ित्र', category: 'public', description: 'Celebration marking the end of Ramadan.' },
    { date: '2026-03-26', name: 'Ram Navami', localName: 'राम नवमी', category: 'observance' },
    { date: '2026-04-03', name: 'Good Friday', category: 'public' },
    { date: '2026-05-01', name: 'Buddha Purnima', localName: 'बुद्ध पूर्णिमा', category: 'public' },
    { date: '2026-05-27', name: 'Eid al-Adha', localName: 'ईद उल-अज़हा', category: 'public' },
    { date: '2026-08-28', name: 'Raksha Bandhan', localName: 'रक्षाबंधन', category: 'observance' },
    { date: '2026-09-04', name: 'Janmashtami', localName: 'जन्माष्टमी', category: 'public' },
    { date: '2026-09-14', name: 'Ganesh Chaturthi', localName: 'गणेश चतुर्थी', category: 'observance', isNationwide: false },
    { date: '2026-10-20', name: 'Dussehra (Vijayadashami)', localName: 'दशहरा', category: 'public', description: 'Celebrates the triumph of good over evil.' },
    { date: '2026-11-08', name: 'Diwali (Deepavali)', localName: 'दीपावली', category: 'public', description: 'Festival of lights symbolizing spiritual victory of light over darkness.' },
    { date: '2026-11-24', name: 'Guru Nanak Jayanti', localName: 'गुरु नानक जयंती', category: 'public' },
  ],
  2027: [
    { date: '2027-03-06', name: 'Maha Shivaratri', localName: 'महाशिवरात्रि', category: 'public' },
    { date: '2027-03-10', name: 'Eid ul-Fitr', localName: 'ईद उल-फ़ित्र', category: 'public' },
    { date: '2027-03-22', name: 'Holi', localName: 'होली', category: 'public', description: 'Festival of colors.' },
    { date: '2027-03-26', name: 'Good Friday', category: 'public' },
    { date: '2027-04-15', name: 'Ram Navami', localName: 'राम नवमी', category: 'observance' },
    { date: '2027-05-20', name: 'Buddha Purnima', localName: 'बुद्ध पूर्णिमा', category: 'public' },
    { date: '2027-05-17', name: 'Eid al-Adha', localName: 'ईद उल-अज़हा', category: 'public' },
    { date: '2027-08-17', name: 'Raksha Bandhan', localName: 'रक्षाबंधन', category: 'observance' },
    { date: '2027-08-25', name: 'Janmashtami', localName: 'जन्माष्टमी', category: 'public' },
    { date: '2027-09-04', name: 'Ganesh Chaturthi', localName: 'गणेश चतुर्थी', category: 'observance', isNationwide: false },
    { date: '2027-10-09', name: 'Dussehra (Vijayadashami)', localName: 'दशहरा', category: 'public' },
    { date: '2027-10-29', name: 'Diwali (Deepavali)', localName: 'दीपावली', category: 'public', description: 'Festival of lights.' },
    { date: '2027-11-14', name: 'Guru Nanak Jayanti', localName: 'गुरु नानक जयंती', category: 'public' },
  ],
  2028: [
    { date: '2028-02-23', name: 'Maha Shivaratri', localName: 'महाशिवरात्रि', category: 'public' },
    { date: '2028-02-27', name: 'Eid ul-Fitr', localName: 'ईद उल-फ़ित्र', category: 'public' },
    { date: '2028-03-11', name: 'Holi', localName: 'होली', category: 'public' },
    { date: '2028-04-14', name: 'Good Friday', category: 'public' },
    { date: '2028-05-05', name: 'Eid al-Adha', localName: 'ईद उल-अज़हा', category: 'public' },
    { date: '2028-09-28', name: 'Dussehra (Vijayadashami)', localName: 'दशहरा', category: 'public' },
    { date: '2028-10-17', name: 'Diwali (Deepavali)', localName: 'दीपावली', category: 'public' },
  ],
};

const OTHER_CURATED_FIXED: Record<string, CuratedHolidaySpec[]> = {
  AE: [
    { date: '01-01', name: "New Year's Day", localName: 'رأس السنة الميلادية', category: 'public' },
    { date: '12-01', name: 'Commemoration Day', localName: 'يوم الشهيد', category: 'public' },
    { date: '12-02', name: 'UAE National Day', localName: 'اليوم الوطني', category: 'public', description: 'Celebrates the unification of the Emirates in 1971.' },
    { date: '12-03', name: 'UAE National Day Holiday', localName: 'إجازة اليوم الوطني', category: 'public' },
  ],
  SA: [
    { date: '02-22', name: 'Saudi Founding Day', localName: 'يوم التأسيس', category: 'public' },
    { date: '09-23', name: 'Saudi National Day', localName: 'اليوم الوطني السعودي', category: 'public' },
  ],
  MY: [
    { date: '01-01', name: "New Year's Day", category: 'public' },
    { date: '05-01', name: 'Labour Day', localName: 'Hari Pekerja', category: 'public' },
    { date: '08-31', name: 'Merdeka Day (National Day)', localName: 'Hari Kebangsaan', category: 'public' },
    { date: '09-16', name: 'Malaysia Day', localName: 'Hari Malaysia', category: 'public' },
    { date: '12-25', name: 'Christmas Day', localName: 'Hari Krismas', category: 'public' },
  ],
  TH: [
    { date: '01-01', name: "New Year's Day", localName: 'วันขึ้นปีใหม่', category: 'public' },
    { date: '04-06', name: 'Chakri Memorial Day', localName: 'วันจักรี', category: 'public' },
    { date: '04-13', name: 'Songkran Festival', localName: 'วันสงกรานต์', category: 'public', description: 'Traditional Thai New Year water festival.' },
    { date: '04-14', name: 'Songkran Festival', localName: 'วันสงกรานต์', category: 'public' },
    { date: '04-15', name: 'Songkran Festival', localName: 'วันสงกรานต์', category: 'public' },
    { date: '05-01', name: 'National Labour Day', category: 'public' },
    { date: '07-28', name: "King's Birthday", category: 'public' },
    { date: '12-05', name: "Father's Day / National Day", category: 'public' },
    { date: '12-10', name: 'Constitution Day', category: 'public' },
  ],
  PK: [
    { date: '02-05', name: 'Kashmir Solidarity Day', localName: 'یوم یکجہتی کشمیر', category: 'public' },
    { date: '03-23', name: 'Pakistan Day', localName: 'یوم پاکستان', category: 'public' },
    { date: '05-01', name: 'Labour Day', localName: 'یوم مزدور', category: 'public' },
    { date: '08-14', name: 'Independence Day', localName: 'یوم آزادی', category: 'public' },
    { date: '11-09', name: 'Iqbal Day', localName: 'یوم اقبال', category: 'public' },
    { date: '12-25', name: 'Quaid-e-Azam Day / Christmas', localName: 'یوم قائد اعظم', category: 'public' },
  ],
  BD: [
    { date: '02-21', name: 'International Mother Language Day', localName: 'শহীদ দিবস', category: 'public' },
    { date: '03-26', name: 'Independence Day', localName: 'স্বাধীনতা দিবস', category: 'public' },
    { date: '04-14', name: 'Pohela Boishakh (Bengali New Year)', localName: 'পহেলা বৈশাখ', category: 'public' },
    { date: '05-01', name: 'May Day', category: 'public' },
    { date: '12-16', name: 'Victory Day', localName: 'বিজয় দিবস', category: 'public' },
    { date: '12-25', name: 'Christmas Day', category: 'public' },
  ],
  LK: [
    { date: '01-15', name: 'Thai Pongal', category: 'public' },
    { date: '02-04', name: 'Independence Day', category: 'public' },
    { date: '04-13', name: 'Sinhala & Tamil New Year Eve', category: 'public' },
    { date: '04-14', name: 'Sinhala & Tamil New Year', category: 'public' },
    { date: '05-01', name: 'May Day', category: 'public' },
    { date: '12-25', name: 'Christmas Day', category: 'public' },
  ],
  NP: [
    { date: '01-11', name: 'Prithvi Jayanti', category: 'public' },
    { date: '02-19', name: 'National Democracy Day', category: 'public' },
    { date: '05-01', name: 'International Labour Day', category: 'public' },
    { date: '05-29', name: 'Republic Day', category: 'public' },
    { date: '09-20', name: 'Constitution Day', category: 'public' },
  ],
  IL: [
    { date: '01-01', name: 'Gregorian New Year', category: 'observance' },
    { date: '05-01', name: 'International Workers’ Day', category: 'observance' },
  ],
  US: [
    { date: '01-01', name: "New Year's Day", category: 'public' },
    { date: '06-19', name: 'Juneteenth National Independence Day', category: 'public' },
    { date: '07-04', name: 'Independence Day', category: 'public' },
    { date: '11-11', name: 'Veterans Day', category: 'public' },
    { date: '12-25', name: 'Christmas Day', category: 'public' },
  ],
  GB: [
    { date: '01-01', name: "New Year's Day", category: 'public' },
    { date: '12-25', name: 'Christmas Day', category: 'public' },
    { date: '12-26', name: 'Boxing Day', category: 'public' },
  ],
};

function toEvent(countryCode: string, year: number, spec: CuratedHolidaySpec, idx: number): CalendarEvent {
  const isoDate = spec.date.length === 5 ? `${year}-${spec.date}` : spec.date;
  return {
    id: `curated-${countryCode}-${isoDate}-${idx}`,
    date: isoDate,
    name: spec.name,
    localName: spec.localName,
    category: spec.category,
    isNationwide: spec.isNationwide ?? true,
    description: spec.description,
    source: 'curated',
  };
}

export function getCuratedCountryHolidays(countryCode: string, year: number): CalendarEvent[] {
  const code = countryCode.toUpperCase();
  if (code === 'IN') {
    const fixed = INDIA_FIXED.map((spec, i) => toEvent(code, year, spec, i));
    const variable = (INDIA_VARIABLE_BY_YEAR[year] ?? []).map((spec, i) =>
      toEvent(code, year, spec, i + 100)
    );
    return [...fixed, ...variable].sort((a, b) => a.date.localeCompare(b.date));
  }

  const specs = OTHER_CURATED_FIXED[code] ?? [
    { date: '01-01', name: "New Year's Day", category: 'public' as EventCategory },
    { date: '12-25', name: 'Christmas Day', category: 'observance' as EventCategory },
  ];

  return specs.map((spec, i) => toEvent(code, year, spec, i));
}

export function hasRichCuratedHolidays(countryCode: string): boolean {
  const code = countryCode.toUpperCase();
  return code === 'IN' || code in OTHER_CURATED_FIXED;
}
