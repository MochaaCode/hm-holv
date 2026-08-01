export interface PuzzleVariation {
  variationNumber: number;
  title: string;
  strategy: string;
  image: string;
}

export interface MiningRoom {
  roomNumber: number;
  title: string;
  description: string;
  availableDrops: string[];
  variations: PuzzleVariation[];
}

export interface MaterialItem {
  name: string;
  normalPrice: number;
  bestPrice: string;
  locationRule: string;
  usageOrNote: string;
}

export const miningRoomsData: MiningRoom[] = [
  {
    roomNumber: 1,
    title: "Ruangan 1 (Pintu Masuk & Underground Lake)",
    description:
      "Area awal percabangan dekat danau bawah tanah. Memiliki 2 pola variasi tata letak batu.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Dorongan Siku Kiri",
        strategy:
          "Dorong batu kuning ke sudut kiri atas, lalu pukul dari kanan bawah untuk memantul ke dinding.",
        image: "/images/mining/room-1-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Jalur Lurus Tengah",
        strategy:
          "Singkirkan batu kecil pengganggu di jalur tengah, lalu dorong batu kuning lurus ke arah pilar utama.",
        image: "/images/mining/room-1-var-2.png",
      },
    ],
  },
  {
    roomNumber: 2,
    title: "Ruangan 2 (Koridor Penghubung)",
    description:
      "Penghubung utama menuju percabangan tingkat lanjut dengan 2 variasi ruang.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Pola Zig-Zag",
        strategy:
          "Geser batu kuning mengikuti alur zig-zag dinding utara sebelum pukulan pemungkas.",
        image: "/images/mining/room-2-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Pola Kotak Padat",
        strategy:
          "Fokus menghancurkan rintangan sisi luar terlebih dahulu sebelum menggeser batu pemicu ke tengah.",
        image: "/images/mining/room-2-var-2.png",
      },
    ],
  },
  {
    roomNumber: 3,
    title: "Ruangan 3 (Titik Percabangan Utama)",
    description:
      "Persimpangan penting yang memecah jalur ke sisi kiri (Mecha) dan kanan (Fossil).",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Pecah Sisi Kanan",
        strategy:
          "Dorong batu kuning merapat ke dinding kanan atas agar efek ledakan menyapu bersih sisi kiri.",
        image: "/images/mining/room-3-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Pecah Sisi Bawah",
        strategy:
          "Posisikan batu kuning sejajar dengan celah lantai bawah untuk reaksi beruntun vertikal.",
        image: "/images/mining/room-3-var-2.png",
      },
    ],
  },
  {
    roomNumber: 4,
    title: "Ruangan 4 (Jalur Kiri Bawah)",
    description: "Koridor menuju area aktivitas mesin dengan 2 variasi puzzle.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Dorongan Diagonal",
        strategy:
          "Manfaatkan sudut kemiringan dinding untuk memantulkan batu kuning ke arah tumpukan kristal.",
        image: "/images/mining/room-4-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Putaran Penuh",
        strategy:
          "Geser batu mengelilingi blok tengah sebelum melakukan satu kali ketok *hammer*.",
        image: "/images/mining/room-4-var-2.png",
      },
    ],
  },
  {
    roomNumber: 5,
    title: "Ruangan 5 (Jalur Kanan - The Secret Fossil)",
    description:
      "Area khusus fosil. TIDAK MENGELUARKAN Coal, Iron, Copper, Silver, Gold, Blue Rock, dan Moonlight Stone.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Orichalcum",
      "Rare Metal",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Koridor Sempit",
        strategy:
          "Ruangan sempit yang menuntut presisi tinggi dalam menggeser batu kuning tanpa menyangkut.",
        image: "/images/mining/room-5-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Blokade Ganda",
        strategy:
          "Hancurkan satu batu penghalang kecil di depan, lalu dorong batu kuning ke titik sudut.",
        image: "/images/mining/room-5-var-2.png",
      },
    ],
  },
  {
    roomNumber: 6,
    title: "Ruangan 6 (Area Mecha & Amethyst/Ruby)",
    description:
      "Zona dalam yang memunculkan fosil purba dan permata Amethyst serta Ruby.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Ammonite Fossil",
      "Tribolite Fossil",
      "Plant Fossil",
      "Ancient Fossil",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
      "Amethyst",
      "Ruby",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Pola H Silang",
        strategy:
          "Dorong batu kuning menelusuri jalur berbentuk huruf H untuk memicu ledakan simultan.",
        image: "/images/mining/room-6-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Sudut Tajam",
        strategy:
          "Pukul dari arah utara setelah memastikan batu kuning mentok di dinding batuan keras.",
        image: "/images/mining/room-6-var-2.png",
      },
    ],
  },
  {
    roomNumber: 7,
    title: "Ruangan 7 (Jalur Menuju HG Temple)",
    description:
      "Koridor suci menuju kuil dewi. TIDAK ADA bijih standar (Coal, Iron, Copper, Silver, Gold, Blue Rock, Orichalcum, Rare Metal).",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Moonlight Stone",
      "Ammonite Fossil",
      "Tribolite Fossil",
      "Plant Fossil",
      "Ancient Fossil",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Jalur Suci Lurus",
        strategy:
          "Pola koridor lurus yang memanfaatkan pantulan balik ke titik pusat kuil.",
        image: "/images/mining/room-7-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Lingkaran Kuil",
        strategy:
          "Putar posisi batu kuning mengitari pilar tengah sebelum pukulan penutup.",
        image: "/images/mining/room-7-var-2.png",
      },
    ],
  },
  {
    roomNumber: 8,
    title: "Ruangan 8 (Aquamarine & Sapphire)",
    description:
      "Zona yang mulai menghasilkan permata Aquamarine dan Sapphire.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Ammonite Fossil",
      "Tribolite Fossil",
      "Plant Fossil",
      "Ancient Fossil",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
      "Aquamarine",
      "Sapphire",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Pola Tangga",
        strategy:
          "Dorong batu kuning menaik melalui struktur tangga batu di dalam ruangan.",
        image: "/images/mining/room-8-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Jepit Dinding",
        strategy:
          "Jepit batu kuning di antara dua dinding keras untuk memicu reaksi hancur total.",
        image: "/images/mining/room-8-var-2.png",
      },
    ],
  },
  {
    roomNumber: 9,
    title: "Ruangan 9 (Emerald & Garnet)",
    description: "Zona mendalam yang menghasilkan permata Emerald dan Garnet.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Ammonite Fossil",
      "Tribolite Fossil",
      "Plant Fossil",
      "Ancient Fossil",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
      "Emerald",
      "Garnet",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Palang Pintu",
        strategy:
          "Posisikan batu kuning tepat di ambang batas tengah ruangan untuk membelah gelombang ledakan.",
        image: "/images/mining/room-9-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Sudut 45 Derajat",
        strategy:
          "Manfaatkan dorongan miring agar pantulan palu mengenai sudut mati ruangan.",
        image: "/images/mining/room-9-var-2.png",
      },
    ],
  },
  {
    roomNumber: 10,
    title: "Ruangan 10 (Puncak Terdalam - Opal & Diamond)",
    description:
      "Lantai terdalam tambang tempat ditemukannya permata paling berharga Opal dan Diamond.",
    availableDrops: [
      "Scrap Metal",
      "Mineral Crystal",
      "Coal",
      "Iron Ore",
      "Copper Ore",
      "Silver Ore",
      "Gold Ore",
      "Blue Rock",
      "Orichalcum",
      "Rare Metal",
      "Moonlight Stone",
      "Ammonite Fossil",
      "Tribolite Fossil",
      "Plant Fossil",
      "Ancient Fossil",
      "Mysterious Object",
      "Clay Soldier",
      "Pottery",
      "Earthenware",
      "Opal",
      "Diamond",
    ],
    variations: [
      {
        variationNumber: 1,
        title: "Variasi A: Master Strike Utama",
        strategy:
          "Pola paling krusial di lantai 10. Geser batu kuning ke koordinat sebelah kiri pilar utama untuk satu kali pukul bersih.",
        image: "/images/mining/room-10-var-1.png",
      },
      {
        variationNumber: 2,
        title: "Variasi B: Master Strike Alternatif",
        strategy:
          "Variasi kedua lantai 10 jika pola pertama terhalang oleh posisi acak kristal kecil.",
        image: "/images/mining/room-10-var-2.png",
      },
    ],
  },
];

