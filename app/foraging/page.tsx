"use client";

import { useState } from "react";
import { foragingBySeasonData } from "@/data/foraging";
import { Facts, PageHeader, Section, Tag } from "@/components/Kit";
import GameImage from "@/components/GameImage";
import Modal from "@/components/Modal";
import { SEASONS, useSeason } from "@/lib/season";

export default function ForagingPage() {
  const { season } = useSeason();
  const [mapOpen, setMapOpen] = useState(false);

  const current = SEASONS.find((s) => s.id === season) ?? SEASONS[0];
  const items = foragingBySeasonData[current.key] ?? [];

  return (
    <div className="space-y-12">
      <PageHeader title="Hasil hutan">
        Lokasi tanaman liar dan buah pohon di Leaf Valley. Buah didapat dengan memukul batang pohon
        memakai Hammer, dan tiap item punya waktu pulih sendiri setelah dipetik.
      </PageHeader>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Musim aktif: <span className="rounded-full bg-accent-soft px-3 py-1 font-bold text-accent-ink">{current.label}</span>
          <span className="ml-2">Ubah melalui Season Selector di sidebar.</span>
        </p>
        <button type="button" onClick={() => setMapOpen(true)} className="btn btn-line">
          Buka peta Leaf Valley
        </button>
      </div>

      <Section title={`Item di musim ${current.label}`} note={`${items.length} item`}>
        {items.length === 0 ? (
          <p className="font-serif text-[17px] text-muted">Belum ada item untuk musim ini.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 py-5 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:gap-x-6"
              >
                <GameImage
                  key={item.image}
                  src={item.image}
                  alt=""
                  sizes="96px"
                  className="aspect-square w-full rounded-sm"
                />
                <div className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold leading-snug">{item.name}</h3>
                    <Tag>{item.category}</Tag>
                  </div>
                  <Facts
                    items={[
                      ["Area", item.area],
                      ["Patokan", item.landmark],
                      ["Pulih", item.respawnDays],
                    ]}
                  />
                  <p className="font-serif text-[17px] leading-relaxed text-muted">{item.note}</p>
                </div>
                <p className="col-span-2 font-bold tabular-nums sm:col-span-1 sm:text-right">
                  {item.price} G
                </p>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Modal open={mapOpen} onClose={() => setMapOpen(false)} title="Peta Leaf Valley">
        <GameImage
          src="/images/map.png"
          alt="Peta wilayah Leaf Valley"
          label="Gambar peta belum ditambahkan"
          contain
          sizes="90vw"
          className="h-[65vh] w-full rounded-sm"
        />
        <a
          href="/images/map.png"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4"
        >
          Buka gambar ukuran penuh
        </a>
      </Modal>
    </div>
  );
}
