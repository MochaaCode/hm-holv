import { recipesData } from "@/data/cooking";
import { Utensils, ChefHat } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CookingPage() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 mb-2">
          <Utensils className="w-6 h-6" />
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Panduan Memasak & Resep (Cooking)
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Memasak dapat dilakukan setelah kamu meningkatkan rumah dan
          menambahkan dapur serta kamar mandi. Alat dapur dasar dimulai
          dengan Frying Pan (S) dan Pot (S).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipesData.map((recipe, idx) => (
          <Card
            key={idx}
            className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition"
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-semibold text-slate-100">
                  {recipe.name}
                </CardTitle>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {recipe.price}G
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
                <ChefHat className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  Alat:{" "}
                  <strong className="text-slate-200">{recipe.utensil}</strong>
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                <span className="block text-slate-500 text-[10px] uppercase tracking-wider mb-1">
                  Bahan-bahan:
                </span>
                <span className="font-medium">{recipe.ingredients}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
