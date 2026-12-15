"use client";

import { useState } from "react";
import { bachelorettesData, villagersData, type CharacterInfo } from "@/data/people";
import { Facts, PageHeader, Section, Tag } from "@/components/Kit";
import GameImage from "@/components/GameImage";
import Modal from "@/components/Modal";

function Portrait({
  person,
  onOpen,
}: {
  person: CharacterInfo;
  onOpen: (person: CharacterInfo) => void;
}) {
  return (
    <button type="button" onClick={() => onOpen(person)} className="group block w-full text-left">
      <GameImage
        key={person.image}
        src={person.image}
        alt=""
        label={person.name}
        sizes="(min-width: 1024px) 200px, 45vw"
        className="aspect-[3/4] w-full rounded-sm"
      />
      <span className="mt-2 block font-bold leading-tight group-hover:text-accent-ink group-hover:underline">
        {person.name}
      </span>
      <span className="block text-sm text-muted">{person.birthday}</span>
    </button>
  );
}

export default function PeoplePage() {
  const [selected, setSelected] = useState<CharacterInfo | null>(null);

  return (
    <div className="space-y-14">
      <PageHeader title="Penduduk & kandidat">
        Ulang tahun, hadiah, dan profil seluruh penduduk Leaf Valley. Pilih seseorang untuk
        melihat ilustrasi penuh dan daftar hadiahnya.
      </PageHeader>

      <Section title="Kandidat pernikahan" note={`${bachelorettesData.length} karakter`}>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {bachelorettesData.map((person) => (
            <Portrait key={person.id} person={person} onOpen={setSelected} />
          ))}
        </div>
      </Section>

      <Section title="Penduduk dan kurcaci" note={`${villagersData.length} karakter`}>
        <div className="grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-6">
          {villagersData.map((person) => (
            <Portrait key={person.id} person={person} onOpen={setSelected} />
          ))}
        </div>
      </Section>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name ?? "Detail karakter"}
      >
        {selected ? (
          <div className="grid gap-6 md:grid-cols-[16rem_minmax(0,1fr)]">
            <GameImage
              key={selected.image}
              src={selected.image}
              alt={`Ilustrasi ${selected.name}`}
              label={selected.name}
              contain
              sizes="(min-width: 768px) 256px, 90vw"
              className="aspect-[3/4] w-full rounded-sm"
            />
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="accent">{selected.category}</Tag>
                <span className="text-sm text-muted">Nama JP: {selected.jpName}</span>
              </div>
              <p className="font-serif text-[17px] leading-relaxed">{selected.description}</p>
              <Facts
                items={[
                  ["Ulang tahun", selected.birthday],
                  ["Tinggi / berat", `${selected.height} / ${selected.weight}`],
                  ["Favorit", selected.favorite],
                  ["Disukai", selected.likes],
                  ["Tidak disukai", selected.dislikes],
                  ["Hadiah awal", selected.gift],
                ]}
              />
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
