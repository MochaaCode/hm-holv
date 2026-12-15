import {
  mechaEventsData,
  fixedEventsYear1,
  fixedEventsYear2,
  fixedEventsYear3,
} from "@/data/eventsEndings";
import { Ledger, PageHeader, Section } from "@/components/Kit";

const fixedByYear = [
  { title: "Event tetap Tahun 1", rows: fixedEventsYear1 },
  { title: "Event tetap Tahun 2", rows: fixedEventsYear2 },
  { title: "Event tetap Tahun 3", rows: fixedEventsYear3 },
];

export default function EventsPage() {
  return (
    <div className="space-y-14">
      <PageHeader title="Event & Mecha">
        Jadwal event tetap dari Tahun 1 sampai Tahun 3, dan rantai Mecha Event yang menentukan
        akhir cerita Leaf Valley.
      </PageHeader>

      <Section title="Rantai Mecha Event" note="Urutannya harus dilalui berurutan">
        <ol className="divide-y divide-line border-y border-line">
          {mechaEventsData.map((event) => (
            <li
              key={event.step}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 py-5 md:grid-cols-[3.5rem_16rem_minmax(0,1fr)] md:gap-x-8"
            >
              <span className="text-3xl font-extrabold leading-none text-accent-ink">
                {event.step}
              </span>
              <div className="md:contents">
                <div>
                  <h3 className="text-lg font-bold leading-snug">{event.title}</h3>
                  <p className="mt-1 text-[15px] text-muted">
                    {event.time}, {event.location}
                  </p>
                </div>
                <p className="mt-2 font-serif text-[17px] leading-relaxed md:mt-0">
                  {event.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {fixedByYear.map((year) => (
        <Section key={year.title} title={year.title}>
          <Ledger>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Kejadian</th>
              </tr>
            </thead>
            <tbody>
              {year.rows.map((row) => (
                <tr key={`${row.time}-${row.description}`}>
                  <td className="nowrap font-semibold">{row.time}</td>
                  <td className="wide font-serif text-[17px]">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </Ledger>
        </Section>
      ))}
    </div>
  );
}
