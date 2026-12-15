import { bugsData, miniGamesData } from "@/data/activities";
import { Entry, EntryList, Ledger, PageHeader, Section } from "@/components/kit";

export default function ActivitiesPage() {
  return (
    <div className="space-y-14">
      <PageHeader title="Aktivitas & mini game">
        Daftar serangga yang bisa ditangkap, serta mini game dan event spesial di Leaf Valley.
      </PageHeader>

      <Section title="Serangga">
        <Ledger>
          <thead>
            <tr>
              <th>Serangga</th>
              <th>Kelompok (alat)</th>
              <th>Musim</th>
            </tr>
          </thead>
          <tbody>
            {bugsData.map((bug) => (
              <tr key={bug.name}>
                <td className="nowrap font-semibold">{bug.name}</td>
                <td>{bug.type}</td>
                <td>{bug.season}</td>
              </tr>
            ))}
          </tbody>
        </Ledger>
      </Section>

      <Section title="Mini game dan event spesial">
        <EntryList>
          {miniGamesData.map((game) => (
            <Entry key={game.name} title={game.name}>
              <p>{game.description}</p>
              <p className="text-muted">
                <strong className="font-sans text-[15px] font-bold text-ink">Tips dan hadiah: </strong>
                {game.tips}
              </p>
            </Entry>
          ))}
        </EntryList>
      </Section>
    </div>
  );
}
