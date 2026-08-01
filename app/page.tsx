import {
  BookOpen,
  Sparkles,
  Gamepad2,
  CircleDot,
  ShieldAlert,
  Cpu,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-700">
      {/* Hero Section dengan Efek Visual & Animasi Halus */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950/60 via-slate-900 to-slate-950 border border-emerald-500/20 p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-sm group">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition duration-700 pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-6 shadow-inner animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Harvest Moon: Hero of Leaf Valley
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Menyelamatkan Masa Depan{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
              Leaf Valley
            </span>
          </h1>

          <p className="text-slate-300 max-w-3xl text-sm md:text-base leading-relaxed">
            Selamat datang di pusat dokumentasi dan strategi pribadi. Website
            ini dirancang khusus untuk membedah secara mendalam seluruh mekanik,
            alur cerita, rahasia tersembunyi, serta lembar strategi komprehensif
            dari salah satu seri Harvest Moon paling kompleks dan penuh
            percabangan cerita.
          </p>
        </div>
      </section>

      {/* Grid Informasi Utama dengan Efek Hover Dinamis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Cerita & Misi Utama */}
        <Card className="bg-slate-900/90 border-slate-800/80 text-slate-100 shadow-xl rounded-2xl hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <span>Naratif & Konflik Utama</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-300 text-sm leading-relaxed">
              Tokoh utama mewarisi surat peninggalan sang kakek dan
              mendapati kenyataan pahit: lembah tempat ia menghabiskan masa
              kecilnya akan segera digusur dan dialih fungsi menjadi kawasan
              taman bermain modern berkedok korporasi bernama{" "}
              <strong className="text-slate-200">Funland</strong> dalam kurun
              waktu dua tahun.
            </p>
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-sm space-y-2.5 text-slate-300 shadow-inner">
              <p className="font-medium text-emerald-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Dua Jalur Utama Penyelamatan Desa:</span>
              </p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CircleDot className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>Jalur Finansial:</strong> Mengumpulkan dana tunai
                    sebesar{" "}
                    <strong className="text-emerald-400">50.000 G</strong>{" "}
                    sebelum batas waktu dua tahun berakhir.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CircleDot className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>Jalur Eksplorasi & Rute Alternatif:</strong> Membuka
                    salah satu dari{" "}
                    <strong className="text-emerald-400">16+ Ending</strong>{" "}
                    unik yang melibatkan pelestarian alam, sektor pariwisata,
                    hingga perlawanan teknologi.
                  </span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Fitur Kompleks HoLV */}
        <Card className="bg-slate-900/90 border-slate-800/80 text-slate-100 shadow-xl rounded-2xl hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>Kompleksitas & Fitur Mekanik</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-slate-300 text-sm leading-relaxed">
              Berbeda dari iterasi klasik pendahulunya, Hero of Leaf Valley
              menawarkan kedalaman gameplay strategis yang menuntut manajemen
              waktu ketat:
            </p>
            <ul className="space-y-2 text-xs text-slate-300 bg-slate-950/80 p-4 rounded-xl border border-slate-800/80">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">▸</span>
                <span>
                  Sistem perikanan mendalam dengan koleksi cetak ikan bersama{" "}
                  <strong>Ponta</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">▸</span>
                <span>
                  Sistem tambang berbasis{" "}
                  <strong>puzzle reaksi beruntun</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">▸</span>
                <span>
                  Interaksi sosial kompleks dengan 8 kandidat bachelorette plus
                  event rahasia karakter spesial.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">▸</span>
                <span>
                  Sistem pekerjaan paruh waktu multi-lokasi yang krusial untuk
                  modal awal permainan.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Bagian Kontrol Dasar (Basic Controls) dengan Visual Terminal Style */}
      <Card className="bg-slate-900/90 border-slate-800/80 text-slate-100 shadow-xl rounded-2xl p-2 hover:border-slate-700 transition duration-300">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-emerald-400" />
              <span>Skema Kontrol Dasar (Platform PSP)</span>
            </CardTitle>
            <span className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
              EMULATOR / HARDWARE
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Kombinasi tombol utama yang wajib dikuasai untuk efisiensi
            pergerakan dan interaksi harian di dalam game:
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition">
              <span className="block font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Tombol
                Lingkaran (◯)
              </span>
              <span className="text-slate-400 text-xs leading-relaxed">
                Membatalkan aksi, meletakkan item, atau menyimpan objek ke dalam
                tas inventaris.
              </span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition">
              <span className="block font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Tombol
                Kotak (□)
              </span>
              <span className="text-slate-400 text-xs leading-relaxed">
                Mengayunkan peralatan perkebunan (cangkul, penyiram, palu, atau
                sabit).
              </span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition">
              <span className="block font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Tombol
                Silang (✕)
              </span>
              <span className="text-slate-400 text-xs leading-relaxed">
                Konfirmasi dialog, mengambil item dari tanah, atau berinteraksi
                dengan penduduk.
              </span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition">
              <span className="block font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Tombol
                Start
              </span>
              <span className="text-slate-400 text-xs leading-relaxed">
                Mengakses menu utama (tas, ringkasan aset keuangan, peta, dan
                daftar quest).
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer / Catatan Kredensial & Kepemilikan Personal */}
      <footer className="border-t border-slate-800/80 pt-8 mt-12 flex flex-col items-center justify-center text-center space-y-3">
        <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <span>
            Personal Knowledge Management System • Harvest Moon: HoLV Project
          </span>
        </div>
        <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
          Website ini sepenuhnya merupakan karya pengembangan mandiri
          yang dibangun untuk mendokumentasikan riset, catatan
          strategi, dan kompilasi informasi dari berbagai referensi komunitas
          publik, termasuk arsip panduan strategis oleh Clara Andari (clara_lin),
          forum diskusi, serta media sosial. Tujuannya murni sebagai media bantu
          personal agar lebih mudah memahami detail mekanik permainan secara
          terstruktur dan efisien.
        </p>
      </footer>
    </div>
  );
}
