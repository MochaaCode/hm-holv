export interface Milestone {
  step: number;
  title: string;
  timeWindow: string;
  location: string;
  description: string;
  imagePlaceholder: string;
  warning?: string;
}

export interface EndingItem {
  id: string;
  title: string;
  category: string;
  description: string;
  badgeColor: string;
  requirements: string[];
  milestones: Milestone[];
  tips: string;
}

export const mechaEventsData = [
  {
    step: 1,
    title: "Mechanical Crow",
    time: "Musim Dingin 2, Tahun 1",
    location: "Depan toko bunga",
    note: "Selesaikan event ini untuk mendapatkan +10 FP dengan Alice.",
  },
  {
    step: 2,
    title: "Mechanical Mole",
    time: "Musim Dingin 20, Tahun 1",
    location: "Tambang",
    note: "Selesaikan event ini untuk mendapatkan +10 FP dengan Alice.",
  },
  {
    step: 3,
    title: "Mechanical Tree",
    time: "Musim Semi 5, Tahun 2",
    location: "Rumah tukang kayu",
    note: "Selesaikan event ini untuk mendapatkan +10 FP dengan Alice.",
  },
  {
    step: 4,
    title: "Mechanical Horse",
    time: "Musim Semi 22, Tahun 2",
    location: "Di depan rumahmu",
    note: "Kamu harus memiliki kuda untuk bersaing dengannya. Selesaikan event ini untuk mendapatkan +10 FP dengan Alice.",
  },
  {
    step: 5,
    title: "Mechanical Fish",
    time: "Musim Panas 14, Tahun 2",
    location: "Danau Maple",
    note: "Selesaikan event dengan menangkap 3 ikan dalam batas waktu. Selesaikan event ini untuk mendapatkan +10 FP dengan Alice.",
  },
  {
    step: 6,
    title: "A Visit from Alice",
    time: "Musim Panas 16 - Musim Gugur 3, Tahun 2",
    location: "Gereja",
    note: "Jumlah Mecha Events sebelumnya yang telah kamu selesaikan akan mempengaruhi dialog percakapan.",
  },
  {
    step: 7,
    title: "Final Decision",
    time: "Musim Gugur 5, Tahun 2",
    location: "Di depan rumahmu",
    note: "Syarat: Harus menyelesaikan event sebelumnya. Pilih 'Lindungi desa' agar Alice bisa tinggal +30 FP.",
  },
];

export const fixedEventsYear1 = [
  {
    time: "Musim Semi 2",
    description: "Para harvest sprite datang ke rumahmu.",
  },
  {
    time: "Musim Semi 3",
    description: "Alice dan perusahaannya memperkenalkan diri.",
  },
  {
    time: "Musim Semi 8",
    description: "Chester dan Aulia memperkenalkan diri.",
  },
  { time: "Musim Semi 23", description: "Peringatan dari Alice." },
  {
    time: "Musim Panas 8",
    description: "Pemberitahuan dari Bob tentang papan pengumuman.",
  },
  {
    time: "Musim Gugur 28",
    description: "Peringatan dari Katie tentang mesin-mesin.",
  },
  { time: "Musim Dingin 2", description: "Event Mecha." },
  {
    time: "Musim Dingin 14",
    description: "Peringatan dari Rudolf tentang mesin-mesin.",
  },
  {
    time: "Musim Dingin 20",
    description: "Event Mecha - Tikus tanah mekanik di tambang.",
  },
];

export const fixedEventsYear2 = [
  {
    time: "Musim Semi 2",
    description: "Peringatan lain tentang mesin-mesin dari Gwen.",
  },
  {
    time: "Musim Semi 5",
    description: "Peringatan dari Woodie tentang Pohon Mekanik.",
  },
  {
    time: "Musim Semi 18",
    description: "Pengingat dari Bob tentang pacuan kuda.",
  },
  {
    time: "Musim Panas 10",
    description: "Peringatan lain tentang mesin-mesin.",
  },
  {
    time: "Musim Panas 14",
    description: "Peringatan dari Katie tentang Ikan Mekanik.",
  },
];

