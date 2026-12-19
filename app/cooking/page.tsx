"use client";

import { useState } from "react";
import { recipesData, type Recipe } from "@/data/cooking";
import { Ledger, PageHeader } from "@/components/Kit";
import { Pagination, usePagination } from "@/components/Pagination";

type Utensil = Recipe["utensil"];

// Urutan mengikuti progres game: Pot & Frying Pan tersedia duluan.
const UTENSILS: { id: Utensil; label: string }[] = [
  { id: "Pot", label: "Pot" },
  { id: "Frying Pan", label: "Pan" },
  { id: "Oven", label: "Oven" },
  { id: "Mixer", label: "Mixer" },
];

export default function CookingPage() {
  const [utensil, setUtensil] = useState<Utensil>("Pot");
  const rows = recipesData.filter((recipe) => recipe.utensil === utensil);
  const pager = usePagination(rows);
  const activeLabel = UTENSILS.find((item) => item.id === utensil)?.label ?? utensil;

  return (
    <div className="space-y-10">
      <PageHeader title="Resep masak">
        Memasak baru bisa dilakukan setelah rumah ditingkatkan dengan dapur dan kamar mandi. Alat
        dapur awal adalah Frying Pan (S) dan Pot (S).
      </PageHeader>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-muted">Mau masak pakai alat apa?</p>
        <div role="group" aria-label="Pilih alat masak" className="filter-tabs">
          {UTENSILS.map((item) => {
            const count = recipesData.filter((recipe) => recipe.utensil === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                className="filter-tab"
                aria-pressed={utensil === item.id}
                onClick={() => {
                  setUtensil(item.id);
                  pager.reset();
                }}
              >
                {item.label}
                <span className="filter-tab__count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <Ledger>
          <caption className="sr-only">Resep yang dimasak dengan {activeLabel}</caption>
          <thead>
            <tr>
              <th>Resep</th>
              <th>Bahan</th>
              <th className="num">Harga jual</th>
            </tr>
          </thead>
          <tbody>
            {pager.pageItems.map((recipe) => (
              <tr key={recipe.name}>
                <td className="nowrap font-semibold">{recipe.name}</td>
                <td className="wide font-serif text-[17px]">{recipe.ingredients}</td>
                <td className="num">{recipe.price} G</td>
              </tr>
            ))}
          </tbody>
        </Ledger>
        <Pagination
          page={pager.page}
          totalPages={pager.totalPages}
          from={pager.from}
          to={pager.to}
          total={pager.total}
          onChange={pager.setPage}
        />
      </div>
    </div>
  );
}
