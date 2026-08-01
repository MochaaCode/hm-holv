"use client";

import Image from "next/image";
import { useState } from "react";
import { miningRoomsData, materialsPriceData } from "@/data/mining";
import {
  Pickaxe,
  Map,
  X,
  Image as ImageIcon,
  Layers,
  DollarSign,
  Navigation,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MiningPage() {
  const [isMapOpen, setIsMapOpen] = useState(false);

  // State untuk melacak tab variasi aktif per ruangan
  const [activeVariations, setActiveVariations] = useState<{
    [key: number]: number;
  }>({
    1: 1,
    2: 1,
    3: 1,
    4: 1,
    5: 1,
    6: 1,
    7: 1,
    8: 1,
    9: 1,
    10: 1,
  });

  // State untuk melacak status gambar per ruangan & variasi (key: "roomNum-varNum", value: boolean)
  const [loadedImages, setLoadedImages] = useState<{ [key: string]: boolean }>(
    {},
  );

  // State untuk Paginasi Tabel Bahan Tambang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(materialsPriceData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = materialsPriceData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleTabChange = (roomNumber: number, varNum: number) => {
    setActiveVariations((prev) => ({ ...prev, [roomNumber]: varNum }));
  };

  const handleImageLoaded = (key: string) => {
    setLoadedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-700 relative">
      {/* Header Section */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Pickaxe className="w-6 h-6" />
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Panduan Pertambangan & Peta Ruangan
            </h1>
          </div>

          <button
            onClick={() => setIsMapOpen(true)}
            className="flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition shadow-lg"
          >
            <Map className="w-4 h-4" />
            <span>Buka Peta Diagram Tambang</span>
          </button>
        </div>

        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed mt-2">
          Gua tambang Leaf Valley terdiri dari <strong>10 Ruangan utama</strong>{" "}
          yang saling bercabang. Tiap ruangan memiliki{" "}
          <strong>2 variasi pola puzzle</strong> batu dengan strategi dorongan
          presisi agar tercapai efek <strong>one-hit strike</strong>.
        </p>
      </div>

      {/* Bagian 1: Detail 10 Ruangan Tambang */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-semibold text-emerald-400">
            Detail 10 Ruangan & 2 Variasi Pola Puzzle
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {miningRoomsData.map((room) => {
            const currentVarNum = activeVariations[room.roomNumber] || 1;
            const currentVariation =
              room.variations.find(
                (v) => v.variationNumber === currentVarNum,
              ) || room.variations[0];
            const imageKey = `${room.roomNumber}-${currentVarNum}`;
            const isImageLoaded = loadedImages[imageKey];

            return (
              <Card
                key={room.roomNumber}
                className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between overflow-hidden hover:border-emerald-500/40 transition-all duration-300"
              >
                {/* Tab Switcher untuk Variasi 1 & Variasi 2 */}
                <div className="bg-slate-950 p-2 border-b border-slate-800 flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold px-2 py-1 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                    Room {room.roomNumber}
                  </span>
                  <div className="flex items-center gap-1">
                    {room.variations.map((v) => (
                      <button
                        key={v.variationNumber}
                        onClick={() =>
                          handleTabChange(room.roomNumber, v.variationNumber)
                        }
                        className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg transition ${
                          currentVarNum === v.variationNumber
                            ? "bg-emerald-500 text-slate-950 shadow"
                            : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                        }`}
                      >
                        Variasi {v.variationNumber}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slot Gambar / Placeholder Dinamis */}
                <div className="relative h-44 w-full bg-slate-950 border-b border-slate-800/80 flex items-center justify-center overflow-hidden group">
                  {/* Tag Gambar Asli */}
                  <Image
                    src={currentVariation.image}
                    alt={currentVariation.title}
                    width={800}
                    height={600}
                    onLoad={() => handleImageLoaded(imageKey)}
                    className="object-cover group-hover:scale-105 transition duration-500 z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Placeholder teks & ikon HANYA MUNCUL jika gambar belum dimuat / belum ada */}
                  {!isImageLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-400 text-xs gap-1.5 p-3 text-center z-20 pointer-events-none">
                      <ImageIcon className="w-6 h-6 text-emerald-500/80" />
                      <span>
                        [ Screenshot Room {room.roomNumber} - Var{" "}
                        {currentVarNum} ]
                      </span>
                    </div>
                  )}

                  {/* Badge Label di atas gambar */}
                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/90 text-slate-950 shadow z-30 pointer-events-none">
                    Var {currentVarNum}
                  </span>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-slate-100">
                    {room.title}
                  </CardTitle>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {room.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-3 pt-1">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                      <Navigation className="w-3 h-3 shrink-0" />
                      <span>{currentVariation.title}:</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">
                      {currentVariation.strategy}
                    </p>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center gap-1 text-amber-400 font-semibold text-[11px]">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span>Item / Drop Tersedia:</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5 max-h-24 overflow-y-auto pr-1">
                      {room.availableDrops.map((drop, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                        >
                          {drop}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Bagian 2: Tabel Daftar Hadiah & Paginasi */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-semibold text-amber-400">
              Daftar Hadiah, Aturan Ruangan, & Harga Jual Bahan Tambang
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Total: {materialsPriceData.length} Item
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-300 border-b border-slate-800 whitespace-nowrap">
                  <th className="p-4 font-semibold">Nama Item</th>
                  <th className="p-4 font-semibold">Harga Normal</th>
                  <th className="p-4 font-semibold">
                    Harga Terbaik (Musim/Lokasi)
                  </th>
                  <th className="p-4 font-semibold">Tempat Menemukan</th>
                  <th className="p-4 font-semibold">Keterangan / Kegunaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                {currentItems.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40 transition">
                    <td className="p-4 font-medium text-white whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="p-4 text-emerald-400 font-bold whitespace-nowrap">
                      {item.normalPrice} G
                    </td>
                    <td className="p-4 text-slate-400">{item.bestPrice}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">
                      {item.locationRule}
                    </td>
                    <td className="p-4 text-slate-400">{item.usageOrNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-950 px-6 py-3.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>
              Menampilkan{" "}
              <strong className="text-white">{startIndex + 1}</strong> -{" "}
              <strong className="text-white">
                {Math.min(startIndex + itemsPerPage, materialsPriceData.length)}
              </strong>{" "}
              dari{" "}
              <strong className="text-white">
                {materialsPriceData.length}
              </strong>{" "}
              item
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
              <span className="px-3 py-1 rounded bg-slate-900 text-emerald-400 font-semibold border border-slate-800">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MODAL POPUP PETA DIAGRAM TAMBANG ================= */}
      {isMapOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-emerald-400">
                <Map className="w-5 h-5" />
                <h3 className="font-bold text-lg text-white">
                  Diagram Alur Peta 10 Ruangan Tambang HoLV
                </h3>
              </div>
              <button
                onClick={() => setIsMapOpen(false)} // <--- DIPERBAIKI MENJADI FALSE DI SINI
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-950 rounded-2xl border border-slate-800/80 mt-4 p-4 flex items-center justify-center">
              <Image
                src="/images/mining-map.png"
                alt="Mining Cave Diagram Map"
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
