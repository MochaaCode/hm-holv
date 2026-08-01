export interface FishingSpot {
  name: string;
  description: string;
}

export interface FishItem {
  name: string;
  price: number;
  locationSeason: string;
}

export const fishingSpotsData: FishingSpot[] = [
  {
    name: "Crystal Bay (Chiffon Coast)",
    description:
      "Area pantai di sebelah kiri peta, tempat ideal untuk memancing ikan laut dan mengumpulkan kerang.",
  },
  {
    name: "Mallard Lake (Maple Lake)",
    description:
      "Danau yang terletak di antara H.G. Spring dan area Bar/Cafe.",
  },
  {
    name: "Harvest Goddess Spring",
    description:
      "Spot tersembunyi di balik batu besar. Membutuhkan 10 Fish Prints dari Ponta agar batu disingkirkan.",
  },
  {
    name: "Underground Lake",
    description:
      "Danau bawah tanah di dalam tambang. Waktu di sini tetap berjalan, membutuhkan 20 Fish Prints untuk dibuka.",
  },
];

export const sampleFishData: FishItem[] = [
  {
    name: "Char",
    price: 40,
    locationSeason: "H.G. Spring / Fall, Winter",
  },
  {
    name: "Sakura Salmon",
    price: 60,
    locationSeason: "Underground Lake / Fall, Winter",
  },
  {
    name: "Sardine",
    price: 40,
    locationSeason: "Crystal Bay / All seasons",
  },
  {
    name: "Blackbass",
    price: 70,
    locationSeason: "Underground Lake / All seasons",
  },
  {
    name: "Swordfish",
    price: 150,
    locationSeason: "Crystal Bay & Underground Lake / Spring, Summer",
  },
  {
    name: "Dolphin Fish",
    price: 140,
    locationSeason: "Underground Lake / Summer",
  },
];
