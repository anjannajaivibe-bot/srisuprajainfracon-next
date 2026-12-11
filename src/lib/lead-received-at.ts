const indiaLeadTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  dateStyle: "medium",
  timeStyle: "medium",
  hourCycle: "h23",
});

export function formatLeadReceivedAt(iso: string | null | undefined) {
  // CRM stores an instant; never interpret a missing UTC offset in the browser's zone.
  if (typeof iso !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(iso);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const monthLengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (day < 1 || day > (monthLengths[month - 1] ?? 0)) return null;
  const instant = Date.parse(iso);
  return Number.isFinite(instant) ? indiaLeadTime.format(instant) : null;
}
