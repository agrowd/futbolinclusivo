export const ANDAR_IA_FEED_URL =
  process.env.ANDAR_IA_API_URL || "https://andar-fc.nexteweb.com/api/public/live-feed";

export const ANDAR_IA_APP_URL = "https://andar-fc.nexteweb.com";
export const MYGOL_TOURNAMENTS_URL = "https://futbolinclusivo.mygol.es/tournaments";

export async function getAndarLiveData({ revalidate = 60, noStore = false } = {}) {
  try {
    const fetchOptions = {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
      ...(noStore ? { cache: "no-store" } : { next: { revalidate } }),
    };

    const res = await fetch(ANDAR_IA_FEED_URL, fetchOptions);
    if (!res.ok) {
      console.error("[FI-LOG-01] Andar IA live-feed HTTP error:", res.status);
      return null;
    }

    const data = await res.json();
    if (!data || !data.totals) return null;
    return data;
  } catch (err) {
    console.error("[FI-LOG-02] Andar IA live-feed fetch failed:", err?.message || err);
    return null;
  }
}

const MONTHS_ES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export function formatMatchDateAr(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}/.test(isoDate)) return "A confirmar";
  const [y, m, d] = isoDate.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return "A confirmar";
  return `${d} ${MONTHS_ES[m - 1] || ""} ${y}`;
}

export function formatShortDateAr(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}/.test(isoDate)) return "A confirmar";
  const [, m, d] = isoDate.slice(0, 10).split("-");
  return `${d}/${m}`;
}

export function formatSyncTimeAr(isoTimestamp) {
  if (!isoTimestamp) return "";
  try {
    const dt = new Date(isoTimestamp);
    if (Number.isNaN(dt.getTime())) return "";
    return new Intl.DateTimeFormat("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(dt);
  } catch {
    return "";
  }
}

export function hasPenaltyShootout(match) {
  return (
    match &&
    match.homePenalties != null &&
    match.visitorPenalties != null &&
    (Number(match.homePenalties) > 0 || Number(match.visitorPenalties) > 0)
  );
}

export function getYearsSince1998() {
  return Math.max(25, new Date().getFullYear() - 1998);
}
