import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Fish,
  Gamepad2,
  Heart,
  Mountain,
  Sprout,
  Store,
  TreePine,
  Users,
  Utensils,
  BriefcaseBusiness,
  Sparkles,
  Trophy,
  ClipboardList,
} from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav";
import { endingsData, mechaEventsData } from "@/data/eventsEndings";
import { cropsData } from "@/data/crops";
import { recipesData } from "@/data/cooking";
import { shopsData } from "@/data/shops";
import { jobsData } from "@/data/jobs";
import { fishingSpotsData } from "@/data/fishing";
import { miningRoomsData } from "@/data/mining";
import { foragingBySeasonData } from "@/data/foraging";
import { bugsData, miniGamesData } from "@/data/activities";
import { faqData, tipsData } from "@/data/tipsFaq";
import { bachelorettesData, villagersData } from "@/data/people";
import { marriageRequirements } from "@/data/marriage";
import HomeSeasonPanel from "@/components/HomeSeasonPanel";

const stats = [
  { label: "Tanaman", value: cropsData.length, suffix: "jenis", icon: Sprout },
  { label: "Resep", value: recipesData.length, suffix: "masakan", icon: Utensils },
  { label: "Karakter", value: bachelorettesData.length + villagersData.length, suffix: "profil", icon: Users },
  { label: "Ending", value: endingsData.length, suffix: "jalur cerita", icon: Trophy },
];

const quickLinks = [
  { href: "/crops", label: "Crop guide", description: "Musim tanam, masa tumbuh, dan nilai jual.", icon: Sprout, tone: "green" },
  { href: "/people", label: "People guide", description: "Kenali warga dan hadiah favorit mereka.", icon: Users, tone: "rose" },
  { href: "/mining", label: "Mine explorer", description: "Pola ruangan, strategi, dan material tambang.", icon: Mountain, tone: "amber" },
  { href: "/endings", label: "Ending routes", description: "Syarat dan milestone untuk setiap ending.", icon: Heart, tone: "blue" },
];

const guideIconByHref: Record<string, typeof Sprout> = {
  "/crops": Sprout,
  "/cooking": Utensils,
  "/shops": Store,
  "/jobs": BriefcaseBusiness,
  "/fishing": Fish,
  "/mining": Mountain,
  "/foraging": TreePine,
  "/activities": Gamepad2,
  "/tips-faq": BookOpen,
  "/people": Users,
  "/marriage": Heart,
  "/events": CalendarDays,
  "/endings": Trophy,
};

const counts: Record<string, string> = {
  "/crops": `${cropsData.length} tanaman`,
  "/cooking": `${recipesData.length} resep`,
  "/shops": `${shopsData.length} toko`,
  "/jobs": `${jobsData.length} pekerjaan`,
  "/fishing": `${fishingSpotsData.length} spot`,
  "/mining": `${miningRoomsData.length} ruangan`,
  "/foraging": `${Object.keys(foragingBySeasonData).length} musim`,
  "/activities": `${bugsData.length + miniGamesData.length} entri`,
  "/tips-faq": `${tipsData.length + faqData.length} entri`,
  "/people": `${bachelorettesData.length + villagersData.length} karakter`,
  "/marriage": `${marriageRequirements.length} syarat`,
  "/events": `${mechaEventsData.length} Mecha Event`,
  "/endings": `${endingsData.length} ending`,
};

const controls = [
  ["○", "Membatalkan aksi, meletakkan item, atau menyimpan objek ke tas."],
  ["□", "Mengayunkan peralatan seperti cangkul, penyiram, palu, atau sabit."],
  ["✕", "Konfirmasi dialog, mengambil item dari tanah, atau berbicara dengan penduduk."],
  ["Start", "Membuka menu utama, tas, ringkasan keuangan, peta, dan daftar quest."],
];

const sources = [
  { name: "Clara Andari (clara_lin)", note: "Panduan utama di GameFAQs", href: "https://gamefaqs.gamespot.com/psp/955342-harvest-moon-hero-of-leaf-valley/faqs/59752" },
  { name: "Qih•MKze", note: "Event Mecha, karakter, dan Harvest Goddess", href: "https://youtube.com/playlist?list=PLbS2MaD4DCb7-6eMcS5g3ZoFzLBdoUzmk&si=L3Zxag3-My3YbYS8" },
  { name: "Songko epic", note: "Rute pernikahan dan fitur Tahun 3", href: "https://youtu.be/Wu50dNygolc?si=fRFLr9FtzKrMnEbj" },
  { name: "Harsyah Tegar Ramadhan", note: "16 event utama", href: "https://youtube.com/playlist?list=PLAAjnPSd_ypsbpzTaitu4Ee10xPK32yLO&si=a5rQiPLe_1lu00WA" },
  { name: "Ginza Yunus", note: "12 strategi tahun pertama", href: "https://youtu.be/jwRYSf076WA?si=Zlq4veUnv3SVU-DL" },
];

