import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/journal/AuthForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

/**
 * Dipakai bersama oleh /login dan /signup.
 * Jika sudah punya sesi, langsung lempar ke /journal.
 */
export default async function AuthScreen({
  mode,
  verificationError = false,
  confirmed = false,
}: {
  mode: "signin" | "signup";
  verificationError?: boolean;
  confirmed?: boolean;
}) {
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

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/journal");

  return (
    <div className="space-y-4">
      {confirmed ? (
        <p className="journal-notice" role="status">Email berhasil diverifikasi. Selamat datang di Player Journal!</p>
      ) : null}
      <AuthForm mode={mode} verificationError={verificationError} />
    </div>
  );
}
