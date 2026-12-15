import Link from "next/link";
import { endingsData } from "@/data/eventsEndings";
import { PageHeader, Tag } from "@/components/kit";

export default function EndingsPage() {
  return (
    <div className="space-y-10">
      <PageHeader title={`${endingsData.length} ending`}>
        Leaf Valley punya {endingsData.length} jalur cerita. Pilih satu untuk melihat syarat dan
        langkah demi langkah untuk mencapainya.
      </PageHeader>

      <ul className="divide-y divide-line border-y border-line">
        {endingsData.map((ending) => (
          <li key={ending.id}>
            <Link
              href={`/endings/${ending.id}`}
              className="grid gap-x-10 gap-y-2 px-1 py-5 hover:bg-accent-soft md:grid-cols-[16rem_minmax(0,1fr)]"
            >
              <span className="space-y-2">
                <span className="block text-lg font-bold leading-snug">{ending.title}</span>
                <Tag>{ending.category}</Tag>
              </span>
              <span className="font-serif text-[17px] leading-relaxed text-muted">
                {ending.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
