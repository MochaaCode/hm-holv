"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SEASONS, useSeason, type Season } from "@/lib/season";

const SEASON_DETAILS: Record<Season, { mood: string; message: string }> = {
  spring: { mood: "Blossom season", message: "Bunga mulai bermekaran di seluruh lembah." },
  summer: { mood: "Bright days ahead", message: "Langit cerah, udara hangat, dan suasana pantai." },
  fall: { mood: "Harvest season", message: "Warna amber dan dedaunan hangat menyelimuti lembah." },
  winter: { mood: "Frosty valley", message: "Salju turun perlahan; saatnya menikmati suasana yang tenang." },
};

export default function HomeSeasonPanel() {
  const { season } = useSeason();
  const current = SEASONS.find((item) => item.id === season) ?? SEASONS[0];
  const detail = SEASON_DETAILS[season];

  return (
    <div className="hero-season-card">
      <span className="hero-season-card__label">Current atmosphere</span>
      <div className="hero-season-card__main"><span className="hero-season-card__symbol" aria-hidden="true">{season === "spring" ? "✿" : season === "summer" ? "☀" : season === "fall" ? "❧" : "❄"}</span><div><strong>{current.label}</strong><span>{detail.mood}</span></div></div>
      <p>{detail.message}</p>
      <Link href="/crops" className="hero-season-card__link">Explore this season <ArrowUpRight className="size-4" /></Link>
    </div>
  );
}
