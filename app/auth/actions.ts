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

export async function signInAction(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const { email, password } = readCredentials(formData);
  if (!email || !email.includes("@")) return { error: "Masukkan alamat email yang valid." };
  if (password.length < 8) return { error: "Password minimal 8 karakter." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email atau password tidak cocok. Periksa kembali lalu coba lagi." };

  revalidatePath("/", "layout");
  redirect("/journal");
}

export async function signUpAction(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const { email, password } = readCredentials(formData);
  if (displayName.length < 2) return { error: "Nama tampilan minimal 2 karakter." };
  if (!email || !email.includes("@")) return { error: "Masukkan alamat email yang valid." };
  if (password.length < 8) return { error: "Password minimal 8 karakter." };

  const supabase = await createClient();
  const headerList = await headers();
  const origin = headerList.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: { display_name: displayName },
    },
  });

  if (error) return { error: error.message };
  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/journal");
  }

  return { message: "Akun berhasil didaftarkan. Cek email untuk menyelesaikan verifikasi sebelum masuk." };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
