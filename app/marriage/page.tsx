import { marriageRequirements } from "@/data/marriage";
import { Entry, EntryList, PageHeader } from "@/components/kit";

export default function MarriagePage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Pernikahan">
        Pernikahan adalah keunggulan utama <em>Hero of Leaf Valley</em> dibanding{" "}
        <em>Save the Homeland</em>. Ada 6 gadis reguler, ditambah 2 karakter spesial: Alice dan
        Harvest Goddess.
      </PageHeader>

      <EntryList>
        {marriageRequirements.map((req) => (
          <Entry key={req.title} title={req.title}>
            <p>{req.detail}</p>
          </Entry>
        ))}
      </EntryList>
    </div>
  );
}