export const fixedEventsYear3 = [
  { time: "Musim Semi 1", description: "Kamu mendapat surat dari ayahmu." },
  { time: "Musim Semi 7", description: "Dol gogo muncul." },
  {
    time: "Musim Semi 17",
    description:
      "Chester menyarankanmu untuk menikah, bulu biru tersedia di Toko Item Louis.",
  },
  { time: "Musim Gugur 1", description: "Surat lain dari ayahmu." },
];

export const endingsData: EndingItem[] = [
  {
    id: "harvest-goddess-ending",
    title: "Harvest Goddess (Marina) Marriage Ending",
    category: "Secret Deity",
    description:
      "Mengubah wujud sang pelindung agung alam Leaf Valley menjadi manusia bernama Marina, lalu menikahinya di Tahun ke-3.",
    badgeColor: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
    requirements: [
      "Poin kasih sayang Harvest Goddess harus menjadi yang TERTINGGI dibandingkan bachelorette lain.",
      "Menyelamatkan desa (Good Ending di akhir Tahun ke-2).",
      "Mencapai Tahun ke-3 dengan rumah sudah di-upgrade (memiliki double bed) dan membeli Blue Feather di Toko Louis.",
    ],
    milestones: [
      {
        step: 1,
        title: "Pemberian Persembahan Rutin",
        timeWindow: "Sepanjang Tahun 1 & 2",
        location: "Goddess Spring",
        description:
          "Berikan sayuran atau buah-buahan (hasil panen sendiri lebih dianjurkan) tepat pada pukul 14:00 - 16:00 (2 PM - 4 PM).",
        imagePlaceholder: "/images/endings/hg-offer.png",
        warning:
          "Jangan pernah datang di luar pukul 14:00 - 16:00 karena ia akan marah dan hadiah tidak terhitung!",
      },
      {
        step: 2,
        title: "Event Transformasi Dewi",
        timeWindow: "Akhir Tahun 2 (Winter Year 2)",
        location: "Goddess Spring",
        description:
          "Setelah desa terselamatkan, para kurcaci memberitahu bahwa Dewi ingin menemui karakter. Dewi merasa kehabisan kekuatan dan menghilang, lalu berubah wujud menjadi manusia bernama Marina.",
        imagePlaceholder: "/images/endings/hg-transform.png",
      },
      {
        step: 3,
        title: "Menaikkan Hati Marina & Menurunkan Poin Rival",
        timeWindow: "Awal Tahun 3 (Spring Year 3)",
        location: "Rumah / Goddess Spring",
        description:
          "Cek profil Marina di buku harian untuk melihat meteran hatinya. Jika ada bachelorette lain yang terlanjur hati merah, turunkan dengan memberi rumput liar (weed) sebelum batas waktu.",
        imagePlaceholder: "/images/endings/hg-hearts.png",
        warning:
          "Jika poin bachelorette lain lebih tinggi dari Marina, ending pernikahan dewi akan gagal terpicu!",
      },
      {
        step: 4,
        title: "Lamaran Blue Feather & Pernikahan",
        timeWindow: "Spring Year 3 (Mulai 5 Spring)",
        location: "Louis Item Shop & Goddess Spring",
        description:
          "Beli Blue Feather di Toko Louis seharga 2.000G, letakkan di slot utama, pergi ke mata air jam 14:00, panggil Marina dengan sayuran, lalu lamar dia. Pernikahan dilangsungkan 7 hari kemudian.",
        imagePlaceholder: "/images/endings/hg-wedding.png",
      },
    ],
    tips: "Setelah menikah, Marina memiliki rutinitas unik: Selasa & Kamis pagi ia mengunjungi Supermarket Ronald pukul 09:00, lalu ke Kafe hingga pukul 12:00, dan kembali ke mata air.",
  },
  {
    id: "alice-mecha-ending",
    title: "Alice & Mecha Route (Best Ending)",
    category: "Secret Story",
    description:
      "Menyelesaikan seluruh rantai Mecha Events, menggagalkan proyek Funland, dan membuat Alice tetap tinggal di desa.",
    badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    requirements: [
      "Menyelesaikan 7 Mecha Events dari Tahun 1 hingga Tahun 2 secara sempurna.",
      "Mengumpulkan uang minimal 50.000G.",
      "Memilih opsi 'Protect the village' pada Fall 5 Year 2, dan menjawab dengan benar saat ditanya Alice pada 5 Fall.",
    ],
    milestones: [
      {
        step: 1,
        title: "Rantai Mecha Events Tahun 1",
        timeWindow: "Winter Year 1",
        location: "Depan Toko Bunga & Tambang",
        description:
          "Selesaikan Mechanical Crow (Winter 2) dan Mechanical Mole (Winter 20) untuk mendapatkan +10 FP dengan Alice.",
        imagePlaceholder: "/images/endings/mecha-y1.png",
      },
      {
        step: 2,
        title: "Rantai Mecha Events Tahun 2",
        timeWindow: "Spring - Summer Year 2",
        location: "Carpenter House, Rumah Pemain, Danau Maple",
        description:
          "Selesaikan Mechanical Tree (Spring 5), Mechanical Horse (Spring 22 - butuh kuda), dan Mechanical Fish (Summer 14 - tangkap 3 ikan dalam batas waktu).",
        imagePlaceholder: "/images/endings/mecha-y2.png",
        warning:
          "Jangan lewatkan event mesin ini karena sangat menentukan keputusan akhir Alice.",
      },
      {
        step: 3,
        title: "Keputusan Akhir & Pertanyaan Alice",
        timeWindow: "Fall 5, Year 2",
        location: "Depan Rumah Pemain & Kantor Funland",
        description:
          "Pilih opsi 'Protect the village'. Pada 5 Fall, Alice akan datang menagih komitmen. Jawab dengan benar agar ia tidak menarik diri dari desa.",
        imagePlaceholder: "/images/endings/mecha-final.png",
      },
    ],
    tips: "Jika kamu mengaktifkan cheat, pastikan dimatikan sebelum event tanggal 5 Fall agar skrip dialog Alice tidak bug.",
  },
  {
    id: "gwen-ending",
    title: "Gwen's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Gwen si gadis penunggang kuda yang tangguh dan mencintai alam desa.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Memiliki kuda dan merawatnya dengan baik.",
      "Mencapai hati merah dan melamarnya di Tahun ke-3.",
    ],
    milestones: [
      {
        step: 1,
        title: "Event Kuda & Rivalitas Bob",
        timeWindow: "Tahun 1 - Tahun 2",
        location: "Starling Ranch & Arena Pacuan",
        description:
          "Sering ikuti event pacuan kuda dan berikan hadiah favorit Gwen (Wild mint flower, Milk G, Cranberry).",
        imagePlaceholder: "/images/endings/gwen-rival.png",
      },
      {
        step: 2,
        title: "Event Hati Pra-Pernikahan",
        timeWindow: "Spring 17 - 21, Tahun 3",
        location: "Danau Maple / Arena Balap",
        description:
          "Saksikan percakapan masa kecil Gwen dengan Bob di mana Gwen mulai memikirkan kebebasannya dan memilih jalannya sendiri.",
        imagePlaceholder: "/images/endings/gwen-pre.png",
        warning:
          "Pastikan poin FP Gwen tertinggi jika ingin fokus pada rute pernikahannya.",
      },
      {
        step: 3,
        title: "Lamaran & Pernikahan Gwen",
        timeWindow: "Spring Year 3",
        location: "Carpenter's House & Gereja",
        description:
          "Berikan Blue Feather padanya. Responnya singkat: 'Ya, aku tak keberatan menikah denganmu.' Nikah dilangsungkan 1 minggu kemudian.",
        imagePlaceholder: "/images/endings/gwen-wedding.png",
      },
    ],
    tips: "Gwen tidak suka ores atau serangga. Fokus beri susu dan berry.",
  },
  {
    id: "lyla-ending",
    title: "Lyla's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Lyla si pemilik toko bunga yang ceria dan penuh impian romantis.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Memberikan bunga secara rutin.",
      "Menyaksikan event surat cinta dan melamar di Tahun ke-3.",
    ],
    milestones: [
      {
        step: 1,
        title: "Pemberian Hadiah & Kedekatan Louis",
        timeWindow: "Tahun 1 - Tahun 2",
        location: "Flower Shop",
        description:
          "Berikan Pink cat flower dan Full moon berry. Perhatikan persaingan halus dengan Louis yang juga mengagumi Lyla.",
        imagePlaceholder: "/images/endings/lyla-gift.png",
      },
      {
        step: 2,
        title: "Event Surat & Kebun Bunga Dewi",
        timeWindow: "Spring Year 3 (Mulai 4 Spring)",
        location: "Flower Shop & Goddess Spring",
        description:
          "Masuk ke toko bunga saat cuaca cerah untuk melihat event surat pembatalan nikah temannya, lalu kunjungi Goddess Spring bersama Lyla.",
        imagePlaceholder: "/images/endings/lyla-event.png",
      },
      {
        step: 3,
        title: "Lamaran Blue Feather",
        timeWindow: "Spring Year 3",
        location: "Flower Shop",
        description:
          "Lamar Lyla dengan Blue Feather. Ia sangat bahagia namun mengingatkan bahwa barang di tokonya tidak gratis untuk suaminya!",
        imagePlaceholder: "/images/endings/lyla-wedding.png",
      },
    ],
    tips: "Lyla sangat menyukai bunga segar dan produk herbal hijau/merah.",
  },
  {
    id: "dia-ending",
    title: "Dia's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Dia, gadis bangsawan manja di Clove Villa yang belajar tentang keberanian.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Membuka akses Clove Villa melalui event Treasure Hunt.",
      "Memberikan Blueberry dan Full moon berry secara konsisten.",
    ],
    milestones: [
      {
        step: 1,
        title: "Kunjungan Clove Villa",
        timeWindow: "Tahun 1 - Tahun 2",
        location: "Clove Villa",
        description:
          "Bangun persahabatan dengan Dia, Gina, dan Martha. Sering kunjungi villa di pagi/siang hari.",
        imagePlaceholder: "/images/endings/dia-villa.png",
      },
      {
        step: 2,
        title: "Event Masakan Gagal & Gaun Pengantin",
        timeWindow: "Spring Year 3",
        location: "Clove Villa & Farm",
        description:
          "Dia datang ke peternakan membawa masakan percobaan pertamanya. Saksikan pula event surat dari sang ayah terkait gaun pengantin.",
        imagePlaceholder: "/images/endings/dia-event.png",
      },
      {
        step: 3,
        title: "Lamaran & Pernikahan",
        timeWindow: "Spring Year 3",
        location: "Clove Villa",
        description:
          "Lamar Dia dengan Blue Feather. Ia merasa gugup karena belum memberitahu ayahnya, namun lamaran diterima dengan penuh suka cita.",
        imagePlaceholder: "/images/endings/dia-wedding.png",
      },
    ],
    tips: "Dia memiliki saingan tersembunyi yaitu Kurt yang sering memberinya buatan tangan.",
  },
  {
    id: "gina-ending",
    title: "Gina's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Gina, pelayan setia yang lembut dan memiliki bakat luar biasa dalam menjahit.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Mendukung kerja keras dan hobinya.",
      "Menyaksikan event persaingan tak terduga dengan Charles di toko Ronald.",
    ],
    milestones: [
      {
        step: 1,
        title: "Event Unik dengan Charles",
        timeWindow: "Fall 14, Year 2",
        location: "Ronald's Supermarket",
        description:
          "Masuk ke supermarket dan saksikan saat Gina memuji etos kerja Charles yang tulus, memicu kekaguman sang pengawal korporasi.",
        imagePlaceholder: "/images/endings/gina-charles.png",
        warning:
          "Event rival unik ini menunjukkan kedalaman karakter Gina yang menghargai kerja keras.",
      },
      {
        step: 2,
        title: "Pengakuan di Pantai",
        timeWindow: "Akhir Tahun 2",
        location: "Beach",
        description:
          "Gina mengajakmu ke pantai dan mengungkapkan isi hatinya secara malu-malu (*'A-aku suka padamu'*).",
        imagePlaceholder: "/images/endings/gina-beach.png",
      },
      {
        step: 3,
        title: "Lamaran & Restu Martha",
        timeWindow: "Spring Year 3",
        location: "Clove Villa",
        description:
          "Lamar Gina dengan Blue Feather di tengah kepanikan Martha dan Nona Dia yang ingin menjodohkannya dengan pria kota.",
        imagePlaceholder: "/images/endings/gina-wedding.png",
      },
    ],
    tips: "Berikan Golden milk, golden egg, atau Stardust flower untuk mendongkrak poin kasih sayangnya.",
  },
  {
    id: "katie-ending",
    title: "Katie's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Katie, gadis 16 tahun pengelola kafe yang menyukai kue manis.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Sering mengunjungi kafe pada siang hari.",
      "Menyaksikan event kencan unik dengan Joe dan kunjungan kakek Wallace.",
    ],
    milestones: [
      {
        step: 1,
        title: "Event Kencan Danau & Kue Juara",
        timeWindow: "Spring Year 3 (4-8 Spring)",
        location: "Maple Lake & Cafe",
        description:
          "Saksikan interaksi Katie dengan Joe di danau, serta kesuksesan resep kue manisnya yang masuk majalah desa.",
        imagePlaceholder: "/images/endings/katie-cafe.png",
      },
      {
        step: 2,
        title: "Pemeriksaan Kakek & Restu",
        timeWindow: "Spring Year 3",
        location: "Cafe 2F",
        description:
          "Kakek Wallace pura-pura sakit flu demi melihat Katie segera dilamar sebelum ia tua. Berikan respon positif ('Not').",
        imagePlaceholder: "/images/endings/katie- grandpa.png",
      },
      {
        step: 3,
        title: "Lamaran & Janji Kerja",
        timeWindow: "Spring Year 3",
        location: "Sun Garden Cafe",
        description:
          "Lamar Katie dengan Blue Feather. Ia menerima dengan syarat kamu mengizinkannya tetap bekerja di kafe sore hari dan diajak keliling dunia.",
        imagePlaceholder: "/images/endings/katie-wedding.png",
      },
    ],
    tips: "Katie sangat menyukai Blue Mist flower dan Full moon berry.",
  },
  {
    id: "aurelia-ending",
    title: "Aurelia's Route & Romance Ending",
    category: "Romance",
    description:
      "Menikah dengan Suster Aurelia yang anggun dan mahir memainkan alat musik Ocarina.",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    requirements: [
      "Sering mengunjungi gereja dan area Danau Maple.",
      "Mendukung kecintaannya pada musik ocarina dan kebebasan.",
    ],
    milestones: [
      {
        step: 1,
        title: "Duet Ocarina & Burung Biru",
        timeWindow: "Tahun 2 - Tahun 3",
        location: "Church & Maple Lake",
        description:
          "Saksikan event di mana kamu dan Aurelia memainkan ocarina bersama, disaksikan oleh Pendeta Chester dan kemunculan Blue Bird.",
        imagePlaceholder: "/images/endings/aurelia-ocarina.png",
      },
      {
        step: 2,
        title: "Event Gereja & Kejutan Chester",
        timeWindow: "Spring 23, Year 3",
        location: "Church",
        description:
          "Aurelia merenungkan arti pernikahan dan kebebasan di depan gereja, diganggu oleh teriakan Chester yang 'kejepit meja'.",
        imagePlaceholder: "/images/endings/aurelia-event.png",
      },
      {
        step: 3,
        title: "Lamaran Blue Feather",
        timeWindow: "Spring Year 3",
        location: "Church",
        description:
          "Lamar Aurelia dengan Blue Feather. Ia tak menyangka ada pria yang meminangnya dan meminta Chester segera menyiapkan upacara.",
        imagePlaceholder: "/images/endings/aurelia-wedding.png",
      },
    ],
    tips: "Berikan Lumber, kerang laut (seashells), atau hidangan telur sebagai hadiah awal yang mudah dicari.",
  },
  {
    id: "nature-preserve-ending",
    title: "Nature Preserve Ending",
    category: "Environment",
    description:
      "Menyelamatkan desa melalui rute pelestarian alam dan perlindungan flora/fauna langka.",
    badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    requirements: [
      "Menyelesaikan minimal 3 event bertema alam (seperti The 100-Year-Old Cherry Tree, The Endangered Weasel / Snowball, The Legendary Silver Fish, Blue Mist Flowers).",
      "Memastikan jumlah event Nature lebih banyak daripada event Tourism.",
    ],
    milestones: [
      {
        step: 1,
        title: "Event Pohon Sakura 100 Tahun",
        timeWindow: "Spring - Summer Year 2",
        location: "Pohon Tua / Forest",
        description:
          "Bantu Tim dan Parsley melindungi pohon sakura tua dari ancaman pembangunan.",
        imagePlaceholder: "/images/endings/nature-tree.png",
      },
      {
        step: 2,
        title: "Event Musang Salju / Snowball",
        timeWindow: "Winter Year 2",
        location: "Mountain / Carpenter",
        description:
          "Temukan musang langka bersama Gwen dan Louis untuk membuktikan keanekaragaman hayati desa.",
        imagePlaceholder: "/images/endings/nature-weasel.png",
      },
      {
        step: 3,
        title: "Event Ikan Perak Langka (Silver Fish)",
        timeWindow: "Fall Year 2",
        location: "Maple Lake",
        description:
          "Tangkap ikan perak legendaris di Danau Maple bersama Kurt dan Joe untuk menetapkan danau sebagai kawasan konservasi.",
        imagePlaceholder: "/images/endings/nature-fish.png",
      },
    ],
    tips: "Selesaikan quest eksplorasi lingkungan dan jangan merusak area hijau agar poin Nature mendominasi.",
  },
  {
    id: "tourist-aid-ending",
    title: "Tourist Aid Ending",
    category: "Tourism",
    description:
      "Mengembangkan sektor pariwisata desa secara masif melalui festival dan event publik.",
    badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    requirements: [
      "Menyelesaikan minimal 3 event bertema pariwisata.",
      "Memenangkan kompetisi festival musiman dan menjaga keindahan desa.",
    ],
    milestones: [
      {
        step: 1,
        title: "Festival Pacuan Kuda & Pameran",
        timeWindow: "Summer Year 1 - Summer Year 2",
        location: "Race Track & Plaza",
        description:
          "Menangkan perlombaan pacuan kuda dan dukung promosi pariwisata bersama Bob dan Gwen.",
        imagePlaceholder: "/images/endings/tourist-race.png",
      },
      {
        step: 2,
        title: "Kontes Memasak & Publisitas Majalah",
        timeWindow: "Summer - Fall Year 2",
        location: "Sun Garden Cafe",
        description:
          "Bantu Katie memenangkan kontes kue sehingga menarik media luar kota meliput desa.",
        imagePlaceholder: "/images/endings/tourist-cake.png",
      },
    ],
    tips: "Fokuskan interaksi pada NPC turis dan maksimalkan poin kemenangan festival.",
  },
  {
    id: "mining-facility-ending",
    title: "Mining Facility Route",
    category: "Industry",
    description:
      "Menyelamatkan ekonomi desa melalui kemajuan industri pertambangan dan kerja sama dengan Rudolf.",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    requirements: [
      "Bekerja paruh waktu 5 kali dengan Rudolf di tambang.",
      "Menemukan fosil dinosaurus langka (*The Secret Fossil*) di Tahun ke-2.",
    ],
    milestones: [
      {
        step: 1,
        title: "Pekerjaan Paruh Waktu Tambang",
        timeWindow: "Spring Year 1",
        location: "Mine",
        description:
          "Bantu Rudolf di tambang hingga membuka akses penambangan mandiri.",
        imagePlaceholder: "/images/endings/mining-work.png",
      },
      {
        step: 2,
        title: "Event Fosil Rahasia (Secret Fossil)",
        timeWindow: "Summer Year 2",
        location: "Mine Entrance",
        description:
          "Temukan fosil langka di tambang. Rudolf melaporkannya ke yayasan riset, memaksa Funland menunda konstruksi.",
        imagePlaceholder: "/images/endings/mining-fossil.png",
      },
    ],
    tips: "Penambangan rutin juga mendongkrak pemasukan uang tunai dengan cepat.",
  },
  {
    id: "starling-ranch-ending",
    title: "Starling Ranch / Animal Route",
    category: "Ranching",
    description:
      "Mengembangkan sektor peternakan hewan bersama Bob dan Tim sebagai pilar ekonomi desa.",
    badgeColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    requirements: [
      "Membeli hewan ternak di Starling Ranch.",
      "Menyelesaikan event peternakan bersama Bob.",
    ],
    milestones: [
      {
        step: 1,
        title: "Perawatan Hewan & Produk Susu G",
        timeWindow: "Tahun 1 - Tahun 2",
        location: "Starling Ranch",
        description:
          "Kirimkan produk susu emas dan telur emas berkualitas tinggi secara konsisten.",
        imagePlaceholder: "/images/endings/ranch-animals.png",
      },
    ],
    tips: "Produk olahan seperti keju memberikan nilai tambah yang sangat besar.",
  },
  {
    id: "clove-villa-ending",
    title: "Clove Villa / Treasure Route",
    category: "Mystery",
    description:
      "Mengungkap rahasia sejarah dan investigasi harta karun yang melibatkan Clove Villa.",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    requirements: [
      "Meningkatkan persahabatan dengan Martha, Dia, dan Gina.",
      "Memicu event pencarian harta karun (*Treasure Hunt*).",
    ],
    milestones: [
      {
        step: 1,
        title: "Event Investigasi Villa",
        timeWindow: "Tahun 1 - Tahun 2",
        location: "Clove Villa",
        description:
          "Masuki area villa pada jam kunjung yang tepat dan picu dialog rahasia keluarga Clove.",
        imagePlaceholder: "/images/endings/villa-treasure.png",
      },
    ],
    tips: "Perhatikan jadwal harian penghuni villa agar tidak salah waktu.",
  },
  {
    id: "50000g-ending",
    title: "50,000G Financial Rescue Ending",
    category: "Financial",
    description:
      "Menyelamatkan desa secara murni dengan mengumpulkan uang tunai 50.000G tanpa bergantung pada faksi cerita lain.",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    requirements: [
      "Memiliki total saldo minimal 50.000G pada tanggal 30 Winter Tahun ke-2.",
    ],
    milestones: [
      {
        step: 1,
        title: "Akumulasi Kekayaan Kebun & Tambang",
        timeWindow: "Spring Y1 - Winter Y2",
        location: "Farm & Mine",
        description:
          "Fokus menanam tanaman musiman bernilai tinggi dan menggali bijih langka setiap hari.",
        imagePlaceholder: "/images/endings/fin-money.png",
      },
    ],
    tips: "Jangan menghabiskan uang untuk barang dekorasi yang tidak penting di awal game.",
  },
  {
    id: "funland-bad-ending",
    title: "Funland Built (Bad / Game Over)",
    category: "Game Over",
    description:
      "Gagal mengumpulkan uang 50.000G dan gagal menyelesaikan misi penyelamatan faksi apa pun.",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
    requirements: [
      "Waktu 2 tahun habis tanpa memenuhi syarat kemenangan faksi mana pun.",
    ],
    milestones: [
      {
        step: 1,
        title: "Kegagalan Pembangunan Funland",
        timeWindow: "Winter 30, Year 2",
        location: "Village Square",
        description:
          "Desa diratakan menjadi taman bermain Funland, penduduk terpaksa pindah, dan permainan berakhir (Game Over).",
        imagePlaceholder: "/images/endings/bad-funland.png",
        warning:
          "Hindari tidur terus-menerus tanpa progres agar tidak terkena ending ini!",
      },
    ],
    tips: "Selalu simpan progres game di slot berbeda sebelum musim dingin berakhir.",
  },
  {
    id: "extended-year3-challenge",
    title: "Extended Year 3/4 Master Challenge",
    category: "Post-Game",
    description:
      "Mode tantangan lanjutan melampaui tahun kedua untuk mencapai kesempurnaan kebun di Tahun 3 & 4.",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    requirements: [
      "Menyelesaikan penyelamatan desa di Tahun 2 dan melanjutkan ke Tahun 3.",
      "Membuka fitur Greenhouse dan Sprinkler otomatis.",
    ],
    milestones: [
      {
        step: 1,
        title: "Fitur Baru Tahun 3",
        timeWindow: "Spring Year 3",
        location: "Carpenter & Louis Shop",
        description:
          "Buka House Upgrade, Greenhouse (44.500G), Sprinkler (75.000G), serta item spesial toko seperti Golden Potato Seeds.",
        imagePlaceholder: "/images/endings/post-y3.png",
      },
    ],
    tips: "Cocok untuk pemain pro yang ingin mengoleksi seluruh item langka dan hybrid crops.",
  },
];
