/** Fin de l’offre Black Friday — 08/12 à 23h59 (heure Maroc, UTC+1). */
export const BLACK_FRIDAY_END_MS = new Date("2026-12-08T23:59:59+01:00").getTime();

export const BLACK_FRIDAY_LEAD_SOURCE = "BLACK FRIDAY";

export function getBlackFridayCountdownParts(nowMs = Date.now()): {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const diff = BLACK_FRIDAY_END_MS - nowMs;
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { expired: false, days, hours, minutes, seconds };
}