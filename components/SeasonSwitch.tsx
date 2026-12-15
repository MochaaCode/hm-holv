"use client";

import { SEASONS, useSeason, type Season } from "@/lib/season";
import { cn } from "@/lib/utils";

const SEASON_SYMBOL: Record<Season, string> = {
  spring: "✿",
  summer: "☀",
  fall: "❧",
  winter: "❄",
};

const SEASON_COPY: Record<Season, string> = {
  spring: "Bunga mulai bermekaran di seluruh lembah.",
  summer: "Langit cerah, udara hangat, dan suasana pantai.",
  fall: "Palet dedaunan hangat menyelimuti Leaf Valley.",
  winter: "Nuansa es, langit pucat, dan udara yang sejuk.",
};

export default function SeasonSwitch({ className }: { className?: string }) {
  const { season, setSeason } = useSeason();
  const current = SEASONS.find((item) => item.id === season) ?? SEASONS[0];

  return (
    <section className={cn("season-panel shrink-0", className)} aria-label="Pengaturan musim tampilan">
      <div className="season-panel__topline">
        <span>Season selector</span>
        <span className="season-panel__status">Live theme</span>
      </div>

      <div className="season-panel__current" aria-live="polite">
        <span className="season-panel__symbol" aria-hidden="true">
          {SEASON_SYMBOL[season]}
        </span>
        <div className="min-w-0">
          <p className="season-panel__name">{current.label}</p>
          <p className="season-panel__description">{SEASON_COPY[season]}</p>
        </div>
      </div>

      <div role="radiogroup" aria-label="Pilih musim tampilan" className="season-switch">
        {SEASONS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={season === item.id}
            aria-label={`Gunakan tema ${item.label}`}
            onClick={() => setSeason(item.id)}
            className="season-option"
          >
            <span
              className="season-option__glyph"
              data-season-choice={item.id}
              aria-hidden="true"
            >
              {SEASON_SYMBOL[item.id]}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
