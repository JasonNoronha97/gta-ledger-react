export function fmt(ms) {
  if (ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Daily map reset happens at 07:00 UTC (Street Dealers, Stash Houses, G's Cache, Shipwrecks)
export const RESET_HOUR_UTC = 7;

export function nextDailyResetUTC() {
  const now = new Date();
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), RESET_HOUR_UTC, 0, 0, 0));
  if (now.getTime() >= reset.getTime()) {
    reset.setUTCDate(reset.getUTCDate() + 1);
  }
  return reset.getTime();
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

export function formatISTLabel(ts) {
  const istDate = new Date(ts + IST_OFFSET_MS);
  const hh = String(istDate.getUTCHours()).padStart(2, '0');
  const mm = String(istDate.getUTCMinutes()).padStart(2, '0');
  const ss = String(istDate.getUTCSeconds()).padStart(2, '0');
  const dd = String(istDate.getUTCDate()).padStart(2, '0');
  const mon = MONTHS[istDate.getUTCMonth()];

  const now = new Date();
  const nowIst = new Date(now.getTime() + IST_OFFSET_MS);
  const isTomorrow =
    istDate.getUTCDate() !== nowIst.getUTCDate() || istDate.getUTCMonth() !== nowIst.getUTCMonth();

  return `RESETS AT ${hh}:${mm}:${ss} IST · ${isTomorrow ? 'TOMORROW ' : ''}${dd} ${mon}`;
}
