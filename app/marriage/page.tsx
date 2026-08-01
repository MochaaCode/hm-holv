import { marriageRequirements } from "@/data/marriage";
import { HeartHandshake, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MarriagePage() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <div className="flex items-center gap-2 text-rose-400 mb-2">
          <HeartHandshake className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Pernikahan (Marriage)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Fitur pernikahan adalah salah satu keunggulan utama *Hero of Leaf
          Valley* dibandingkan *Save the Homeland*. Terdapat total 6
          gadis regular plus 2 karakter spesial (*Alice* dan *Harvest Goddess*)
          yang bisa dinikahi.
        </p>
      </div>

      <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl rounded-3xl p-2">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-rose-400">
            Syarat Mutlak Pernikahan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {marriageRequirements.map((req, idx) => (
              <Card
                key={idx}
                className="bg-slate-950 border-slate-800 text-slate-100 shadow-lg rounded-2xl flex items-start gap-3 p-5"
              >
                <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-100 text-sm mb-1">
                    {req.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {req.detail}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
