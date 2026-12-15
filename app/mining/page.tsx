"use client";

import { useState } from "react";
import { miningRoomsData, materialsPriceData } from "@/data/mining";
import { Ledger, PageHeader, Section } from "@/components/Kit";
import GameImage from "@/components/GameImage";
import Modal from "@/components/Modal";
import { cn } from "@/lib/utils";

export default function MiningPage() {
  const [roomNo, setRoomNo] = useState(1);
  const [mapOpen, setMapOpen] = useState(false);
  const [query, setQuery] = useState("");

  const room = miningRoomsData.find((r) => r.roomNumber === roomNo) ?? miningRoomsData[0];
  const q = query.trim().toLowerCase();
  const items = q
    ? materialsPriceData.filter(
        (m) => m.name.toLowerCase().includes(q) || m.usageOrNote.toLowerCase().includes(q),
      )
    : materialsPriceData;

  return (
    <div className="space-y-14">
      <PageHeader title="Tambang">
        Gua tambang punya {miningRoomsData.length} ruangan, dan tiap ruangan punya 2 pola puzzle
        batu. Dorong batu dengan presisi supaya terjadi <em>one-hit strike</em>.
      </PageHeader>

      <Section title="Pola puzzle per ruangan">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="group" aria-label="Pilih ruangan" className="flex flex-wrap gap-2">
            {miningRoomsData.map((r) => (
              <button
                key={r.roomNumber}
                type="button"
                aria-pressed={r.roomNumber === roomNo}
                aria-label={`Ruangan ${r.roomNumber}`}
                onClick={() => setRoomNo(r.roomNumber)}
                className={cn(
                  "size-11 rounded-sm border-2 border-ink font-bold tabular-nums",
                  r.roomNumber === roomNo ? "bg-ink text-paper" : "hover:bg-accent-soft",
                )}
              >
                {r.roomNumber}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setMapOpen(true)} className="btn btn-line">
            Lihat diagram peta tambang
          </button>
        </div>

        <div className="space-y-6 pt-4">
          <div className="max-w-[40rem]">
            <h3 className="text-2xl font-bold leading-snug">{room.title}</h3>
            <p className="mt-2 font-serif text-lg leading-relaxed text-muted">{room.description}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {room.variations.map((v) => (
              <div key={v.variationNumber} className="space-y-3">
                <h4 className="text-lg font-bold">{v.title}</h4>
                <GameImage
                  key={v.image}
                  src={v.image}
                  alt={`Pola puzzle: ${v.title}`}
                  label="Screenshot belum ditambahkan"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="aspect-[4/3] w-full rounded-sm"
                />
                <p className="font-serif text-[17px] leading-relaxed">{v.strategy}</p>
              </div>
            ))}
          </div>

          <div className="max-w-[40rem]">
            <h4 className="text-lg font-bold">Item yang bisa muncul</h4>
            <p className="mt-1 font-serif text-[17px] leading-relaxed text-muted">
              {room.availableDrops.join(", ")}
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Harga bahan tambang"
        note={`${items.length} dari ${materialsPriceData.length} item`}
      >
        <label className="block max-w-sm">
          <span className="mb-1 block text-sm font-semibold">Cari item atau kegunaan</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Contoh: Ruby, Zann"
            className="min-h-11 w-full rounded-sm border-2 border-ink bg-panel px-3"
          />
        </label>

        <Ledger sticky>
          <thead>
            <tr>
              <th>Item</th>
              <th className="num">Harga normal</th>
              <th>Harga terbaik</th>
              <th>Ditemukan di</th>
              <th>Kegunaan</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.name}>
                <td className="nowrap font-semibold">{item.name}</td>
                <td className="num">{item.normalPrice} G</td>
                <td className="wide">{item.bestPrice === "---" ? "–" : item.bestPrice}</td>
                <td className="nowrap">{item.locationRule}</td>
                <td className="wide font-serif text-[17px]">{item.usageOrNote}</td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 font-serif text-[17px] text-muted">
                  Tidak ada item yang cocok dengan “{query}”. Coba nama item yang lebih pendek.
                </td>
              </tr>
            ) : null}
          </tbody>
        </Ledger>
      </Section>

      <Modal open={mapOpen} onClose={() => setMapOpen(false)} title="Diagram peta 10 ruangan tambang">
        <GameImage
          src="/images/mining-map.png"
          alt="Diagram alur 10 ruangan tambang"
          label="Gambar peta belum ditambahkan"
          contain
          sizes="90vw"
          className="h-[65vh] w-full rounded-sm"
        />
        <a
          href="/images/mining-map.png"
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
