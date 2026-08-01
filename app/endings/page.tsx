import Link from "next/link";
import { endingsData } from "@/data/eventsEndings";
import { Award, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function EndingsPage() {
  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-700">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Award className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan 16 Variasi Ending (Endings)
          </h1>
        </div>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Leaf Valley memiliki 16 variasi jalur cerita dan ending berbeda. Klik
          salah satu kartu di bawah ini untuk melihat panduan langkah demi
          langkah secara detail mengenai cara mendapatkan ending tersebut.
        </p>
      </div>

      {/* Grid Endings List with Link */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {endingsData.map((ending) => (
          <Link
            key={ending.id}
            href={`/endings/${ending.id}`}
            className="block group"
          >
            <Card className="bg-slate-900/90 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between h-full overflow-hidden group-hover:border-emerald-500/50 transition-all duration-300 group-hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <CardTitle className="text-base font-semibold text-slate-100 group-hover:text-emerald-300 transition">
                    {ending.title}
                  </CardTitle>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border whitespace-nowrap shrink-0 ${ending.badgeColor}`}
                  >
                    {ending.category}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed pt-3 border-t border-slate-800/80">
                  {ending.description}
                </p>
                <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold pt-1">
                  <span>Lihat Panduan Detail</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
