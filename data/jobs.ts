export interface JobInfo {
  title: string;
  location: string;
  time: string;
  compensation: string;
  notes: string;
}

export const jobsData: JobInfo[] = [
  {
    title: "Taking care of animals",
    location: "Starling Ranch",
    time: "Everyday except Thursday or rainy day (8:00 AM - 5:00 PM)",
    compensation: "100G per hour + Milk (S)",
    notes:
      "Pekerjaan ini dibayar per jam, sehingga bertahan lebih lama di peternakan bisa menghasilkan lebih dari 1000G sehari.",
  },
  {
    title: "Taking care of chickens",
    location: "Grocery Store",
    time: "Everyday except Sunday (8:00 AM - 3:00 PM)",
    compensation: "180G ~ 230G + 1 Egg",
    notes:
      "Membutuhkan waktu permainan selama 3 jam. Telur yang didapat bisa diinkubasi untuk mendapatkan ayam.",
  },
  {
    title: "Ore excavation",
    location: "Mine",
    time: "Monday - Friday (9:00 AM - 1:00 PM)",
    compensation: "250G + mineral crystals found",
    notes:
      "Lakukan pekerjaan ini sebanyak 4 kali untuk membuka akses tambang secara gratis untuk penggunaan pribadi.",
  },
  {
    title: "Lumberjack",
    location: "Carpentry",
    time: "Everyday except Tuesdays, Thursdays, and rainy days (9:00 AM - 2:00 PM)",
    compensation: "200G + (30 x wood collected) + Mushroom found",
    notes:
      "Bekerjalah setidaknya 5 kali untuk membuka area tebang kayu secara mandiri.",
  },
  {
    title: "Clove Villa Chef",
    location: "Clove Villa",
    time: "Monday - Friday (10:00 AM - 3:00 PM)",
    compensation: "50G (jika gagal) / 200G + bahan sisa (jika berhasil)",
    notes:
      "Jika berhasil memasak, kamu bisa membawa pulang bahan-bahan sisa ekstra ke rumah.",
  },
];
