const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Pichhle 7 din (aaj tak). Jis din koi report nahi, uska count 0.
export function buildLast7Days(last7Days = []) {
  const counts = Object.fromEntries(last7Days.map((d) => [d.date, d.count]));
  const now = new Date();
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i)
    );
    const key = d.toISOString().slice(0, 10); // "2026-12-05"
    days.push({ key, label: DAY_NAMES[d.getUTCDay()], count: counts[key] ?? 0 });
  }
  return days;
}