import Link from "next/link";
import { NAV_GROUPS } from "@/lib/nav";
import { Ledger, Section } from "@/components/Kit";
import { endingsData, mechaEventsData } from "@/data/eventsEndings";
import { cropsData } from "@/data/crops";
import { recipesData } from "@/data/cooking";
import { shopsData } from "@/data/shops";
import { jobsData } from "@/data/jobs";
import { fishingSpotsData } from "@/data/fishing";
import { miningRoomsData } from "@/data/mining";
import { foragingBySeasonData } from "@/data/foraging";
import { bugsData, miniGamesData } from "@/data/activities";
import { faqData, tipsData } from "@/data/tipsFaq";
import { bachelorettesData, villagersData } from "@/data/people";
import { marriageRequirements } from "@/data/marriage";

type SeasonId = "spring" | "summer" | "fall" | "winter";

const SEASON_LABEL: Record<SeasonId, string> = {
  spring: "Spring",
  summer: "Summer",
  fall: "Fall",
  winter: "Winter",
};

const ID_FROM_INDONESIAN: Record<string, SeasonId> = {
  Semi: "spring",
  Panas: "summer",
  Gugur: "fall",
  Dingin: "winter",
};

const ORDER: SeasonId[] = ["spring", "summer", "fall", "winter"];

// "Musim Dingin 2, Tahun 1" menjadi { season: "winter", day: 2, year: 1 }
function parseWhen(time: string) {
  const season = time.match(/Musim (Semi|Panas|Gugur|Dingin) (\d+)/);
  const year = time.match(/Tahun (\d)/);
  if (!season || !year) return null;
  return { season: ID_FROM_INDONESIAN[season[1]], day: Number(season[2]), year: Number(year[1]) };
}

const mecha = mechaEventsData.flatMap((event) => {
  const when = parseWhen(event.time);
  return when ? [{ title: event.title, ...when }] : [];
});

const calendar = [1, 2].flatMap((year) =>
  ORDER.map((season) => ({
    year,
    season,
    events: mecha
      .filter((event) => event.year === year && event.season === season)
      .sort((a, b) => a.day - b.day),
  })),
);

const counts: Record<string, string> = {
  "/crops": `${cropsData.length} tanaman`,
  "/cooking": `${recipesData.length} resep`,
  "/shops": `${shopsData.length} toko`,
  "/jobs": `${jobsData.length} pekerjaan`,
  "/fishing": `${fishingSpotsData.length} spot`,
  "/mining": `${miningRoomsData.length} ruangan`,
  "/foraging": `${Object.keys(foragingBySeasonData).length} musim`,
  "/activities": `${bugsData.length + miniGamesData.length} entri`,
  "/tips-faq": `${tipsData.length + faqData.length} entri`,
  "/people": `${bachelorettesData.length + villagersData.length} karakter`,
  "/marriage": `${marriageRequirements.length} syarat`,
  "/events": `${mechaEventsData.length} Mecha Event`,
  "/endings": `${endingsData.length} ending`,
};

const controls: [string, string][] = [
  ["Lingkaran (◯)", "Membatalkan aksi, meletakkan item, atau menyimpan objek ke tas."],
  ["Kotak (□)", "Mengayunkan peralatan: cangkul, penyiram, palu, atau sabit."],
  ["Silang (✕)", "Konfirmasi dialog, mengambil item dari tanah, atau berbicara dengan penduduk."],
  ["Start", "Membuka menu utama: tas, ringkasan keuangan, peta, dan daftar quest."],
];

