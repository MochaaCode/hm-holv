import { shopsData } from "@/data/shops";
import { Entry, EntryList, Facts, PageHeader } from "@/components/kit";

export default function ShopsPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Toko">
        Ada {shopsData.length} toko di Leaf Valley, masing-masing dengan jam buka dan hari libur
        sendiri. Cek jadwalnya sebelum berjalan jauh.
      </PageHeader>

      <EntryList>
        {shopsData.map((shop) => (
          <Entry
            key={shop.name}
            title={shop.name}
            aside={<p className="text-sm text-muted">Versi JP: {shop.jpName}</p>}
          >
            <Facts
              items={[
                ["Buka", shop.open],
                ["Libur", shop.closed],
              ]}
            />
            <p>{shop.description}</p>
          </Entry>
        ))}
      </EntryList>
    </div>
  );
}
