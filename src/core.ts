// ARA 1361 Regional Culinary Guide — flavor routes and stories (zero deps).
export const PORTA = 13610;
export const VERSAO = "1.0.0";
export const REFERENCE_MONTH = 12; // fixed reference date: 2026-12-17

export interface Stop {
  dish: string;
  place: string;
  theme: string;
  minutes: number;
  distanceKm: number;
  seasonMonths: number[]; // 1..12
  story: string;
}

export interface Chapter {
  stop: Stop;
  chapter: number;
  inSeason: boolean;
  narration: string;
}

export interface Route {
  chapters: Chapter[];
  totalMinutes: number;
  totalKm: number;
  inSeasonCount: number;
  pace: string;
}

export function buildRoute(stops: Stop[], month: number = REFERENCE_MONTH): Route {
  const chapters = stops.map((stop, i) => {
    const inSeason = stop.seasonMonths.includes(month);
    return {
      stop,
      chapter: i + 1,
      inSeason,
      narration: `Chapter ${i + 1}: in ${stop.place}, ${stop.dish} tells of ${stop.theme}. ${stop.story}${inSeason ? " It is in season on the reference date." : " Off season on the reference date — ask what replaced it."}`,
    };
  });
  const totalMinutes = stops.reduce((a, s) => a + s.minutes, 0);
  const totalKm = Math.round(stops.reduce((a, s) => a + s.distanceKm, 0) * 10) / 10;
  const pace = totalMinutes <= 180 ? "morning stroll" : totalMinutes <= 420 ? "full-day tasting" : "slow expedition";
  return {
    chapters,
    totalMinutes,
    totalKm,
    inSeasonCount: chapters.filter((c) => c.inSeason).length,
    pace,
  };
}

export function demoStops(): Stop[] {
  return [
    { dish: "Pão de queijo", place: "Belo Horizonte market", theme: "mining-era cheese stores", minutes: 45, distanceKm: 2.5, seasonMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], story: "Cassava starch met cured cheese when wheat was scarce." },
    { dish: "Moqueca capixaba", place: "Vitória clay-pot kitchens", theme: "fishing families", minutes: 90, distanceKm: 18, seasonMonths: [11, 12, 1, 2, 3], story: "The black clay pot carries the sea to the table without dendê." },
    { dish: "Acarajé", place: "Salvador street corner", theme: "Afro-Brazilian ritual food", minutes: 40, distanceKm: 6, seasonMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], story: "Baianas fry black-eyed pea cakes in dendê as offering and livelihood." },
    { dish: "Tacacá", place: "Belém dockside stalls", theme: "Amazonian river trade", minutes: 35, distanceKm: 4.2, seasonMonths: [6, 7, 8, 9, 10], story: "Tucupi and jambu numb the tongue the way the river numbs the map." },
    { dish: "Barreado", place: "Morretes old town", theme: "slow clay-pot cooking", minutes: 120, distanceKm: 70, seasonMonths: [5, 6, 7, 8, 12], story: "Beef sealed with cassava paste cooks for hours, carnival-slow." },
  ];
}

export function demoText(): string {
  const r = buildRoute(demoStops());
  const lines = [
    "ARA 1361 Regional Culinary Guide — demo (fixed fictional data, reference 2026-12-17)",
    `Route: ${r.chapters.length} stops · ${r.totalMinutes} min · ${r.totalKm} km · ${r.inSeasonCount} in season · ${r.pace}`,
    ...r.chapters.map((c) => `- ${c.narration}`),
  ];
  return lines.join("\n") + "\n";
}

export function graficoSvg(): string {
  const r = buildRoute(demoStops());
  const max = Math.max(...r.chapters.map((c) => c.stop.minutes));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" font-family="sans-serif">\n<rect width="800" height="420" fill="#1d1005"/>\n<text x="40" y="48" font-size="26" fill="#fff7ed">ARA 1361 — minutes per flavor stop</text>\n`;
  r.chapters.forEach((c, i) => {
    const y = 84 + i * 62;
    const w = Math.round((c.stop.minutes / max) * 520);
    const color = c.inSeason ? "#f97316" : "#78716c";
    s += `<text x="40" y="${y + 20}" font-size="16" fill="#fed7aa">${c.stop.dish}</text>\n`;
    s += `<rect x="40" y="${y + 28}" width="${w}" height="22" rx="11" fill="${color}"/>\n`;
    s += `<text x="${52 + w}" y="${y + 45}" font-size="16" fill="#fff7ed">${c.stop.minutes} min</text>\n`;
  });
  return s + "</svg>\n";
}

export function parseStops(data: string): Stop[] {
  const parsed = JSON.parse(data);
  if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("no stops found");
  for (const s of parsed) {
    if (!s.dish || !s.place) throw new Error("each stop needs dish and place");
    s.theme ??= "local memory";
    s.minutes ??= 30;
    s.distanceKm ??= 0;
    s.seasonMonths ??= [];
    s.story ??= "";
  }
  return parsed as Stop[];
}
