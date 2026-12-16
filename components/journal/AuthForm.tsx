"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, LoaderCircle, Mail, Send, UserRound } from "lucide-react";
import {
  resendSignupConfirmationAction,
  signInAction,
  signUpAction,
  type AuthActionState,
} from "@/app/auth/actions";

const initialState: AuthActionState = {};

export default function AuthForm({
  defaultMode = "signin",
  verificationError = false,
}: {
  defaultMode?: "signin" | "signup";
  verificationError?: boolean;
}) {
  const [mode, setMode] = useState<"signin" | "signup">(defaultMode);
  const [email, setEmail] = useState("");
  const [signInState, signIn, signInPending] = useActionState(signInAction, initialState);
  const [signUpState, signUp, signUpPending] = useActionState(signUpAction, initialState);
  const [resendState, resend, resendPending] = useActionState(resendSignupConfirmationAction, initialState);

  const state = mode === "signin" ? signInState : signUpState;
  const pending = mode === "signin" ? signInPending : signUpPending;
  const showResend = verificationError || (mode === "signup" && Boolean(signUpState.message));

  return (
    <div className="auth-layout">
      <section className="auth-story seasonal-surface">
        <span className="eyebrow"><span className="eyebrow__line" /> Leaf Valley field journal</span>
        <div className="auth-story__art" aria-hidden="true"><span /><span /><span /></div>
        <div className="auth-story__copy">
          <p className="section-kicker">Your journey, remembered</p>
          <h1>Every little step<br /><em>belongs in your story.</em></h1>
          <p>Simpan checklist ending, catatan pribadi, dan halaman penting. Buka kembali kapan saja dari perangkat lain.</p>
        </div>
        <Link href="/" className="auth-back"><ArrowLeft className="size-4" /> Kembali ke panduan</Link>
      </section>

      <section className="auth-form-card">
        <div className="auth-brand-mark"><BookOpen className="size-5" /></div>
        <p className="section-kicker">Player account</p>
        <h2>{mode === "signin" ? "Welcome back." : "Start your journal."}</h2>
        <p className="journal-muted">{mode === "signin" ? "Masuk untuk melanjutkan progres perjalananmu." : "Buat akun untuk menyimpan progres di database."}</p>

        {verificationError ? (
          <p className="journal-notice auth-error" role="alert">
            Link verifikasi tidak valid, sudah digunakan, atau kedaluwarsa. Masukkan email akunmu di bawah lalu kirim link verifikasi baru.
          </p>
        ) : null}

        <div className="auth-tabs" role="tablist" aria-label="Metode akun">
          <button type="button" role="tab" aria-selected={mode === "signin"} onClick={() => setMode("signin")}>Masuk</button>
          <button type="button" role="tab" aria-selected={mode === "signup"} onClick={() => setMode("signup")}>Daftar</button>
        </div>

        <form action={mode === "signin" ? signIn : signUp} className="auth-form">
          {mode === "signup" ? (
            <label className="journal-field">Nama tampilan<span className="auth-input-wrap"><UserRound className="size-4" /><input className="journal-input" name="displayName" placeholder="Nama petualang" autoComplete="name" minLength={2} required /></span></label>
          ) : null}
          <label className="journal-field">Email<span className="auth-input-wrap"><Mail className="size-4" /><input className="journal-input" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" autoComplete="email" required /></span></label>
          <label className="journal-field">Password<input className="journal-input" name="password" type="password" placeholder="Minimal 8 karakter" autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={8} required /></label>
          {state.error ? <p role="alert" className="journal-notice auth-error">{state.error}</p> : null}
          {state.message ? <p role="status" className="journal-notice">{state.message}</p> : null}
          <button className="journal-primary w-full" type="submit" disabled={pending}>
            {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
            {pending ? "Memproses..." : mode === "signin" ? "Masuk ke journal" : "Buat akun"}
          </button>
        </form>

        {showResend ? (
          <div className="mt-4 space-y-2">
            <form action={resend}>
              <input type="hidden" name="email" value={email} />
              <button className="journal-secondary w-full" type="submit" disabled={resendPending || !email.trim()}>
                {resendPending ? <LoaderCircle className="mr-2 size-4 animate-spin" /> : <Send className="mr-2 size-4" />}
                {resendPending ? "Mengirim..." : "Kirim ulang email verifikasi"}
              </button>
            </form>
            {resendState.error ? <p className="journal-notice auth-error" role="alert">{resendState.error}</p> : null}
            {resendState.message ? <p className="journal-notice" role="status">{resendState.message}</p> : null}
          </div>
        ) : null}

        <p className="auth-privacy">Akun hanya digunakan untuk menyimpan data journal milikmu. Data tracker dilindungi oleh kebijakan Row Level Security di database.</p>
      </section>
    </div>
  );
}
