import { fishingSpotsData, sampleFishData } from "@/data/fishing";
import { Entry, EntryList, Ledger, PageHeader, Section } from "@/components/Kit";

export default function FishingPage() {
  return (
    <div className="space-y-14">
      <PageHeader title="Memancing">
        Salah satu sumber uang terbaik di awal permainan. Joran dijual 600 G di Louis&apos; Item
        Shop, dan Ponta menukar Fish Prints untuk membuka spot baru.
      </PageHeader>

      <Section title="Spot memancing">
        <EntryList>
          {fishingSpotsData.map((spot) => (
            <Entry key={spot.name} title={spot.name}>
              <p>{spot.description}</p>
            </Entry>
          ))}
        </EntryList>
      </Section>

      <Section title="Ikan populer">
        <Ledger>
          <thead>
            <tr>
              <th>Ikan</th>
              <th className="num">Harga</th>
              <th>Lokasi dan musim</th>
            </tr>
          </thead>
          <tbody>
            {sampleFishData.map((fish) => (
              <tr key={fish.name}>
                <td className="nowrap font-semibold">{fish.name}</td>
                <td className="num">{fish.price} G</td>
                <td>{fish.locationSeason}</td>
              </tr>
            ))}
          </tbody>
        </Ledger>
      </Section>
    </div>
  );
}
