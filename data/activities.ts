export interface BugItem {
  name: string;
  type: string;
  season: string;
}

export interface MiniGameItem {
  name: string;
  description: string;
  tips: string;
}

export const bugsData: BugItem[] = [
  { name: "Cabbage Butterfly", type: "Group B (Net)", season: "Spring-Fall" },
  {
    name: "Golden ringed dragonfly",
    type: "Group B (Net)",
    season: "Summer, Fall",
  },
  {
    name: "Horned Beetle",
    type: "Group A (Hammer)",
    season: "Summer",
  },
  {
    name: "Hairy caterpillar",
    type: "Group A (Hammer)",
    season: "All seasons",
  },
];

export const miniGamesData: MiniGameItem[] = [
  {
    name: "Horse Race (Pacuan Kuda)",
    description:
      "Kompetisi berkuda setiap musim dengan 3 kategori: Short, Long, dan Obstacle race.",
    tips: "Hadiah meliputi Mineral Crystal Maker, Special Fishing Bait Maker, dan Crop Synthesizer Machine.",
  },
  {
    name: "Mecha Crow",
    description:
      "Event otomatis pada 2 Winter Tahun 1 di area Flower/Item shop.",
    tips: "Panen tanaman yang ditandai lampu merah sebelum burung mekanik memakannya.",
  },
  {
    name: "Mecha Mole",
    description:
      "Event otomatis pada 20 Winter Tahun 1 saat memasuki tambang.",
    tips: "Pukul tikus tanah mekanik dengan palu saat muncul debu putih di sekitarnya.",
  },
  {
    name: "Mecha Fish",
    description:
      "Event pada 14 Summer Tahun 2 saat memasuki area Maple Lake.",
    tips: "Tangkap 3 ikan dalam batas waktu yang ditentukan.",
  },
];
