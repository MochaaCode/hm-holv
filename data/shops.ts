export interface ShopInfo {
  name: string;
  jpName: string;
  open: string;
  closed: string;
  description: string;
}

export const shopsData: ShopInfo[] = [
  {
    name: "Moon Garden Pub",
    jpName: "Moon Garden Bar",
    open: "6 PM - 0 AM",
    closed: "Monday",
    description:
      "Buka pada malam hari setelah kafe tutup, menjual berbagai hidangan masakan dan minuman untuk memulihkan stamina.",
  },
  {
    name: "Sunny Garden Cafe",
    jpName: "Sun Garden Cafe",
    open: "0 PM - 5 PM",
    closed: "Monday",
    description:
      "Tempat berkumpul siang hari di mana Katie bekerja, menjual berbagai camilan ringan.",
  },
  {
    name: "Starling Ranch",
    jpName: "Brownie Ranch",
    open: "8 AM - 6 PM",
    closed: "Tuesday",
    description:
      "Satu-satunya tempat untuk membeli hewan ternak, pakan, dan obat hewan.",
  },
  {
    name: "Lyla's Flower Shop",
    jpName: "Lyla's Flower Shop",
    open: "9 AM - 5 PM",
    closed: "Sunday",
    description:
      "Menjual berbagai jenis bunga serta bibit tanaman pertanian.",
  },
  {
    name: "Louis' Item Shop",
    jpName: "Rune's Tool Shop",
    open: "10 AM - 6 PM",
    closed: "Wednesday and Saturday",
    description:
      "Tempat membeli alat-alat berkebun, joran pancing, dan melakukan *upgrade* peralatan.",
  },
  {
    name: "Ronald's Grocery Store",
    jpName: "Food Store",
    open: "8 AM - 6 PM",
    closed: "Sunday",
    description:
      "Menjual bahan-bahan masakan dan makanan siap saji untuk pemulihan awal.",
  },
  {
    name: "Carpenter",
    jpName: "Carpenter",
    open: "6 AM - 5 PM",
    closed: "Tuesday, Thursday and Rainy days",
    description:
      "Tempat untuk merenovasi rumah, memperluas kandang, dan memesan fasilitas tambahan.",
  },
];
