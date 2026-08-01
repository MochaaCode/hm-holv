"use client";

import Image from "next/image";
import { useState } from "react";
import { foragingBySeasonData } from "@/data/foraging";
import {
  Trees,
  Clock,
  Map,
  Navigation,
  X,
  ZoomIn,
  Image as ImageIcon,
  Calendar,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ForagingPage() {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [activeSeason, setActiveSeason] = useState<string>("Spring");

  const currentItems = foragingBySeasonData[activeSeason] || [];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-700 relative">
      {/* Header Section */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Trees className="w-6 h-6" />
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Hasil Hutan (Foraging) & Buah Musiman
            </h1>
          </div>

          {/* Tombol Pemicu Modal Peta */}
          <button
            onClick={() => setIsMapOpen(true)}
            className="flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition shadow-lg"
          >
            <Map className="w-4 h-4" />
            <span>Buka Peta Interaktif Leaf Valley</span>
          </button>
        </div>

        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed mt-2">
          Panduan komprehensif lokasi tanaman liar, buah-buahan pohon (*hammer
          fruits*), hingga serangga musiman di Leaf Valley. Setiap item memiliki
          durasi <strong>respawn/cooldown</strong> yang berbeda-beda setelah
          dipetik atau dipukul.
        </p>
      </div>

      {/* Navigasi Tab 4 Musim (Spring, Summer, Fall, Winter) */}
      <div className="flex items-center justify-start gap-2 border-b border-slate-800 pb-4 overflow-x-auto">
        {Object.keys(foragingBySeasonData).map((season) => (
          <button
            key={season}
            onClick={() => setActiveSeason(season)}
            className={`flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl transition shadow ${
              activeSeason === season
                ? "bg-emerald-500 text-slate-950 font-bold shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Musim {season}</span>
          </button>
        ))}
      </div>

      {/* Daftar Item Foraging Berdasarkan Musim Aktif */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400" />
            <span>Daftar Item & Buah di Musim {activeSeason}</span>
          </h2>
          <span className="text-xs font-mono px-3 py-1 rounded bg-slate-900 text-slate-400 border border-slate-800">
            Total: {currentItems.length} Item
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentItems.map((item, idx) => (
            <Card
              key={idx}
              className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between overflow-hidden hover:border-emerald-500/40 transition-all duration-300"
            >
              {/* Slot Gambar / Placeholder */}
              <div className="relative h-40 w-full bg-slate-950 border-b border-slate-800/80 flex items-center justify-center overflow-hidden group">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={800}
                  height={600}
                  className="object-cover group-hover:scale-105 transition duration-500 z-10"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-400 text-xs gap-1.5 p-3 text-center z-0">
                  <ImageIcon className="w-6 h-6 text-emerald-500/80" />
                  <span>[ Screenshot: {item.name} ]</span>
                </div>

                <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-800 z-20">
                  {item.category}
                </span>

                <span className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 shadow z-20">
                  {item.price}G
                </span>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-100">
                  {item.name}
                </CardTitle>
                <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-emerald-400 border border-slate-800 font-medium">
                    ⏱️ Cooldown: {item.respawnDays}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    📍 {item.area}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 pt-1">
                {/* Patokan Lokasi */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                    <Navigation className="w-3 h-3 shrink-0" />
                    <span>Patokan Lokasi Akurat:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {item.landmark}
                  </p>
                </div>

                {/* Catatan / Keterangan */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400">
                  <span className="font-medium text-slate-300 block mb-0.5">
                    Catatan:
                  </span>
                  <span>{item.note}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= MODAL POPUP PETA INTERAKTIF ================= */}
      {isMapOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-emerald-400">
                <Map className="w-5 h-5" />
                <h3 className="font-bold text-lg text-white">
                  Peta Wilayah Leaf Valley HD
                </h3>
              </div>
              <button
                onClick={() => setIsMapOpen(false)}
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="relative flex-1 overflow-auto bg-slate-950 rounded-2xl border border-slate-800/80 mt-4 p-4 flex items-center justify-center">
              <Image
                src="/images/map.png"
                alt="Leaf Valley Map HD"
                width={800}
                height={600}
                className="max-h-[70vh] object-contain rounded-xl shadow-md cursor-zoom-in"
                onClick={(e) => {
                  e.currentTarget.classList.toggle("scale-150");
                  e.currentTarget.classList.toggle("cursor-zoom-in");
                  e.currentTarget.classList.toggle("cursor-zoom-out");
                }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 text-sm gap-2 pointer-events-none">
                <ZoomIn className="w-8 h-8 text-emerald-500/40" />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 text-center text-xs text-slate-500">
              Klik pada gambar peta untuk memperbesar/memperkecil (Zoom). Tekan
              tombol silang di kanan atas untuk menutup.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
