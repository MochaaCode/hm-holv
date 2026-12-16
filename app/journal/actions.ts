"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type MutationResult = { ok: true } | { ok: false; error: string };

async function getAuthenticatedClient() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { supabase: null, user: null };
  return { supabase, user };
}

function cleanText(value: string, maxLength: number) {
  return value.trim().slice(0, maxLength);
}

export async function toggleEndingProgress(input: {
  endingId: string;
  itemKey: string;
  label: string;
  completed: boolean;
}): Promise<MutationResult> {
  const endingId = cleanText(input.endingId, 100);
  const itemKey = cleanText(input.itemKey, 120);
  const label = cleanText(input.label, 300);
  if (!endingId || !itemKey || !label) return { ok: false, error: "Data checklist tidak valid." };

  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Sesi berakhir. Masuk kembali untuk menyimpan progres." };

  const { error } = await supabase.from("player_ending_progress").upsert({
    user_id: user.id,
    ending_id: endingId,
    item_key: itemKey,
    item_label: label,
    is_complete: Boolean(input.completed),
    updated_at: new Date().toISOString(),
  }, { onConflict: "user_id,ending_id,item_key" });

  if (error) return { ok: false, error: "Gagal menyimpan checklist. Pastikan migrasi database sudah dijalankan." };
  revalidatePath("/journal");
  return { ok: true };
}

export async function addJournalNote(input: { title: string; content: string }): Promise<MutationResult> {
  const title = cleanText(input.title, 100);
  const content = cleanText(input.content, 5000);
  if (title.length < 2 || content.length < 2) return { ok: false, error: "Judul dan isi catatan minimal 2 karakter." };

  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Masuk kembali untuk menyimpan catatan." };

  const { error } = await supabase.from("player_notes").insert({ user_id: user.id, title, content });
  if (error) return { ok: false, error: "Catatan belum tersimpan. Coba lagi setelah database siap." };
  revalidatePath("/journal");
  return { ok: true };
}

export async function deleteJournalNote(noteId: string): Promise<MutationResult> {
  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Masuk kembali untuk menghapus catatan." };
  const { error } = await supabase.from("player_notes").delete().eq("id", noteId).eq("user_id", user.id);
  if (error) return { ok: false, error: "Catatan gagal dihapus." };
  revalidatePath("/journal");
  return { ok: true };
}

export async function addJournalBookmark(input: { title: string; href: string; resourceType: string }): Promise<MutationResult> {
  const title = cleanText(input.title, 120);
  const href = cleanText(input.href, 500);
  const resourceType = cleanText(input.resourceType, 40) || "guide";
  const safeInternal = href.startsWith("/") && !href.startsWith("//");
  let safeExternal = false;
  try { safeExternal = new URL(href).protocol === "https:"; } catch { /* internal path */ }
  if (title.length < 2 || (!safeInternal && !safeExternal)) return { ok: false, error: "Isi judul dan tautan internal atau HTTPS yang valid." };

  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Masuk kembali untuk menyimpan bookmark." };

  const resourceId = `${resourceType}:${href}`.slice(0, 180);
  const { error } = await supabase.from("player_bookmarks").upsert({ user_id: user.id, resource_type: resourceType, resource_id: resourceId, title, href }, { onConflict: "user_id,resource_type,resource_id" });
  if (error) return { ok: false, error: "Bookmark gagal disimpan." };
  revalidatePath("/journal");
  return { ok: true };
}

export async function deleteJournalBookmark(bookmarkId: string): Promise<MutationResult> {
  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Masuk kembali untuk menghapus bookmark." };
  const { error } = await supabase.from("player_bookmarks").delete().eq("id", bookmarkId).eq("user_id", user.id);
  if (error) return { ok: false, error: "Bookmark gagal dihapus." };
  revalidatePath("/journal");
  return { ok: true };
}
