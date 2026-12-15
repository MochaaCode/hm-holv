import { recipesData } from "@/data/cooking";
import { Ledger, PageHeader } from "@/components/Kit";

export default function CookingPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Resep masak">
        Memasak baru bisa dilakukan setelah rumah ditingkatkan dengan dapur dan kamar mandi. Alat
        dapur awal adalah Frying Pan (S) dan Pot (S).
      </PageHeader>

      <Ledger>
        <thead>
          <tr>
            <th>Resep</th>
            <th>Alat</th>
            <th>Bahan</th>
            <th className="num">Harga jual</th>
          </tr>
        </thead>
        <tbody>
          {recipesData.map((recipe) => (
            <tr key={recipe.name}>
              <td className="nowrap font-semibold">{recipe.name}</td>
              <td className="nowrap">{recipe.utensil}</td>
              <td className="wide font-serif text-[17px]">{recipe.ingredients}</td>
              <td className="num">{recipe.price} G</td>
            </tr>
          ))}
        </tbody>
      </Ledger>
    </div>
  );
}
