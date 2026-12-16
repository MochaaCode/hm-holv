"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthActionState = {
  error?: string;
  message?: string;
};

function readCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  return { email, password };
}

function isLocalUrl(value: string): boolean {
  try {
    const hostname = new URL(value).hostname;
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

/**
 * Use the configured app URL for auth email links. On Vercel Preview,
 * use the deployment URL so preview sign-ups return to the same deployment.
 * In production, never silently send confirmation links to localhost.
 */
async function getConfirmationRedirectTo(): Promise<string | null> {
  const headerList = await headers();
  const requestOrigin = headerList.get("origin");
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelUrl = process.env.VERCEL_URL?.trim();

  let baseUrl = configuredUrl || requestOrigin || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

  if (process.env.VERCEL_ENV === "preview" && vercelUrl) {
    baseUrl = `https://${vercelUrl}`;
  } else if (process.env.VERCEL_ENV === "production" && isLocalUrl(baseUrl)) {
    // If a stale localhost value was copied into Vercel, prefer the actual
    // request origin, then Vercel's deployment hostname.
    baseUrl = requestOrigin && !isLocalUrl(requestOrigin)
      ? requestOrigin
      : vercelUrl
        ? `https://${vercelUrl}`
        : baseUrl;
  }

  try {
    const parsed = new URL(baseUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    if (process.env.VERCEL_ENV === "production" && isLocalUrl(parsed.origin)) return null;
    return new URL("/confirm-signup", parsed.origin).toString();
  } catch {
    return null;
  }
}

export async function signInAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const { email, password } = readCredentials(formData);
  if (!email || !email.includes("@")) return { error: "Masukkan alamat email yang valid." };
  if (password.length < 8) return { error: "Password minimal 8 karakter." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email atau password tidak cocok. Periksa kembali lalu coba lagi." };

  revalidatePath("/", "layout");
  redirect("/journal");
}

export async function signUpAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const { email, password } = readCredentials(formData);
  if (displayName.length < 2) return { error: "Nama tampilan minimal 2 karakter." };
  if (!email || !email.includes("@")) return { error: "Masukkan alamat email yang valid." };
  if (password.length < 8) return { error: "Password minimal 8 karakter." };

  const emailRedirectTo = await getConfirmationRedirectTo();
  if (!emailRedirectTo) {
    return {
      error: "URL website untuk verifikasi belum benar. Atur NEXT_PUBLIC_SITE_URL ke alamat website yang aktif, lalu coba lagi.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo,
      data: { display_name: displayName },
    },
  });

  if (error) return { error: error.message };
  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/journal");
  }

  return {
    message: "Akun berhasil dibuat. Buka email konfirmasi terbaru untuk mengaktifkan akun. Link hanya dapat digunakan sekali.",
  };
}

export async function resendSignupConfirmationAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || !email.includes("@")) return { error: "Masukkan alamat email yang valid terlebih dahulu." };

  const emailRedirectTo = await getConfirmationRedirectTo();
  if (!emailRedirectTo) {
    return { error: "URL website untuk verifikasi belum benar. Periksa NEXT_PUBLIC_SITE_URL." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo },
  });

  if (error) return { error: "Email verifikasi belum dapat dikirim ulang. Periksa alamat email atau coba beberapa saat lagi." };
  return { message: "Link verifikasi baru sudah dikirim. Gunakan email yang paling baru dan abaikan link sebelumnya." };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
