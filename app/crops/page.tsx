import { cropsData } from "@/data/crops";
import { Sprout, TrendingUp } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CropsPage() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Sprout className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Tanaman (Crops)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Daftar lengkap informasi masa tumbuh, harga bibit, harga jual dasar,
          hingga harga jual tertinggi berdasarkan lokasi dan musim di Leaf
          Valley.
        </p>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cropsData.map((crop) => (
          <Card
            key={crop.id}
            className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition"
          >
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl font-semibold text-slate-100">
                  {crop.name}
                </CardTitle>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {crop.season}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Grid Statistik Utama */}
              <div className="grid grid-cols-3 gap-2 text-center text-sm bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase tracking-wider mb-0.5">
                    Pertumbuhan
                  </span>
                  <span className="font-semibold text-slate-200 text-xs">
                    {crop.growthDays}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase tracking-wider mb-0.5">
                    Bibit
                  </span>
                  <span className="font-semibold text-emerald-400 text-xs">
                    {crop.seedPrice}G
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase tracking-wider mb-0.5">
                    Jual Dasar
                  </span>
                  <span className="font-semibold text-slate-200 text-xs">
                    {crop.cropPrice}G
                  </span>
                </div>
              </div>

              {/* Harga Jual Tertinggi */}
              <div className="bg-slate-950/50 border border-slate-800/50 p-3 rounded-xl text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Harga Tertinggi:</span>
                </div>
                <p className="text-slate-300 font-semibold pl-5">
                  {crop.highestSellPrice}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
