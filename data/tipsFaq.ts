export interface TipItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const tipsData: TipItem[] = [
  {
    title: "Ayam Murah Meriah",
    description:
      "Ambil pekerjaan paruh waktu di toko kelontong Ronald pada Hari ke-2 untuk mendapatkan telur gratis, lalu masukkan ke inkubator (butuh 3 hari menetas).",
  },
  {
    title: "Buka Akses Area Gratis",
    description:
      "Segera lakukan pekerjaan paruh waktu di tambang dan tukang kayu untuk membuka area tersebut secara gratis untuk penggunaan pribadi.",
  },
  {
    title: "Prioritaskan Tas Sedang",
    description:
      "Dapatkan tas ukuran sedang (medium rucksack) terlebih dahulu agar kamu memiliki ruang penyimpanan item yang memadai.",
  },
  {
    title: "Keuntungan Clove Villa",
    description:
      "Kerja paruh waktu di Clove Villa sangat menguntungkan karena bahan sisa masakan yang berhasil dimasak bisa dibawa pulang.",
  },
  {
    title: "Trik AFK Job di Peternakan Bob",
    description:
      "Saat bekerja paruh waktu di Bob, sistem gaji dihitung per jam (100G/jam). Cukup sikat kuda, perah susu, lalu diamkan karakter hingga jam 5 sore untuk cuan maksimal.",
  },
  {
    title: "Exploit Taruhan Pacuan Kuda (Spring 27)",
    description:
      "Gunakan save-state emulator saat festival pacuan kuda, pasang taruhan 99 medal pada pemenang, lalu tukarkan medal dengan Butter untuk dijual seharga 450G demi mengumpulkan 50.000G instan.",
  },
  {
    title: "Cara Kilat Menaikkan Hati Anjing",
    description:
      "Bawa anjing peliharaan berjalan-jalan keliling desa setiap hari untuk disapa warga; ini menaikkan tingkat afeksi jauh lebih cepat dibanding hanya diberi makan.",
  },
  {
    title: "Penyiram Otomatis (Sprinkler) Tahun 3",
    description:
      "Di tahun ketiga, beli Sprinkler di toko Woody seharga 75.000G - 81.000G dan 50 Lumber untuk menyirami seluruh tanaman secara otomatis.",
  },
];

export const faqData: FaqItem[] = [
  {
    question: "Di mana kotak pengiriman (shipment box)?",
    answer:
      "Tidak ada kotak pengiriman di game ini. Kamu harus pergi langsung ke toko-toko untuk menjual item.",
  },
  {
    question: "Bagaimana cara mendapatkan kayu (lumber)?",
    answer:
      "Kamu harus bekerja paruh waktu di tempat tukang kayu (carpentry) sebanyak 5 kali, setelah itu baru bisa menebang pohon di area khusus.",
  },
  {
    question: "Bagaimana cara mendapatkan joran pancing?",
    answer:
      "Kamu harus membeli joran pancing di Louis' Item Shop seharga 600G.",
  },
  {
    question: "Bagaimana cara memasak?",
    answer:
      "Kamu perlu memperluas rumah untuk mendapatkan dapur dan kamar mandi, serta kulkas untuk menyimpan makanan.",
  },
];
