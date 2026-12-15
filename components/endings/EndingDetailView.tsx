import Link from "next/link";
import type { EndingItem } from "@/data/eventsEndings";
import { Callout, Facts, PageHeader, Section, Tag } from "@/components/kit";
import GameImage from "@/components/GameImage";

export default function EndingDetailView({ ending }: { ending: EndingItem }) {
  return (
    <div className="space-y-12">
      <Link
        href="/endings"
        className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4"
      >
        Semua ending
      </Link>

      <PageHeader title={ending.title} meta={<Tag tone="accent">{ending.category}</Tag>}>
        {ending.description}
      </PageHeader>

      <Section title="Syarat mutlak">
        <ul className="max-w-[40rem] space-y-3 font-serif text-[17px] leading-relaxed">
          {ending.requirements.map((req) => (
            <li key={req} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Langkah demi langkah">
        <ol className="border-l-2 border-line">
          {ending.milestones.map((m) => (
            <li key={m.step} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-[17px] top-0 grid size-8 place-items-center rounded-full bg-ink text-sm font-bold text-paper">
                {m.step}
              </span>
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem]">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold leading-snug">{m.title}</h3>
                  <Facts
                    items={[
                      ["Waktu", m.timeWindow],
                      ["Lokasi", m.location],
                    ]}
                  />
                  <p className="font-serif text-[17px] leading-relaxed">{m.description}</p>
                  {m.warning ? <Callout>{m.warning}</Callout> : null}
                </div>
                <GameImage
                  src={m.imagePlaceholder}
                  alt={`Screenshot: ${m.title}`}
                  label="Screenshot belum ditambahkan"
                  sizes="(min-width: 768px) 240px, 100vw"
                  className="aspect-video w-full self-start rounded-sm"
                />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Tips">
        <p className="max-w-[40rem] border-l-4 border-accent pl-5 font-serif text-[17px] leading-relaxed">
          {ending.tips}
        </p>
      </Section>
    </div>
  );
}
