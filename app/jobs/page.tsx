import { jobsData } from "@/data/jobs";
import { Briefcase, MapPin, Clock, Coins, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function JobsPage() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Briefcase className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Pekerjaan Paruh Waktu (Part-time Jobs)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Salah satu cara terbaik untuk mengumpulkan uang di awal permainan
          adalah dengan mengambil pekerjaan paruh waktu di berbagai lokasi di
          Leaf Valley.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobsData.map((job, idx) => (
          <Card
            key={idx}
            className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition"
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-lg font-semibold text-slate-100">
                  {job.title}
                </CardTitle>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <Coins className="w-3 h-3" />
                  {job.compensation}
                </span>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    Lokasi:{" "}
                    <strong className="text-slate-200">{job.location}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>
                    Waktu:{" "}
                    <strong className="text-slate-200">{job.time}</strong>
                  </span>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-start gap-2">
                <FileText className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{job.notes}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
