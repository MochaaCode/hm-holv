import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, MailCheck, ShieldCheck } from "lucide-react";
import ConfirmEmailButton from "@/components/journal/ConfirmEmailButton";

export const metadata: Metadata = { title: "Konfirmasi Email · HoLV Guide" };

type ConfirmSignupSearchParams = {
  token_hash?: string;
  type?: string;
};

export default async function ConfirmSignupPage({
  searchParams,
}: {
  searchParams: Promise<ConfirmSignupSearchParams>;
}) {
  const params = await searchParams;
  const tokenHash = params.token_hash;
  const isValidLink = Boolean(tokenHash && tokenHash.length <= 1000 && params.type === "email");

  return (
    <div className="auth-layout">
      <section className="auth-story seasonal-surface">
        <span className="eyebrow"><span className="eyebrow__line" /> Leaf Valley field journal</span>
        <div className="auth-story__art" aria-hidden="true"><span /><span /><span /></div>
        <div className="auth-story__copy">
          <p className="section-kicker">One last step</p>
          <h1>Your next chapter<br /><em>starts here.</em></h1>
          <p>Konfirmasi email untuk membuka Player Journal dan menyimpan perjalananmu di Leaf Valley.</p>
        </div>
        <Link href="/" className="auth-back">Kembali ke panduan</Link>
      </section>

      <section className="auth-form-card">
        <div className="auth-brand-mark"><BookOpen className="size-5" /></div>
        <p className="section-kicker">Email confirmation</p>
        {isValidLink ? (
          <>
            <h2>You're almost there.</h2>
            <p className="journal-muted">Alamat emailmu sudah siap dikonfirmasi. Tekan tombol di bawah untuk menyelesaikan proses dan mengaktifkan akun.</p>
            <div className="journal-notice mt-5 flex items-start gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0" /><span>Konfirmasi baru dijalankan setelah tombol ditekan. Ini membantu mengurangi risiko link digunakan otomatis oleh pemindai keamanan email.</span></div>
            <div className="mt-5"><ConfirmEmailButton tokenHash={tokenHash!} /></div>
          </>
        ) : (
          <>
            <div className="auth-brand-mark"><MailCheck className="size-5" /></div>
            <h2>Link tidak lengkap.</h2>
            <p className="journal-muted">Link konfirmasi tidak memuat token yang valid. Minta link baru dari halaman masuk.</p>
            <Link href="/login?error=verification" className="journal-primary mt-5 w-full">Buka halaman masuk</Link>
          </>
        )}
        <p className="auth-privacy">Link konfirmasi hanya dapat digunakan satu kali dan berlaku dalam waktu terbatas.</p>
      </section>
    </div>
  );
}
