# 🌾 Harvest Moon: Hero of Leaf Valley (HM-HoLV) Guide & Wiki

Aplikasi web pendamping interaktif dan panduan lengkap (_companion guide_) untuk game **Harvest Moon: Hero of Leaf Valley (HM-HoLV)**. Proyek ini dibangun secara pribadi untuk memudahkan akses informasi strategi, event, rute ending, hingga teka-teki penambangan (_mining puzzle_) dalam satu antarmuka modern yang cepat dan responsif.

---

## ⚠️ Disclaimer (Non-Commercial)

Proyek ini murni dibuat untuk **kebutuhan pribadi / hobi (_personal use_)** dan **TIDAK UNTUK DIKOMERSIALKAN**. Seluruh hak cipta aset game, karakter, dan materi terkait adalah milik pemilik hak cipta resmi (Marvelous / Natsume).

---

## 🚀 Fitur Utama

- **Foraging & Musim:** Panduan lengkap lokasi tanaman liar, buah-buahan pohon (_hammer fruits_), dan durasi _respawn/cooldown_ yang dibagi berdasarkan 4 musim (Spring, Summer, Fall, Winter).
- **Penduduk & Kandidat (People):** Profil lengkap 8 Bachelorette, Harvest Goddess (Marina), serta seluruh Villagers dan Harvest Sprites, lengkap dengan informasi hadiah kesukaan, hal yang dibenci, dan detail biografi.
- **Pertambangan & Peta Ruangan (Mining):** Panduan 10 ruangan tambang dengan 2 variasi pola puzzle (_one-hit strike_), lengkap dengan diagram peta interaktif dan tabel harga jual bahan tambang berpaginasi.
- **Events & 16 Variasi Endings:** Panduan langkah demi langkah (_milestone walkthrough_) untuk seluruh rute ending (Financial, Nature, Tourism, Romance, Mecha/Secret Story, hingga Game Over).

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router / Turbopack)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn-ui / Radix UI patterns
- **Icons:** Lucide React
- **Language:** TypeScript

---

## 🙏 Credits & Acknowledgments (Referensi & Sumber)

Rasa terima kasih yang sebesar-besarnya kepada para kreator, penulis guide, dan _content creator_ komunitas yang telah mendedikasikan waktu mereka untuk meriset dan membagikan panduan luar biasa ini sehingga membantu banyak pemain:

- **GameFAQs Walkthrough:**
  - Panduan Utama / FAQ oleh **Clara Andari (clara_lin)** [Link GameFAQs](https://gamefaqs.gamespot.com/psp/955342-harvest-moon-hero-of-leaf-valley/faqs/59752)
- **YouTube Community Guides & References:**
  - **Qih•MKze** - Panduan Event Mecha, Karakter, & Harvest Goddess [Link YouTube](https://youtube.com/playlist?list=PLbS2MaD4DCb7-6eMcS5g3ZoFzLBdoUzmk&si=L3Zxag3-My3YbYS8)
  - **Songko epic** - Panduan Rute Pernikahan & Fitur Tahun ke-3 [Link YouTube](https://youtu.be/Wu50dNygolc?si=fRFLr9FtzKrMnEbj)
  - **Harsyah Tegar Ramadhan** - 16 Event Utama HM HOLV [Link YouTube](https://youtube.com/playlist?list=PLAAjnPSd_ypsbpzTaitu4Ee10xPK32yLO&si=a5rQiPLe_1lu00WA)
  - **Ginza Yunus** - 12 Strategi Tahun Pertama [Link YouTube](https://youtu.be/jwRYSf076WA?si=Zlq4veUnv3SVU-DL)

---

## ⚙️ Cara Menjalankan Proyek Secara Lokal

1. Clone repository ini:
   ```bash
   git clone [https://github.com/MochaaCode/hm-holv.git](https://github.com/MochaaCode/hm-holv.git)
   ```
2. Masuk ke direktori proyek:
   ```bash
   cd hm-holv
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan server lokal:
   ```bash
   npm run dev
   ```
5. Buka http://localhost:3000 melalui peramban webmu.



================================================


---

## Player Journal (database-backed)

The site includes an optional player journal at `/journal`. Public guide pages remain open, while personal ending progress, notes, and bookmarks are stored per account in Supabase.

See [`UPGRADE-PHASE-3.md`](./UPGRADE-PHASE-3.md) for installation and deployment steps. The migration is in `supabase/migrations/202612150001_player_companion.sql`.
