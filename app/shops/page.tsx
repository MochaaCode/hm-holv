import { shopsData } from "@/data/shops";
import { Store, Clock, CalendarX } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ShopsPage() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Store className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Toko & Jam Operasional (Shops)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Terdapat total 7 toko utama di Leaf Valley yang memiliki jam buka dan
          hari libur masing-masing. Pastikan mengecek jadwal sebelum berkunjung!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shopsData.map((shop, idx) => (
          <Card
            key={idx}
            className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition"
          >
            <CardHeader className="pb-3">
              <div className="mb-1">
                <CardTitle className="text-lg font-semibold text-slate-100">
                  {shop.name}
                </CardTitle>
                <span className="text-xs text-slate-500 italic">
                  Versi JP: {shop.jpName}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">
                {shop.description}
              </p>
            </CardHeader>

            <CardContent>
              <div className="space-y-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    Buka:{" "}
                    <strong className="text-slate-200">{shop.open}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CalendarX className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>
                    Libur:{" "}
                    <strong className="text-slate-200">{shop.closed}</strong>
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
