import { tipsData, faqData } from "@/data/tipsFaq";
import { HelpCircle, Lightbulb, MessageSquareQuote, Route } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TipsFaqPage() {
  return (
    <div className="space-y-12 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <HelpCircle className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Tips, Trik Pro & FAQ
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Kumpulan strategi tingkat lanjut dari para pemain berpengalaman, trik
          rahasia *early-game*, serta jawaban atas pertanyaan umum seputar
          permainan.
        </p>
      </div>

      {/* Pro Tips Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-emerald-400" />
          <span>Pro Tips & Strategi Master</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tipsData.map((tip, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl hover:border-emerald-500/30 transition flex flex-col justify-between"
            >
              <CardHeader className="pb-3">
                <CardTitle className="font-semibold text-slate-100 text-base flex items-center gap-2">
                  <Route className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{tip.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {tip.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
          <MessageSquareQuote className="w-5 h-5 text-emerald-400" />
          <span>Frequently Asked Questions (FAQ)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqData.map((faq, idx) => (
            <Card
              key={idx}
              className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg rounded-2xl flex flex-col justify-between"
            >
              <CardHeader className="pb-3">
                <CardTitle className="font-semibold text-emerald-400 text-sm">
                  Q: {faq.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                  A: {faq.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
