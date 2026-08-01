"use client";

import Link from "next/link";
import { EndingItem } from "@/data/eventsEndings";
import {
  Award,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  MapPin,
  Calendar,
  AlertTriangle,
  Image as ImageIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";

interface Props {
  ending: EndingItem;
}

export default function EndingDetailView({ ending }: Props) {
  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-500 max-w-4xl mx-auto">
      {/* Tombol Kembali */}
      <div>
        <Link
          href="/endings"
          className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition shadow"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Ending</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full border ${ending.badgeColor}`}
          >
            Kategori: {ending.category}
          </span>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
            <Award className="w-4 h-4" />
            <span>ID: {ending.id}</span>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          {ending.title}
        </h1>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
          {ending.description}
        </p>
      </div>

      {/* Syarat Utama (Requirements) */}
      <Card className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Syarat Mutlak (Requirements)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2.5">
            {ending.requirements.map((req, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 bg-slate-950 p-3.5 rounded-xl border border-slate-800/80"
              >
                <span className="text-emerald-400 font-bold shrink-0">✓</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Tahapan Milestone Walkthrough */}
      <Card className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-amber-400 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>Tahapan & Panduan Event (Milestone Walkthrough)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {ending.milestones.map((m) => (
              <div
                key={m.step}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800/90 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-900">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold">
                      {m.step}
                    </span>
                    <h3 className="font-semibold text-white text-base">
                      {m.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-emerald-400 border border-slate-800 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {m.timeWindow}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />{" "}
                      {m.location}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="md:col-span-2 space-y-3">
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      {m.description}
                    </p>

                    {m.warning && (
                      <div className="flex items-start gap-2 bg-red-950/40 p-3 rounded-xl border border-red-500/30 text-xs text-red-300">
                        <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Catatan Penting / Pitfall:</strong>{" "}
                          {m.warning}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Slot Screenshot dengan Event Handler onError yang aman di Client Component */}
                  <div className="relative h-32 w-full bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center overflow-hidden group">
                    <Image
                      src={m.imagePlaceholder}
                      alt={m.title}
                      width={128}
                      height={128}
                      className="object-cover group-hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 text-slate-400 text-[11px] gap-1 pointer-events-none p-2 text-center">
                      <ImageIcon className="w-4 h-4 text-amber-400/80" />
                      <span>[ Screenshot Event ]</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips Strategi Pro */}
      <Card className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-teal-400 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-teal-400" />
            <span>Tips Strategi Master</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs md:text-sm text-slate-300 leading-relaxed border-l-4 border-l-teal-500">
            {ending.tips}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
