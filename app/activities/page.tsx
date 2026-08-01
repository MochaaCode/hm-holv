import { bugsData, miniGamesData } from "@/data/activities";
import { Gamepad2, Bug, Trophy } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ActivitiesPage() {
  return (
    <div className="space-y-12 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Gamepad2 className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Aktivitas & Mini Games
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Panduan menangkap serangga serta daftar mini games dan event spesial
          yang ada di Leaf Valley.
        </p>
      </div>

      {/* Bug Catching Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Bug className="w-5 h-5 text-emerald-400" />
          <span>Penangkapan Serangga (Bug Catching)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {bugsData.map((bug, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-100">
                  {bug.name}
                </CardTitle>
                <p className="text-xs text-emerald-400 font-medium">
                  {bug.type}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400">Musim: {bug.season}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mini Games Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-emerald-400" />
          <span>Mini Games & Event Spesial</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {miniGamesData.map((game, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl flex flex-col justify-between"
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-slate-100">
                  {game.name}
                </CardTitle>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">
                  {game.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-emerald-400">
                  <span className="font-semibold block text-slate-500 text-[10px] uppercase mb-0.5">
                    Tips / Hadiah:
                  </span>
                  <span>{game.tips}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
