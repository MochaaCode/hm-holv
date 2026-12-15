"use client";

import { SEASONS, useSeason } from "@/lib/season";
import { cn } from "@/lib/utils";

export default function SeasonSwitch({ className }: { className?: string }) {
  const { season, setSeason } = useSeason();

  return (
    <div
      role="radiogroup"
      aria-label="Musim aktif"
      className={cn("grid grid-cols-4 gap-1", className)}
    >
      {SEASONS.map((s) => (
        <button
          key={s.id}
          type="button"
          role="radio"
          aria-checked={season === s.id}
          onClick={() => setSeason(s.id)}
          className="flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-sm border border-line px-1 text-[13px] font-semibold hover:bg-wash aria-checked:border-accent aria-checked:bg-accent aria-checked:text-on-accent"
        >
          <span
            aria-hidden
            className="size-2.5 rounded-full ring-2 ring-paper"
            style={{ backgroundColor: `var(--sw-${s.id})` }}
          />
          {s.label}
        </button>
      ))}
    </div>
  );
}
