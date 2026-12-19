"use client";

import { useState } from "react";
import { cropsData } from "@/data/crops";
import { Ledger, PageHeader } from "@/components/Kit";
import { Pagination, usePagination } from "@/components/Pagination";
import { SEASONS, growsIn, useSeason } from "@/lib/season";
import { cn } from "@/lib/utils";

export default function CropsPage() {
  const { season } = useSeason();
  const [onlyNow, setOnlyNow] = useState(false);
  const label = SEASONS.find((s) => s.id === season)?.label ?? "";
  const rows = cropsData.filter((crop) => !onlyNow || growsIn(crop.season, season));
  const pager = usePagination(rows);

  return (
    <div className="space-y-10">
      <PageHeader title="Tanaman">
        Masa tumbuh, harga bibit, harga jual dasar, dan tempat menjual dengan harga tertinggi.
      </PageHeader>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Musim aktif: <span className="rounded-full bg-accent-soft px-3 py-1 font-bold text-accent-ink">{label}</span>
          <span className="ml-2">Ubah melalui Season Selector di sidebar.</span>
        </p>
        <label className="flex min-h-11 items-center gap-3 text-[15px]">
          <input
            type="checkbox"
            checked={onlyNow}
            onChange={(event) => {
              setOnlyNow(event.target.checked);
              pager.reset();
            }}
            className="size-5 accent-(--accent)"
          />
          Hanya yang tumbuh di {label}
        </label>
      </div>

      <div className="space-y-3">
        <Ledger>
          <thead>
            <tr>
              <th>Tanaman</th>
              <th>Musim</th>
              <th>Tumbuh</th>
              <th className="num">Bibit</th>
              <th className="num">Jual dasar</th>
              <th>Harga tertinggi</th>
            </tr>
          </thead>
          <tbody>
            {pager.pageItems.map((crop) => (
              <tr key={crop.id} className={cn(!growsIn(crop.season, season) && "opacity-50")}>
                <td className="nowrap font-semibold">{crop.name}</td>
                <td className="nowrap">{crop.season}</td>
                <td>{crop.growthDays}</td>
                <td className="num">{crop.seedPrice} G</td>
                <td className="num">{crop.cropPrice} G</td>
                <td>{crop.highestSellPrice === "-" ? "–" : crop.highestSellPrice}</td>
              </tr>
            ))}
          </tbody>
        </Ledger>
        <Pagination
          page={pager.page}
          totalPages={pager.totalPages}
          from={pager.from}
          to={pager.to}
          total={pager.total}
          onChange={pager.setPage}
        />
      </div>
    </div>
  );
}
