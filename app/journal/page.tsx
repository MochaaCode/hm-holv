import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Database, ShieldCheck } from "lucide-react";
import { endingsData } from "@/data/eventsEndings";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import AuthForm from "@/components/journal/AuthForm";
import JournalWorkspace from "@/components/journal/JournalWorkspace";

export const metadata: Metadata = {
  title: "Player Journal · HoLV Guide",
  description: "Simpan progres ending, bookmark, dan catatan perjalanan Leaf Valley.",
};
export const dynamic = "force-dynamic";

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ confirmed?: string }>;
}) {
  const params = await searchParams;
  const confirmationNotice = params.confirmed === "1" ? (
    <p className="journal-notice" role="status">Email berhasil diverifikasi. Akunmu sudah aktif dan siap digunakan.</p>
  ) : null;

  if (!isSupabaseConfigured()) {
    return <section className="journal-setup-card"><div className="journal-setup-card__icon"><Database className="size-7" /></div><p className="section-kicker">Database setup needed</p><h1>Player journal is almost ready.</h1><p>Tracker versi database membutuhkan proyek Supabase untuk autentikasi dan penyimpanan progres lintas perangkat. Source code dan migrasi SQL sudah disiapkan; hubungkan kredensial Supabase untuk mengaktifkannya.</p><div className="journal-setup-card__steps"><span>01 · Buat atau pilih project Supabase</span><span>02 · Jalankan SQL migration</span><span>03 · Isi variabel environment</span></div><Link href="/" className="journal-secondary"><ArrowLeft className="mr-2 size-4" /> Kembali ke beranda</Link></section>;
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div className="space-y-4">{confirmationNotice}<AuthForm /><p className="text-center text-sm text-muted"><ShieldCheck className="mr-1 inline size-4" /> Progres hanya dapat dilihat oleh akun pemiliknya.</p></div>;
  }

  const [progressResult, notesResult, bookmarksResult, profileResult] = await Promise.all([
    supabase.from("player_ending_progress").select("ending_id,item_key,is_complete").eq("user_id", user.id),
    supabase.from("player_notes").select("id,title,content,created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("player_bookmarks").select("id,title,href,resource_type,created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("player_profiles").select("display_name").eq("id", user.id).maybeSingle(),
  ]);

  const dbError = progressResult.error || notesResult.error || bookmarksResult.error || profileResult.error;
  if (dbError) {
    return <section className="journal-setup-card"><div className="journal-setup-card__icon"><Database className="size-7" /></div><p className="section-kicker">Database migration</p><h1>Almost there.</h1><p>Autentikasi sudah aktif, tetapi tabel Player Journal belum dapat dibaca. Jalankan file <code>supabase/migrations/202612150001_player_companion.sql</code> pada SQL Editor Supabase, lalu muat ulang halaman.</p><p className="journal-muted">Detail teknis: {dbError.message}</p></section>;
  }

  const endingOptions = endingsData.map((ending) => ({
    id: ending.id,
    title: ending.title,
    category: ending.category,
    requirements: ending.requirements,
    milestones: ending.milestones.map((milestone) => ({
      step: milestone.step,
      title: milestone.title,
      description: milestone.description,
    })),
  }));
  const profileName = profileResult.data?.display_name || String(user.user_metadata?.display_name ?? "");

  return <div className="space-y-4">{confirmationNotice}<JournalWorkspace displayName={profileName} email={user.email ?? ""} progress={progressResult.data ?? []} notes={notesResult.data ?? []} bookmarks={bookmarksResult.data ?? []} endings={endingOptions} /></div>;
}