export const materialsPriceData: MaterialItem[] = [
  {
    name: "Scrap Metal",
    normalPrice: 10,
    bestPrice: "30G (Fall, Louis); 20G (Winter, Carpentry)",
    locationRule: "Semua Ruangan",
    usageOrNote:
      "Berikan bersamaan dengan gem ke Zann untuk membuat Perhiasan.",
  },
  {
    name: "Mineral Crystal",
    normalPrice: 30,
    bestPrice: "40G (Spring, Zann); 50G (Fall, Lyla); 60G (Winter, Zann)",
    locationRule: "Semua Ruangan",
    usageOrNote:
      "Tambahkan ke bibit baru untuk nama panen khusus (cth: Mineral Carrot).",
  },
  {
    name: "Coal",
    normalPrice: 20,
    bestPrice:
      "40G (Spring, Lyla); 40G (Summer, Carpentry); 50G (Winter, Louis)",
    locationRule: "Kecuali Ruangan ke-5",
    usageOrNote: "Bahan bakar / material.",
  },
  {
    name: "Iron Ore",
    normalPrice: 60,
    bestPrice: "80G (Spring, Louis)",
    locationRule: "Kecuali Ruangan ke-5 & 7",
    usageOrNote: "Material upgrade.",
  },
  {
    name: "Copper Ore",
    normalPrice: 40,
    bestPrice: "60G (Spring, Louis); 50G (Spring, Carpentry)",
    locationRule: "Kecuali Ruangan ke-5 & 7",
    usageOrNote: "Material upgrade.",
  },
  {
    name: "Silver Ore",
    normalPrice: 80,
    bestPrice: "90G (Spring, Carpentry); 100G (Summer, Carpentry)",
    locationRule: "Kecuali Ruangan ke-5 & 7",
    usageOrNote: "Digunakan untuk mengupgrade Fishing Rod.",
  },
  {
    name: "Gold Ore",
    normalPrice: 140,
    bestPrice: "160G (Summer, Carpentry)",
    locationRule: "Kecuali Ruangan ke-5 & 7",
    usageOrNote: "Digunakan untuk mengupgrade Fishing Rod.",
  },
  {
    name: "Blue Rock",
    normalPrice: 90,
    bestPrice: "110G (Winter, Carpentry)",
    locationRule: "Kecuali Ruangan ke-5 & 7",
    usageOrNote: "Digunakan untuk mengupgrade alat ke tingkat 1.",
  },
  {
    name: "Orichalcum",
    normalPrice: 160,
    bestPrice: "---",
    locationRule: "Kecuali Ruangan ke-7",
    usageOrNote: "Digunakan untuk mengupgrade alat ke tingkat 2.",
  },
  {
    name: "Rare Metal",
    normalPrice: 180,
    bestPrice: "---",
    locationRule: "Kecuali Ruangan ke-7",
    usageOrNote: "Digunakan untuk mengupgrade alat ke tingkat 3.",
  },
  {
    name: "Moonlight Stone",
    normalPrice: 100,
    bestPrice: "120G (Fall, Zann)",
    locationRule: "Kecuali Ruangan ke-5",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Moonlight Earrings.",
  },
  {
    name: "Ammonite Fossil",
    normalPrice: 500,
    bestPrice: "---",
    locationRule: "Ruangan ke-6 hingga 10",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Tribolite Fossil",
    normalPrice: 500,
    bestPrice: "---",
    locationRule: "Ruangan ke-6 hingga 10",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Plant Fossil",
    normalPrice: 500,
    bestPrice: "---",
    locationRule: "Ruangan ke-6 hingga 10",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Ancient Fossil",
    normalPrice: 500,
    bestPrice: "---",
    locationRule: "Ruangan ke-6 hingga 10",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Mysterious Object",
    normalPrice: 10,
    bestPrice: "---",
    locationRule: "Semua Ruangan",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Clay Soldier",
    normalPrice: 750,
    bestPrice: "---",
    locationRule: "Semua Ruangan",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Pottery",
    normalPrice: 750,
    bestPrice: "---",
    locationRule: "Semua Ruangan",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Earthenware",
    normalPrice: 750,
    bestPrice: "---",
    locationRule: "Semua Ruangan",
    usageOrNote: "Barang Langka, disimpan di Ruangan Koleksi.",
  },
  {
    name: "Amethyst",
    normalPrice: 120,
    bestPrice: "---",
    locationRule: "Ruangan ke-6",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Moonlight Earrings.",
  },
  {
    name: "Ruby",
    normalPrice: 180,
    bestPrice: "200G (Fall, Carpentry)",
    locationRule: "Ruangan ke-6",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Ruby Earrings.",
  },
  {
    name: "Aquamarine",
    normalPrice: 160,
    bestPrice: "---",
    locationRule: "Ruangan ke-8",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Aquamarine Earrings.",
  },
  {
    name: "Sapphire",
    normalPrice: 180,
    bestPrice: "200G (Fall, Carpentry)",
    locationRule: "Ruangan ke-8",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Sapphire Earrings.",
  },
  {
    name: "Emerald",
    normalPrice: 170,
    bestPrice: "---",
    locationRule: "Ruangan ke-9",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Emerald Earrings.",
  },
  {
    name: "Garnet",
    normalPrice: 160,
    bestPrice: "---",
    locationRule: "Ruangan ke-9",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Garnet Earrings.",
  },
  {
    name: "Opal",
    normalPrice: 140,
    bestPrice: "160G (Fall, Carpentry)",
    locationRule: "Ruangan ke-10",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Opal Earrings.",
  },
  {
    name: "Diamond",
    normalPrice: 200,
    bestPrice: "---",
    locationRule: "Ruangan ke-10",
    usageOrNote: "Berikan ke Zann + Scrap Metal untuk Diamond Earrings.",
  },
];
