"use client";

import Image from "next/image";
import { useState } from "react";
import { bachelorettesData, villagersData, CharacterInfo } from "@/data/people";
import {
  Users,
  Heart,
  UserCheck,
  Gift,
  ThumbsUp,
  Cake,
  Image as ImageIcon,
  Eye,
  X,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PeoplePage() {
  const [loadedImages, setLoadedImages] = useState<{ [key: string]: boolean }>(
    {},
  );
  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterInfo | null>(null);

  const handleImageLoaded = (id: string) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-700 relative">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Users className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Penduduk & Kandidat Pernikahan (People)
          </h1>
        </div>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Panduan profil lengkap seluruh penduduk desa serta kandidat pernikahan
          di Leaf Valley. Klik pada tombol <strong>Detail & Foto Penuh</strong>{" "}
          untuk melihat ilustrasi karakter secara utuh.
        </p>
      </div>

      {/* Bachelorettes Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Heart className="w-5 h-5 text-rose-400" />
          <h2 className="text-xl font-semibold text-rose-400">
            Kandidat Pernikahan (Bachelorettes)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bachelorettesData.map((person) => {
            const isImageLoaded = loadedImages[person.id];

            return (
              <Card
                key={person.id}
                className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between overflow-hidden hover:border-rose-500/40 transition-all duration-300 group"
              >
                {/* Slot Gambar Potrait Proporsional */}
                <div className="relative h-64 w-full bg-slate-950 border-b border-slate-800/80 flex items-center justify-center overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={300}
                    height={630}
                    onLoad={() => handleImageLoaded(person.id)}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500 z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {!isImageLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-400 text-xs gap-1.5 p-3 text-center z-20 pointer-events-none">
                      <ImageIcon className="w-5 h-5 text-rose-500/80" />
                      <span>[ Foto Potrait {person.name} ]</span>
                    </div>
                  )}

                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-500/90 text-slate-950 shadow z-30 pointer-events-none">
                    {person.jpName}
                  </span>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="font-semibold text-slate-100 text-base">
                    {person.name}
                  </CardTitle>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                    {person.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                    <div className="flex items-center gap-1 text-slate-300">
                      <Cake className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>{person.birthday}</span>
                    </div>
                    <div className="text-slate-400 text-right">
                      <span>{person.height}</span>
                    </div>
                  </div>

                  {/* Tombol Lihat Detail Penuh */}
                  <button
                    onClick={() => setSelectedCharacter(person)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 text-xs font-semibold transition shadow"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Detail & Foto Penuh</span>
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Villagers Section */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <UserCheck className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-semibold text-emerald-400">
            Penduduk Desa & Kurcaci (Villagers & Sprites)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {villagersData.map((person) => {
            const isImageLoaded = loadedImages[person.id];

            return (
              <Card
                key={person.id}
                className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between overflow-hidden hover:border-emerald-500/40 transition-all duration-300 group"
              >
                {/* Slot Gambar Potrait Proporsional */}
                <div className="relative h-64 w-full bg-slate-950 border-b border-slate-800/80 flex items-center justify-center overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={300}
                    height={630}
                    onLoad={() => handleImageLoaded(person.id)}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500 z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {!isImageLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-400 text-xs gap-1.5 p-3 text-center z-20 pointer-events-none">
                      <ImageIcon className="w-5 h-5 text-emerald-500/80" />
                      <span>[ Foto Potrait {person.name} ]</span>
                    </div>
                  )}

                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/90 text-slate-950 shadow z-30 pointer-events-none">
                    {person.jpName}
                  </span>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="font-semibold text-slate-100 text-base">
                    {person.name}
                  </CardTitle>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                    {person.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-3 pt-2">
                  <div className="flex items-center gap-1.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300">
                    <Cake className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      Ulang Tahun:{" "}
                      <strong className="text-slate-200">
                        {person.birthday}
                      </strong>
                    </span>
                  </div>

                  {/* Tombol Lihat Detail Penuh */}
                  <button
                    onClick={() => setSelectedCharacter(person)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 text-xs font-semibold transition shadow"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Detail & Foto Penuh</span>
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ================= MODAL POPUP DETAIL KARAKTER (FULL-BODY VIEW) ================= */}
      {selectedCharacter && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-6 max-h-[90vh] overflow-y-auto">
            {/* Tombol Tutup */}
            <button
              onClick={() => setSelectedCharacter(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Kolom Kiri: Ilustrasi Karakter Full Size */}
            <div className="relative w-full md:w-1/2 h-80 md:h-auto bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden shrink-0">
              <Image
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
                width={400}
                height={800}
                className="w-full h-full object-contain p-2"
              />
              <span className="absolute bottom-3 left-3 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/90 text-slate-950 shadow">
                {selectedCharacter.jpName}
              </span>
            </div>

            {/* Kolom Kanan: Informasi Detail Lengkap */}
            <div className="flex-1 space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {selectedCharacter.category}
                </span>
                <h2 className="text-2xl font-extrabold text-white mt-0.5">
                  {selectedCharacter.name}
                </h2>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                {selectedCharacter.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-500 block">Ulang Tahun</span>
                  <strong className="text-white">
                    {selectedCharacter.birthday}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Tinggi / Berat</span>
                  <strong className="text-white">
                    {selectedCharacter.height} / {selectedCharacter.weight}
                  </strong>
                </div>
              </div>

              <div className="space-y-2.5 text-xs bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1">
                    <Gift className="w-3 h-3" /> Favorit:
                  </span>
                  <p className="text-slate-200 mt-0.5 text-xs font-medium">
                    {selectedCharacter.favorite}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-900">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" /> Disukai (Likes):
                  </span>
                  <p className="text-slate-300 mt-0.5 text-xs">
                    {selectedCharacter.likes}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-900">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Rekomendasi Hadiah Awal:
                  </span>
                  <p className="text-slate-300 mt-0.5 text-xs">
                    {selectedCharacter.gift}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
