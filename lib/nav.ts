export interface NavItem {
  href: string;
  label: string;
  blurb: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Pertanian & ekonomi",
    items: [
      { href: "/crops", label: "Tanaman", blurb: "Masa tumbuh, harga bibit, dan harga jual terbaik." },
      { href: "/cooking", label: "Resep masak", blurb: "Bahan dan alat untuk tiap resep." },
      { href: "/shops", label: "Toko", blurb: "Jam buka dan hari libur." },
      { href: "/jobs", label: "Kerja paruh waktu", blurb: "Lokasi, jam, dan bayaran." },
      { href: "/fishing", label: "Memancing", blurb: "Spot memancing dan harga ikan." },
    ],
  },
  {
    title: "Eksplorasi",
    items: [
      { href: "/mining", label: "Tambang", blurb: "Pola puzzle tiap ruangan dan harga bahan." },
      { href: "/foraging", label: "Hasil hutan", blurb: "Tanaman liar dan buah per musim." },
      { href: "/activities", label: "Aktivitas & mini game", blurb: "Serangga, pacuan kuda, dan event mesin." },
      { href: "/tips-faq", label: "Tips & FAQ", blurb: "Trik awal permainan dan pertanyaan umum." },
    ],
  },
  {
    title: "Cerita & karakter",
    items: [
      { href: "/people", label: "Penduduk & kandidat", blurb: "Ulang tahun, hadiah, dan profil." },
      { href: "/marriage", label: "Pernikahan", blurb: "Syarat menikah di Tahun 3." },
      { href: "/events", label: "Event & Mecha", blurb: "Jadwal event tetap dan rantai Mecha." },
      { href: "/endings", label: "Ending", blurb: "Syarat dan langkah tiap ending." },
    ],
  },
];
