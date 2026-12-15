export interface MoonPhaseInfo {
  name: string;
  illumination: number; // 0-100
  ageDays: number;
  icon: string;
}

const SYNODIC_MONTH = 29.53058867;
// Known New Moon reference: 2000-01-06 18:14 UTC
const KNOWN_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export function getMoonPhase(date: Date = new Date()): MoonPhaseInfo {
  const daysSince = (date.getTime() - KNOWN_NEW_MOON_MS) / 86400000;
  const ageDays = ((daysSince % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const cycleRatio = ageDays / SYNODIC_MONTH;
  const illumination = Math.round(((1 - Math.cos(cycleRatio * 2 * Math.PI)) / 2) * 100);

  if (ageDays < 1.84566) {
    return { name: 'New Moon', illumination, ageDays, icon: '🌑' };
  }
  if (ageDays < 5.53699) {
    return { name: 'Waxing Crescent', illumination, ageDays, icon: '🌒' };
  }
  if (ageDays < 9.22831) {
    return { name: 'First Quarter', illumination, ageDays, icon: '🌓' };
  }
  if (ageDays < 12.91963) {
    return { name: 'Waxing Gibbous', illumination, ageDays, icon: '🌔' };
  }
  if (ageDays < 16.61096) {
    return { name: 'Full Moon', illumination, ageDays, icon: '🌕' };
  }
  if (ageDays < 20.30228) {
    return { name: 'Waning Gibbous', illumination, ageDays, icon: '🌖' };
  }
  if (ageDays < 23.99361) {
    return { name: 'Last Quarter', illumination, ageDays, icon: '🌗' };
  }
  if (ageDays < 27.68493) {
    return { name: 'Waning Crescent', illumination, ageDays, icon: '🌘' };
  }
  return { name: 'New Moon', illumination, ageDays, icon: '🌑' };
}
