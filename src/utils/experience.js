// Works out total time worked from the `period` text of each experience entry
// (e.g. "Oct 2018 — Mar 2020" or "Feb 2026 — Present").
// Overlapping jobs are counted once, gaps between jobs are not counted,
// and both the start and end month count (same convention as the "duration" labels).
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

function toMonthIndex(text, now) {
  const t = text.trim();
  if (/^present$/i.test(t)) return now.getFullYear() * 12 + now.getMonth();
  const [m, y] = t.split(/\s+/);
  const month = MONTHS[m && m.slice(0, 3)];
  const year = Number(y);
  if (month === undefined || !Number.isFinite(year)) return NaN;
  return year * 12 + month;
}

export function monthsWorked(experience, now = new Date()) {
  const covered = new Set();
  experience.forEach((e) => {
    const [a, b] = String(e.period || "").split(/\s*[—–-]\s*/);
    if (!a || !b) return;
    const start = toMonthIndex(a, now);
    const end = toMonthIndex(b, now);
    if (Number.isNaN(start) || Number.isNaN(end)) return;
    for (let i = start; i <= end; i++) covered.add(i);
  });
  return covered.size;
}

export function yearsOfExperience(experience, now = new Date()) {
  return Math.floor(monthsWorked(experience, now) / 12);
}
