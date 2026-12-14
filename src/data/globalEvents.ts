import type { CalendarEvent } from '../types/calendar';

const GLOBAL_AWARENESS_DAYS = [
  { md: '01-01', name: 'Global Family Day', description: 'Day of peace and sharing across nations and cultures.' },
  { md: '02-04', name: 'World Cancer Day', description: 'Global initiative uniting people to raise awareness and support prevention.' },
  { md: '03-08', name: "International Women's Day", description: 'Celebrates the social, economic, cultural, and political achievements of women.' },
  { md: '03-14', name: 'Pi Day & International Day of Mathematics', description: 'Celebration of the mathematical constant π (3.14) and mathematics worldwide.' },
  { md: '04-07', name: 'World Health Day', description: 'Led by the World Health Organization to spotlight global health priorities.' },
  { md: '04-22', name: 'Earth Day', description: 'Annual worldwide event demonstrating support for environmental protection.' },
  { md: '05-01', name: 'International Workers’ Day', description: 'Global celebration of laborers and the working class.' },
  { md: '05-15', name: 'International Day of Families', description: 'UN observance highlighting the importance of families in communities.' },
  { md: '06-05', name: 'World Environment Day', description: 'UN principal vehicle for encouraging worldwide awareness and action for our planet.' },
  { md: '06-21', name: 'International Day of Yoga', description: 'Celebrated globally to honor physical, mental, and spiritual well-being.' },
  { md: '08-12', name: 'International Youth Day', description: 'Focuses on cultural and legal issues surrounding young people worldwide.' },
  { md: '09-21', name: 'International Day of Peace', description: 'Dedicated to world peace and the absence of war and violence.' },
  { md: '09-27', name: 'World Tourism Day', description: 'Fosters awareness of tourism’s social, cultural, and economic value.' },
  { md: '10-04', name: 'World Space Week Begins', description: 'Celebration of science, technology, and human space exploration.' },
  { md: '10-24', name: 'United Nations Day', description: 'Marks the anniversary of the entry into force of the UN Charter in 1945.' },
  { md: '11-10', name: 'World Science Day for Peace & Development', description: 'Highlights the significant role of science in society.' },
  { md: '12-10', name: 'Human Rights Day', description: 'Commemorates the adoption of the Universal Declaration of Human Rights in 1948.' },
  { md: '12-31', name: "New Year's Eve", description: 'Final evening of the Gregorian calendar year.' },
];

const ASTRONOMICAL_BY_YEAR: Record<number, { date: string; name: string; description: string }[]> = {
  2024: [
    { date: '2024-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward; equal day and night.' },
    { date: '2024-06-20', name: 'June Solstice', description: 'Longest day of the year in the Northern Hemisphere.' },
    { date: '2024-09-22', name: 'September Equinox', description: 'Sun crosses the celestial equator southward; start of autumn in the north.' },
    { date: '2024-12-21', name: 'December Solstice', description: 'Shortest day of the year in the Northern Hemisphere.' },
  ],
  2025: [
    { date: '2025-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward; astronomical spring begins in the north.' },
    { date: '2025-06-21', name: 'June Solstice', description: 'Maximum axial tilt toward the Sun in the Northern Hemisphere.' },
    { date: '2025-09-22', name: 'September Equinox', description: 'Astronomical autumn begins in the Northern Hemisphere.' },
    { date: '2025-12-21', name: 'December Solstice', description: 'Astronomical winter begins in the Northern Hemisphere.' },
  ],
  2026: [
    { date: '2026-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward; equal day and night globally.' },
    { date: '2026-06-21', name: 'June Solstice', description: 'Longest day of the year in the Northern Hemisphere, shortest in the Southern.' },
    { date: '2026-09-23', name: 'September Equinox', description: 'Sun crosses the celestial equator southward; balanced daylight worldwide.' },
    { date: '2026-12-21', name: 'December Solstice', description: 'Winter solstice in the Northern Hemisphere; summer solstice in the Southern.' },
  ],
  2027: [
    { date: '2027-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward.' },
    { date: '2027-06-21', name: 'June Solstice', description: 'Longest day in the Northern Hemisphere.' },
    { date: '2027-09-23', name: 'September Equinox', description: 'Sun crosses the celestial equator southward.' },
    { date: '2027-12-22', name: 'December Solstice', description: 'Winter solstice in the Northern Hemisphere.' },
  ],
  2028: [
    { date: '2028-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward.' },
    { date: '2028-06-20', name: 'June Solstice', description: 'Longest day in the Northern Hemisphere.' },
    { date: '2028-09-22', name: 'September Equinox', description: 'Sun crosses the celestial equator southward.' },
    { date: '2028-12-21', name: 'December Solstice', description: 'Winter solstice in the Northern Hemisphere.' },
  ],
  2029: [
    { date: '2029-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward.' },
    { date: '2029-06-21', name: 'June Solstice', description: 'Longest day in the Northern Hemisphere.' },
    { date: '2029-09-22', name: 'September Equinox', description: 'Sun crosses the celestial equator southward.' },
    { date: '2029-12-21', name: 'December Solstice', description: 'Winter solstice in the Northern Hemisphere.' },
  ],
  2030: [
    { date: '2030-03-20', name: 'March Equinox', description: 'Sun crosses the celestial equator northward.' },
    { date: '2030-06-21', name: 'June Solstice', description: 'Longest day in the Northern Hemisphere.' },
    { date: '2030-09-22', name: 'September Equinox', description: 'Sun crosses the celestial equator southward.' },
    { date: '2030-12-21', name: 'December Solstice', description: 'Winter solstice in the Northern Hemisphere.' },
  ],
};

export function getGlobalAndAstronomicalEvents(year: number): CalendarEvent[] {
  const globalEvents: CalendarEvent[] = GLOBAL_AWARENESS_DAYS.map((item) => ({
    id: `global-${year}-${item.md}`,
    date: `${year}-${item.md}`,
    name: item.name,
    category: 'global',
    isNationwide: true,
    description: item.description,
    source: 'global',
  }));

  const astroSpecs = ASTRONOMICAL_BY_YEAR[year] ?? [
    { date: `${year}-03-20`, name: 'March Equinox', description: 'Vernal equinox.' },
    { date: `${year}-06-21`, name: 'June Solstice', description: 'June solstice.' },
    { date: `${year}-09-22`, name: 'September Equinox', description: 'Autumnal equinox.' },
    { date: `${year}-12-21`, name: 'December Solstice', description: 'December solstice.' },
  ];

  const astroEvents: CalendarEvent[] = astroSpecs.map((item, idx) => ({
    id: `astro-${item.date}-${idx}`,
    date: item.date,
    name: item.name,
    category: 'astronomical',
    isNationwide: true,
    description: item.description,
    source: 'global',
  }));

  return [...globalEvents, ...astroEvents];
}
