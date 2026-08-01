import {
  mechaEventsData,
  fixedEventsYear1,
  fixedEventsYear2,
  fixedEventsYear3,
} from "@/data/eventsEndings";
import { Calendar, Bot, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function EventsPage() {
  return (
    <div className="space-y-12 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Calendar className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Events & Alur Cerita
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Berisi daftar *Fixed Events* terjadwal dari Tahun 1 hingga Tahun 3
          serta rangkaian *Mecha Events* krusial yang menentukan akhir cerita
          dan masa depan Leaf Valley.
        </p>
      </div>

      {/* Mecha Events Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-amber-400 flex items-center gap-2">
          <Bot className="w-5 h-5 text-amber-400" />
          <span>Mecha Events (Alur Utama Cerita)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mechaEventsData.map((event) => (
            <Card
              key={event.step}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl flex flex-col justify-between"
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-base font-semibold text-slate-100">
                    {event.title}
                  </CardTitle>
                  <span className="text-xs font-bold px-4 py-0.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Step {event.step}
                  </span>
                </div>
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {event.time} ({event.location})
                  </span>
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300 pt-2 border-t border-slate-800">
                  {event.note}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Fixed Events Year 1 Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <span>Fixed Events (Tahun Pertama)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fixedEventsYear1.map((ev, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-xl"
            >
              <CardHeader className="py-4">
                <span className="text-xs font-bold text-emerald-400 block mb-1">
                  {ev.time}
                </span>
                <p className="text-xs text-slate-300">{ev.description}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Fixed Events Year 2 Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <span>Fixed Events (Tahun Kedua)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fixedEventsYear2.map((ev, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-xl"
            >
              <CardHeader className="py-4">
                <span className="text-xs font-bold text-emerald-400 block mb-1">
                  {ev.time}
                </span>
                <p className="text-xs text-slate-300">{ev.description}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Fixed Events Year 3 Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <span>Fixed Events (Tahun Ketiga)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fixedEventsYear3.map((ev, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-xl"
            >
              <CardHeader className="py-4">
                <span className="text-xs font-bold text-emerald-400 block mb-1">
                  {ev.time}
                </span>
                <p className="text-xs text-slate-300">{ev.description}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
