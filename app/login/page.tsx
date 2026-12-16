import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/journal/AuthForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Masuk · HoLV Field Journal" };

type LoginSearchParams = {
  error?: string;
  confirmed?: string;
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<LoginSearchParams>;
}) {
  const params = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <section className="journal-setup-card">
        <p className="section-kicker">Account setup needed</p>
        <h1>Player accounts are not connected yet.</h1>
        <p>Hubungkan kredensial Supabase terlebih dahulu untuk mengaktifkan pendaftaran dan login.</p>
        <Link href="/journal" className="journal-secondary mt-5">Lihat petunjuk setup</Link>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      {params.confirmed === "1" ? (
        <p className="journal-notice" role="status">Email berhasil diverifikasi. Selamat datang di Player Journal!</p>
      ) : null}
      <AuthForm verificationError={params.error === "verification"} />
    </div>
  );
}
