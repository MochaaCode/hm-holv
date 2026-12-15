import { useCallback, useSyncExternalStore } from "react";

export type Season = "spring" | "summer" | "fall" | "winter";

export const SEASONS: {
  id: Season;
  label: string;
  /** kunci di data/foraging.ts */
  key: "Spring" | "Summer" | "Fall" | "Winter";
}[] = [
  { id: "spring", label: "Spring", key: "Spring" },
  { id: "summer", label: "Summer", key: "Summer" },
  { id: "fall", label: "Fall", key: "Fall" },
  { id: "winter", label: "Winter", key: "Winter" },
];

export const SEASON_STORAGE_KEY = "holv-season";

const ORDER: Season[] = ["spring", "summer", "fall", "winter"];
const listeners = new Set<() => void>();

function isSeason(value: unknown): value is Season {
  return typeof value === "string" && (ORDER as string[]).includes(value);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

// Atribut data-season di <html> adalah sumber kebenaran. Skrip kecil di
// layout mengisinya dari localStorage sebelum halaman tampil, jadi tidak
// ada kedipan warna.
function getSnapshot(): Season {
  const value = document.documentElement.dataset.season;
  return isSeason(value) ? value : "spring";
}

function getServerSnapshot(): Season {
  return "spring";
}

export function useSeason() {
  const season = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setSeason = useCallback((next: Season) => {
    document.documentElement.dataset.season = next;
    try {
      localStorage.setItem(SEASON_STORAGE_KEY, next);
    } catch {
      // localStorage bisa diblokir; tema tetap berubah untuk sesi ini
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { season, setSeason };
}

/** Cocokkan teks musim di data tanaman ("All seasons", "Spring-Fall", "Winter") */
export function growsIn(cropSeason: string, season: Season): boolean {
  const text = cropSeason.toLowerCase();
  if (text.includes("all")) return true;
  const range = text.match(/^(spring|summer|fall|winter)-(spring|summer|fall|winter)$/);
  if (range) {
    const from = ORDER.indexOf(range[1] as Season);
    const to = ORDER.indexOf(range[2] as Season);
    const at = ORDER.indexOf(season);
    return at >= from && at <= to;
  }
  return text.includes(season);
}
