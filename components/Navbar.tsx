"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sprout,
  ChevronDown,
  Home,
  BookOpen,
  Pickaxe,
  Utensils,
  Store,
  Briefcase,
  Fish,
  HelpCircle,
  Gamepad2,
  Calendar,
  Award,
  HeartHandshake,
  Users,
  Trees,
} from "lucide-react";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = (category: string) => {
    setActiveDropdown(activeDropdown === category ? null : category);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      className="bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex justify-between items-center text-slate-100 sticky top-0 z-50 shadow-lg"
      ref={dropdownRef}
    >
      <Link
        href="/"
        className="font-bold text-lg text-emerald-400 hover:text-emerald-300 transition flex items-center gap-2"
      >
        <Sprout className="w-6 h-6" />
        <span>HoLV Guide</span>
      </Link>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link
          href="/"
          className="flex items-center gap-1.5 hover:text-emerald-400 transition py-1"
        >
          <Home className="w-4 h-4" />
          <span>Beranda</span>
        </Link>

        {/* Kategori 1: Pertanian & Ekonomi */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("farming")}
            className="flex items-center gap-1 hover:text-emerald-400 transition py-1 focus:outline-none cursor-pointer"
          >
            <span>Pertanian & Ekonomi</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "farming" ? "rotate-180" : ""}`}
            />
          </button>

          {activeDropdown === "farming" && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 flex flex-col z-50">
              <Link
                href="/crops"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" /> Tanaman
              </Link>
              <Link
                href="/cooking"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Utensils className="w-4 h-4 text-emerald-400" /> Resep Masak
              </Link>
              <Link
                href="/shops"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Store className="w-4 h-4 text-emerald-400" /> Toko
              </Link>
              <Link
                href="/jobs"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Briefcase className="w-4 h-4 text-emerald-400" /> Pekerjaan
                Paruh Waktu
              </Link>
              <Link
                href="/fishing"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Fish className="w-4 h-4 text-emerald-400" /> Memancing
              </Link>
            </div>
          )}
        </div>

        {/* Kategori 2: Eksplorasi */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("exploration")}
            className="flex items-center gap-1 hover:text-emerald-400 transition py-1 focus:outline-none cursor-pointer"
          >
            <span>Eksplorasi</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "exploration" ? "rotate-180" : ""}`}
            />
          </button>

          {activeDropdown === "exploration" && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 flex flex-col z-50">
              <Link
                href="/mining"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Pickaxe className="w-4 h-4 text-emerald-400" /> Tambang
                (Mining)
              </Link>
              <Link
                href="/foraging"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Trees className="w-4 h-4 text-emerald-400" /> Hasil Hutan &
                Buah
              </Link>
              <Link
                href="/activities"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Gamepad2 className="w-4 h-4 text-emerald-400" /> Aktivitas &
                Mini Games
              </Link>
              <Link
                href="/tips-faq"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <HelpCircle className="w-4 h-4 text-emerald-400" /> Tips & FAQ
              </Link>
            </div>
          )}
        </div>

        {/* Kategori 3: Cerita & Karakter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("story")}
            className="flex items-center gap-1 hover:text-emerald-400 transition py-1 focus:outline-none cursor-pointer"
          >
            <span>Cerita & Karakter</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "story" ? "rotate-180" : ""}`}
            />
          </button>

          {activeDropdown === "story" && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 flex flex-col z-50">
              <Link
                href="/people"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Users className="w-4 h-4 text-emerald-400" /> Penduduk &
                Kandidat
              </Link>
              <Link
                href="/marriage"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <HeartHandshake className="w-4 h-4 text-emerald-400" />{" "}
                Pernikahan (Marriage)
              </Link>
              <Link
                href="/events"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Calendar className="w-4 h-4 text-emerald-400" /> Events & Mecha
              </Link>
              <Link
                href="/endings"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800/80 text-slate-300 hover:text-emerald-400 text-xs transition"
              >
                <Award className="w-4 h-4 text-emerald-400" /> Panduan Endings
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