const sources = [
  {
    name: "Clara Andari (clara_lin)",
    note: "Panduan utama di GameFAQs",
    href: "https://gamefaqs.gamespot.com/psp/955342-harvest-moon-hero-of-leaf-valley/faqs/59752",
  },
  {
    name: "Qih•MKze",
    note: "Event Mecha, karakter, dan Harvest Goddess",
    href: "https://youtube.com/playlist?list=PLbS2MaD4DCb7-6eMcS5g3ZoFzLBdoUzmk&si=L3Zxag3-My3YbYS8",
  },
  {
    name: "Songko epic",
    note: "Rute pernikahan dan fitur Tahun 3",
    href: "https://youtu.be/Wu50dNygolc?si=fRFLr9FtzKrMnEbj",
  },
  {
    name: "Harsyah Tegar Ramadhan",
    note: "16 event utama",
    href: "https://youtube.com/playlist?list=PLAAjnPSd_ypsbpzTaitu4Ee10xPK32yLO&si=a5rQiPLe_1lu00WA",
  },
  {
    name: "Ginza Yunus",
    note: "12 strategi tahun pertama",
    href: "https://youtu.be/jwRYSf076WA?si=Zlq4veUnv3SVU-DL",
  },
];

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="home-hero max-w-3xl">
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Dua tahun untuk menyelamatkan Leaf Valley
        </h1>
        <p className="mt-6 max-w-[40rem] font-serif text-xl leading-relaxed text-muted">
          Kakekmu mewariskan sebuah lembah yang akan diratakan menjadi taman hiburan Funland.
          Kumpulkan 50.000 G sebelum Winter 30 di Tahun 2, atau tempuh salah satu dari{" "}
          {endingsData.length} ending lain.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/endings" className="btn btn-solid">
            Lihat {endingsData.length} ending
          </Link>
          <Link href="/tips-faq" className="btn btn-line">
            Buka tips dan FAQ
          </Link>
        </div>
      </section>

      <Section
        title="Kalender dua tahun"
        note="Hanya Mecha Event. Event tetap lainnya ada di halaman Event."
      >
        <ol className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-4 lg:grid-cols-8">
          {calendar.map((cell) => {
            const isLast = cell.year === 2 && cell.season === "winter";
            return (
              <li
                key={`${cell.year}-${cell.season}`}
                className="min-h-32 border-b border-r border-line border-t-4 p-3"
                style={{ borderTopColor: `var(--sw-${cell.season})` }}
              >
                <p className="flex items-baseline justify-between gap-2">
                  <span className="font-bold">{SEASON_LABEL[cell.season]}</span>
                  <span className="text-sm text-muted">Tahun {cell.year}</span>
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-snug">
                  {cell.events.map((event) => (
                    <li key={event.title} className="flex gap-2">
                      <span className="w-5 shrink-0 text-right font-bold tabular-nums">
                        {event.day}
                      </span>
                      <span>{event.title}</span>
                    </li>
                  ))}
                  {isLast ? (
                    <li className="flex gap-2 font-bold text-warn">
                      <span className="w-5 shrink-0 text-right tabular-nums">30</span>
                      <span>Batas waktu 50.000 G</span>
                    </li>
                  ) : null}
                </ul>
              </li>
            );
          })}
        </ol>
        <p className="font-serif text-[17px] leading-relaxed text-muted">
          Mecha Event pertama baru muncul di Winter Tahun 1. Tiga musim sebelumnya adalah waktu
          untuk membangun uang dan kedekatan dengan penduduk.
        </p>
      </Section>

      <Section title="Isi panduan">
        <div className="grid gap-10 md:grid-cols-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-lg font-bold">{group.title}</h3>
              <ul className="divide-y divide-line border-y border-line">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block px-1 py-3 hover:bg-accent-soft">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold">{item.label}</span>
                        <span className="text-sm tabular-nums text-muted">
                          {counts[item.href]}
                        </span>
                      </span>
                      <span className="mt-0.5 block font-serif text-[15px] leading-snug text-muted">
                        {item.blurb}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Kontrol dasar (PSP)">
        <Ledger>
          <thead>
            <tr>
              <th>Tombol</th>
              <th>Fungsi</th>
            </tr>
          </thead>
          <tbody>
            {controls.map(([button, use]) => (
              <tr key={button}>
                <td className="nowrap font-semibold">{button}</td>
                <td className="font-serif text-[17px]">{use}</td>
              </tr>
            ))}
          </tbody>
        </Ledger>
      </Section>

      <Section title="Sumber">
        <p className="max-w-[40rem] font-serif text-[17px] leading-relaxed text-muted">
          Situs ini adalah catatan pribadi yang menyusun ulang panduan komunitas supaya lebih
          mudah dicari saat bermain. Terima kasih kepada para penulis berikut.
        </p>
        <ul className="divide-y divide-line border-y border-line">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-wrap items-baseline justify-between gap-x-6 px-1 py-3 hover:bg-accent-soft"
              >
                <span className="font-semibold text-accent-ink underline underline-offset-4">
                  {source.name}
                </span>
                <span className="font-serif text-[15px] text-muted">{source.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
