import { fishingSpotsData, sampleFishData } from "@/data/fishing";
import { Fish, MapPin, Waves } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function FishingPage() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Fish className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Memancing & Spot (Fishing)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Mancing adalah salah satu sumber penghasilan terbaik di awal game.
          Kamu bisa membeli Joran Pancing seharga 600G di Louis&apos; Item Shop
          dan berinteraksi dengan karakter unik bernama Ponta untuk mengoleksi
          *Fish Prints*.
        </p>
      </div>

      {/* Spots Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-400" />
          <span>Spot Memancing Utama</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fishingSpotsData.map((spot, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl hover:border-emerald-500/40 transition"
            >
              <CardHeader className="pb-2">
                <CardTitle className="font-semibold text-slate-100 text-base flex items-center gap-2">
                  <Waves className="w-4 h-4 text-emerald-400" />
                  {spot.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {spot.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Fish Sample Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Fish className="w-5 h-5 text-emerald-400" />
          <span>Daftar Sampel Ikan Populer</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sampleFishData.map((fish, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition"
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <CardTitle className="font-semibold text-slate-100 text-base">
                    {fish.name}
                  </CardTitle>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {fish.price}G
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400 pt-3 border-t border-slate-800/80">
                  Lokasi/Musim:{" "}
                  <strong className="text-slate-200">
                    {fish.locationSeason}
                  </strong>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