export default function Home() {
  const featuredEvents = mechaEventsData.slice(0, 3);

  return (
    <div className="home-dashboard space-y-10 sm:space-y-14">
      <section className="dashboard-hero seasonal-surface">
        <div className="dashboard-hero__content">
          <div className="eyebrow"><span className="eyebrow__line" /> Leaf Valley field guide</div>
          <p className="dashboard-hero__overline">Your companion for every season</p>
          <h1 className="dashboard-hero__title">Make every day<br /><em>count in the valley.</em></h1>
          <p className="dashboard-hero__description">
            Semua yang kamu butuhkan untuk menyelamatkan Leaf Valley: panduan tanaman, karakter,
            event, tambang, hingga seluruh {endingsData.length} jalur ending.
          </p>
          <div className="dashboard-hero__actions">
            <Link href="/endings" className="btn btn-solid"><Compass className="mr-2 size-4" /> Jelajahi ending <ArrowRight className="ml-2 size-4" /></Link>
            <Link href="/journal" className="btn btn-line"><BookOpen className="mr-2 size-4" /> Buka field journal</Link>
          </div>
          <div className="dashboard-hero__footnote"><Sparkles className="size-4" /> A field guide for your journey in Leaf Valley</div>
        </div>
        <div className="dashboard-hero__art" aria-hidden="true">
          <span className="hero-orbit hero-orbit--one" />
          <span className="hero-orbit hero-orbit--two" />
          <span className="hero-sun" />
          <span className="hero-hill hero-hill--back" />
          <span className="hero-hill hero-hill--front" />
          <span className="hero-house"><span /></span>
          <span className="hero-tree hero-tree--one" />
          <span className="hero-tree hero-tree--two" />
          <span className="hero-flower hero-flower--one">✿</span>
          <span className="hero-flower hero-flower--two">✿</span>
          <div className="hero-art-caption"><span>01 / 04</span><span>Leaf Valley, always in season</span></div>
        </div>
        <div className="dashboard-hero__season"><HomeSeasonPanel /></div>
      </section>

      <section className="dashboard-stat-grid" aria-label="Isi panduan">
        {stats.map(({ label, value, suffix, icon: Icon }, index) => (
          <div className="dashboard-stat" key={label}>
            <span className={`dashboard-stat__icon dashboard-stat__icon--${index}`}><Icon className="size-5" /></span>
            <div><p className="dashboard-stat__value">{value}</p><p className="dashboard-stat__label">{label} <span>· {suffix}</span></p></div>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div className="section-heading-row">
          <div><p className="section-kicker">Start exploring</p><h2 className="section-title">Where do you want to go?</h2><p className="section-description">Akses cepat ke panduan yang paling sering dibutuhkan.</p></div>
          <Link href="/tips-faq" className="section-text-link">Semua panduan <ArrowRight className="size-4" /></Link>
        </div>
        <div className="quick-link-grid">
          {quickLinks.map(({ href, label, description, icon: Icon, tone }) => (
            <Link href={href} key={href} className={`quick-link-card quick-link-card--${tone}`}>
              <span className="quick-link-card__icon"><Icon className="size-6" /></span>
              <span className="quick-link-card__body"><strong>{label}</strong><span>{description}</span></span>
              <ArrowRight className="quick-link-card__arrow size-4" />
            </Link>
          ))}
        </div>
      </section>

      <section className="journal-banner">
        <div className="journal-banner__icon"><ClipboardList className="size-6" /></div>
        <div className="journal-banner__copy"><p className="section-kicker">Your personal companion</p><h2>Keep your journey in one place.</h2><p>Simpan catatan, bookmark, dan checklist ending. Progres tersimpan di akunmu dan bisa dibuka dari perangkat lain.</p></div>
        <Link href="/journal" className="journal-banner__link">Open journal <ArrowRight className="size-4" /></Link>
      </section>

      <section className="space-y-5">
        <div className="section-heading-row"><div><p className="section-kicker">Story progression</p><h2 className="section-title">The Mecha storyline</h2><p className="section-description">Ikuti rantai event yang menentukan masa depan Leaf Valley.</p></div><Link href="/events" className="section-text-link">Lihat semua event <ArrowRight className="size-4" /></Link></div>
        <div className="event-preview-list">
          {featuredEvents.map((event) => (
            <article className="event-preview" key={event.step}>
              <span className="event-preview__step">{String(event.step).padStart(2, "0")}</span>
              <div className="event-preview__content"><h3>{event.title}</h3><p>{event.time} · {event.location}</p><span>{event.note}</span></div>
              <span className="event-preview__mark"><CalendarDays className="size-5" /></span>
            </article>
          ))}
        </div>
        <p className="field-note"><span>Field note</span> Mecha Event pertama muncul pada Winter Tahun 1. Tiga musim sebelumnya bisa dimanfaatkan untuk membangun uang dan kedekatan dengan penduduk.</p>
      </section>

      <section className="space-y-5">
        <div className="section-heading-row"><div><p className="section-kicker">The field library</p><h2 className="section-title">Explore the guide</h2><p className="section-description">Pilih kategori sesuai kebutuhanmu saat bermain.</p></div></div>
        <div className="guide-library-grid">
          {NAV_GROUPS.map((group) => (
            <div className="guide-library-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="guide-library-items">
                {group.items.map((item) => {
                  const Icon = guideIconByHref[item.href] ?? BookOpen;
                  return <Link href={item.href} key={item.href} className="guide-library-item"><span className="guide-library-item__icon"><Icon className="size-4" /></span><span className="guide-library-item__text"><strong>{item.label}</strong><small>{item.blurb}</small></span><span className="guide-library-item__count">{counts[item.href]}</span></Link>;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="section-heading-row"><div><p className="section-kicker">Know your controls</p><h2 className="section-title">PSP quick controls</h2><p className="section-description">Pengingat singkat saat bermain dengan kontrol PSP.</p></div></div>
        <div className="controls-strip">
          {controls.map(([button, description]) => <div className="control-item" key={button}><kbd>{button}</kbd><span>{description}</span></div>)}
        </div>
      </section>

      <section className="sources-footer"><div><p className="section-kicker">Community knowledge</p><h2>Built from player research.</h2><p>Panduan ini menyusun ulang referensi komunitas agar lebih mudah dicari saat bermain.</p></div><div className="sources-footer__links">{sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer"><strong>{source.name}</strong><span>{source.note}</span></a>)}</div></section>
    </div>
  );
}
